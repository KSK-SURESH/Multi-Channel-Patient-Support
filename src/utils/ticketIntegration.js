// Integration script to connect chat interactions with ticket system
// This script should be loaded in the agent portal to enable ticket creation from chat

export const integrateTicketSystem = (ticketService) => {
  // Make ticket service available globally for chat context
  window.ticketService = ticketService;

  // Listen for chat interactions that should create tickets
  const originalAddMessage = window.ChatContext?.addMessage;
  if (originalAddMessage) {
    window.ChatContext.addMessage = function(message) {
      // Call original function
      const result = originalAddMessage.call(this, message);
      
      // Check if this message should create a ticket
      if (shouldCreateTicket(message)) {
        createTicketFromMessage(message, ticketService);
      }
      
      return result;
    };
  }
};

const shouldCreateTicket = (message) => {
  // Define conditions that should trigger ticket creation
  const triggerPhases = [
    'speak to a representative',
    'need help',
    'urgent',
    'complaint',
    'problem',
    'issue',
    'error',
    'can\'t access',
    'not working'
  ];

  if (message.type === 'sent' && message.content) {
    const content = message.content.toLowerCase();
    return triggerPhases.some(phrase => content.includes(phrase));
  }
  
  return false;
};

const createTicketFromMessage = (message, ticketService) => {
  const ticketData = {
    type: determineTicketType(message.content),
    phoneNumber: window.currentPhoneNumber || 'Unknown',
    request: message.content,
    priority: determinePriority(message.content),
    status: 'open',
    source: 'whatsapp_chat'
  };

  ticketService.createTicket(ticketData);
};

const determineTicketType = (content) => {
  const contentLower = content.toLowerCase();
  
  if (contentLower.includes('appointment') || contentLower.includes('book') || contentLower.includes('schedule')) {
    return 'appointment';
  }
  if (contentLower.includes('prescription') || contentLower.includes('refill') || contentLower.includes('medication')) {
    return 'prescription';
  }
  if (contentLower.includes('billing') || contentLower.includes('payment') || contentLower.includes('insurance')) {
    return 'billing';
  }
  if (contentLower.includes('technical') || contentLower.includes('portal') || contentLower.includes('login')) {
    return 'technical';
  }
  if (contentLower.includes('complaint') || contentLower.includes('problem')) {
    return 'complaint';
  }
  
  return 'general';
};

const determinePriority = (content) => {
  const contentLower = content.toLowerCase();
  
  if (contentLower.includes('urgent') || contentLower.includes('emergency') || contentLower.includes('asap')) {
    return 'high';
  }
  if (contentLower.includes('soon') || contentLower.includes('important')) {
    return 'medium';
  }
  
  return 'low';
};
