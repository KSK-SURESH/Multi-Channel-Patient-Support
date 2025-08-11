# Agent Portal - Healthcare Support System

## Overview

The Agent Portal is a comprehensive dashboard for managing customer support tickets received through the WhatsApp chatbot interface. It provides real-time ticket management, status tracking, and customer interaction history.

## Features

### 🎫 Ticket Management
- **Real-time Updates**: Automatic refresh of ticket status and new ticket notifications
- **Comprehensive Ticket View**: Detailed ticket information including customer request, priority, timestamps, and agent notes
- **Status Management**: Update ticket status (Open → In Progress → Closed)
- **Priority Levels**: High, Medium, and Low priority classification
- **Agent Assignment**: Assign tickets to specific agents

### 📊 Dashboard Analytics
- **Live Statistics**: Real-time counts of tickets by status
- **Visual Indicators**: Color-coded priority and status badges
- **Quick Filters**: Filter tickets by status (All, Open, In Progress, Closed)

### 📱 Ticket Information Tracking
Each ticket captures:
- **Timestamp**: When the ticket was created
- **Phone Number**: Customer's WhatsApp number
- **Request Type**: Categorized by service type (appointment, prescription, billing, etc.)
- **Request Details**: Full customer message/request
- **Status**: Current ticket status
- **Priority**: Urgency level
- **Assigned Agent**: Current agent handling the ticket
- **Notes**: Agent notes and updates
- **Last Updated**: When the ticket was last modified

## Accessing the Agent Portal

### URL Structure
- **Patient Chat Interface**: `http://localhost:3000/`
- **Agent Portal**: `http://localhost:3000/agent`

### Navigation
1. Start the application: `npm start`
2. Access the agent portal at `http://localhost:3000/agent`
3. The portal will automatically load existing tickets and begin real-time monitoring

## Using the Agent Portal

### Dashboard Layout
```
┌─────────────────┬───────────────────────────────────────┐
│                 │           Ticket Management           │
│   Ticket List   │              System                   │
│                 │                                       │
│  - Statistics   ├───────────────────────────────────────┤
│  - Filters      │                                       │
│  - Ticket Items │         Ticket Details Panel          │
│                 │                                       │
│                 │  - Customer Information               │
│                 │  - Status Management                  │
│                 │  - Agent Notes                        │
└─────────────────┴───────────────────────────────────────┘
```

### Managing Tickets

#### 1. View Ticket Details
- Click on any ticket in the left panel to view full details
- Review customer request, phone number, and priority level
- Check timestamp and current status

#### 2. Update Ticket Status
- Select a ticket from the list
- Click "Edit Ticket" in the details panel
- Change status using the dropdown menu
- Add agent notes for documentation
- Click "Save Changes" to update

#### 3. Add Agent Notes
- Use the notes section to document:
  - Actions taken
  - Customer communication
  - Next steps
  - Resolution details

### Ticket Types
- **appointment**: Appointment booking, rescheduling, cancellation
- **prescription**: Prescription refills, medication questions
- **billing**: Insurance, payment, billing inquiries
- **technical**: Portal access, login issues, technical problems
- **general**: General information, clinic hours, locations
- **complaint**: Service complaints, feedback
- **order_tracking**: Delivery tracking, order status

### Priority Levels
- **High**: Urgent medical needs, critical issues, complaints
- **Medium**: Standard requests, appointment bookings
- **Low**: General information, non-urgent inquiries

## Integration with Chat System

### Automatic Ticket Creation
The agent portal automatically creates tickets when:
- Customers request to "speak to a representative"
- Urgent keywords are detected ("urgent", "emergency", "problem")
- Complaints or issues are reported
- Technical problems are mentioned

### Phone Number Tracking
- Phone numbers from WhatsApp interactions are automatically captured
- Tickets are linked to customer phone numbers for easy identification
- Customer history can be tracked across multiple interactions

## Mock Data

The system includes comprehensive mock data for testing:

### Sample Tickets
- 10 different ticket types with various statuses
- Multiple priority levels and scenarios
- Realistic customer requests and agent responses
- Different timestamps showing ticket lifecycle

### Sample Phone Numbers
- `+1234567890` - John Smith (multiple tickets)
- `+19876543210` - Sarah Johnson (appointment rescheduling)
- `+15551234567` - Mike Chen (billing inquiry)
- `+12025551234` - Emily Davis (complaint)
- `+15105551357` - Jennifer Lee (technical issue)

## Real-time Features

### Connection Status
- Green indicator: Live connection active
- Red indicator: Connection issues
- Automatic reconnection attempts

### Live Updates
- New tickets appear automatically
- Status changes are reflected immediately
- Agent assignments update in real-time
- Ticket counts refresh continuously

### Background Processing
- Periodic polling for updates (every 5 seconds)
- Simulated ticket status progression for demo
- Automatic agent assignment for in-progress tickets

## Development Features

### Responsive Design
- Optimized for desktop agent workstations
- Sidebar navigation with ticket list
- Full-width details panel for comprehensive ticket view

### Error Handling
- Graceful handling of connection issues
- Validation for ticket updates
- User feedback for all actions

### Performance
- Efficient ticket filtering and sorting
- Minimal re-renders with React optimization
- Fast ticket search and navigation

## Future Enhancements

- **Search Functionality**: Search tickets by phone number, content, or agent
- **Bulk Actions**: Update multiple tickets simultaneously
- **Reporting**: Generate ticket reports and analytics
- **Integration**: Connect with external CRM or ticketing systems
- **Notifications**: Email or SMS alerts for high-priority tickets
- **File Attachments**: Support for image/document attachments
- **Chat History**: Full conversation history with customers
- **SLA Tracking**: Service level agreement monitoring and alerts

## Technical Implementation

### Components
- `AgentDashboard`: Main dashboard container
- `TicketList`: Sidebar with ticket filtering and list
- `TicketDetails`: Main panel for ticket information and editing
- `TicketStats`: Statistics dashboard with live counts

### Context Management
- `TicketContext`: Manages ticket state, real-time updates, and API integration
- Integration with `ChatContext` for seamless ticket creation

### Styling
- Styled Components for consistent design
- Responsive CSS Grid and Flexbox layouts
- Modern UI with subtle animations and hover effects
- Color-coded status and priority indicators

### Data Management
- Real-time state management with React hooks
- WebSocket simulation for live updates
- Local storage for agent preferences
- API integration ready for production deployment
