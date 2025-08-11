import React from 'react';
import styled from 'styled-components';
import { FiX } from 'react-icons/fi';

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
  padding: 20px;
`;

const Modal = styled.div`
  background: white;
  border-radius: 12px;
  width: 100%;
  max-width: 600px;
  max-height: 90vh;
  overflow: hidden;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
  display: flex;
  flex-direction: column;
`;

const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px;
  border-bottom: 1px solid #e5e7eb;
  background: #f9fafb;
`;

const Title = styled.h2`
  font-size: 20px;
  font-weight: 600;
  color: #111827;
  margin: 0;
`;

const CloseButton = styled.button`
  background: none;
  border: none;
  color: #6b7280;
  cursor: pointer;
  padding: 4px;
  border-radius: 4px;
  transition: all 0.2s ease;

  &:hover {
    color: #374151;
    background: #f3f4f6;
  }
`;

const Content = styled.div`
  flex: 1;
  overflow-y: auto;
  background: #f9fafb;
`;

const ServiceModal = ({ selectedService, onClose }) => {
  const getServiceTitle = () => {
    const titles = {
      view_appointments: 'My Appointments',
      book_appointment: 'Book Appointment',
      view_prescriptions: 'My Prescriptions',
      request_refill: 'Prescription Refills',
      recent_orders: 'Order Tracking',
      track_order: 'Track Order',
      view_all_doctors: 'Doctor Directory',
      doctor_details: 'Doctor Details',
      general_info: 'General Information',
      hospital_info: 'Hospital Information',
      live_agent: 'Live Support',
      callback_request: 'Request Callback',
      language_selection: 'Language Settings'
    };
    return titles[selectedService] || 'Service Details';
  };

  const renderServiceContent = () => {
    switch (selectedService) {
      case 'view_appointments':
      case 'book_appointment':
        return <AppointmentService onClose={onClose} />;
      
      case 'view_prescriptions':
      case 'request_refill':
        return <PrescriptionService onClose={onClose} />;
      
      case 'recent_orders':
      case 'track_order':
        return <OrderTrackingService onClose={onClose} />;
      
      case 'view_all_doctors':
      case 'doctor_details':
        return <DoctorDetailsService onClose={onClose} />;
      
      case 'general_info':
      case 'hospital_info':
        return <GeneralInfoService onClose={onClose} />;
      
      case 'live_agent':
      case 'callback_request':
        return <LiveAgentService onClose={onClose} />;
      
      case 'language_selection':
        return <LanguageSelectionService onClose={onClose} />;
      
      default:
        return (
          <div style={{ padding: '20px', textAlign: 'center' }}>
            <p>Service not implemented yet.</p>
            <p>Selected service: {selectedService}</p>
          </div>
        );
    }
  };

  if (!selectedService) return null;

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <Overlay onClick={handleOverlayClick}>
      <Modal>
        <Header>
          <Title>{getServiceTitle()}</Title>
          <CloseButton onClick={onClose}>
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
