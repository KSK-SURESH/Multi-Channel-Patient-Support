import React from 'react';
import styled from 'styled-components';
import { formatDistanceToNow } from 'date-fns';

const ListContainer = styled.div`
  flex: 1;
  overflow-y: auto;
`;

const FilterBar = styled.div`
  padding: 15px 20px;
  border-bottom: 1px solid #e1e8ed;
  display: flex;
  gap: 10px;
`;

const FilterButton = styled.button`
  padding: 6px 12px;
  border: 1px solid #e1e8ed;
  border-radius: 20px;
  background: ${props => props.active ? '#007bff' : 'white'};
  color: ${props => props.active ? 'white' : '#666'};
  font-size: 12px;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: ${props => props.active ? '#007bff' : '#f8fafc'};
  }
`;

const TicketItem = styled.div`
  padding: 15px 20px;
  border-bottom: 1px solid #f1f5f9;
  cursor: pointer;
  background: ${props => props.selected ? '#f8fafc' : 'white'};
  border-left: ${props => props.selected ? '3px solid #007bff' : '3px solid transparent'};
  transition: all 0.2s;

  &:hover {
    background: #f8fafc;
  }
`;

const TicketHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 8px;
`;

const TicketId = styled.div`
  font-weight: 600;
  color: #1a1a1a;
  font-size: 14px;
`;

const StatusBadge = styled.span`
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 10px;
  font-weight: 500;
  text-transform: uppercase;
  background: ${props => {
    switch (props.status) {
      case 'open': return '#fef3c7';
      case 'in-progress': return '#dbeafe';
      case 'closed': return '#dcfce7';
      default: return '#f1f5f9';
    }
  }};
  color: ${props => {
    switch (props.status) {
      case 'open': return '#d97706';
      case 'in-progress': return '#2563eb';
      case 'closed': return '#16a34a';
      default: return '#6b7280';
    }
  }};
`;

const PhoneNumber = styled.div`
  color: #007bff;
  font-size: 13px;
  font-weight: 500;
  margin-bottom: 4px;
`;

const RequestPreview = styled.div`
  color: #6b7280;
  font-size: 12px;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const TimeStamp = styled.div`
  color: #9ca3af;
  font-size: 11px;
  margin-top: 8px;
`;

const PriorityDot = styled.div`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: ${props => {
    switch (props.priority) {
      case 'high': return '#ef4444';
      case 'medium': return '#f59e0b';
      case 'low': return '#10b981';
      default: return '#6b7280';
    }
  }};
  margin-right: 8px;
`;

const TicketList = ({ tickets, selectedTicket, onSelectTicket, filter, onFilterChange }) => {
  const filters = [
    { key: 'all', label: 'All' },
    { key: 'open', label: 'Open' },
    { key: 'in-progress', label: 'In Progress' },
    { key: 'closed', label: 'Closed' }
  ];

  return (
    <ListContainer>
      <FilterBar>
        {filters.map(f => (
          <FilterButton
            key={f.key}
            active={filter === f.key}
            onClick={() => onFilterChange(f.key)}
          >
            {f.label}
          </FilterButton>
        ))}
      </FilterBar>

      {tickets.map(ticket => (
        <TicketItem
          key={ticket.id}
          selected={selectedTicket?.id === ticket.id}
          onClick={() => onSelectTicket(ticket)}
        >
          <TicketHeader>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <PriorityDot priority={ticket.priority} />
              <TicketId>{ticket.id}</TicketId>
            </div>
            <StatusBadge status={ticket.status}>{ticket.status}</StatusBadge>
          </TicketHeader>
          
          <PhoneNumber>{ticket.phoneNumber}</PhoneNumber>
          <RequestPreview>{ticket.request}</RequestPreview>
          
          <TimeStamp>
            {formatDistanceToNow(new Date(ticket.timestamp), { addSuffix: true })}
          </TimeStamp>
        </TicketItem>
      ))}

      {tickets.length === 0 && (
        <div style={{ 
          padding: '40px 20px', 
          textAlign: 'center', 
          color: '#6b7280' 
        }}>
          No tickets found
        </div>
      )}
    </ListContainer>
  );
};

export default TicketList;
