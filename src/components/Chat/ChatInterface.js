import React, { useEffect, useRef } from 'react';
import styled from 'styled-components';
import ChatHeader from './ChatHeader';
import MessageList from './MessageList';
import MessageInput from './MessageInput';
import ServiceModal from './ServiceModal';
import { useChat } from '../../contexts/ChatContext';

const Container = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  background: ${props => props.theme.colors.chatBackground};
`;

const ChatInterface = () => {
  const { selectedService } = useChat();
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, []);

  return (
    <Container>
      <ChatHeader />
      <MessageList ref={messagesEndRef} />
      <MessageInput />
      {selectedService && <ServiceModal />}
    </Container>
  );
};

export default ChatInterface;
