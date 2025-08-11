import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { formatDate, formatTime } from '../../utils/helpers';
import { patientService } from '../../services/patientService';

const ServiceContainer = styled.div`
  padding: 20px;
  min-height: 400px;
`;

const ServiceHeader = styled.h3`
  color: ${props => props.theme.primary};
  margin-bottom: 20px;
  text-align: center;
`;

const TabContainer = styled.div`
  display: flex;
  margin-bottom: 20px;
  border-bottom: 1px solid ${props => props.theme.lightGray};
`;

const Tab = styled.button`
  flex: 1;
  padding: 12px;
  border: none;
  background: ${props => props.active ? props.theme.primary : 'transparent'};
  color: ${props => props.active ? 'white' : props.theme.text};
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: ${props => props.active ? props.theme.primary : props.theme.lightGray};
  }
`;

const AppointmentCard = styled.div`
  background: white;
  border: 1px solid ${props => props.theme.lightGray};
  border-radius: 8px;
  padding: 15px;
  margin-bottom: 15px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
`;

const AppointmentInfo = styled.div`
  margin-bottom: 10px;
`;

const Label = styled.span`
  font-weight: bold;
  color: ${props => props.theme.text};
`;

const Value = styled.span`
  color: ${props => props.theme.secondary};
  margin-left: 10px;
`;

const StatusBadge = styled.span`
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: bold;
  background: ${props => {
    switch (props.status) {
      case 'CONFIRMED': return '#4CAF50';
      case 'PENDING': return '#FF9800';
      case 'CANCELLED': return '#F44336';
      default: return '#9E9E9E';
    }
  }};
  color: white;
`;

const ActionButton = styled.button`
  background: ${props => props.variant === 'danger' ? '#F44336' : props.theme.primary};
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
  margin-right: 10px;
  font-size: 14px;

  &:hover {
    opacity: 0.9;
  }

  &:disabled {
    background: #ccc;
    cursor: not-allowed;
  }
`;

const FormContainer = styled.div`
  background: white;
  border-radius: 8px;
  padding: 20px;
  border: 1px solid ${props => props.theme.lightGray};
`;

const FormGroup = styled.div`
  margin-bottom: 15px;
`;

const FormLabel = styled.label`
  display: block;
  margin-bottom: 5px;
  font-weight: bold;
  color: ${props => props.theme.text};
`;

const FormInput = styled.input`
  width: 100%;
  padding: 10px;
  border: 1px solid ${props => props.theme.lightGray};
  border-radius: 4px;
  font-size: 16px;

  &:focus {
    outline: none;
    border-color: ${props => props.theme.primary};
  }
`;

const FormSelect = styled.select`
  width: 100%;
  padding: 10px;
  border: 1px solid ${props => props.theme.lightGray};
  border-radius: 4px;
  font-size: 16px;

  &:focus {
    outline: none;
    border-color: ${props => props.theme.primary};
  }
`;

const LoadingSpinner = styled.div`
  text-align: center;
  padding: 20px;
  color: ${props => props.theme.secondary};
`;

const ErrorMessage = styled.div`
  background: #ffebee;
  color: #c62828;
  padding: 10px;
  border-radius: 4px;
  margin-bottom: 15px;
`;

const AppointmentService = ({ patientId, onClose }) => {
  const [activeTab, setActiveTab] = useState('view');
  const [appointments, setAppointments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [newAppointment, setNewAppointment] = useState({
    doctorId: '',
    appointmentDate: '',
    appointmentTime: '',
    appointmentType: 'CONSULTATION',
    notes: ''
  });

  useEffect(() => {
    if (activeTab === 'view') {
      loadAppointments();
    } else if (activeTab === 'book') {
      loadDoctors();
    }
  }, [activeTab, patientId]);

  const loadAppointments = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await patientService.getAppointments(patientId);
      setAppointments(data);
    } catch (err) {
      setError('Failed to load appointments');
    } finally {
      setLoading(false);
    }
  };

  const loadDoctors = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await patientService.getDoctors();
      setDoctors(data);
    } catch (err) {
      setError('Failed to load doctors');
    } finally {
      setLoading(false);
    }
  };

  const handleBookAppointment = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const appointmentData = {
        ...newAppointment,
        appointmentDate: `${newAppointment.appointmentDate}T${newAppointment.appointmentTime}:00`
      };
      
      await patientService.bookAppointment(patientId, appointmentData);
      setNewAppointment({
        doctorId: '',
        appointmentDate: '',
        appointmentTime: '',
        appointmentType: 'CONSULTATION',
        notes: ''
      });
      setActiveTab('view');
      loadAppointments();
    } catch (err) {
      setError('Failed to book appointment');
    } finally {
      setLoading(false);
    }
  };

  const handleCancelAppointment = async (appointmentId) => {
    if (!window.confirm('Are you sure you want to cancel this appointment?')) {
      return;
    }

    setLoading(true);
    try {
      await patientService.cancelAppointment(patientId, appointmentId);
      loadAppointments();
    } catch (err) {
      setError('Failed to cancel appointment');
    } finally {
      setLoading(false);
    }
  };

  const renderViewTab = () => (
    <div>
      {loading && <LoadingSpinner>Loading appointments...</LoadingSpinner>}
      {error && <ErrorMessage>{error}</ErrorMessage>}
      
      {!loading && appointments.length === 0 && (
        <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
          No appointments found. Book your first appointment!
        </div>
      )}

      {appointments.map(appointment => (
        <AppointmentCard key={appointment.id}>
          <AppointmentInfo>
            <Label>Doctor:</Label>
            <Value>{appointment.doctorName}</Value>
          </AppointmentInfo>
          <AppointmentInfo>
            <Label>Date:</Label>
            <Value>{formatDate(appointment.appointmentDate)}</Value>
          </AppointmentInfo>
          <AppointmentInfo>
            <Label>Time:</Label>
            <Value>{formatTime(appointment.appointmentDate)}</Value>
          </AppointmentInfo>
          <AppointmentInfo>
            <Label>Type:</Label>
            <Value>{appointment.appointmentType}</Value>
          </AppointmentInfo>
          <AppointmentInfo>
            <Label>Status:</Label>
            <StatusBadge status={appointment.status}>
              {appointment.status}
            </StatusBadge>
          </AppointmentInfo>
          
          {appointment.status === 'CONFIRMED' && (
            <div style={{ marginTop: '15px' }}>
              <ActionButton 
                variant="danger"
                onClick={() => handleCancelAppointment(appointment.id)}
                disabled={loading}
              >
                Cancel
              </ActionButton>
            </div>
          )}
        </AppointmentCard>
      ))}
    </div>
  );

  const renderBookTab = () => (
    <FormContainer>
      {error && <ErrorMessage>{error}</ErrorMessage>}
      
      <form onSubmit={handleBookAppointment}>
        <FormGroup>
          <FormLabel>Select Doctor</FormLabel>
          <FormSelect
            value={newAppointment.doctorId}
            onChange={(e) => setNewAppointment({...newAppointment, doctorId: e.target.value})}
            required
          >
            <option value="">Choose a doctor...</option>
            {doctors.map(doctor => (
              <option key={doctor.id} value={doctor.id}>
                Dr. {doctor.name} - {doctor.specialty}
              </option>
            ))}
          </FormSelect>
        </FormGroup>

        <FormGroup>
          <FormLabel>Date</FormLabel>
          <FormInput
            type="date"
            value={newAppointment.appointmentDate}
            onChange={(e) => setNewAppointment({...newAppointment, appointmentDate: e.target.value})}
            min={new Date().toISOString().split('T')[0]}
            required
          />
        </FormGroup>

        <FormGroup>
          <FormLabel>Time</FormLabel>
          <FormInput
            type="time"
            value={newAppointment.appointmentTime}
            onChange={(e) => setNewAppointment({...newAppointment, appointmentTime: e.target.value})}
            required
          />
        </FormGroup>

        <FormGroup>
          <FormLabel>Appointment Type</FormLabel>
          <FormSelect
            value={newAppointment.appointmentType}
            onChange={(e) => setNewAppointment({...newAppointment, appointmentType: e.target.value})}
          >
            <option value="CONSULTATION">Consultation</option>
            <option value="FOLLOW_UP">Follow-up</option>
            <option value="CHECKUP">Check-up</option>
            <option value="EMERGENCY">Emergency</option>
          </FormSelect>
        </FormGroup>

        <FormGroup>
          <FormLabel>Notes (Optional)</FormLabel>
          <FormInput
            as="textarea"
            rows="3"
            value={newAppointment.notes}
            onChange={(e) => setNewAppointment({...newAppointment, notes: e.target.value})}
            placeholder="Any additional information..."
          />
        </FormGroup>

        <ActionButton type="submit" disabled={loading}>
          {loading ? 'Booking...' : 'Book Appointment'}
        </ActionButton>
      </form>
    </FormContainer>
  );

  return (
    <ServiceContainer>
      <ServiceHeader>Appointment Management</ServiceHeader>
      
      <TabContainer>
        <Tab 
          active={activeTab === 'view'} 
          onClick={() => setActiveTab('view')}
        >
          My Appointments
        </Tab>
        <Tab 
          active={activeTab === 'book'} 
          onClick={() => setActiveTab('book')}
        >
          Book New
        </Tab>
      </TabContainer>

      {activeTab === 'view' && renderViewTab()}
      {activeTab === 'book' && renderBookTab()}
    </ServiceContainer>
  );
};

export default AppointmentService;
