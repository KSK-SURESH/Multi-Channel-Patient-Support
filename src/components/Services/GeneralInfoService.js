import React, { useState } from 'react';
import styled from 'styled-components';

const ServiceContainer = styled.div`
  padding: 20px;
  min-height: 400px;
`;

const ServiceHeader = styled.h3`
  color: ${props => props.theme.primary};
  margin-bottom: 20px;
  text-align: center;
`;

const InfoSection = styled.div`
  background: white;
  border: 1px solid ${props => props.theme.lightGray};
  border-radius: 8px;
  padding: 15px;
  margin-bottom: 15px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
`;

const SectionTitle = styled.h4`
  color: ${props => props.theme.primary};
  margin: 0 0 15px 0;
  font-size: 16px;
  border-bottom: 1px solid ${props => props.theme.lightGray};
  padding-bottom: 8px;
`;

const InfoItem = styled.div`
  margin-bottom: 12px;
  display: flex;
  align-items: flex-start;
`;

const InfoIcon = styled.div`
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: ${props => props.theme.primary};
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  margin-right: 10px;
  flex-shrink: 0;
  margin-top: 2px;
`;

const InfoContent = styled.div`
  flex: 1;
`;

const InfoTitle = styled.div`
  font-weight: bold;
  color: ${props => props.theme.text};
  margin-bottom: 4px;
`;

const InfoDescription = styled.div`
  color: ${props => props.theme.secondary};
  font-size: 14px;
  line-height: 1.4;
`;

const ContactInfo = styled.div`
  background: #e3f2fd;
  border: 1px solid #2196f3;
  border-radius: 8px;
  padding: 15px;
  margin-top: 20px;
`;

const ContactItem = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 10px;

  &:last-child {
    margin-bottom: 0;
  }
`;

const ContactIcon = styled.div`
  width: 24px;
  height: 24px;
  border-radius: 4px;
  background: #2196f3;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  margin-right: 12px;
`;

const ContactText = styled.div`
  flex: 1;
`;

const ContactLabel = styled.div`
  font-weight: bold;
  color: #1976d2;
  font-size: 14px;
`;

const ContactValue = styled.div`
  color: #0d47a1;
  font-size: 14px;
`;

const FAQSection = styled.div`
  margin-top: 20px;
`;

const FAQItem = styled.div`
  background: white;
  border: 1px solid ${props => props.theme.lightGray};
  border-radius: 4px;
  margin-bottom: 8px;
  overflow: hidden;
`;

const FAQQuestion = styled.div`
  padding: 12px 15px;
  background: ${props => props.expanded ? '#f5f5f5' : 'white'};
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: bold;
  color: ${props => props.theme.text};

  &:hover {
    background: #f5f5f5;
  }
`;

const FAQAnswer = styled.div`
  padding: 0 15px 12px 15px;
  color: ${props => props.theme.secondary};
  line-height: 1.5;
  display: ${props => props.expanded ? 'block' : 'none'};
`;

const ExpandIcon = styled.span`
  transform: ${props => props.expanded ? 'rotate(180deg)' : 'rotate(0deg)'};
  transition: transform 0.3s ease;
`;

const GeneralInfoService = ({ onClose }) => {
  const [expandedFAQ, setExpandedFAQ] = useState(null);

  const toggleFAQ = (index) => {
    setExpandedFAQ(expandedFAQ === index ? null : index);
  };

  const hospitalServices = [
    {
      icon: '🏥',
      title: 'Emergency Services',
      description: '24/7 emergency care with fully equipped trauma center and ambulance services.'
    },
    {
      icon: '🔬',
      title: 'Laboratory Services',
      description: 'Complete diagnostic services including blood tests, imaging, and pathology reports.'
    },
    {
      icon: '💊',
      title: 'Pharmacy',
      description: 'In-house pharmacy with prescription medications and over-the-counter drugs.'
    },
    {
      icon: '🏥',
      title: 'Inpatient Care',
      description: 'Comfortable rooms with modern amenities for patients requiring hospitalization.'
    },
    {
      icon: '👨‍⚕️',
      title: 'Specialist Consultations',
      description: 'Expert consultations across multiple specialties with experienced doctors.'
    },
    {
      icon: '🩺',
      title: 'Health Checkups',
      description: 'Comprehensive health screening packages for preventive care.'
    }
  ];

  const operatingHours = [
    { day: 'Monday - Friday', hours: '6:00 AM - 10:00 PM' },
    { day: 'Saturday', hours: '8:00 AM - 8:00 PM' },
    { day: 'Sunday', hours: '8:00 AM - 6:00 PM' },
    { day: 'Emergency Services', hours: '24/7 Available' }
  ];

  const insuranceInfo = [
    {
      icon: '✅',
      title: 'Accepted Insurance Plans',
      description: 'Blue Cross Blue Shield, Aetna, Cigna, UnitedHealthcare, Medicare, Medicaid'
    },
    {
      icon: '💳',
      title: 'Payment Options',
      description: 'Cash, Credit/Debit Cards, Insurance Co-pays, Payment Plans Available'
    },
    {
      icon: '📋',
      title: 'Prior Authorization',
      description: 'We handle prior authorization for covered procedures and treatments'
    }
  ];

  const faqs = [
    {
      question: 'How do I schedule an appointment?',
      answer: 'You can schedule an appointment through this chat system, by calling our appointment line, or visiting our website. For urgent matters, walk-in appointments are also available.'
    },
    {
      question: 'What should I bring to my appointment?',
      answer: 'Please bring a valid ID, insurance card, list of current medications, and any relevant medical records or test results from other providers.'
    },
    {
      question: 'How early should I arrive for my appointment?',
      answer: 'Please arrive 15-30 minutes early for check-in, especially for your first visit. This allows time for registration and insurance verification.'
    },
    {
      question: 'What is your cancellation policy?',
      answer: 'We require at least 24 hours notice for appointment cancellations. Late cancellations may incur a fee.'
    },
    {
      question: 'Do you offer telemedicine consultations?',
      answer: 'Yes, we offer virtual consultations for follow-up visits and non-emergency consultations. Contact us to schedule a telemedicine appointment.'
    },
    {
      question: 'How can I access my medical records?',
      answer: 'You can request medical records through our patient portal, by calling our medical records department, or by submitting a written request.'
    },
    {
      question: 'What if I need prescription refills?',
      answer: 'Prescription refills can be requested through this chat system, our patient portal, or by calling our pharmacy directly.'
    }
  ];

  return (
    <ServiceContainer>
      <ServiceHeader>General Information</ServiceHeader>

      <InfoSection>
        <SectionTitle>Hospital Services</SectionTitle>
        {hospitalServices.map((service, index) => (
          <InfoItem key={index}>
            <InfoIcon>{service.icon}</InfoIcon>
            <InfoContent>
              <InfoTitle>{service.title}</InfoTitle>
              <InfoDescription>{service.description}</InfoDescription>
            </InfoContent>
          </InfoItem>
        ))}
      </InfoSection>

      <InfoSection>
        <SectionTitle>Operating Hours</SectionTitle>
        {operatingHours.map((schedule, index) => (
          <InfoItem key={index}>
            <InfoIcon>🕐</InfoIcon>
            <InfoContent>
              <InfoTitle>{schedule.day}</InfoTitle>
              <InfoDescription>{schedule.hours}</InfoDescription>
            </InfoContent>
          </InfoItem>
        ))}
      </InfoSection>

      <InfoSection>
        <SectionTitle>Insurance & Payment</SectionTitle>
        {insuranceInfo.map((info, index) => (
          <InfoItem key={index}>
            <InfoIcon>{info.icon}</InfoIcon>
            <InfoContent>
              <InfoTitle>{info.title}</InfoTitle>
              <InfoDescription>{info.description}</InfoDescription>
            </InfoContent>
          </InfoItem>
        ))}
      </InfoSection>

      <ContactInfo>
        <SectionTitle style={{ color: '#1976d2', borderColor: '#2196f3' }}>
          Contact Information
        </SectionTitle>
        <ContactItem>
          <ContactIcon>📞</ContactIcon>
          <ContactText>
            <ContactLabel>Main Hospital</ContactLabel>
            <ContactValue>(555) 123-4567</ContactValue>
          </ContactText>
        </ContactItem>
        <ContactItem>
          <ContactIcon>🚨</ContactIcon>
          <ContactText>
            <ContactLabel>Emergency</ContactLabel>
            <ContactValue>(555) 911-HELP</ContactValue>
          </ContactText>
        </ContactItem>
        <ContactItem>
          <ContactIcon>📅</ContactIcon>
          <ContactText>
            <ContactLabel>Appointments</ContactLabel>
            <ContactValue>(555) 123-APPT</ContactValue>
          </ContactText>
        </ContactItem>
        <ContactItem>
          <ContactIcon>💊</ContactIcon>
          <ContactText>
            <ContactLabel>Pharmacy</ContactLabel>
            <ContactValue>(555) 123-MEDS</ContactValue>
          </ContactText>
        </ContactItem>
        <ContactItem>
          <ContactIcon>📧</ContactIcon>
          <ContactText>
            <ContactLabel>Email</ContactLabel>
            <ContactValue>info@smarthealthcare.com</ContactValue>
          </ContactText>
        </ContactItem>
        <ContactItem>
          <ContactIcon>📍</ContactIcon>
          <ContactText>
            <ContactLabel>Address</ContactLabel>
            <ContactValue>123 Healthcare Blvd, Medical City, MC 12345</ContactValue>
          </ContactText>
        </ContactItem>
      </ContactInfo>

      <FAQSection>
        <SectionTitle>Frequently Asked Questions</SectionTitle>
        {faqs.map((faq, index) => (
          <FAQItem key={index}>
            <FAQQuestion 
              expanded={expandedFAQ === index}
              onClick={() => toggleFAQ(index)}
            >
              {faq.question}
              <ExpandIcon expanded={expandedFAQ === index}>▼</ExpandIcon>
            </FAQQuestion>
            <FAQAnswer expanded={expandedFAQ === index}>
              {faq.answer}
            </FAQAnswer>
          </FAQItem>
        ))}
      </FAQSection>
    </ServiceContainer>
  );
};

export default GeneralInfoService;
