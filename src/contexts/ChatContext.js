import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { useAuth } from './AuthContext';

const ChatContext = createContext();

const initialState = {
  messages: [],
  currentMenu: 'welcome',
  isTyping: false,
  selectedService: null,
  sessionData: {},
  language: 'en',
  isLoading: false,
  showQuickReplies: true,
  appointmentBooking: {
    selectedDoctor: null,
    selectedDate: null,
    selectedTime: null,
    step: 'doctor_selection' // doctor_selection, datetime_selection, confirmation, acknowledgment
  },
  prescriptionRefill: {
    patientData: null,
    selectedPrescription: null,
    step: 'phone_verification' // phone_verification, otp_verification, prescription_selection, confirmation
  },
  phoneNumber: null,
  isAuthenticated: false,
  patientId: null
};

const chatReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_MESSAGE':
      return {
        ...state,
        messages: [...state.messages, action.payload]
      };
    
    case 'ADD_MESSAGES':
      return {
        ...state,
        messages: [...state.messages, ...action.payload]
      };
    
    case 'SET_TYPING':
      return {
        ...state,
        isTyping: action.payload
      };
    
    case 'SET_CURRENT_MENU':
      return {
        ...state,
        currentMenu: action.payload
      };
    
    case 'SET_SELECTED_SERVICE':
      return {
        ...state,
        selectedService: action.payload
      };
    
    case 'UPDATE_SESSION_DATA':
      return {
        ...state,
        sessionData: {
          ...state.sessionData,
          ...action.payload
        }
      };
    
    case 'SET_LANGUAGE':
      return {
        ...state,
        language: action.payload
      };
    
    case 'SET_LOADING':
      return {
        ...state,
        isLoading: action.payload
      };
    
    case 'SET_SHOW_QUICK_REPLIES':
      return {
        ...state,
        showQuickReplies: action.payload
      };
    
    case 'SET_APPOINTMENT_BOOKING':
      return {
        ...state,
        appointmentBooking: {
          ...state.appointmentBooking,
          ...action.payload
        }
      };
    
    case 'SET_PRESCRIPTION_REFILL':
      return {
        ...state,
        prescriptionRefill: {
          ...state.prescriptionRefill,
          ...action.payload
        }
      };
    
    case 'SET_PHONE_NUMBER':
      return {
        ...state,
        phoneNumber: action.payload
      };
    
    case 'SET_AUTHENTICATED':
      return {
        ...state,
        isAuthenticated: action.payload
      };
    
    case 'SET_PATIENT_ID':
      return {
        ...state,
        patientId: action.payload
      };
    
    case 'CLEAR_CHAT':
      return {
        ...initialState,
        language: state.language
      };
    
    default:
      return state;
  }
};

export const ChatProvider = ({ children }) => {
  const [state, dispatch] = useReducer(chatReducer, initialState);
  const { user, isAuthenticated } = useAuth();

  // Initialize chat with welcome message when component mounts
  useEffect(() => {
    const welcomeMessage = {
      id: Date.now(),
      type: 'received',
      content: `👋 Welcome to Smart Patient Support System!

I'm here to help you with your healthcare needs. 

Please choose one of the following options:

🔹 1: I'm an existing patient (Enter your registered mobile number)
🔹 2: I'm a new patient (Need to enroll)

Reply with 1 or 2 to continue.`,
      timestamp: new Date(),
      sender: 'system'
    };
    
    dispatch({ type: 'ADD_MESSAGE', payload: welcomeMessage });
    dispatch({ type: 'SET_CURRENT_MENU', payload: 'welcome' });
    dispatch({ type: 'SET_SHOW_QUICK_REPLIES', payload: true });
  }, []); // Empty dependency array - only run once on mount

  // Handle authentication state changes for returning users
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (isAuthenticated && user && state.currentMenu !== 'welcome') {
      const authenticatedMessage = {
        id: Date.now(),
        type: 'received',
        content: `Welcome back, ${user.firstName}! How can I help you today?`,
        timestamp: new Date(),
        sender: 'system'
      };
      
      dispatch({ type: 'ADD_MESSAGE', payload: authenticatedMessage });
      
      // Show main menu after welcome message
      setTimeout(() => {
        showMainMenu();
      }, 1000);
    }
  }, [isAuthenticated, user]); // Only depend on auth state changes

  const addMessage = (message) => {
    const newMessage = {
      id: Date.now() + Math.random(),
      timestamp: new Date(),
      ...message
    };
    dispatch({ type: 'ADD_MESSAGE', payload: newMessage });
    return newMessage;
  };

  const addMessages = (messages) => {
    const newMessages = messages.map(msg => ({
      id: Date.now() + Math.random(),
      timestamp: new Date(),
      ...msg
    }));
    dispatch({ type: 'ADD_MESSAGES', payload: newMessages });
  };

  const sendMessage = (content) => {
    const userMessage = addMessage({
      type: 'sent',
      content,
      sender: 'user'
    });

    // Simulate typing indicator
    dispatch({ type: 'SET_TYPING', payload: true });
    
    setTimeout(() => {
      dispatch({ type: 'SET_TYPING', payload: false });
      handleUserInput(content);
    }, 1000 + Math.random() * 1000);

    return userMessage;
  };

  const handleUserInput = (input) => {
    const trimmedInput = input.trim().toLowerCase();
    
    // Handle welcome menu options
    if (state.currentMenu === 'welcome') {
      handleWelcomeSelection(trimmedInput);
    }
    // Handle main menu options
    else if (state.currentMenu === 'main') {
      handleMainMenuSelection(trimmedInput);
    } else {
      // Handle sub-menu specific inputs
      handleSubMenuInput(trimmedInput);
    }
  };

  const handleWelcomeSelection = (input) => {
    switch (input) {
      case '1':
        // Existing patient - ask for phone number
        dispatch({ type: 'SET_CURRENT_MENU', payload: 'phone_input' });
        dispatch({ type: 'SET_SHOW_QUICK_REPLIES', payload: false }); // Hide buttons for phone input
        addMessage({
          type: 'received',
          content: `📱 Please enter your registered mobile number:

Format: +1234567890 (with country code)

This will help us verify your identity and access your medical records securely.`,
          sender: 'system'
        });
        break;
      case '2':
        // New patient - show enrollment options
        dispatch({ type: 'SET_CURRENT_MENU', payload: 'new_patient' });
        dispatch({ type: 'SET_SHOW_QUICK_REPLIES', payload: true });
        addMessage({
          type: 'received',
          content: `🆕 Welcome new patient! 

How would you like to get started?

1. Request a callback from our team
2. Find clinic locations and contact info
3. Get general information about our services
4. Back to main options

Please reply with 1, 2, 3, or 4.`,
          sender: 'system'
        });
        break;
      default:
        addMessage({
          type: 'received',
          content: `❌ Please reply with 1 for existing patients or 2 for new patients.`,
          sender: 'system'
        });
        break;
    }
  };

  const handleMainMenuSelection = (input) => {
    switch (input) {
      case '1':
        startAppointmentBooking();
        break;
      case '2':
        startPrescriptionRefill();
        break;
      case '3':
        showOrderStatusMenu();
        break;
      case '4':
        showDeliveryTrackingMenu();
        break;
      case '5':
        showDoctorDetailsMenu();
        break;
      case '6':
        showGeneralInfoMenu();
        break;
      case '7':
        showLanguageMenu();
        break;
      default:
        addMessage({
          type: 'received',
          content: 'Sorry, invalid response. Please reply with a valid option (1-7).',
          sender: 'system'
        });
        setTimeout(() => showMainMenu(), 1000);
    }
  };

  const handleSubMenuInput = (input) => {
    // Handle inputs based on current menu context
    switch (state.currentMenu) {
      case 'phone_input':
        handlePhoneInput(input);
        break;
      case 'phone_not_found':
        handlePhoneNotFoundInput(input);
        break;
      case 'new_patient':
        handleNewPatientInput(input);
        break;
      case 'callback_request':
      case 'location_info':  
      case 'general_info_new':
        handleNewPatientFollowUp(input);
        break;
      case 'appointment':
        handleAppointmentInput(input);
        break;
      case 'appointment_doctor_selection':
        handleAppointmentDoctorSelection(input);
        break;
      case 'appointment_datetime_selection':
        handleAppointmentDateTimeSelection(input);
        break;
      case 'appointment_confirmation':
        handleAppointmentConfirmation(input);
        break;
      case 'appointment_acknowledgment':
        if (input.toLowerCase() === 'main') {
          showMainMenu();
        } else {
          addMessage({
            type: 'received',
            content: 'Reply "main" to return to main menu.',
            sender: 'system'
          });
        }
        break;
      case 'prescription':
        handlePrescriptionInput(input);
        break;
      case 'prescription_otp_verification':
        handlePrescriptionOTPVerification(input);
        break;
      case 'prescription_selection':
        handlePrescriptionSelection(input);
        break;
      case 'prescription_confirmation':
        handlePrescriptionConfirmation(input);
        break;
      case 'prescription_acknowledgment':
        if (input.toLowerCase() === 'main') {
          showMainMenu();
        } else {
          addMessage({
            type: 'received',
            content: 'Reply "main" to return to main menu.',
            sender: 'system'
          });
        }
        break;
      case 'order_status':
      case 'prescription_orders':
        handleOrderStatusInput(input);
        break;
      case 'delivery_tracking':
      case 'prescription_tracking':
        handleDeliveryTrackingInput(input);
        break;
      case 'doctor_details':
      case 'doctor_list':
        handleDoctorDetailsInput(input);
        break;
      case 'general_info':
        handleGeneralInfoInput(input);
        break;
      case 'language':
        handleLanguageInput(input);
        break;
      default:
        showMainMenu();
    }
  };

  // Menu display functions
  const showMainMenu = () => {
    dispatch({ type: 'SET_CURRENT_MENU', payload: 'main' });
    dispatch({ type: 'SET_SHOW_QUICK_REPLIES', payload: true });
    addMessage({
      type: 'received',
      content: `Reply with:

1. Book an Appointment
2. Request Prescription Refill
3. Check Order Status
4. Track Delivery
5. Get Doctor Details
6. General Information
7. Language Selection`,
      sender: 'system'
    });
  };

  const showAppointmentMenu = () => {
    dispatch({ type: 'SET_CURRENT_MENU', payload: 'appointment' });
    addMessage({
      type: 'received',
      content: `Appointment Services:

1. Book New Appointment
2. View Upcoming Appointments
3. Cancel/Reschedule Appointment
4. Back to Main Menu

Please select an option (1-4):`,
      sender: 'system'
    });
  };

  const showPrescriptionMenu = () => {
    dispatch({ type: 'SET_CURRENT_MENU', payload: 'prescription' });
    addMessage({
      type: 'received',
      content: `Prescription Services:

1. Request Refill
2. View Active Prescriptions
3. Prescription History
4. Back to Main Menu

Please select an option (1-4):`,
      sender: 'system'
    });
  };

  const showOrderStatusMenu = () => {
    dispatch({ type: 'SET_CURRENT_MENU', payload: 'prescription_orders' });
    
    // Show prescription orders for the authenticated patient
    if (!state.phoneNumber || !state.isAuthenticated) {
      addMessage({
        type: 'received',
        content: '🔐 Please authenticate first to view your prescription orders.',
        sender: 'system'
      });
      return;
    }

    const prescriptionOrders = {
      '+1234567890': [
        {
          id: 'RX-ORD-001',
          medication: 'Lisinopril 10mg',
          quantity: '30 tablets',
          status: 'Ready for Pickup',
          pharmacy: 'CVS Pharmacy - Main St',
          orderDate: '2025-08-03',
          readyDate: '2025-08-05'
        },
        {
          id: 'RX-ORD-002', 
          medication: 'Atorvastatin 20mg',
          quantity: '30 tablets',
          status: 'Processing',
          pharmacy: 'CVS Pharmacy - Main St',
          orderDate: '2025-08-04',
          estimatedReady: '2025-08-06'
        }
      ],
      '+19876543210': [
        {
          id: 'RX-ORD-003',
          medication: 'Metformin 500mg',
          quantity: '60 tablets',
          status: 'Shipped',
          pharmacy: 'Walgreens - Oak Ave',
          orderDate: '2025-08-02',
          trackingNumber: '1Z999AA1234567890'
        }
      ]
    };

    const patientOrders = prescriptionOrders[state.phoneNumber] || [];
    
    if (patientOrders.length === 0) {
      addMessage({
        type: 'received',
        content: '📋 No prescription orders found. You can request prescription refills from the main menu.',
        sender: 'system'
      });
      return;
    }

    let ordersList = '💊 Your Prescription Orders\n\n';
    patientOrders.forEach((order, index) => {
      ordersList += `${index + 1}. ${order.medication}\n`;
      ordersList += `   Order ID: ${order.id}\n`;
      ordersList += `   Status: ${order.status}\n`;
      ordersList += `   Pharmacy: ${order.pharmacy}\n`;
      ordersList += `   Order Date: ${order.orderDate}\n`;
      if (order.readyDate) {
        ordersList += `   Ready Date: ${order.readyDate}\n`;
      }
      if (order.estimatedReady) {
        ordersList += `   Est. Ready: ${order.estimatedReady}\n`;
      }
      if (order.trackingNumber) {
        ordersList += `   Tracking: ${order.trackingNumber}\n`;
      }
      ordersList += '\n';
    });
    
    ordersList += `Reply "main" for main menu:`;

    addMessage({
      type: 'received',
      content: ordersList,
      sender: 'system'
    });

    // Store orders in session data for selection
    dispatch({ type: 'UPDATE_SESSION_DATA', payload: { prescriptionOrders: patientOrders } });
  };

  const showDeliveryTrackingMenu = () => {
    dispatch({ type: 'SET_CURRENT_MENU', payload: 'prescription_tracking' });
    
    // Show prescription delivery tracking for the authenticated patient
    if (!state.phoneNumber || !state.isAuthenticated) {
      addMessage({
        type: 'received',
        content: '🔐 Please authenticate first to track your prescription deliveries.',
        sender: 'system'
      });
      return;
    }

    const deliveryTracking = {
      '+1234567890': [
        {
          id: 'RX-ORD-001',
          medication: 'Lisinopril 10mg',
          status: 'Ready for Pickup',
          pharmacy: 'CVS Pharmacy - Main St',
          address: '123 Main St, Healthcare City',
          phone: '(555) 123-4567',
          readyTime: '2025-08-05 2:30 PM',
          pickupInstructions: 'Bring valid ID and insurance card'
        },
        {
          id: 'RX-ORD-002',
          medication: 'Atorvastatin 20mg', 
          status: 'Out for Delivery',
          courier: 'HealthExpress Delivery',
          trackingNumber: '1Z999AA1234567890',
          estimatedDelivery: '2:00 PM - 4:00 PM today',
          deliveryAddress: '123 Patient Ave, Home City',
          deliveryInstructions: 'Leave at front door, signature required'
        }
      ],
      '+19876543210': [
        {
          id: 'RX-ORD-003',
          medication: 'Metformin 500mg',
          status: 'Delivered',
          deliveredDate: '2025-08-04 3:15 PM',
          deliveredTo: 'Front Door',
          deliveryPhoto: 'Available in app',
          courier: 'HealthExpress Delivery'
        }
      ]
    };

    const patientDeliveries = deliveryTracking[state.phoneNumber] || [];
    
    if (patientDeliveries.length === 0) {
      addMessage({
        type: 'received',
        content: '📦 No prescription deliveries to track. You can check order status from the main menu.',
        sender: 'system'
      });
      return;
    }

    let trackingList = '🚚 Prescription Delivery Tracking\n\n';
    patientDeliveries.forEach((delivery, index) => {
      trackingList += `${index + 1}. ${delivery.medication}\n`;
      trackingList += `   Order ID: ${delivery.id}\n`;
      trackingList += `   Status: ${delivery.status}\n`;
      
      if (delivery.status === 'Ready for Pickup') {
        trackingList += `   📍 Pickup Location: ${delivery.pharmacy}\n`;
        trackingList += `   📍 Address: ${delivery.address}\n`;
        trackingList += `   📞 Phone: ${delivery.phone}\n`;
        trackingList += `   ⏰ Ready Since: ${delivery.readyTime}\n`;
        trackingList += `   📋 Instructions: ${delivery.pickupInstructions}\n`;
      } else if (delivery.status === 'Out for Delivery') {
        trackingList += `   🚚 Courier: ${delivery.courier}\n`;
        trackingList += `   📦 Tracking: ${delivery.trackingNumber}\n`;
        trackingList += `   ⏰ Est. Delivery: ${delivery.estimatedDelivery}\n`;
        trackingList += `   📍 Delivery To: ${delivery.deliveryAddress}\n`;
        trackingList += `   📋 Instructions: ${delivery.deliveryInstructions}\n`;
      } else if (delivery.status === 'Delivered') {
        trackingList += `   ✅ Delivered: ${delivery.deliveredDate}\n`;
        trackingList += `   📍 Location: ${delivery.deliveredTo}\n`;
        trackingList += `   📸 Photo: ${delivery.deliveryPhoto}\n`;
        trackingList += `   🚚 Courier: ${delivery.courier}\n`;
      }
      trackingList += '\n';
    });
    
    trackingList += `Reply "main" for main menu:`;

    addMessage({
      type: 'received',
      content: trackingList,
      sender: 'system'
    });

    // Store deliveries in session data for selection
    dispatch({ type: 'UPDATE_SESSION_DATA', payload: { prescriptionDeliveries: patientDeliveries } });
  };

  const showDoctorDetailsMenu = () => {
    dispatch({ type: 'SET_CURRENT_MENU', payload: 'doctor_list' });
    addMessage({
      type: 'received',
      content: `👨‍⚕️ Available Doctors

1. Dr. Sarah Johnson - Primary Care
   Experience: 15 years
   Languages: English, Spanish
   Available: Mon-Fri 8:00 AM - 5:00 PM

2. Dr. Michael Chen - Cardiology
   Experience: 12 years
   Languages: English, Mandarin
   Available: Mon-Thu 9:00 AM - 4:00 PM

3. Dr. Emily Rodriguez - Dermatology
   Experience: 8 years
   Languages: English, Spanish
   Available: Tue-Sat 10:00 AM - 6:00 PM

4. Back to Main Menu

Please select an option (1-4) for more details:`,
      sender: 'system'
    });
  };

  const showGeneralInfoMenu = () => {
    dispatch({ type: 'SET_CURRENT_MENU', payload: 'general_info' });
    addMessage({
      type: 'received',
      content: `General Information:

1. Clinic Hours
2. Locations
3. Services Offered
4. Billing Inquiries
5. Back to Main Menu

Please select an option (1-5):`,
      sender: 'system'
    });
  };

  const showLanguageMenu = () => {
    dispatch({ type: 'SET_CURRENT_MENU', payload: 'language' });
    addMessage({
      type: 'received',
      content: `Language Selection:

1. English
2. Spanish
3. French
4. Back to Main Menu

Please select an option (1-4):`,
      sender: 'system'
    });
  };

  // Input handlers for each menu
  const handleAppointmentInput = (input) => {
    switch (input) {
      case '1':
        addMessage({
          type: 'received',
          content: 'Redirecting you to book a new appointment...',
          sender: 'system'
        });
        dispatch({ type: 'SET_SELECTED_SERVICE', payload: 'book_appointment' });
        break;
      case '2':
        addMessage({
          type: 'received',
          content: 'Loading your upcoming appointments...',
          sender: 'system'
        });
        dispatch({ type: 'SET_SELECTED_SERVICE', payload: 'view_appointments' });
        break;
      case '3':
        addMessage({
          type: 'received',
          content: 'Loading your appointments for cancellation/rescheduling...',
          sender: 'system'
        });
        dispatch({ type: 'SET_SELECTED_SERVICE', payload: 'modify_appointment' });
        break;
      case '4':
        showMainMenu();
        break;
      default:
        addMessage({
          type: 'received',
          content: 'Invalid option. Please select 1-4.',
          sender: 'system'
        });
    }
  };

  const handlePrescriptionInput = (input) => {
    switch (input) {
      case '1':
        addMessage({
          type: 'received',
          content: 'Loading your prescriptions for refill...',
          sender: 'system'
        });
        dispatch({ type: 'SET_SELECTED_SERVICE', payload: 'request_refill' });
        break;
      case '2':
        addMessage({
          type: 'received',
          content: 'Loading your active prescriptions...',
          sender: 'system'
        });
        dispatch({ type: 'SET_SELECTED_SERVICE', payload: 'view_prescriptions' });
        break;
      case '3':
        addMessage({
          type: 'received',
          content: 'Loading your prescription history...',
          sender: 'system'
        });
        dispatch({ type: 'SET_SELECTED_SERVICE', payload: 'prescription_history' });
        break;
      case '4':
        showMainMenu();
        break;
      default:
        addMessage({
          type: 'received',
          content: 'Invalid option. Please select 1-4.',
          sender: 'system'
        });
    }
  };

  const handleOrderStatusInput = (input) => {
    const { prescriptionOrders } = state.sessionData;
    
    if (input.toLowerCase() === 'main') {
      showMainMenu();
      return;
    }
    
    if (prescriptionOrders && prescriptionOrders.length > 0) {
      const orderIndex = parseInt(input) - 1;
      
      if (orderIndex >= 0 && orderIndex < prescriptionOrders.length) {
        const selectedOrder = prescriptionOrders[orderIndex];
        
        let orderDetails = `📋 Prescription Order Details\n\n`;
        orderDetails += `💊 Medication: ${selectedOrder.medication}\n`;
        orderDetails += `📦 Quantity: ${selectedOrder.quantity}\n`;
        orderDetails += `🏪 Pharmacy: ${selectedOrder.pharmacy}\n`;
        orderDetails += `📅 Order Date: ${selectedOrder.orderDate}\n`;
        orderDetails += `📊 Status: ${selectedOrder.status}\n\n`;
        
        if (selectedOrder.status === 'Ready for Pickup') {
          orderDetails += `✅ Your prescription is ready for pickup!\n\n`;
          orderDetails += `📍 Pickup Location: ${selectedOrder.pharmacy}\n`;
          orderDetails += `⏰ Ready Since: ${selectedOrder.readyDate}\n`;
          orderDetails += `📋 Please bring valid ID and insurance card\n\n`;
          orderDetails += `Store hours: Mon-Fri 8AM-9PM, Sat-Sun 9AM-7PM\n`;
        } else if (selectedOrder.status === 'Processing') {
          orderDetails += `⏳ Your prescription is being prepared.\n\n`;
          orderDetails += `⏰ Estimated Ready Time: ${selectedOrder.estimatedReady}\n`;
          orderDetails += `📱 You'll receive an SMS when ready for pickup\n`;
        } else if (selectedOrder.status === 'Shipped') {
          orderDetails += `🚚 Your prescription has been shipped.\n\n`;
          orderDetails += `📦 Tracking Number: ${selectedOrder.trackingNumber}\n`;
          orderDetails += `📱 Track delivery in option 4 from main menu\n`;
        }
        
        orderDetails += `\nReply "main" to return to main menu or "orders" to see all orders.`;
        
        addMessage({
          type: 'received',
          content: orderDetails,
          sender: 'system'
        });
      } else {
        addMessage({
          type: 'received',
          content: `❌ Invalid selection. Please choose 1-${prescriptionOrders.length} or reply "main".`,
          sender: 'system'
        });
      }
    } else if (input === 'orders') {
      showOrderStatusMenu();
    } else {
      addMessage({
        type: 'received',
        content: '❌ Please select a valid order number or reply "main" for main menu.',
        sender: 'system'
      });
    }
  };

  const handleDeliveryTrackingInput = (input) => {
    const { prescriptionDeliveries } = state.sessionData;
    
    if (input.toLowerCase() === 'main') {
      showMainMenu();
      return;
    }
    
    if (prescriptionDeliveries && prescriptionDeliveries.length > 0) {
      const deliveryIndex = parseInt(input) - 1;
      
      if (deliveryIndex >= 0 && deliveryIndex < prescriptionDeliveries.length) {
        const selectedDelivery = prescriptionDeliveries[deliveryIndex];
        
        let trackingDetails = `🚚 Real-Time Delivery Tracking\n\n`;
        trackingDetails += `💊 Medication: ${selectedDelivery.medication}\n`;
        trackingDetails += `📦 Order ID: ${selectedDelivery.id}\n`;
        trackingDetails += `📊 Status: ${selectedDelivery.status}\n\n`;
        
        if (selectedDelivery.status === 'Ready for Pickup') {
          trackingDetails += `🏪 READY FOR PICKUP\n\n`;
          trackingDetails += `📍 Location: ${selectedDelivery.pharmacy}\n`;
          trackingDetails += `📍 Address: ${selectedDelivery.address}\n`;
          trackingDetails += `📞 Phone: ${selectedDelivery.phone}\n`;
          trackingDetails += `⏰ Ready Since: ${selectedDelivery.readyTime}\n`;
          trackingDetails += `📋 Instructions: ${selectedDelivery.pickupInstructions}\n\n`;
          trackingDetails += `💡 Tip: Call ahead to confirm availability\n`;
        } else if (selectedDelivery.status === 'Out for Delivery') {
          trackingDetails += `🚛 OUT FOR DELIVERY\n\n`;
          trackingDetails += `🚚 Courier: ${selectedDelivery.courier}\n`;
          trackingDetails += `📦 Tracking: ${selectedDelivery.trackingNumber}\n`;
          trackingDetails += `⏰ Est. Delivery: ${selectedDelivery.estimatedDelivery}\n`;
          trackingDetails += `📍 Delivery Address: ${selectedDelivery.deliveryAddress}\n`;
          trackingDetails += `📋 Instructions: ${selectedDelivery.deliveryInstructions}\n\n`;
          trackingDetails += `📱 You'll receive SMS updates on delivery progress\n`;
          trackingDetails += `🔔 Delivery notification will be sent upon arrival\n`;
        } else if (selectedDelivery.status === 'Delivered') {
          trackingDetails += `✅ DELIVERED SUCCESSFULLY\n\n`;
          trackingDetails += `📅 Delivered: ${selectedDelivery.deliveredDate}\n`;
          trackingDetails += `📍 Location: ${selectedDelivery.deliveredTo}\n`;
          trackingDetails += `📸 Photo: ${selectedDelivery.deliveryPhoto}\n`;
          trackingDetails += `🚚 Courier: ${selectedDelivery.courier}\n\n`;
          trackingDetails += `✅ Delivery confirmed and completed\n`;
          trackingDetails += `📋 Please verify you received your medication\n`;
        }
        
        trackingDetails += `\nReply "main" for main menu or "tracking" to see all deliveries.`;
        
        addMessage({
          type: 'received',
          content: trackingDetails,
          sender: 'system'
        });
      } else {
        addMessage({
          type: 'received',
          content: `❌ Invalid selection. Please choose 1-${prescriptionDeliveries.length} or reply "main".`,
          sender: 'system'
        });
      }
    } else if (input === 'tracking') {
      showDeliveryTrackingMenu();
    } else {
      addMessage({
        type: 'received',
        content: '❌ Please select a valid delivery number or reply "main" for main menu.',
        sender: 'system'
      });
    }
  };

  const handleDoctorDetailsInput = (input) => {
    switch (input) {
      case '1':
        addMessage({
          type: 'received',
          content: `👩‍⚕️ Dr. Sarah Johnson - Primary Care

🎓 Education: MD from Johns Hopkins
📅 Experience: 15 years
🗣️ Languages: English, Spanish
⏰ Availability: Mon-Fri 8:00 AM - 5:00 PM
⭐ Rating: 4.8/5
✅ Accepting New Patients: Yes

📋 Specializations:
• General Medicine
• Preventive Care
• Health Screenings
• Chronic Disease Management

📞 To book an appointment, return to main menu and select "Book an Appointment"

Reply "main" to return to main menu or "doctors" to see all doctors again.`,
          sender: 'system'
        });
        break;
      case '2':
        addMessage({
          type: 'received',
          content: `👨‍⚕️ Dr. Michael Chen - Cardiology

🎓 Education: MD from Harvard Medical School
📅 Experience: 12 years
🗣️ Languages: English, Mandarin
⏰ Availability: Mon-Thu 9:00 AM - 4:00 PM
⭐ Rating: 4.9/5
❌ Accepting New Patients: No

📋 Specializations:
• Heart Disease
• Hypertension
• Arrhythmia
• Preventive Cardiology

📞 To book an appointment, return to main menu and select "Book an Appointment"

Reply "main" to return to main menu or "doctors" to see all doctors again.`,
          sender: 'system'
        });
        break;
      case '3':
        addMessage({
          type: 'received',
          content: `👩‍⚕️ Dr. Emily Rodriguez - Dermatology

🎓 Education: MD from Stanford University
📅 Experience: 8 years
🗣️ Languages: English, Spanish
⏰ Availability: Tue-Sat 10:00 AM - 6:00 PM
⭐ Rating: 4.7/5
✅ Accepting New Patients: Yes

📋 Specializations:
• Skin Cancer Screening
• Acne Treatment
• Cosmetic Dermatology
• Pediatric Dermatology

📞 To book an appointment, return to main menu and select "Book an Appointment"

Reply "main" to return to main menu or "doctors" to see all doctors again.`,
          sender: 'system'
        });
        break;
      case '4':
        showMainMenu();
        break;
      default:
        if (input.toLowerCase() === 'main') {
          showMainMenu();
        } else if (input.toLowerCase() === 'doctors') {
          showDoctorDetailsMenu();
        } else {
          addMessage({
            type: 'received',
            content: 'Invalid option. Please select 1-4, or reply "main" for main menu.',
            sender: 'system'
          });
        }
    }
  };

  const handleGeneralInfoInput = (input) => {
    switch (input) {
      case '1':
        addMessage({
          type: 'received',
          content: `Clinic Hours:

Monday - Friday: 8:00 AM - 6:00 PM
Saturday: 9:00 AM - 4:00 PM
Sunday: Closed

Emergency services available 24/7.`,
          sender: 'system'
        });
        setTimeout(() => showGeneralInfoMenu(), 3000);
        break;
      case '2':
        addMessage({
          type: 'received',
          content: `Our Locations:

Main Clinic:
123 Healthcare Ave, Medical City, MC 12345
Phone: (555) 123-4567

East Branch:
456 Wellness St, Health Town, HT 67890
Phone: (555) 987-6543`,
          sender: 'system'
        });
        setTimeout(() => showGeneralInfoMenu(), 3000);
        break;
      case '3':
        addMessage({
          type: 'received',
          content: `Services Offered:

• Primary Care
• Specialist Consultations
• Diagnostic Tests
• Prescription Services
• Preventive Care
• Telehealth Services
• Emergency Care`,
          sender: 'system'
        });
        setTimeout(() => showGeneralInfoMenu(), 3000);
        break;
      case '4':
        addMessage({
          type: 'received',
          content: 'Connecting you to billing department...',
          sender: 'system'
        });
        dispatch({ type: 'SET_SELECTED_SERVICE', payload: 'billing_inquiry' });
        break;
      case '5':
        showMainMenu();
        break;
      default:
        addMessage({
          type: 'received',
          content: 'Invalid option. Please select 1-5.',
          sender: 'system'
        });
    }
  };

  // New Appointment Booking Flow
  const startAppointmentBooking = () => {
    dispatch({ type: 'SET_CURRENT_MENU', payload: 'appointment_doctor_selection' });
    dispatch({ type: 'SET_SHOW_QUICK_REPLIES', payload: true });
    dispatch({ type: 'SET_APPOINTMENT_BOOKING', payload: { step: 'doctor_selection' } });
    
    addMessage({
      type: 'received',
      content: `👩‍⚕️ Available Doctors

Please select a doctor for your appointment:

1. Dr. Sarah Johnson - Primary Care
   Experience: 15 years

2. Dr. Michael Chen - Cardiology  
   Experience: 12 years

3. Dr. Emily Rodriguez - Dermatology
   Experience: 8 years

Please reply with 1, 2, or 3 to select your doctor.`,
      sender: 'system'
    });
  };

  const handleAppointmentDoctorSelection = (input) => {
    const doctors = [
      { id: 'DOC001', name: 'Dr. Sarah Johnson', specialty: 'Primary Care' },
      { id: 'DOC002', name: 'Dr. Michael Chen', specialty: 'Cardiology' },
      { id: 'DOC003', name: 'Dr. Emily Rodriguez', specialty: 'Dermatology' }
    ];

    const doctorIndex = parseInt(input) - 1;
    if (doctorIndex >= 0 && doctorIndex < doctors.length) {
      const selectedDoctor = doctors[doctorIndex];
      dispatch({ type: 'SET_APPOINTMENT_BOOKING', payload: { 
        selectedDoctor: selectedDoctor,
        step: 'datetime_selection' 
      }});
      dispatch({ type: 'SET_CURRENT_MENU', payload: 'appointment_datetime_selection' });
      
      showDoctorAvailability(selectedDoctor);
    } else {
      addMessage({
        type: 'received',
        content: '❌ Invalid selection. Please choose 1, 2, or 3.',
        sender: 'system'
      });
    }
  };

  const showDoctorAvailability = (doctor) => {
    const availabilityData = {
      'Dr. Sarah Johnson': [
        { date: '2025-08-15', times: ['9:00 AM', '11:00 AM', '3:00 PM'] },
        { date: '2025-08-16', times: ['10:00 AM', '2:00 PM', '4:00 PM'] }
      ],
      'Dr. Michael Chen': [
        { date: '2025-08-18', times: ['1:00 PM', '3:30 PM'] },
        { date: '2025-08-19', times: ['9:30 AM', '2:30 PM'] }
      ],
      'Dr. Emily Rodriguez': [
        { date: '2025-08-17', times: ['10:00 AM', '1:00 PM', '4:00 PM'] },
        { date: '2025-08-20', times: ['9:00 AM', '11:30 AM', '3:30 PM'] }
      ]
    };

    const availability = availabilityData[doctor.name] || [];
    let availabilityText = `📅 Available Appointments with ${doctor.name}\n\n`;
    let optionNumber = 1;
    const dateTimeOptions = [];

    availability.forEach(dateSlot => {
      availabilityText += `${dateSlot.date}:\n`;
      dateSlot.times.forEach(time => {
        availabilityText += `${optionNumber}. ${time}\n`;
        dateTimeOptions.push({
          option: optionNumber,
          date: dateSlot.date,
          time: time
        });
        optionNumber++;
      });
      availabilityText += '\n';
    });

    dispatch({ type: 'UPDATE_SESSION_DATA', payload: { dateTimeOptions } });

    addMessage({
      type: 'received',
      content: `${availabilityText}Please select your preferred appointment slot (1-${dateTimeOptions.length}):`,
      sender: 'system'
    });
  };

  const handleAppointmentDateTimeSelection = (input) => {
    const { dateTimeOptions } = state.sessionData;
    const optionIndex = parseInt(input) - 1;
    
    if (optionIndex >= 0 && optionIndex < dateTimeOptions.length) {
      const selectedSlot = dateTimeOptions[optionIndex];
      dispatch({ type: 'SET_APPOINTMENT_BOOKING', payload: { 
        selectedDate: selectedSlot.date,
        selectedTime: selectedSlot.time,
        step: 'confirmation'
      }});
      dispatch({ type: 'SET_CURRENT_MENU', payload: 'appointment_confirmation' });
      
      showAppointmentConfirmation();
    } else {
      addMessage({
        type: 'received',
        content: `❌ Invalid selection. Please choose a number between 1-${dateTimeOptions.length}.`,
        sender: 'system'
      });
    }
  };

  const showAppointmentConfirmation = () => {
    const { selectedDoctor, selectedDate, selectedTime } = state.appointmentBooking;
    
    addMessage({
      type: 'received',
      content: `📋 Appointment Confirmation

Doctor: ${selectedDoctor.name}
Specialty: ${selectedDoctor.specialty}
Date: ${selectedDate}
Time: ${selectedTime}

Please confirm your appointment:

1. Confirm Appointment ✅
2. Modify Appointment 🔄

Reply with 1 to confirm or 2 to modify.`,
      sender: 'system'
    });
  };

  const handleAppointmentConfirmation = (input) => {
    const { selectedDoctor, selectedDate, selectedTime } = state.appointmentBooking;
    
    if (input === '1') {
      // Confirm appointment
      const appointmentId = `APT-${Date.now().toString().slice(-6)}`;
      
      dispatch({ type: 'SET_APPOINTMENT_BOOKING', payload: { step: 'acknowledgment' }});
      dispatch({ type: 'SET_CURRENT_MENU', payload: 'appointment_acknowledgment' });
      dispatch({ type: 'SET_SHOW_QUICK_REPLIES', payload: false });
      
      addMessage({
        type: 'received',
        content: `✅ Appointment Confirmed!

Appointment ID: ${appointmentId}
Doctor: ${selectedDoctor.name}
Date: ${selectedDate}  
Time: ${selectedTime}

📧 Confirmation details sent to your registered email
📱 SMS reminder will be sent 24 hours before

Important Notes:
• Please arrive 15 minutes early
• Bring a valid ID and insurance card
• Cancel at least 24 hours in advance if needed

Thank you for choosing our healthcare services!

Reply "main" to return to main menu or ask if you need anything else.`,
        sender: 'system'
      });

      // Create ticket
      if (typeof createTicketFromChat === 'function') {
        createTicketFromChat('appointment', 
          `Appointment booked with ${selectedDoctor.name} on ${selectedDate} at ${selectedTime}`, 
          'medium'
        );
      }
      
    } else if (input === '2') {
      // Modify appointment - go back to doctor selection
      dispatch({ type: 'SET_APPOINTMENT_BOOKING', payload: { 
        selectedDoctor: null,
        selectedDate: null,
        selectedTime: null,
        step: 'doctor_selection' 
      }});
      
      addMessage({
        type: 'received',
        content: '🔄 Let\'s start over with your appointment booking...',
        sender: 'system'
      });
      
      setTimeout(() => {
        startAppointmentBooking();
      }, 1000);
    } else {
      addMessage({
        type: 'received',
        content: '❌ Please reply with 1 to confirm or 2 to modify.',
        sender: 'system'
      });
    }
  };

  // New Prescription Refill Flow
  const startPrescriptionRefill = () => {
    if (!state.phoneNumber || !state.isAuthenticated) {
      addMessage({
        type: 'received',
        content: '🔐 For prescription refills, we need to verify your identity first. You should have already entered your phone number. Please contact support if you need assistance.',
        sender: 'system'
      });
      return;
    }

    dispatch({ type: 'SET_CURRENT_MENU', payload: 'prescription_otp_verification' });
    dispatch({ type: 'SET_SHOW_QUICK_REPLIES', payload: false });
    dispatch({ type: 'SET_PRESCRIPTION_REFILL', payload: { step: 'otp_verification' } });
    
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    
    addMessage({
      type: 'received',
      content: `🔒 OTP Verification Required

For security, we've sent a 6-digit OTP to your registered number: ${state.phoneNumber}

Your OTP: ${otp} (For demo purposes)

Please enter the OTP to proceed with prescription refill:`,
      sender: 'system'
    });

    dispatch({ type: 'UPDATE_SESSION_DATA', payload: { expectedOTP: otp } });
  };

  const handlePrescriptionOTPVerification = (input) => {
    const { expectedOTP } = state.sessionData;
    
    if (input === expectedOTP) {
      // OTP verified, load patient prescriptions
      dispatch({ type: 'SET_PRESCRIPTION_REFILL', payload: { step: 'prescription_selection' } });
      loadPatientPrescriptions();
    } else {
      addMessage({
        type: 'received',
        content: '❌ Invalid OTP. Please try again or contact support.',
        sender: 'system'
      });
    }
  };

  const loadPatientPrescriptions = async () => {
    // Mock patient data based on phone number
    const mockPatientData = {
      '+1234567890': {
        name: 'John Smith',
        prescriptions: [
          {
            id: 'RX001',
            medicationName: 'Lisinopril 10mg',
            prescribedBy: 'Dr. Sarah Johnson',
            refillsRemaining: 2,
            lastFilled: '2025-07-15',
            nextRefillDate: '2025-08-15',
            dosage: '10mg once daily',
            quantity: '30 tablets',
            status: 'active'
          },
          {
            id: 'RX003',
            medicationName: 'Atorvastatin 20mg',
            prescribedBy: 'Dr. Michael Chen',
            refillsRemaining: 1,
            lastFilled: '2025-07-01',
            nextRefillDate: '2025-08-01',
            dosage: '20mg once daily',
            quantity: '30 tablets',
            status: 'active'
          }
        ]
      },
      '+19876543210': {
        name: 'Sarah Johnson',
        prescriptions: [
          {
            id: 'RX004',
            medicationName: 'Metformin 500mg',
            prescribedBy: 'Dr. Emily Rodriguez',
            refillsRemaining: 3,
            lastFilled: '2025-07-10',
            nextRefillDate: '2025-08-10',
            dosage: '500mg twice daily',
            quantity: '60 tablets',
            status: 'active'
          }
        ]
      }
    };

    const patientData = mockPatientData[state.phoneNumber];
    
    if (!patientData) {
      addMessage({
        type: 'received',
        content: '❌ No prescription records found for your phone number. Please contact your healthcare provider.',
        sender: 'system'
      });
      return;
    }

    const activePrescriptions = patientData.prescriptions.filter(rx => rx.status === 'active');
    
    if (activePrescriptions.length === 0) {
      addMessage({
        type: 'received',
        content: '📋 No active prescriptions available for refill. Please contact your doctor for new prescriptions.',
        sender: 'system'
      });
      return;
    }

    dispatch({ type: 'SET_PRESCRIPTION_REFILL', payload: { patientData } });
    dispatch({ type: 'SET_CURRENT_MENU', payload: 'prescription_selection' });
    dispatch({ type: 'SET_SHOW_QUICK_REPLIES', payload: true });

    let prescriptionList = `💊 Your Active Prescriptions\n\nHello ${patientData.name}, please select which prescription you'd like to refill:\n\n`;
    
    activePrescriptions.forEach((rx, index) => {
      prescriptionList += `${index + 1}. ${rx.medicationName}\n`;
      prescriptionList += `   Prescribed by: ${rx.prescribedBy}\n`;
      prescriptionList += `   Refills remaining: ${rx.refillsRemaining}\n`;
      prescriptionList += `   Last filled: ${rx.lastFilled}\n\n`;
    });

    addMessage({
      type: 'received',
      content: prescriptionList + `Please reply with the number (1-${activePrescriptions.length}) of the prescription you want to refill:`,
      sender: 'system'
    });
  };

  const handlePrescriptionSelection = (input) => {
    const { patientData } = state.prescriptionRefill;
    const activePrescriptions = patientData?.prescriptions.filter(rx => rx.status === 'active') || [];
    const prescriptionIndex = parseInt(input) - 1;
    
    if (prescriptionIndex >= 0 && prescriptionIndex < activePrescriptions.length) {
      const selectedPrescription = activePrescriptions[prescriptionIndex];
      
      dispatch({ type: 'SET_PRESCRIPTION_REFILL', payload: { 
        selectedPrescription,
        step: 'confirmation' 
      }});
      dispatch({ type: 'SET_CURRENT_MENU', payload: 'prescription_confirmation' });
      
      showPrescriptionDetails(selectedPrescription);
    } else {
      addMessage({
        type: 'received',
        content: `❌ Invalid selection. Please choose a number between 1-${activePrescriptions.length}.`,
        sender: 'system'
      });
    }
  };

  const showPrescriptionDetails = (prescription) => {
    addMessage({
      type: 'received',
      content: `💊 Prescription Refill Details

Medication: ${prescription.medicationName}
Prescribed by: ${prescription.prescribedBy}
Dosage: ${prescription.dosage}
Quantity: ${prescription.quantity}
Refills Remaining: ${prescription.refillsRemaining}
Next Refill Date: ${prescription.nextRefillDate}

Do you want to refill this prescription now?

1. Yes, Refill Now ✅
2. No, Go Back ❌

Reply with 1 or 2:`,
      sender: 'system'
    });
  };

  const handlePrescriptionConfirmation = (input) => {
    const { selectedPrescription, patientData } = state.prescriptionRefill;
    
    if (input === '1') {
      // Confirm refill
      const refillId = `RF-${Date.now().toString().slice(-6)}`;
      
      dispatch({ type: 'SET_SHOW_QUICK_REPLIES', payload: false });
      
      addMessage({
        type: 'received',
        content: `✅ Prescription Refill Confirmed!

Refill ID: ${refillId}
Medication: ${selectedPrescription.medicationName}
Quantity: ${selectedPrescription.quantity}
Estimated Ready Time: 2-4 hours

📧 Confirmation sent to your email
📱 SMS notification when ready for pickup

Pickup Location: Your preferred pharmacy
Remaining Refills: ${selectedPrescription.refillsRemaining - 1}

Thank you for using our prescription refill service!

Reply "main" to return to main menu.`,
        sender: 'system'
      });

      // Set menu state to handle "main" command
      dispatch({ type: 'SET_CURRENT_MENU', payload: 'prescription_acknowledgment' });

      // Create ticket
      if (typeof createTicketFromChat === 'function') {
        createTicketFromChat('prescription', 
          `Prescription refill: ${selectedPrescription.medicationName} for ${patientData.name}`, 
          'medium'
        );
      }
      
    } else if (input === '2') {
      // Go back to prescription selection
      dispatch({ type: 'SET_PRESCRIPTION_REFILL', payload: { 
        selectedPrescription: null,
        step: 'prescription_selection' 
      }});
      
      const activePrescriptions = patientData.prescriptions.filter(rx => rx.status === 'active');
      dispatch({ type: 'SET_CURRENT_MENU', payload: 'prescription_selection' });
      
      let prescriptionList = `💊 Your Active Prescriptions\n\nPlease select which prescription you'd like to refill:\n\n`;
      
      activePrescriptions.forEach((rx, index) => {
        prescriptionList += `${index + 1}. ${rx.medicationName}\n`;
        prescriptionList += `   Prescribed by: ${rx.prescribedBy}\n`;
        prescriptionList += `   Refills remaining: ${rx.refillsRemaining}\n\n`;
      });

      addMessage({
        type: 'received',
        content: prescriptionList + `Please reply with the number (1-${activePrescriptions.length}):`,
        sender: 'system'
      });
    } else {
      addMessage({
        type: 'received',
        content: '❌ Please reply with 1 to confirm or 2 to go back.',
        sender: 'system'
      });
    }
  };

  const handleLanguageInput = (input) => {
    const languages = {
      '1': { code: 'en', name: 'English' },
      '2': { code: 'es', name: 'Spanish' },
      '3': { code: 'fr', name: 'French' }
    };

    if (languages[input]) {
      dispatch({ type: 'SET_LANGUAGE', payload: languages[input].code });
      addMessage({
        type: 'received',
        content: `Language changed to ${languages[input].name}.`,
        sender: 'system'
      });
      setTimeout(() => showMainMenu(), 1500);
    } else if (input === '4') {
      showMainMenu();
    } else {
      addMessage({
        type: 'received',
        content: 'Invalid option. Please select 1-4.',
        sender: 'system'
      });
    }
  };

  const handlePhoneInput = (input) => {
    const phoneNumber = input.trim();
    
    // Basic phone number validation
    const phoneRegex = /^\+?[1-9]\d{1,14}$/;
    
    if (!phoneRegex.test(phoneNumber)) {
      addMessage({
        type: 'received',
        content: `❌ Invalid phone number format. 

Please enter a valid phone number with country code:
• Example: +1234567890
• Must start with country code (+1, +91, etc.)
• 10-15 digits total
• No spaces or special characters except +

Please try again:`,
        sender: 'system'
      });
      return;
    }

    // Simulate phone number verification
    setTimeout(() => {
      // Mock data check - in real app this would be an API call
      const mockUsers = [
        '+1234567890',
        '+19876543210', 
        '+15551234567',
        '+12025551234',
        '+15105551357'
      ];

      if (mockUsers.includes(phoneNumber)) {
        // Set phone number and authentication state
        dispatch({ type: 'SET_PHONE_NUMBER', payload: phoneNumber });
        dispatch({ type: 'SET_AUTHENTICATED', payload: true });
        dispatch({ type: 'SET_CURRENT_MENU', payload: 'main' });
        
        addMessage({
          type: 'received',
          content: `✅ Phone number verified successfully!

Welcome back! Your identity has been confirmed.

How can I help you today?`,
          sender: 'system'
        });
        
        setTimeout(() => {
          showMainMenu();
        }, 1500);
      } else {
        addMessage({
          type: 'received',
          content: `❌ Phone number not found in our records.

This number (${phoneNumber}) is not registered with us.

Would you like to:
1. Try a different number
2. Enroll as a new patient
3. Contact support

Please reply with 1, 2, or 3.`,
          sender: 'system'
        });
        dispatch({ type: 'SET_CURRENT_MENU', payload: 'phone_not_found' });
        dispatch({ type: 'SET_SHOW_QUICK_REPLIES', payload: true });
      }
    }, 2000);

    addMessage({
      type: 'received',
      content: `🔍 Verifying phone number ${phoneNumber}...

Please wait while we check our records.`,
      sender: 'system'
    });
  };

  const handleNewPatientInput = (input) => {
    switch (input) {
      case '1':
        // Request callback
        addMessage({
          type: 'received',
          content: `📞 Callback Request

Our patient enrollment team will call you within 24 hours to help you get started.

Please provide your preferred callback number and time:
• Morning (9 AM - 12 PM)
• Afternoon (12 PM - 5 PM)  
• Evening (5 PM - 8 PM)

Example: +1234567890, Morning

Or reply "main" to return to main options.`,
          sender: 'system'
        });
        dispatch({ type: 'SET_CURRENT_MENU', payload: 'callback_request' });
        break;
      case '2':
        // Clinic locations
        addMessage({
          type: 'received',
          content: `🏥 Our Clinic Locations

📍 Main Campus
123 Healthcare Blvd, Medical City, MC 12345
📞 (555) 123-4567
🕒 Mon-Fri: 8AM-6PM, Sat: 9AM-2PM

📍 Downtown Branch  
456 Central Ave, Downtown, MC 12346
📞 (555) 234-5678
🕒 Mon-Fri: 8AM-6PM, Sat: 9AM-2PM

Services Available:
• Primary Care • Cardiology • Dermatology
• Lab Services • Imaging • Pharmacy

Would you like more information about our services? Reply "services" or "main" for main menu.`,
          sender: 'system'
        });
        dispatch({ type: 'SET_CURRENT_MENU', payload: 'location_info' });
        break;
      case '3':
        // General information
        addMessage({
          type: 'received',
          content: `ℹ️ General Information

🩺 Our Services:
• Primary Care & Family Medicine
• Telehealth Consultations
• Lab & Imaging Services
• Prescription Management
• Emergency Care
• Preventive Care Programs

💳 Insurance & Billing:
• Most major insurance accepted
• Payment plans available
• Billing questions: (555) 999-0000

📱 Patient Portal:
• Access medical records
• Schedule appointments
• Request prescription refills
• View test results

Need specific information? Reply "billing", "portal", or "main" for main menu.`,
          sender: 'system'
        });
        dispatch({ type: 'SET_CURRENT_MENU', payload: 'general_info_new' });
        break;
      case '4':
        // Back to main options
        dispatch({ type: 'SET_CURRENT_MENU', payload: 'welcome' });
        addMessage({
          type: 'received',
          content: `Please choose one of the following options:

🔹 1: I'm an existing patient (Enter your registered mobile number)
🔹 2: I'm a new patient (Need to enroll)

Reply with 1 or 2 to continue.`,
          sender: 'system'
        });
        break;
      default:
        addMessage({
          type: 'received',
          content: `❌ Invalid option. Please reply with 1, 2, 3, or 4.`,
          sender: 'system'
        });
        break;
    }
  };

  const handlePhoneNotFoundInput = (input) => {
    switch (input) {
      case '1':
        // Try different number
        dispatch({ type: 'SET_CURRENT_MENU', payload: 'phone_input' });
        addMessage({
          type: 'received',
          content: `📱 Please enter your registered mobile number:

Format: +1234567890 (with country code)`,
          sender: 'system'
        });
        break;
      case '2':
        // Enroll as new patient
        dispatch({ type: 'SET_CURRENT_MENU', payload: 'new_patient' });
        addMessage({
          type: 'received',
          content: `🆕 Welcome new patient! 

How would you like to get started?

1. Request a callback from our team
2. Find clinic locations and contact info
3. Get general information about our services
4. Back to main options

Please reply with 1, 2, 3, or 4.`,
          sender: 'system'
        });
        break;
      case '3':
        // Contact support
        addMessage({
          type: 'received',
          content: `📞 Contact Support

For immediate assistance:
• Phone: (555) 123-4567
• Email: support@healthcareprovider.com
• Hours: Mon-Fri 8AM-6PM

Our support team will help you with:
• Account registration issues
• Phone number verification
• Technical problems
• General inquiries

Reply "main" to return to main menu.`,
          sender: 'system'
        });
        dispatch({ type: 'SET_CURRENT_MENU', payload: 'contact_support' });
        break;
      default:
        addMessage({
          type: 'received',
          content: `❌ Please reply with 1, 2, or 3.`,
          sender: 'system'
        });
        break;
    }
  };

  const handleNewPatientFollowUp = (input) => {
    const trimmedInput = input.toLowerCase();
    
    if (trimmedInput === 'main') {
      dispatch({ type: 'SET_CURRENT_MENU', payload: 'welcome' });
      addMessage({
        type: 'received',
        content: `Please choose one of the following options:

🔹 1: I'm an existing patient (Enter your registered mobile number)
🔹 2: I'm a new patient (Need to enroll)

Reply with 1 or 2 to continue.`,
        sender: 'system'
      });
    } else if (state.currentMenu === 'callback_request') {
      // Handle callback request details
      if (input.includes('+') && (input.includes('morning') || input.includes('afternoon') || input.includes('evening'))) {
        addMessage({
          type: 'received',
          content: `✅ Callback Request Confirmed

Your callback request has been submitted:
${input}

Our enrollment team will contact you within 24 hours.

Reference ID: CB-${Date.now().toString().slice(-6)}

Reply "main" to return to main options.`,
          sender: 'system'
        });
        
        // Create ticket for callback request
        if (typeof createTicketFromChat === 'function') {
          createTicketFromChat('callback', `New patient callback request: ${input}`, 'medium');
        }
      } else {
        addMessage({
          type: 'received',
          content: `❌ Please provide callback details in format:
+1234567890, Morning

Or reply "main" for main menu.`,
          sender: 'system'
        });
      }
    } else if (trimmedInput === 'services') {
      addMessage({
        type: 'received',
        content: `🏥 Detailed Services

Primary Care:
• Annual check-ups • Chronic disease management
• Preventive care • Vaccinations

Specialty Care:
• Cardiology • Dermatology • Endocrinology

Diagnostic Services:
• Laboratory testing • X-rays • Ultrasounds
• MRI/CT scans • EKG

Additional Services:
• Telehealth consultations • Mental health
• Physical therapy • Nutrition counseling

Reply "main" for main menu or ask about specific services.`,
        sender: 'system'
      });
    } else if (['billing', 'portal'].includes(trimmedInput)) {
      const content = trimmedInput === 'billing' 
        ? `💳 Billing Information

• Most major insurance plans accepted
• Flexible payment plans available
• Online bill pay through patient portal
• Billing questions: (555) 999-0000
• Email: billing@healthcareprovider.com

Reply "main" for main menu.`
        : `📱 Patient Portal

Access your healthcare online:
• Schedule appointments
• View test results
• Request prescription refills
• Secure messaging with providers
• Update personal information

Registration required - sign up at our clinic or online.

Reply "main" for main menu.`;
        
      addMessage({
        type: 'received',
        content,
        sender: 'system'
      });
    } else {
      addMessage({
        type: 'received',
        content: `For more help, reply "main" to return to main menu.`,
        sender: 'system'
      });
    }
  };

  const setTyping = (isTyping) => {
    dispatch({ type: 'SET_TYPING', payload: isTyping });
  };

  const clearChat = () => {
    dispatch({ type: 'CLEAR_CHAT' });
  };

  // Ticket creation functionality
  const createTicketFromChat = (requestType, requestDetails, priority = 'medium') => {
    const ticketData = {
      type: requestType.toLowerCase().replace(/\s+/g, '_'),
      phoneNumber: state.phoneNumber || 'N/A',
      request: requestDetails,
      priority: priority,
      status: 'open'
    };

    // If we have access to ticket service (when used in agent portal), create ticket
    if (window.ticketService && typeof window.ticketService.createTicket === 'function') {
      window.ticketService.createTicket(ticketData);
    }

    return ticketData;
  };

  const value = {
    ...state,
    addMessage,
    addMessages,
    sendMessage,
    setTyping,
    clearChat,
    showMainMenu,
    createTicketFromChat
  };

  return (
    <ChatContext.Provider value={value}>
      {children}
    </ChatContext.Provider>
  );
};

export const useChat = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
};
