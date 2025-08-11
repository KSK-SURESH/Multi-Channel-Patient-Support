import React from 'react';
import styled from 'styled-components';
import { FiUser } from 'react-icons/fi';

const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: ${props => props.theme.spacing.md} ${props => props.theme.spacing.lg};
  background: ${props => props.theme.colors.primary};
  color: white;
  box-shadow: ${props => props.theme.shadows.sm};
`;

const LeftSection = styled.div`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing.md};
`;

const Avatar = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: ${props => props.theme.colors.primaryDark};
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: ${props => props.theme.typography.fontWeight.bold};
  font-size: ${props => props.theme.typography.fontSize.lg};
`;

const UserInfo = styled.div`
  display: flex;
  flex-direction: column;
`;

const UserName = styled.div`
  font-weight: ${props => props.theme.typography.fontWeight.semibold};
  font-size: ${props => props.theme.typography.fontSize.base};
`;

const Status = styled.div`
  font-size: ${props => props.theme.typography.fontSize.xs};
  opacity: 0.8;
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing.xs};
`;

const OnlineIndicator = styled.div`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: ${props => props.theme.colors.online};
`;

const RightSection = styled.div`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing.sm};
`;

const IconButton = styled.button`
  background: none;
  border: none;
  color: white;
  cursor: pointer;
  padding: ${props => props.theme.spacing.sm};
  border-radius: ${props => props.theme.borderRadius.md};
  transition: background-color ${props => props.theme.transitions.fast};
  
  &:hover {
    background: rgba(255, 255, 255, 0.1);
  }
`;

const ChatHeader = () => {
  const getInitials = (firstName, lastName) => {
    return `${firstName?.charAt(0) || ''}${lastName?.charAt(0) || ''}`.toUpperCase();
  };

  return (
    <Header>
      <LeftSection>
        <Avatar>
          {getInitials('John', 'Doe')}
        </Avatar>
        <UserInfo>
          <UserName>
            Smart Patient Support
          </UserName>
          <Status>
            <OnlineIndicator />
            Online
          </Status>
        </UserInfo>
      </LeftSection>
      
      <RightSection>
        {/* Removed logout button and dropdown menu */}
      </RightSection>
    </Header>
  );
};

export default ChatHeader;
