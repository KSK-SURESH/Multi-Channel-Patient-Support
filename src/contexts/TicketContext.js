import React, { createContext, useContext, useState, useEffect } from 'react';

const TicketContext = createContext();

export const useTicket = () => {
  const context = useContext(TicketContext);
  if (!context) {
    throw new Error('useTicket must be used within a TicketProvider');
  }
  return context;
};

// Simulate WebSocket connection for real-time updates
class TicketService {
  constructor() {
    this.listeners = [];
    this.isConnected = false;
    this.tickets = [];
    this.pollInterval = null;
  }

  connect() {
    this.isConnected = true;
    // Simulate periodic ticket updates
    this.pollInterval = setInterval(() => {
      this.checkForUpdates();
    }, 5000); // Check every 5 seconds
    
    this.notifyListeners('connection', { connected: true });
  }

  disconnect() {
    this.isConnected = false;
    if (this.pollInterval) {
      clearInterval(this.pollInterval);
      this.pollInterval = null;
    }
    this.notifyListeners('connection', { connected: false });
  }

  subscribe(callback) {
    this.listeners.push(callback);
    return () => {
      this.listeners = this.listeners.filter(listener => listener !== callback);
    };
  }

  notifyListeners(type, data) {
    this.listeners.forEach(listener => listener({ type, data }));
  }

  async loadTickets() {
    try {
      // Load from mock data or API
      const response = await fetch('/mock/ivrMockData.json');
      const data = await response.json();
      
      // Enhanced tickets with more realistic data
      const enhancedTickets = [
        ...data.supportTickets,
        {
          id: "TICKET-20250805-002",
          type: "prescription",
          status: "open",
          priority: "high",
          timestamp: "2025-08-05T11:45:00Z",
          phoneNumber: "+1234567890",
          request: "Need urgent prescription refill for Lisinopril. Running out tomorrow.",
          assignedAgent: null,
          notes: "",
          lastUpdated: null
        },
        {
          id: "TICKET-20250805-003",
          type: "appointment",
          status: "in-progress",
          priority: "medium",
          timestamp: "2025-08-05T09:30:00Z",
          phoneNumber: "+19876543210",
          request: "Want to reschedule appointment with Dr. Johnson from Aug 10 to Aug 12.",
          assignedAgent: "Agent Smith",
          notes: "Contacted patient, waiting for confirmation on new time slot.",
          lastUpdated: "2025-08-05T10:15:00Z"
        },
        {
          id: "TICKET-20250805-004",
          type: "billing",
          status: "open",
          priority: "low",
          timestamp: "2025-08-05T08:20:00Z",
          phoneNumber: "+15551234567",
          request: "Question about insurance coverage for recent cardiology visit.",
          assignedAgent: null,
          notes: "",
          lastUpdated: null
        },
        {
          id: "TICKET-20250805-005",
          type: "general",
          status: "closed",
          priority: "low",
          timestamp: "2025-08-04T16:30:00Z",
          phoneNumber: "+12025551234",
          request: "Asked for clinic hours and location information.",
          assignedAgent: "Agent Johnson",
          notes: "Provided complete clinic information and location details. Customer satisfied.",
          lastUpdated: "2025-08-04T16:45:00Z"
        },
        {
          id: "TICKET-20250805-006",
          type: "technical",
          status: "in-progress",
          priority: "high",
          timestamp: "2025-08-05T13:15:00Z",
          phoneNumber: "+15105551357",
          request: "Unable to access patient portal, getting error messages when trying to log in.",
          assignedAgent: "Agent Wilson",
          notes: "Escalated to IT team. Password reset sent to patient email.",
          lastUpdated: "2025-08-05T13:30:00Z"
        },
        {
          id: "TICKET-20250805-007",
          type: "appointment",
          status: "open",
          priority: "medium",
          timestamp: "2025-08-05T14:20:00Z",
          phoneNumber: "+1234567890",
          request: "Need to book follow-up appointment with Dr. Chen for cardiology consultation.",
          assignedAgent: null,
          notes: "",
          lastUpdated: null
        }
      ];

      this.tickets = enhancedTickets.sort((a, b) => 
        new Date(b.timestamp) - new Date(a.timestamp)
      );
      
      this.notifyListeners('tickets_loaded', this.tickets);
      return this.tickets;
    } catch (error) {
      console.error('Error loading tickets:', error);
      return [];
    }
  }

  async createTicket(ticketData) {
    const newTicket = {
      id: `TICKET-${new Date().toISOString().split('T')[0].replace(/-/g, '')}-${String(Date.now()).slice(-3)}`,
      timestamp: new Date().toISOString(),
      status: 'open',
      priority: 'medium',
      assignedAgent: null,
      notes: '',
      lastUpdated: null,
      ...ticketData
    };

    this.tickets.unshift(newTicket);
    this.notifyListeners('ticket_created', newTicket);
    return newTicket;
  }

  async updateTicket(ticketId, updates) {
    const ticketIndex = this.tickets.findIndex(ticket => ticket.id === ticketId);
    if (ticketIndex !== -1) {
      this.tickets[ticketIndex] = {
        ...this.tickets[ticketIndex],
        ...updates,
        lastUpdated: new Date().toISOString()
      };
      this.notifyListeners('ticket_updated', this.tickets[ticketIndex]);
      return this.tickets[ticketIndex];
    }
    return null;
  }

  checkForUpdates() {
    // Simulate random ticket updates for demo purposes
    if (Math.random() < 0.1 && this.tickets.length > 0) { // 10% chance every 5 seconds
      const randomTicket = this.tickets[Math.floor(Math.random() * this.tickets.length)];
      if (randomTicket.status !== 'closed') {
        const possibleStatuses = ['open', 'in-progress', 'closed'];
        const currentIndex = possibleStatuses.indexOf(randomTicket.status);
        const nextStatus = possibleStatuses[Math.min(currentIndex + 1, possibleStatuses.length - 1)];
        
        this.updateTicket(randomTicket.id, {
          status: nextStatus,
          assignedAgent: nextStatus === 'in-progress' ? 'Agent Auto' : randomTicket.assignedAgent
        });
      }
    }
  }
}

const ticketService = new TicketService();

export const TicketProvider = ({ children }) => {
  const [tickets, setTickets] = useState([]);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [isConnected, setIsConnected] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Make ticket service available globally
    window.ticketService = ticketService;
    
    const unsubscribe = ticketService.subscribe((event) => {
      switch (event.type) {
        case 'connection':
          setIsConnected(event.data.connected);
          break;
        case 'tickets_loaded':
          setTickets(event.data);
          setLoading(false);
          break;
        case 'ticket_created':
          setTickets(prev => [event.data, ...prev]);
          break;
        case 'ticket_updated':
          setTickets(prev => prev.map(ticket => 
            ticket.id === event.data.id ? event.data : ticket
          ));
          // Update selected ticket if it's the one being updated
          setSelectedTicket(prev => 
            prev && prev.id === event.data.id ? event.data : prev
          );
          break;
        default:
          break;
      }
    });

    // Initialize connection and load tickets
    ticketService.connect();
    ticketService.loadTickets();

    return () => {
      unsubscribe();
      ticketService.disconnect();
      // Clean up global reference
      window.ticketService = null;
    };
  }, []);

  const createTicket = async (ticketData) => {
    return await ticketService.createTicket(ticketData);
  };

  const updateTicketStatus = async (ticketId, updates) => {
    return await ticketService.updateTicket(ticketId, updates);
  };

  const value = {
    tickets,
    selectedTicket,
    setSelectedTicket,
    isConnected,
    loading,
    createTicket,
    updateTicketStatus
  };

  return (
    <TicketContext.Provider value={value}>
      {children}
    </TicketContext.Provider>
  );
};

export default TicketContext;
