import React, { useEffect, useRef } from 'react';
import styled from 'styled-components';
import { format } from 'date-fns';
import { useChat } from '../../contexts/ChatContext';

const Container = styled.div`
  flex: 1;
  padding: ${props => props.theme.spacing.lg};
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.spacing.md};
  
  &::-webkit-scrollbar {
    width: 6px;
  }
  
  &::-webkit-scrollbar-track {
    background: transparent;
  }
  
  &::-webkit-scrollbar-thumb {
    background: ${props => props.theme.colors.textSecondary};
    border-radius: 3px;
  }
`;

const MessageBubble = styled.div`
  max-width: 80%;
  padding: ${props => props.theme.spacing.sm} ${props => props.theme.spacing.md};
  border-radius: ${props => props.theme.borderRadius.lg};
  position: relative;
  align-self: ${props => props.sent ? 'flex-end' : 'flex-start'};
  background: ${props => props.sent ? props.theme.colors.sentMessage : props.theme.colors.receivedMessage};
  color: ${props => props.theme.colors.text};
  box-shadow: ${props => props.theme.shadows.sm};
  word-wrap: break-word;
  white-space: pre-wrap;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    ${props => props.sent ? 'right: -8px' : 'left: -8px'};
    width: 0;
    height: 0;
    border: 8px solid transparent;
    border-top-color: ${props => props.sent ? props.theme.colors.sentMessage : props.theme.colors.receivedMessage};
    ${props => props.sent ? 'border-right: none' : 'border-left: none'};
    ${props => props.sent ? 'border-left-color: transparent' : 'border-right-color: transparent'};
  }
`;

const MessageContent = styled.div`
  font-size: ${props => props.theme.typography.fontSize.base};
  line-height: ${props => props.theme.typography.lineHeight.normal};
  margin-bottom: ${props => props.theme.spacing.xs};
`;

const MessageTime = styled.div`
  font-size: ${props => props.theme.typography.fontSize.xs};
  color: ${props => props.theme.colors.textSecondary};
  text-align: right;
`;

const TypingIndicator = styled.div`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing.sm};
  padding: ${props => props.theme.spacing.md};
  background: ${props => props.theme.colors.receivedMessage};
  border-radius: ${props => props.theme.borderRadius.lg};
  max-width: 80px;
  align-self: flex-start;
  box-shadow: ${props => props.theme.shadows.sm};
`;

const TypingDots = styled.div`
  display: flex;
  gap: ${props => props.theme.spacing.xs};
  
  .dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: ${props => props.theme.colors.textSecondary};
    animation: typing 1.4s infinite ease-in-out;
    
    &:nth-child(1) { animation-delay: -0.32s; }
    &:nth-child(2) { animation-delay: -0.16s; }
  }
  
  @keyframes typing {
    0%, 80%, 100% {
      transform: scale(0.8);
      opacity: 0.5;
    }
    40% {
      transform: scale(1);
      opacity: 1;
    }
  }
`;

const DateSeparator = styled.div`
  text-align: center;
  font-size: ${props => props.theme.typography.fontSize.xs};
  color: ${props => props.theme.colors.textSecondary};
  margin: ${props => props.theme.spacing.md} 0;
  position: relative;
  
  &::before,
  &::after {
    content: '';
    position: absolute;
    top: 50%;
    width: 30%;
    height: 1px;
    background: ${props => props.theme.colors.border};
  }
  
  &::before { left: 0; }
  &::after { right: 0; }
`;

const MessageList = React.forwardRef((props, ref) => {
  const { messages, isTyping } = useChat();
  const containerRef = useRef(null);

  const scrollToBottom = () => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const formatMessageTime = (timestamp) => {
    return format(new Date(timestamp), 'HH:mm');
  };

  const shouldShowDateSeparator = (currentMessage, previousMessage) => {
    if (!previousMessage) return true;
    
    const currentDate = format(new Date(currentMessage.timestamp), 'yyyy-MM-dd');
    const previousDate = format(new Date(previousMessage.timestamp), 'yyyy-MM-dd');
    
    return currentDate !== previousDate;
  };

  return (
    <Container ref={containerRef}>
      {messages.map((message, index) => (
        <React.Fragment key={message.id}>
          {shouldShowDateSeparator(message, messages[index - 1]) && (
            <DateSeparator>
              {format(new Date(message.timestamp), 'MMMM d, yyyy')}
            </DateSeparator>
          )}
          
          <MessageBubble sent={message.type === 'sent'}>
            <MessageContent>{message.content}</MessageContent>
            <MessageTime>{formatMessageTime(message.timestamp)}</MessageTime>
          </MessageBubble>
        </React.Fragment>
      ))}
      
      {isTyping && (
        <TypingIndicator>
          <TypingDots>
            <div className="dot"></div>
            <div className="dot"></div>
            <div className="dot"></div>
          </TypingDots>
        </TypingIndicator>
      )}
      
      <div ref={ref} />
    </Container>
  );
});

MessageList.displayName = 'MessageList';

export default MessageList;
