# Smart Patient Support System - Frontend

A comprehensive React.js frontend application that replicates the Smart Patient Support System's WhatsApp-based patient interaction functionality with a modern web interface.

## ✨ Features Completed

### 🔐 Authentication System
- **Phone Number Verification**: Enter and validate phone numbers
- **OTP Verification**: Secure one-time password verification
- **Session Management**: Persistent authentication state
- **Auto-lockout**: Security features for failed attempts

### 💬 WhatsApp-like Chat Interface
- **Modern Chat UI**: Clean, WhatsApp-inspired design
- **Message History**: Persistent conversation history
- **Typing Indicators**: Real-time chat experience
- **Service Integration**: Seamless service access from chat

### 🏥 Core Healthcare Services

#### 📅 Appointment Management
- **View Appointments**: Display upcoming and past appointments
- **Book New Appointments**: Select doctors, dates, and times
- **Appointment Details**: Doctor info, specialties, availability
- **Status Tracking**: Real-time appointment status updates
- **Cancellation/Rescheduling**: Easy appointment modifications

#### 💊 Prescription Management
- **Active Prescriptions**: View current medications
- **Refill Requests**: One-click prescription refills
- **Medication Details**: Dosage, frequency, instructions
- **Expiry Tracking**: Alerts for expiring prescriptions
- **Low Stock Warnings**: Notifications when running low

#### 📦 Order Tracking
- **Order History**: Complete purchase history
- **Real-time Tracking**: Live delivery status updates
- **Tracking Numbers**: Integration with shipping providers
- **Delivery Estimates**: Accurate delivery predictions
- **Order Details**: Itemized purchase information

#### 👨‍⚕️ Doctor Directory
- **Doctor Search**: Find doctors by name or specialty
- **Specialty Filtering**: Browse by medical specialty
- **Doctor Profiles**: Detailed physician information
- **Availability Status**: Real-time availability indicators
- **Ratings & Reviews**: Patient feedback system

#### ℹ️ General Information
- **Hospital Services**: Complete service directory
- **Operating Hours**: Current facility hours
- **Contact Information**: All contact methods
- **FAQ System**: Expandable frequently asked questions
- **Insurance Information**: Accepted plans and payment options

#### 🆘 Live Support
- **Live Chat**: Real-time agent communication
- **Callback Requests**: Schedule convenient callbacks
- **Multiple Contact Methods**: Phone, email, chat options
- **Urgency Levels**: Priority-based support requests
- **Agent Availability**: Real-time staff status

#### 🌐 Language Selection
- **Multi-language Support**: 12+ language options
- **Native Language Display**: Local language names
- **Preference Persistence**: Saved language settings
- **System-wide Application**: Consistent language experience

### 🎨 UI/UX Features
- **Responsive Design**: Mobile-first, desktop-compatible
- **Modern Styling**: Clean, professional healthcare design
- **Loading States**: Smooth loading indicators
- **Error Handling**: User-friendly error messages
- **Success Feedback**: Clear action confirmations
- **Accessibility**: WCAG-compliant design principles

### 🔧 Technical Implementation
- **React Context**: Global state management
- **Styled Components**: Component-based styling
- **API Integration**: RESTful backend communication
- **Service Architecture**: Modular service organization
- **Utility Functions**: Reusable helper functions
- **Type Safety**: Comprehensive data validation

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn
- Backend API running (Smart Patient Support System)

### Installation

1. **Clone and navigate to frontend directory**
   ```bash
   cd smart-patient-support-frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure API endpoint**
   Update `src/services/apiClient.js` with your backend URL:
   ```javascript
   const API_BASE_URL = 'http://localhost:8080'; // Your backend URL
   ```

4. **Start development server**
   ```bash
   npm start
   ```

5. **Access the application**
   Open [http://localhost:3000](http://localhost:3000) in your browser

## 📁 Project Structure

```
src/
├── components/           # React components
│   ├── Auth/            # Authentication components
│   ├── Chat/            # Chat interface components
│   ├── Menu/            # Menu and navigation
│   └── Services/        # Service-specific components
├── contexts/            # React Context providers
├── services/            # API service layer
├── styles/              # Global styles and themes
└── utils/              # Helper functions and utilities
```

## 🔗 API Integration

The frontend integrates with the following backend endpoints:

- **Authentication**: `/api/auth/verify-phone`, `/api/auth/verify-otp`
- **Appointments**: `/api/patients/{id}/appointments`
- **Prescriptions**: `/api/patients/{id}/prescriptions`
- **Orders**: `/api/patients/{id}/orders`
- **Doctors**: `/api/doctors`
- **Support**: `/api/patients/{id}/callback`

## 🎯 Key Components

### ServiceModal
Central component that renders all service interfaces with consistent styling and navigation.

### ChatInterface
WhatsApp-like chat experience with message history and service integration.

### Service Components
- `AppointmentService`: Complete appointment management
- `PrescriptionService`: Medication and refill management
- `OrderTrackingService`: Order status and tracking
- `DoctorDetailsService`: Doctor search and selection
- `GeneralInfoService`: Hospital information and FAQ
- `LiveAgentService`: Customer support interface
- `LanguageSelectionService`: Multi-language preferences

## 🛠️ Development Commands

```bash
# Start development server
npm start

# Build for production
npm run build

# Run tests
npm test

# Lint code
npm run lint
```

## 🎨 Styling & Theming

The application uses a consistent design system with:

- **Color Palette**: Healthcare-focused blues and greens
- **Typography**: Clear, accessible font hierarchy
- **Spacing**: Consistent spacing scale
- **Components**: Reusable styled components
- **Responsive**: Mobile-first design approach

## 🔒 Security Features

- **Phone Verification**: Multi-step authentication
- **Session Management**: Secure token handling
- **Input Validation**: Client-side data validation
- **Error Boundaries**: Graceful error handling
- **Timeout Protection**: Automatic session cleanup

## 📱 Mobile Experience

Optimized for mobile devices with:
- Touch-friendly interface
- Responsive layouts
- Fast loading times
- Offline message handling
- Native-like interactions

## 🌟 Future Enhancements

Ready for integration of:
- Push notifications
- Real-time chat with WebSocket
- File upload capabilities
- Voice message support
- Video consultation features
- Advanced analytics
- Progressive Web App (PWA) features

## 🐛 Known Issues

- Some mock data is used for demonstration
- Live chat requires backend WebSocket implementation
- File upload functionality needs backend support

## 📄 License

This project is part of the Smart Patient Support System and follows the same licensing terms.

---

**Built with ❤️ for better healthcare communication**
