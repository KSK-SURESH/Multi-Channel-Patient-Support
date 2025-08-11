import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import TicketList from './TicketList';
import TicketDetails from './TicketDetails';
import TicketStats from './TicketStats';
import { useTicket } from '../../contexts/TicketContext';

const DashboardContainer = styled.div`
  display: flex;
  height: 100vh;
  background-color: #f5f7fa;
`;

const Sidebar = styled.div`
  width: 300px;
  background: white;
  border-right: 1px solid #e1e8ed;
  display: flex;
  flex-direction: column;
`;

const MainContent = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
`;

const Header = styled.div`
  background: white;
  padding: 20px 30px;
  border-bottom: 1px solid #e1e8ed;
  display: flex;
  justify-content: between;
  align-items: center;
`;

const Title = styled.h1`
  color: #1a1a1a;
  margin: 0;
  font-size: 24px;
  font-weight: 600;
`;

const StatusBadge = styled.div`
  background: ${props => props.online ? '#10B981' : '#EF4444'};
  color: white;
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 500;
`;

const ContentArea = styled.div`
  display: flex;
  flex: 1;
  overflow: hidden;
`;

const DetailsPanel = styled.div`
  flex: 1;
  background: white;
  margin: 20px;
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
`;

const AgentDashboard = () => {
  const { tickets, selectedTicket, setSelectedTicket, updateTicketStatus, isConnected } = useTicket();
  const [filter, setFilter] = useState('all');

  const filteredTickets = tickets.filter(ticket => {
    if (filter === 'all') return true;
    return ticket.status === filter;
  });

  return (
    <DashboardContainer>
      <Sidebar>
        <Header style={{ padding: '20px' }}>
          <div>
            <Title style={{ fontSize: '18px' }}>Agent Portal</Title>
            <StatusBadge online={isConnected}>
              {isConnected ? 'Online' : 'Offline'}
            </StatusBadge>
          </div>
        </Header>
        <TicketStats tickets={tickets} />
        <TicketList 
          tickets={filteredTickets}
          selectedTicket={selectedTicket}
          onSelectTicket={setSelectedTicket}
          filter={filter}
          onFilterChange={setFilter}
        />
      </Sidebar>
      
      <MainContent>
        <Header>
          <Title>Ticket Management System</Title>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <span style={{ fontSize: '14px', color: '#666' }}>
              {tickets.length} Total Tickets
            </span>
          </div>
        </Header>
        
        <ContentArea>
          <DetailsPanel>
            {selectedTicket ? (
              <TicketDetails 
                ticket={selectedTicket}
                onUpdateStatus={updateTicketStatus}
              />
            ) : (
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                height: '100%',
                color: '#666',
                fontSize: '16px'
              }}>
                Select a ticket to view details
              </div>
            )}
          </DetailsPanel>
        </ContentArea>
      </MainContent>
    </DashboardContainer>
  );
};

export default AgentDashboard;
