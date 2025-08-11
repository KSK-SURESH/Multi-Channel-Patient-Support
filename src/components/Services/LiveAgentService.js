import React, { useState } from 'react';
import styled from 'styled-components';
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

const LiveAgentInfo = styled.div`
  background: #e8f5e8;
  border: 1px solid #4caf50;
  border-radius: 8px;
  padding: 15px;
  margin-bottom: 20px;
  text-align: center;
`;

const StatusIndicator = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 10px;
`;

const StatusDot = styled.div`
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: ${props => props.online ? '#4caf50' : '#f44336'};
  margin-right: 8px;
  animation: ${props => props.online ? 'pulse 2s infinite' : 'none'};

  @keyframes pulse {
    0% {
      box-shadow: 0 0 0 0 rgba(76, 175, 80, 0.7);
    }
    70% {
      box-shadow: 0 0 0 10px rgba(76, 175, 80, 0);
    }
    100% {
      box-shadow: 0 0 0 0 rgba(76, 175, 80, 0);
    }
  }
`;

const StatusText = styled.span`
  font-weight: bold;
  color: ${props => props.online ? '#2e7d2e' : '#c62828'};
`;

const CallbackForm = styled.div`
  background: white;
  border: 1px solid ${props => props.theme.lightGray};
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 20px;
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

const FormTextarea = styled.textarea`
  width: 100%;
  padding: 10px;
  border: 1px solid ${props => props.theme.lightGray};
  border-radius: 4px;
  font-size: 16px;
  resize: vertical;
  min-height: 80px;

  &:focus {
    outline: none;
    border-color: ${props => props.theme.primary};
  }
`;

const SubmitButton = styled.button`
  background: ${props => props.theme.primary};
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 16px;
  width: 100%;

  &:hover {
    opacity: 0.9;
  }

  &:disabled {
    background: #ccc;
    cursor: not-allowed;
  }
`;

const ContactOptions = styled.div`
  background: white;
  border: 1px solid ${props => props.theme.lightGray};
  border-radius: 8px;
  padding: 20px;
`;

const ContactOption = styled.div`
  display: flex;
  align-items: center;
  padding: 15px;
  border: 1px solid ${props => props.theme.lightGray};
  border-radius: 8px;
  margin-bottom: 15px;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: #f5f5f5;
    transform: translateY(-2px);
  }

  &:last-child {
    margin-bottom: 0;
  }
`;

const ContactIcon = styled.div`
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: ${props => props.theme.primary};
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  margin-right: 15px;
`;

const ContactInfo = styled.div`
  flex: 1;
`;

const ContactTitle = styled.h4`
  margin: 0 0 5px 0;
  color: ${props => props.theme.text};
`;

const ContactDescription = styled.div`
  color: ${props => props.theme.secondary};
  font-size: 14px;
`;

const ContactAvailability = styled.div`
  font-size: 12px;
  color: #4caf50;
  font-weight: bold;
  margin-top: 5px;
`;

const SuccessMessage = styled.div`
  background: #e8f5e8;
  color: #2e7d2e;
  padding: 15px;
  border-radius: 4px;
  margin-bottom: 20px;
  text-align: center;
`;

const ErrorMessage = styled.div`
  background: #ffebee;
  color: #c62828;
  padding: 15px;
  border-radius: 4px;
  margin-bottom: 20px;
  text-align: center;
`;

const LiveAgentService = ({ patientId, onClose }) => {
  const [agentsOnline, setAgentsOnline] = useState(true);
  const [showCallbackForm, setShowCallbackForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [callbackData, setCallbackData] = useState({
    preferredTime: '',
    urgency: 'LOW',
    topic: '',
    message: '',
    phoneNumber: ''
  });

  const handleCallbackRequest = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      await patientService.requestCallback(patientId);
      setSuccess('Callback request submitted successfully! An agent will contact you within the specified timeframe.');
      setCallbackData({
        preferredTime: '',
        urgency: 'LOW',
        topic: '',
        message: '',
        phoneNumber: ''
      });
      setShowCallbackForm(false);
    } catch (err) {
      setError('Failed to submit callback request. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const urgencyOptions = [
    { value: 'LOW', label: 'Low Priority (24-48 hours)', color: '#4caf50' },
    { value: 'MEDIUM', label: 'Medium Priority (4-8 hours)', color: '#ff9800' },
    { value: 'HIGH', label: 'High Priority (1-2 hours)', color: '#f44336' },
    { value: 'URGENT', label: 'Urgent (Within 30 minutes)', color: '#d32f2f' }
  ];

  const contactOptions = [
    {
      icon: '💬',
      title: 'Live Chat',
      description: 'Connect with an agent immediately',
      availability: agentsOnline ? 'Available Now' : 'Currently Offline',
      action: () => {
        if (agentsOnline) {
          // In a real app, this would open a live chat window
          alert('Connecting you to a live agent...');
        } else {
          setShowCallbackForm(true);
        }
      }
    },
    {
      icon: '📞',
      title: 'Phone Support',
      description: 'Speak directly with our support team',
      availability: 'Available 24/7',
      action: () => {
        window.open('tel:+15551234567');
      }
    },
    {
      icon: '📧',
      title: 'Email Support',
      description: 'Send us a detailed message',
      availability: 'Response within 24 hours',
      action: () => {
        window.open('mailto:support@smarthealthcare.com');
      }
    },
    {
      icon: '📋',
      title: 'Request Callback',
      description: 'Schedule a convenient time for us to call you',
      availability: 'Available',
      action: () => {
        setShowCallbackForm(true);
      }
    }
  ];

  return (
    <ServiceContainer>
      <ServiceHeader>Live Agent Support</ServiceHeader>

      {success && <SuccessMessage>{success}</SuccessMessage>}
      {error && <ErrorMessage>{error}</ErrorMessage>}

      <LiveAgentInfo>
        <StatusIndicator>
          <StatusDot online={agentsOnline} />
          <StatusText online={agentsOnline}>
            {agentsOnline ? 'Agents Available' : 'All Agents Busy'}
          </StatusText>
        </StatusIndicator>
        <div style={{ color: '#2e7d2e' }}>
          {agentsOnline 
            ? 'Our support agents are ready to help you right now!'
            : 'All agents are currently busy. Please request a callback or try again later.'
          }
        </div>
      </LiveAgentInfo>

      {showCallbackForm ? (
        <CallbackForm>
          <h4 style={{ marginTop: 0, color: '#333' }}>Request Callback</h4>
          <form onSubmit={handleCallbackRequest}>
            <FormGroup>
              <FormLabel>Phone Number</FormLabel>
              <FormInput
                type="tel"
                value={callbackData.phoneNumber}
                onChange={(e) => setCallbackData({...callbackData, phoneNumber: e.target.value})}
                placeholder="Enter your phone number"
                required
              />
            </FormGroup>

            <FormGroup>
              <FormLabel>Preferred Time</FormLabel>
              <FormSelect
                value={callbackData.preferredTime}
                onChange={(e) => setCallbackData({...callbackData, preferredTime: e.target.value})}
                required
              >
                <option value="">Select preferred time...</option>
                <option value="ASAP">As soon as possible</option>
                <option value="MORNING">Morning (8 AM - 12 PM)</option>
                <option value="AFTERNOON">Afternoon (12 PM - 5 PM)</option>
                <option value="EVENING">Evening (5 PM - 8 PM)</option>
              </FormSelect>
            </FormGroup>

            <FormGroup>
              <FormLabel>Urgency Level</FormLabel>
              <FormSelect
                value={callbackData.urgency}
                onChange={(e) => setCallbackData({...callbackData, urgency: e.target.value})}
                required
              >
                {urgencyOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </FormSelect>
            </FormGroup>

            <FormGroup>
              <FormLabel>Topic</FormLabel>
              <FormInput
                type="text"
                value={callbackData.topic}
                onChange={(e) => setCallbackData({...callbackData, topic: e.target.value})}
                placeholder="Brief topic or reason for callback"
                required
              />
            </FormGroup>

            <FormGroup>
              <FormLabel>Message (Optional)</FormLabel>
              <FormTextarea
                value={callbackData.message}
                onChange={(e) => setCallbackData({...callbackData, message: e.target.value})}
                placeholder="Provide additional details about your request..."
              />
            </FormGroup>

            <div style={{ display: 'flex', gap: '10px' }}>
              <SubmitButton type="submit" disabled={loading}>
                {loading ? 'Submitting...' : 'Request Callback'}
              </SubmitButton>
              <SubmitButton 
                type="button" 
                onClick={() => setShowCallbackForm(false)}
                style={{ background: '#666' }}
              >
                Cancel
              </SubmitButton>
            </div>
          </form>
        </CallbackForm>
      ) : (
        <ContactOptions>
          <h4 style={{ marginTop: 0, marginBottom: '20px', color: '#333' }}>
            How would you like to get help?
          </h4>
          {contactOptions.map((option, index) => (
            <ContactOption key={index} onClick={option.action}>
              <ContactIcon>{option.icon}</ContactIcon>
              <ContactInfo>
                <ContactTitle>{option.title}</ContactTitle>
                <ContactDescription>{option.description}</ContactDescription>
                <ContactAvailability>{option.availability}</ContactAvailability>
              </ContactInfo>
            </ContactOption>
          ))}
        </ContactOptions>
      )}
    </ServiceContainer>
  );
};

export default LiveAgentService;
