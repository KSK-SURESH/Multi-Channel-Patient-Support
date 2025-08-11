# Smart Patient Support System - Frontend

A React.js frontend application for the Smart Patient Support System that provides a WhatsApp-like interface for healthcare interactions.

## Features

- 📱 WhatsApp-like chat interface
- 🔐 Phone number verification with OTP
- 📅 Appointment booking and management
- 💊 Prescription refill requests
- 📦 Order status and delivery tracking
- 👨‍⚕️ Doctor information and search
- 🌐 Multi-language support
- 📞 Live representative chat
- 🔒 HIPAA-compliant security

## Tech Stack

- React 18
- React Router DOM
- Styled Components
- Axios for API calls
- React Icons
- Date-fns for date handling

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Backend API running on http://localhost:8080

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd smart-patient-support-frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## API Integration

The frontend connects to the Smart Patient Support System backend API running on `http://localhost:8080`.

### Available Endpoints

- `POST /api/whatsapp/verify-phone` - Phone number verification
- `POST /api/whatsapp/verify-otp` - OTP verification
- `GET /api/patients/{patientId}/appointments` - Get appointments
- `POST /api/patients/{patientId}/appointments` - Book appointment
- `GET /api/patients/{patientId}/prescriptions` - Get prescriptions
- `POST /api/patients/{patientId}/prescriptions/refill` - Request refill
- `GET /api/patients/{patientId}/orders` - Get orders
- `GET /api/doctors` - Get doctor information

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Chat/           # Chat interface components
│   ├── Common/         # Common UI components
│   └── Forms/          # Form components
├── pages/              # Main application pages
├── services/           # API service layer
├── utils/              # Utility functions
├── styles/             # Global styles and themes
└── App.js              # Main application component
```

## Usage

### Phone Verification Flow

1. User enters their registered phone number
2. System sends OTP to the provided number
3. User enters OTP for verification
4. Upon successful verification, user accesses the main menu

### Main Menu Options

1. **Book an Appointment** - Schedule appointments with available doctors
2. **Request Prescription Refill** - Request refills for existing prescriptions
3. **Check Order Status** - View current order status
4. **Track Delivery** - Track delivery status with OTP
5. **Get Doctor Details** - Search and view doctor information
6. **General Information** - Clinic hours, locations, services
7. **Speak to a Representative** - Connect with live support
8. **Language Selection** - Change interface language

## Security Features

- Phone number validation
- OTP-based authentication
- Session timeout handling
- Secure API communication
- HIPAA-compliant data handling

## Responsive Design

The application is fully responsive and works on:
- Desktop browsers
- Tablets
- Mobile devices

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is licensed under the MIT License.
