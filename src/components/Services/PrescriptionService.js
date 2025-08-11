import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { formatDate } from '../../utils/helpers';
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

const PrescriptionCard = styled.div`
  background: white;
  border: 1px solid ${props => props.theme.lightGray};
  border-radius: 8px;
  padding: 15px;
  margin-bottom: 15px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
`;

const MedicationName = styled.h4`
  color: ${props => props.theme.primary};
  margin: 0 0 10px 0;
  font-size: 18px;
`;

const PrescriptionInfo = styled.div`
  margin-bottom: 8px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Label = styled.span`
  font-weight: bold;
  color: ${props => props.theme.text};
`;

const Value = styled.span`
  color: ${props => props.theme.secondary};
`;

const StatusBadge = styled.span`
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: bold;
  background: ${props => {
    switch (props.status) {
      case 'ACTIVE': return '#4CAF50';
      case 'EXPIRED': return '#F44336';
      case 'REFILL_REQUESTED': return '#FF9800';
      default: return '#9E9E9E';
    }
  }};
  color: white;
`;

const RefillButton = styled.button`
  background: ${props => props.theme.primary};
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  width: 100%;
  margin-top: 10px;

  &:hover {
    opacity: 0.9;
  }

  &:disabled {
    background: #ccc;
    cursor: not-allowed;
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

const SuccessMessage = styled.div`
  background: #e8f5e8;
  color: #2e7d2e;
  padding: 10px;
  border-radius: 4px;
  margin-bottom: 15px;
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 40px;
  color: #666;
`;

const RemainingPills = styled.div`
  margin-top: 10px;
  padding: 8px;
  background: ${props => {
    if (props.remaining <= 5) return '#ffebee';
    if (props.remaining <= 15) return '#fff3e0';
    return '#e8f5e8';
  }};
  border-radius: 4px;
  border-left: 4px solid ${props => {
    if (props.remaining <= 5) return '#f44336';
    if (props.remaining <= 15) return '#ff9800';
    return '#4caf50';
  }};
`;

const PrescriptionService = ({ patientId, onClose }) => {
  const [prescriptions, setPrescriptions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [refillLoading, setRefillLoading] = useState({});

  useEffect(() => {
    loadPrescriptions();
  }, [patientId]);

  const loadPrescriptions = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await patientService.getPrescriptions(patientId);
      setPrescriptions(data);
    } catch (err) {
      setError('Failed to load prescriptions');
    } finally {
      setLoading(false);
    }
  };

  const handleRefillRequest = async (prescriptionId) => {
    setRefillLoading({ ...refillLoading, [prescriptionId]: true });
    setError('');
    setSuccess('');

    try {
      await patientService.requestRefill(patientId, prescriptionId);
      setSuccess('Refill request submitted successfully! Your pharmacy will be notified.');
      loadPrescriptions(); // Reload to show updated status
    } catch (err) {
      setError('Failed to request refill. Please try again.');
    } finally {
      setRefillLoading({ ...refillLoading, [prescriptionId]: false });
    }
  };

  const canRequestRefill = (prescription) => {
    return prescription.status === 'ACTIVE' && 
           prescription.remainingRefills > 0 &&
           prescription.status !== 'REFILL_REQUESTED';
  };

  const getDaysUntilExpiry = (expiryDate) => {
    const today = new Date();
    const expiry = new Date(expiryDate);
    const diffTime = expiry - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  if (loading) {
    return (
      <ServiceContainer>
        <ServiceHeader>Prescription Refills</ServiceHeader>
        <LoadingSpinner>Loading prescriptions...</LoadingSpinner>
      </ServiceContainer>
    );
  }

  return (
    <ServiceContainer>
      <ServiceHeader>Prescription Refills</ServiceHeader>
      
      {error && <ErrorMessage>{error}</ErrorMessage>}
      {success && <SuccessMessage>{success}</SuccessMessage>}

      {prescriptions.length === 0 ? (
        <EmptyState>
          <h4>No Prescriptions Found</h4>
          <p>You don't have any active prescriptions. Visit your doctor to get new prescriptions.</p>
        </EmptyState>
      ) : (
        prescriptions.map(prescription => {
          const daysUntilExpiry = getDaysUntilExpiry(prescription.expiryDate);
          const isExpiringSoon = daysUntilExpiry <= 30 && daysUntilExpiry > 0;
          const isExpired = daysUntilExpiry <= 0;

          return (
            <PrescriptionCard key={prescription.id}>
              <MedicationName>{prescription.medicationName}</MedicationName>
              
              <PrescriptionInfo>
                <Label>Dosage:</Label>
                <Value>{prescription.dosage}</Value>
              </PrescriptionInfo>
              
              <PrescriptionInfo>
                <Label>Frequency:</Label>
                <Value>{prescription.frequency}</Value>
              </PrescriptionInfo>
              
              <PrescriptionInfo>
                <Label>Prescribed by:</Label>
                <Value>Dr. {prescription.doctorName}</Value>
              </PrescriptionInfo>
              
              <PrescriptionInfo>
                <Label>Prescribed on:</Label>
                <Value>{formatDate(prescription.prescribedDate)}</Value>
              </PrescriptionInfo>
              
              <PrescriptionInfo>
                <Label>Expires on:</Label>
                <Value>
                  {formatDate(prescription.expiryDate)}
                  {isExpiringSoon && !isExpired && (
                    <span style={{ color: '#ff9800', marginLeft: '10px' }}>
                      (Expires in {daysUntilExpiry} days)
                    </span>
                  )}
                  {isExpired && (
                    <span style={{ color: '#f44336', marginLeft: '10px' }}>
                      (Expired)
                    </span>
                  )}
                </Value>
              </PrescriptionInfo>
              
              <PrescriptionInfo>
                <Label>Remaining Refills:</Label>
                <Value>{prescription.remainingRefills}</Value>
              </PrescriptionInfo>
              
              <PrescriptionInfo>
                <Label>Status:</Label>
                <StatusBadge status={prescription.status}>
                  {prescription.status.replace('_', ' ')}
                </StatusBadge>
              </PrescriptionInfo>

              {prescription.remainingPills !== undefined && (
                <RemainingPills remaining={prescription.remainingPills}>
                  <Label>Pills Remaining:</Label>
                  <Value style={{ marginLeft: '10px' }}>
                    {prescription.remainingPills}
                    {prescription.remainingPills <= 5 && (
                      <span style={{ color: '#f44336', marginLeft: '5px' }}>
                        (Running low!)
                      </span>
                    )}
                  </Value>
                </RemainingPills>
              )}

              {prescription.instructions && (
                <div style={{ 
                  marginTop: '10px', 
                  padding: '8px', 
                  background: '#f5f5f5', 
                  borderRadius: '4px',
                  fontSize: '14px'
                }}>
                  <Label>Instructions:</Label>
                  <div style={{ marginTop: '5px' }}>{prescription.instructions}</div>
                </div>
              )}

              {canRequestRefill(prescription) && (
                <RefillButton
                  onClick={() => handleRefillRequest(prescription.id)}
                  disabled={refillLoading[prescription.id]}
                >
                  {refillLoading[prescription.id] ? 'Requesting...' : 'Request Refill'}
                </RefillButton>
              )}

              {prescription.status === 'REFILL_REQUESTED' && (
                <div style={{ 
                  marginTop: '10px', 
                  padding: '8px', 
                  background: '#fff3e0', 
                  color: '#e65100',
                  borderRadius: '4px',
                  fontSize: '14px',
                  textAlign: 'center'
                }}>
                  Refill request pending. Your pharmacy will contact you soon.
                </div>
              )}

              {isExpired && (
                <div style={{ 
                  marginTop: '10px', 
                  padding: '8px', 
                  background: '#ffebee', 
                  color: '#c62828',
                  borderRadius: '4px',
                  fontSize: '14px',
                  textAlign: 'center'
                }}>
                  This prescription has expired. Please consult your doctor for a new prescription.
                </div>
              )}
            </PrescriptionCard>
          );
        })
      )}
    </ServiceContainer>
  );
};

export default PrescriptionService;
