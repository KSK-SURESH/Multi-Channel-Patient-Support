import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { FiX, FiCalendar, FiUser, FiClock, FiMapPin, FiPhone } from 'react-icons/fi';
import { useChat } from '../../contexts/ChatContext';
import { patientService } from '../../services/patientService';

// Import service components
import AppointmentService from '../Services/AppointmentService';
import PrescriptionService from '../Services/PrescriptionService';
import OrderTrackingService from '../Services/OrderTrackingService';
import DoctorDetailsService from '../Services/DoctorDetailsService';
import GeneralInfoService from '../Services/GeneralInfoService';
import LiveAgentService from '../Services/LiveAgentService';
import LanguageSelectionService from '../Services/LanguageSelectionService';

const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: ${props => props.theme.spacing.lg};
`;

const Modal = styled.div`
  background: white;
  border-radius: ${props => props.theme.borderRadius.xl};
  width: 100%;
  max-width: 500px;
  max-height: 80vh;
  overflow-y: auto;
  box-shadow: ${props => props.theme.shadows['2xl']};
`;

const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: ${props => props.theme.spacing.lg};
  border-bottom: 1px solid ${props => props.theme.colors.border};
`;

const Title = styled.h2`
  font-size: ${props => props.theme.typography.fontSize.xl};
  font-weight: ${props => props.theme.typography.fontWeight.semibold};
  color: ${props => props.theme.colors.text};
`;

const CloseButton = styled.button`
  background: none;
  border: none;
  color: ${props => props.theme.colors.textSecondary};
  cursor: pointer;
  padding: ${props => props.theme.spacing.sm};
  border-radius: ${props => props.theme.borderRadius.md};
  
  &:hover {
    background: ${props => props.theme.colors.background};
  }
`;

const Content = styled.div`
  padding: ${props => props.theme.spacing.lg};
`;

const LoadingSpinner = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: ${props => props.theme.spacing.xl};
  
  .spinner {
    width: 40px;
    height: 40px;
    border: 3px solid ${props => props.theme.colors.border};
    border-top: 3px solid ${props => props.theme.colors.primary};
    border-radius: 50%;
    animation: spin 1s linear infinite;
  }
  
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

const ItemList = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.spacing.md};
`;

const ItemCard = styled.div`
  border: 1px solid ${props => props.theme.colors.border};
  border-radius: ${props => props.theme.borderRadius.lg};
  padding: ${props => props.theme.spacing.md};
  transition: border-color ${props => props.theme.transitions.fast};
  
  &:hover {
    border-color: ${props => props.theme.colors.primary};
  }
`;

const ItemHeader = styled.div`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing.sm};
  margin-bottom: ${props => props.theme.spacing.sm};
`;

const ItemTitle = styled.h3`
  font-size: ${props => props.theme.typography.fontSize.base};
  font-weight: ${props => props.theme.typography.fontWeight.medium};
  color: ${props => props.theme.colors.text};
`;

const ItemDetails = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.spacing.xs};
  font-size: ${props => props.theme.typography.fontSize.sm};
  color: ${props => props.theme.colors.textSecondary};
`;

const ItemRow = styled.div`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing.xs};
`;

const ActionButton = styled.button`
  background: ${props => props.theme.colors.primary};
  color: white;
  border: none;
  padding: ${props => props.theme.spacing.sm} ${props => props.theme.spacing.md};
  border-radius: ${props => props.theme.borderRadius.md};
  font-size: ${props => props.theme.typography.fontSize.sm};
  cursor: pointer;
  margin-top: ${props => props.theme.spacing.sm};
  
  &:hover {
    background: ${props => props.theme.colors.primaryDark};
  }
`;

const EmptyState = styled.div`
  text-align: center;
  padding: ${props => props.theme.spacing.xl};
  color: ${props => props.theme.colors.textSecondary};
`;

const ServiceModal = () => {
  const { selectedService, addMessage, showMainMenu } = useChat();
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (selectedService) {
      loadServiceData();
    }
  }, [selectedService]);

  const loadServiceData = async () => {
    setLoading(true);
    setError(null);
    
    try {
      switch (selectedService) {
        case 'view_appointments':
          const appointments = await patientService.getAppointments();
          setData(appointments.data);
          break;
        case 'view_prescriptions':
          const prescriptions = await patientService.getPrescriptions();
          setData(prescriptions.data);
          break;
        case 'recent_orders':
          const orders = await patientService.getOrders();
          setData(orders.data);
          break;
        case 'view_all_doctors':
          const doctors = await patientService.getDoctors();
          setData(doctors.data);
          break;
        default:
          setData([]);
      }
    } catch (err) {
      setError('Failed to load data. Please try again.');
      console.error('Service data loading error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    showMainMenu();
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getServiceTitle = () => {
    const titles = {
      view_appointments: 'Your Appointments',
      view_prescriptions: 'Your Prescriptions',
      recent_orders: 'Recent Orders',
      view_all_doctors: 'Our Doctors'
    };
    return titles[selectedService] || 'Service Details';
  };

  const renderServiceContent = () => {
    if (loading) {
      return (
        <LoadingSpinner>
          <div className="spinner"></div>
        </LoadingSpinner>
      );
    }

    if (error) {
      return (
        <EmptyState>
          <p>{error}</p>
          <ActionButton onClick={loadServiceData}>Try Again</ActionButton>
        </EmptyState>
      );
    }

    if (!data || data.length === 0) {
      return (
        <EmptyState>
          <p>No {selectedService?.replace('view_', '').replace('_', ' ')} found.</p>
        </EmptyState>
      );
    }

    switch (selectedService) {
      case 'view_appointments':
        return (
          <ItemList>
            {data.map((appointment) => (
              <ItemCard key={appointment.id}>
                <ItemHeader>
                  <FiCalendar />
                  <ItemTitle>Dr. {appointment.doctor.firstName} {appointment.doctor.lastName}</ItemTitle>
                </ItemHeader>
                <ItemDetails>
                  <ItemRow>
                    <FiClock />
                    {formatDate(appointment.appointmentDate)}
                  </ItemRow>
                  <ItemRow>
                    <FiMapPin />
                    {appointment.appointmentType}
                  </ItemRow>
                  <div>Status: {appointment.status}</div>
                  {appointment.notes && <div>Notes: {appointment.notes}</div>}
                </ItemDetails>
                <ActionButton>Reschedule</ActionButton>
              </ItemCard>
            ))}
          </ItemList>
        );

      case 'view_prescriptions':
        return (
          <ItemList>
            {data.map((prescription) => (
              <ItemCard key={prescription.id}>
                <ItemHeader>
                  <ItemTitle>{prescription.medicationName}</ItemTitle>
                </ItemHeader>
                <ItemDetails>
                  <div>Dosage: {prescription.dosage}</div>
                  <div>Quantity: {prescription.quantity}</div>
                  <div>Refills Remaining: {prescription.refillsRemaining}</div>
                  <div>Status: {prescription.status}</div>
                  <div>Expires: {formatDate(prescription.expiryDate)}</div>
                </ItemDetails>
                <ActionButton>Request Refill</ActionButton>
              </ItemCard>
            ))}
          </ItemList>
        );

      case 'recent_orders':
        return (
          <ItemList>
            {data.map((order) => (
              <ItemCard key={order.id}>
                <ItemHeader>
                  <ItemTitle>Order #{order.orderId}</ItemTitle>
                </ItemHeader>
                <ItemDetails>
                  <div>Type: {order.orderType}</div>
                  <div>Status: {order.status}</div>
                  <div>Total: ${order.totalAmount}</div>
                  <div>Order Date: {formatDate(order.createdAt)}</div>
                  {order.trackingNumber && (
                    <div>Tracking: {order.trackingNumber}</div>
                  )}
                </ItemDetails>
                <ActionButton>Track Order</ActionButton>
              </ItemCard>
            ))}
          </ItemList>
        );

      case 'view_all_doctors':
        return (
          <ItemList>
            {data.map((doctor) => (
              <ItemCard key={doctor.id}>
                <ItemHeader>
                  <FiUser />
                  <ItemTitle>Dr. {doctor.firstName} {doctor.lastName}</ItemTitle>
                </ItemHeader>
                <ItemDetails>
                  <div>Specialty: {doctor.specialty}</div>
                  <ItemRow>
                    <FiPhone />
                    {doctor.phoneNumber}
                  </ItemRow>
                  <div>Available: {doctor.availableDays}</div>
                  <div>Hours: {doctor.availableTimes}</div>
                </ItemDetails>
                <ActionButton>Book Appointment</ActionButton>
              </ItemCard>
            ))}
          </ItemList>
        );

      default:
        return <EmptyState>Service not implemented yet.</EmptyState>;
    }
  };

  if (!selectedService) return null;

  return (
    <Overlay onClick={handleClose}>
      <Modal onClick={(e) => e.stopPropagation()}>
        <Header>
          <Title>{getServiceTitle()}</Title>
          <CloseButton onClick={handleClose}>
            <FiX size={24} />
          </CloseButton>
        </Header>
        <Content>
          {renderServiceContent()}
        </Content>
      </Modal>
    </Overlay>
  );
};

export default ServiceModal;
