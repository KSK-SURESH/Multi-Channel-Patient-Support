import React from 'react';
import styled from 'styled-components';
import { FiClock, FiUser, FiMessageCircle, FiAlertCircle } from 'react-icons/fi';

const StatsContainer = styled.div`
  padding: 20px;
  border-bottom: 1px solid #e1e8ed;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 15px;
`;

const StatCard = styled.div`
  background: ${props => props.bgColor || '#f8fafc'};
  padding: 15px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  gap: 10px;
`;

const StatIcon = styled.div`
  color: ${props => props.color || '#6b7280'};
  font-size: 18px;
`;

const StatContent = styled.div`
  flex: 1;
`;

const StatNumber = styled.div`
  font-size: 18px;
  font-weight: 600;
  color: #1a1a1a;
`;

const StatLabel = styled.div`
  font-size: 12px;
  color: #6b7280;
  margin-top: 2px;
`;

const TicketStats = ({ tickets }) => {
  const stats = {
    total: tickets.length,
    open: tickets.filter(t => t.status === 'open').length,
    inProgress: tickets.filter(t => t.status === 'in-progress').length,
    closed: tickets.filter(t => t.status === 'closed').length
  };

  return (
    <StatsContainer>
      <StatsGrid>
        <StatCard bgColor="#fef3c7">
          <StatIcon color="#d97706">
            <FiClock />
          </StatIcon>
          <StatContent>
            <StatNumber>{stats.open}</StatNumber>
            <StatLabel>Open</StatLabel>
          </StatContent>
        </StatCard>

        <StatCard bgColor="#dbeafe">
          <StatIcon color="#2563eb">
            <FiUser />
          </StatIcon>
          <StatContent>
            <StatNumber>{stats.inProgress}</StatNumber>
            <StatLabel>In Progress</StatLabel>
          </StatContent>
        </StatCard>

        <StatCard bgColor="#dcfce7">
          <StatIcon color="#16a34a">
            <FiMessageCircle />
          </StatIcon>
          <StatContent>
            <StatNumber>{stats.closed}</StatNumber>
            <StatLabel>Closed</StatLabel>
          </StatContent>
        </StatCard>

        <StatCard bgColor="#f3e8ff">
          <StatIcon color="#9333ea">
            <FiAlertCircle />
          </StatIcon>
          <StatContent>
            <StatNumber>{stats.total}</StatNumber>
            <StatLabel>Total</StatLabel>
          </StatContent>
        </StatCard>
      </StatsGrid>
    </StatsContainer>
  );
};

export default TicketStats;
