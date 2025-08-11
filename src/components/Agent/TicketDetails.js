import React, { useState } from 'react';
import styled from 'styled-components';
import { formatDistanceToNow, format } from 'date-fns';
import { FiUser, FiClock, FiFlag, FiMessageSquare, FiEdit, FiSave, FiX } from 'react-icons/fi';

const DetailsContainer = styled.div`
  height: 100%;
  display: flex;
  flex-direction: column;
`;

const Header = styled.div`
  padding: 25px 30px;
  border-bottom: 1px solid #e1e8ed;
  background: #f8fafc;
`;

const TicketId = styled.h2`
  margin: 0 0 10px 0;
  color: #1a1a1a;
  font-size: 20px;
  font-weight: 600;
`;

const HeaderMeta = styled.div`
  display: flex;
  gap: 20px;
  align-items: center;
  flex-wrap: wrap;
`;

const MetaItem = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  color: #6b7280;
  font-size: 14px;
`;

const StatusSelect = styled.select`
  padding: 6px 12px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  background: white;
  color: #374151;
  font-size: 14px;
  cursor: pointer;

  &:focus {
    outline: none;
    border-color: #007bff;
  }
`;

const PriorityBadge = styled.div`
  padding: 4px 10px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
  text-transform: uppercase;
  background: ${props => {
    switch (props.priority) {
      case 'high': return '#fee2e2';
      case 'medium': return '#fef3c7';
      case 'low': return '#dcfce7';
      default: return '#f1f5f9';
    }
  }};
  color: ${props => {
    switch (props.priority) {
      case 'high': return '#dc2626';
      case 'medium': return '#d97706';
      case 'low': return '#16a34a';
      default: return '#6b7280';
    }
  }};
`;

const Content = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 30px;
`;

const Section = styled.div`
  margin-bottom: 30px;
`;

const SectionTitle = styled.h3`
  margin: 0 0 15px 0;
  color: #1a1a1a;
  font-size: 16px;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 8px;
`;

const RequestText = styled.div`
  background: #f8fafc;
  padding: 20px;
  border-radius: 8px;
  border-left: 4px solid #007bff;
  line-height: 1.6;
  color: #374151;
`;

const InfoGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
`;

const InfoCard = styled.div`
  background: #f8fafc;
  padding: 20px;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
`;

const InfoLabel = styled.div`
  font-size: 12px;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: 5px;
`;

const InfoValue = styled.div`
  font-size: 14px;
  color: #1a1a1a;
  font-weight: 500;
`;

const NotesSection = styled.div`
  border-top: 1px solid #e1e8ed;
  padding-top: 20px;
`;

const NotesInput = styled.textarea`
  width: 100%;
  min-height: 120px;
  padding: 15px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  font-size: 14px;
  font-family: inherit;
  resize: vertical;

  &:focus {
    outline: none;
    border-color: #007bff;
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 10px;
  margin-top: 15px;
`;

const Button = styled.button`
  padding: 8px 16px;
  border: 1px solid ${props => props.variant === 'primary' ? '#007bff' : '#d1d5db'};
  border-radius: 6px;
  background: ${props => props.variant === 'primary' ? '#007bff' : 'white'};
  color: ${props => props.variant === 'primary' ? 'white' : '#374151'};
  font-size: 14px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 6px;
  transition: all 0.2s;

  &:hover {
    background: ${props => props.variant === 'primary' ? '#0056b3' : '#f8fafc'};
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const TicketDetails = ({ ticket, onUpdateStatus }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [notes, setNotes] = useState(ticket.notes || '');
  const [status, setStatus] = useState(ticket.status);

  const handleSave = () => {
    onUpdateStatus(ticket.id, {
      status,
      notes,
      lastUpdated: new Date().toISOString()
    });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setStatus(ticket.status);
    setNotes(ticket.notes || '');
    setIsEditing(false);
  };

  return (
    <DetailsContainer>
      <Header>
        <TicketId>{ticket.id}</TicketId>
        <HeaderMeta>
          <MetaItem>
            <FiUser />
            {ticket.phoneNumber}
          </MetaItem>
          <MetaItem>
            <FiClock />
            {format(new Date(ticket.timestamp), 'MMM dd, yyyy HH:mm')}
          </MetaItem>
          <MetaItem>
            <FiFlag />
            <PriorityBadge priority={ticket.priority}>
              {ticket.priority} Priority
            </PriorityBadge>
          </MetaItem>
          <MetaItem>
            Status:
            <StatusSelect 
              value={status} 
              onChange={(e) => setStatus(e.target.value)}
              disabled={!isEditing}
            >
              <option value="open">Open</option>
              <option value="in-progress">In Progress</option>
              <option value="closed">Closed</option>
            </StatusSelect>
          </MetaItem>
        </HeaderMeta>
      </Header>

      <Content>
        <Section>
          <SectionTitle>
            <FiMessageSquare />
            Customer Request
          </SectionTitle>
          <RequestText>{ticket.request}</RequestText>
        </Section>

        <Section>
          <SectionTitle>Ticket Information</SectionTitle>
          <InfoGrid>
            <InfoCard>
              <InfoLabel>Type</InfoLabel>
              <InfoValue>{ticket.type}</InfoValue>
            </InfoCard>
            <InfoCard>
              <InfoLabel>Created</InfoLabel>
              <InfoValue>
                {formatDistanceToNow(new Date(ticket.timestamp), { addSuffix: true })}
              </InfoValue>
            </InfoCard>
            <InfoCard>
              <InfoLabel>Last Updated</InfoLabel>
              <InfoValue>
                {ticket.lastUpdated 
                  ? formatDistanceToNow(new Date(ticket.lastUpdated), { addSuffix: true })
                  : 'Never'
                }
              </InfoValue>
            </InfoCard>
            <InfoCard>
              <InfoLabel>Assigned Agent</InfoLabel>
              <InfoValue>{ticket.assignedAgent || 'Unassigned'}</InfoValue>
            </InfoCard>
          </InfoGrid>
        </Section>

        <NotesSection>
          <SectionTitle>
            <FiEdit />
            Agent Notes
          </SectionTitle>
          <NotesInput
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Add notes about this ticket..."
            disabled={!isEditing}
          />
          <ButtonGroup>
            {isEditing ? (
              <>
                <Button variant="primary" onClick={handleSave}>
                  <FiSave />
                  Save Changes
                </Button>
                <Button onClick={handleCancel}>
                  <FiX />
                  Cancel
                </Button>
              </>
            ) : (
              <Button onClick={() => setIsEditing(true)}>
                <FiEdit />
                Edit Ticket
              </Button>
            )}
          </ButtonGroup>
        </NotesSection>
      </Content>
    </DetailsContainer>
  );
};

export default TicketDetails;
