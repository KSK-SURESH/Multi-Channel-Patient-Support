# Complete Test Data Guide - Smart Patient Support System

## 🧪 Comprehensive Test Data for All Flows

This guide provides **ONE COMPLETE TEST USER** that can test ALL flows in the application, along with additional test scenarios.

---

## 🎯 **PRIMARY TEST USER - John Smith**

### **Phone Number:** `+1234567890`
### **OTP:** `123456`
### **Patient ID:** `P001`

This user has comprehensive data for testing ALL features:

### ✅ **What This User Can Test:**

#### 🔐 **Authentication Flow**
- Phone verification with `+1234567890`
- OTP verification with `123456`
- Session management and persistence

#### 📅 **Appointment Management** 
- **Existing Appointments:** Has confirmed appointment with Dr. Sarah Johnson on 2025-08-10 at 10:00 AM
- **Available Doctors:** Can book with Dr. Sarah Johnson, Dr. Michael Chen, Dr. Emily Rodriguez
- **Available Slots:** Multiple time slots available for booking
- **Booking Flow:** Complete appointment booking from doctor selection to confirmation
- **Modification:** Can cancel/reschedule existing appointments

#### 💊 **Prescription Refill**
- **Active Prescriptions:**
  - Lisinopril 10mg (2 refills remaining) - Can be refilled
  - Atorvastatin 20mg (1 refill remaining) - Can be refilled
- **Prescription Details:** Full medication information with dosage and instructions
- **Refill Process:** Complete OTP verification → prescription selection → confirmation
- **Low Stock Warnings:** Tracks remaining pills and refill dates

#### 📦 **Order Tracking**
- **Active Orders:**
  - ORD001: Blood Pressure Monitor & Test Strips (Shipped - Tracking: 1Z123456789)
  - ORD002: Diabetic Supplies Kit (Processing)
- **Delivery Tracking:** Real-time status updates with estimated delivery times
- **Order History:** Complete purchase history with details

#### 🆘 **Support Features**
- **Live Agent:** Can create support tickets
- **Callback Requests:** Can request callbacks with preferred times
- **Support History:** Has multiple ticket types in system

---

## 🔄 **Complete Test Flow Script**

### **Step 1: Authentication**
1. Open application
2. Select "1: I'm an existing patient"
3. Enter: `+1234567890`
4. Enter OTP: `123456`
5. ✅ **Result:** Should authenticate successfully and show main menu

### **Step 2: Appointment Management**
1. From main menu, select "1" (Book Appointment)
2. Select doctor (1, 2, or 3)
3. Select available time slot
4. Confirm appointment
5. ✅ **Result:** Should create appointment and show confirmation
6. **Alternative:** Select "2" to view existing appointments

### **Step 3: Prescription Refill**
1. From main menu, select "2" (Prescription Refill)
2. Enter OTP when prompted: `123456`
3. Select prescription (1 or 2)
4. Review prescription details
5. Confirm refill (select "1")
6. ✅ **Result:** Should process refill and show confirmation with refill ID, timing, and pickup details
7. Reply "main" to return to main menu
8. ✅ **Result:** Should successfully return to main menu

### **Step 4: Prescription Order Status**
1. From main menu, select "3" (Check Order Status) 
2. Shows all prescription orders automatically for authenticated patient
3. Select order number (1 or 2) to view detailed status
4. Each order shows: medication, quantity, pharmacy, status, dates, pickup/delivery info
5. ✅ **Result:** Should show comprehensive prescription order tracking

### **Step 5: Prescription Delivery Tracking**
1. From main menu, select "4" (Track Delivery)
2. Shows all prescription deliveries automatically for authenticated patient
3. Select delivery number to view real-time tracking details
4. Shows different info based on status: Ready for Pickup, Out for Delivery, Delivered
5. ✅ **Result:** Should show detailed delivery tracking with courier info, addresses, timing

### **Step 6: Doctor Information**
1. From main menu, select "5" (Doctor Details)
2. All available doctors are displayed automatically
3. Select doctor (1, 2, or 3) to view detailed information
4. Each doctor shows: education, experience, languages, availability, rating, specializations
5. ✅ **Result:** Should show comprehensive doctor profiles and information

### **Step 7: General Information**
1. From main menu, select "6" (General Info)
2. Test different options:
   - Clinic hours
   - Locations
   - Services offered
3. ✅ **Result:** Should show hospital information

### **Step 8: Language Selection**
1. From main menu, select "7" (Language)
2. Switch between English and Spanish
3. ✅ **Result:** Should update interface language

---

## 👥 **Additional Test Users**

### **Sarah Johnson - `+19876543210`**
- **OTP:** `654321`
- **Patient ID:** `P002`
- **Specialties:** Has appointment rescheduling scenario, different prescriptions
- **Use Case:** Test different user data and scenarios

### **Mike Chen - `+15551234567`**
- **OTP:** `123456`
- **Patient ID:** `P003`
- **Specialties:** Has different medication (Albuterol inhaler)
- **Use Case:** Test respiratory medication management

### **Emily Davis - `+12025551234`**
- **OTP:** `123456` 
- **Patient ID:** `P004`
- **Specialties:** Multiple prescriptions, different pharmacy
- **Use Case:** Test complex prescription scenarios

### **Jennifer Lee - `+15105551357`**
- **OTP:** `123456`
- **Patient ID:** `P005`  
- **Specialties:** No prescriptions (test empty states)
- **Use Case:** Test edge cases and empty data scenarios

---

## 🚨 **Edge Cases to Test**

### **Invalid Scenarios:**
- Wrong phone number: `+1999999999` (should show "new patient" flow)
- Wrong OTP: `111111` (should show error)
- Invalid selections: Enter "99" for menu options (should show error)

### **Empty States:**
- Use Jennifer Lee (`+15105551357`) to test empty prescription list
- Test with no orders, no appointments

### **Error Handling:**
- Network errors (disconnect internet)
- Invalid input formats
- Session timeout scenarios

---

## 🎭 **Agent Portal Testing**

### **Access Agent Portal:**
1. Open: `http://localhost:3000/agent`
2. **View tickets created from patient interactions**
3. **Test ticket management:**
   - Update ticket status
   - Add agent notes
   - Assign tickets to agents

### **Sample Tickets Available:**
- Appointment bookings from John Smith
- Prescription refills
- Billing inquiries
- Technical support issues
- General information requests

---

## 📱 **Mobile Testing**

Test the same flows on mobile devices:
- **Responsive design**
- **Touch interactions**
- **WhatsApp-like experience**
- **Keyboard behavior for OTP input**

---

## 🔧 **Developer Testing Tools**

### **Mock Data Locations:**
- `mock/db.json` - Basic user and appointment data
- `mock/ivrMockData.json` - Comprehensive test data
- `src/contexts/ChatContext.js` - Hardcoded mock data for chat flows

### **Quick Reset:**
- Clear browser localStorage to reset session
- Refresh page to restart chat flow
- Use "main" command to return to main menu

---

## ✅ **Success Criteria**

A complete test should verify:
- ✅ All authentication flows work
- ✅ All 8 main menu options are functional
- ✅ Data persistence across sessions
- ✅ Error handling works properly
- ✅ Mobile responsive design
- ✅ Agent portal integration
- ✅ Support ticket creation
- ✅ Real-time updates and feedback

---

## 🎯 **Recommended Test Sequence**

**For comprehensive testing, use John Smith (`+1234567890`) as your primary test user and follow the complete test flow script above. This single user has all the necessary data to test every feature in the application.**

**Additional users can be used to test edge cases and different scenarios, but John Smith provides the most complete testing experience.**
