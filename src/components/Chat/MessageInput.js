import React, { useState, useRef } from 'react';
import styled from 'styled-components';
import { FiSend, FiMic, FiPlus } from 'react-icons/fi';
import { useChat } from '../../contexts/ChatContext';

const Container = styled.div`
  padding: ${props => props.theme.spacing.md} ${props => props.theme.spacing.lg};
  background: white;
  border-top: 1px solid ${props => props.theme.colors.border};
`;

const InputWrapper = styled.div`
  display: flex;
  align-items: flex-end;
  gap: ${props => props.theme.spacing.sm};
  background: ${props => props.theme.colors.background};
  border-radius: ${props => props.theme.borderRadius.xl};
  padding: ${props => props.theme.spacing.sm};
`;

const AttachButton = styled.button`
  background: none;
  border: none;
  color: ${props => props.theme.colors.textSecondary};
  cursor: pointer;
  padding: ${props => props.theme.spacing.sm};
  border-radius: 50%;
  transition: background-color ${props => props.theme.transitions.fast};
  
  &:hover {
    background: ${props => props.theme.colors.border};
  }
`;

const InputContainer = styled.div`
  flex: 1;
  position: relative;
`;

const TextInput = styled.textarea`
  width: 100%;
  border: none;
  outline: none;
  background: transparent;
  font-size: ${props => props.theme.typography.fontSize.base};
  font-family: ${props => props.theme.typography.fontFamily};
  color: ${props => props.theme.colors.text};
  padding: ${props => props.theme.spacing.sm} ${props => props.theme.spacing.md};
  resize: none;
  max-height: 120px;
  min-height: 40px;
  line-height: 1.4;
  
  &::placeholder {
    color: ${props => props.theme.colors.textSecondary};
  }
  
  &::-webkit-scrollbar {
    width: 4px;
  }
  
  &::-webkit-scrollbar-track {
    background: transparent;
  }
  
  &::-webkit-scrollbar-thumb {
    background: ${props => props.theme.colors.textSecondary};
    border-radius: 2px;
  }
`;

const SendButton = styled.button`
  background: ${props => props.disabled ? props.theme.colors.textSecondary : props.theme.colors.primary};
  border: none;
  color: white;
  cursor: ${props => props.disabled ? 'not-allowed' : 'pointer'};
  padding: ${props => props.theme.spacing.sm};
  border-radius: 50%;
  transition: all ${props => props.theme.transitions.fast};
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 40px;
  min-height: 40px;
  
  &:hover:not(:disabled) {
    background: ${props => props.theme.colors.primaryDark};
    transform: scale(1.05);
  }
  
  &:active:not(:disabled) {
    transform: scale(0.95);
  }
`;

const MicButton = styled.button`
  background: ${props => props.theme.colors.secondary};
  border: none;
  color: white;
  cursor: pointer;
  padding: ${props => props.theme.spacing.sm};
  border-radius: 50%;
  transition: all ${props => props.theme.transitions.fast};
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 40px;
  min-height: 40px;
  
  &:hover {
    background: ${props => props.theme.colors.secondary}dd;
    transform: scale(1.05);
  }
  
  &:active {
    transform: scale(0.95);
  }
`;

const QuickReplies = styled.div`
  display: flex;
  gap: ${props => props.theme.spacing.sm};
  margin-top: ${props => props.theme.spacing.md};
  flex-wrap: wrap;
  justify-content: flex-start;
`;

const QuickReply = styled.button`
  background: #f8f9fa;
  border: 1px solid #dee2e6;
  color: #495057;
  padding: ${props => props.theme.spacing.xs};
  border-radius: ${props => props.theme.borderRadius.md};
  font-size: ${props => props.theme.typography.fontSize.sm};
  font-weight: 600;
  cursor: pointer;
  transition: all ${props => props.theme.transitions.fast};
  min-width: 35px;
  min-height: 35px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
  
  &:hover {
    background: #28a745;
    color: white;
    border-color: #28a745;
    transform: translateY(-1px);
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  }
  
  &:active {
    transform: translateY(0);
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
  }
  
  @media (max-width: 768px) {
    min-width: 32px;
    min-height: 32px;
    font-size: ${props => props.theme.typography.fontSize.xs};
  }
`;

const MessageInput = () => {
  const [message, setMessage] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const textareaRef = useRef(null);
  const { sendMessage, currentMenu, showQuickReplies, sessionData, prescriptionRefill } = useChat();

  const quickReplies = {
    welcome: ['1', '2'],
    phone_input: [], // No quick replies for phone input as it requires typing
    phone_not_found: ['1', '2', '3'],
    new_patient: ['1', '2', '3', '4'],
    callback_request: [], // No quick replies for callback details
    location_info: [], // Allow typing for questions
    general_info_new: [], // Allow typing for questions
    contact_support: [], // Allow typing for questions
    patient_type: ['1', '2'],
    main: ['1', '2', '3', '4', '5', '6', '7'],
    appointment: ['1', '2', '3', '4', '5'],
    appointment_doctor_selection: ['1', '2', '3'],
    appointment_datetime_selection: sessionData?.dateTimeOptions ? 
      Array.from({ length: sessionData.dateTimeOptions.length }, (_, i) => (i + 1).toString()) : [],
    appointment_confirmation: ['1', '2'],
    appointment_acknowledgment: [], // No quick replies, just text input for "main"
    prescription: ['1', '2', '3', '4'],
    prescription_otp_verification: [], // No quick replies for OTP input
    prescription_selection: (() => {
      if (prescriptionRefill?.patientData) {
        const activePrescriptions = prescriptionRefill.patientData.prescriptions?.filter(rx => rx.status === 'active') || [];
        return Array.from({ length: activePrescriptions.length }, (_, i) => (i + 1).toString());
      }
      return [];
    })(),
    prescription_confirmation: ['1', '2'],
    order_status: ['1', '2', '3'],
    prescription_orders: [], // Dynamic based on available orders
    delivery_tracking: ['1', '2', '3'],
    prescription_tracking: [], // Dynamic based on available deliveries
    doctor_details: ['1', '2', '3', '4'],
    doctor_list: ['1', '2', '3', '4'],
    general_info: ['1', '2', '3', '4', '5'],
    language: ['1', '2', '3', '4']
  };

  const handleInputChange = (e) => {
    setMessage(e.target.value);
    
    // Auto-resize textarea
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleSendMessage = () => {
    if (message.trim()) {
      sendMessage(message.trim());
      setMessage('');
      
      // Reset textarea height
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const getButtonLabel = (reply, menu) => {
    // Just return the number without any descriptive text
    return reply;
  };

  const handleMicClick = () => {
    // Voice recording functionality would be implemented here
    setIsRecording(!isRecording);
  };

  const handleQuickReply = (reply) => {
    sendMessage(reply);
  };

  const currentQuickReplies = quickReplies[currentMenu] || [];

  return (
    <Container>
      <InputWrapper>
        <AttachButton>
          <FiPlus size={20} />
        </AttachButton>
        
        <InputContainer>
          <TextInput
            ref={textareaRef}
            value={message}
            onChange={handleInputChange}
            onKeyPress={handleKeyPress}
            placeholder="Type a message..."
            rows={1}
          />
        </InputContainer>
        
        {message.trim() ? (
          <SendButton onClick={handleSendMessage}>
            <FiSend size={18} />
          </SendButton>
        ) : (
          <MicButton 
            onClick={handleMicClick}
            style={{ 
              background: isRecording ? '#ff4444' : undefined,
              animation: isRecording ? 'pulse 1s infinite' : 'none'
            }}
          >
            <FiMic size={18} />
          </MicButton>
        )}
      </InputWrapper>
      
      {showQuickReplies && currentQuickReplies.length > 0 && (
        <QuickReplies>
          {currentQuickReplies.map((reply) => (
            <QuickReply 
              key={reply} 
              onClick={() => handleQuickReply(reply)}
            >
              {getButtonLabel(reply, currentMenu)}
            </QuickReply>
          ))}
        </QuickReplies>
      )}
    </Container>
  );
};

export default MessageInput;
