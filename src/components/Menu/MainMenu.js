import React from 'react';
import styled from 'styled-components';
import { 
  FiCalendar,
  FiPackage, 
  FiTruck, 
  FiUser, 
  FiInfo, 
  FiMessageSquare, 
  FiGlobe 
} from 'react-icons/fi';

const Container = styled.div`
  padding: ${props => props.theme.spacing.lg};
  background: white;
`;

const MenuGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: ${props => props.theme.spacing.md};
  margin-bottom: ${props => props.theme.spacing.lg};
`;

const MenuItem = styled.button`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: ${props => props.theme.spacing.lg};
  background: ${props => props.theme.colors.background};
  border: 1px solid ${props => props.theme.colors.border};
  border-radius: ${props => props.theme.borderRadius.lg};
  cursor: pointer;
  transition: all ${props => props.theme.transitions.fast};
  text-align: center;
  gap: ${props => props.theme.spacing.sm};
  
  &:hover {
    background: ${props => props.theme.colors.primary};
    color: white;
    border-color: ${props => props.theme.colors.primary};
    transform: translateY(-2px);
    box-shadow: ${props => props.theme.shadows.md};
  }
`;

const IconWrapper = styled.div`
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${props => props.theme.colors.primary}20;
  border-radius: ${props => props.theme.borderRadius.lg};
  color: ${props => props.theme.colors.primary};
  transition: all ${props => props.theme.transitions.fast};
  
  ${MenuItem}:hover & {
    background: white;
    color: ${props => props.theme.colors.primary};
  }
`;

const MenuLabel = styled.span`
  font-size: ${props => props.theme.typography.fontSize.sm};
  font-weight: ${props => props.theme.typography.fontWeight.medium};
  color: ${props => props.theme.colors.text};
  
  ${MenuItem}:hover & {
    color: white;
  }
`;

const MenuNumber = styled.span`
  font-size: ${props => props.theme.typography.fontSize.xs};
  color: ${props => props.theme.colors.textSecondary};
  
  ${MenuItem}:hover & {
    color: white;
  }
`;

const MainMenu = ({ onMenuSelect }) => {
  const menuItems = [
    {
      id: 1,
      label: 'Book Appointment',
      icon: FiCalendar,
      value: '1'
    },
    {
      id: 2,
      label: 'Prescription Refill',
      icon: FiPackage,
      value: '2'
    },
    {
      id: 3,
      label: 'Order Status',
      icon: FiPackage,
      value: '3'
    },
    {
      id: 4,
      label: 'Track Delivery',
      icon: FiTruck,
      value: '4'
    },
    {
      id: 5,
      label: 'Doctor Details',
      icon: FiUser,
      value: '5'
    },
    {
      id: 6,
      label: 'General Info',
      icon: FiInfo,
      value: '6'
    },
    {
      id: 7,
      label: 'Speak to Rep',
      icon: FiMessageSquare,
      value: '7'
    },
    {
      id: 8,
      label: 'Language',
      icon: FiGlobe,
      value: '8'
    }
  ];

  return (
    <Container>
      <MenuGrid>
        {menuItems.map((item) => {
          const IconComponent = item.icon;
          return (
            <MenuItem 
              key={item.id} 
              onClick={() => onMenuSelect(item.value)}
            >
              <IconWrapper>
                <IconComponent size={24} />
              </IconWrapper>
              <MenuLabel>{item.label}</MenuLabel>
              <MenuNumber>Reply with {item.value}</MenuNumber>
            </MenuItem>
          );
        })}
      </MenuGrid>
    </Container>
  );
};

export default MainMenu;
