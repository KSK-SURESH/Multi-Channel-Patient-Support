import React, { useState, useEffect, useRef } from 'react';
import styled from 'styled-components';
import { FiShield, FiArrowLeft, FiRefreshCw } from 'react-icons/fi';

const Container = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  background: linear-gradient(135deg, ${props => props.theme.colors.primary} 0%, ${props => props.theme.colors.primaryDark} 100%);
`;

const Header = styled.div`
  padding: ${props => props.theme.spacing.xl};
  text-align: center;
  color: white;
  position: relative;
`;

const BackButton = styled.button`
  position: absolute;
  left: ${props => props.theme.spacing.lg};
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  color: white;
  cursor: pointer;
  padding: ${props => props.theme.spacing.sm};
  border-radius: ${props => props.theme.borderRadius.md};
  transition: background-color ${props => props.theme.transitions.fast};
  
  &:hover {
    background: rgba(255, 255, 255, 0.1);
  }
`;

const Title = styled.h1`
  font-size: ${props => props.theme.typography.fontSize['2xl']};
  font-weight: ${props => props.theme.typography.fontWeight.bold};
  margin-bottom: ${props => props.theme.spacing.sm};
`;

const Subtitle = styled.p`
  font-size: ${props => props.theme.typography.fontSize.base};
  opacity: 0.9;
  line-height: ${props => props.theme.typography.lineHeight.relaxed};
`;

const FormContainer = styled.div`
  flex: 1;
  background: white;
  border-radius: ${props => props.theme.borderRadius.xl} ${props => props.theme.borderRadius.xl} 0 0;
  padding: ${props => props.theme.spacing.xl};
  display: flex;
  flex-direction: column;
  justify-content: center;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.spacing.lg};
  align-items: center;
`;

const OTPContainer = styled.div`
  display: flex;
  gap: ${props => props.theme.spacing.sm};
  justify-content: center;
  margin: ${props => props.theme.spacing.lg} 0;
`;

const OTPInput = styled.input`
  width: 50px;
  height: 50px;
  text-align: center;
  font-size: ${props => props.theme.typography.fontSize.xl};
  font-weight: ${props => props.theme.typography.fontWeight.bold};
  border: 2px solid ${props => props.error ? props.theme.colors.error : 
    props.filled ? props.theme.colors.primary : props.theme.colors.border};
  border-radius: ${props => props.theme.borderRadius.lg};
  transition: border-color ${props => props.theme.transitions.fast};
  
  &:focus {
    outline: none;
    border-color: ${props => props.theme.colors.primary};
  }
`;

const Button = styled.button`
  width: 100%;
  padding: ${props => props.theme.spacing.md};
  background: ${props => props.disabled ? props.theme.colors.textSecondary : props.theme.colors.primary};
  color: white;
  border: none;
  border-radius: ${props => props.theme.borderRadius.lg};
  font-size: ${props => props.theme.typography.fontSize.base};
  font-weight: ${props => props.theme.typography.fontWeight.medium};
  cursor: ${props => props.disabled ? 'not-allowed' : 'pointer'};
  transition: background-color ${props => props.theme.transitions.fast};
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${props => props.theme.spacing.sm};
  
  &:hover:not(:disabled) {
    background: ${props => props.theme.colors.primaryDark};
  }
`;

const ResendButton = styled.button`
  background: none;
  border: none;
  color: ${props => props.disabled ? props.theme.colors.textSecondary : props.theme.colors.primary};
  cursor: ${props => props.disabled ? 'not-allowed' : 'pointer'};
  font-size: ${props => props.theme.typography.fontSize.sm};
  text-decoration: underline;
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing.xs};
  margin: 0 auto;
  
  &:hover:not(:disabled) {
    color: ${props => props.theme.colors.primaryDark};
  }
`;

const ErrorMessage = styled.div`
  color: ${props => props.theme.colors.error};
  font-size: ${props => props.theme.typography.fontSize.sm};
  text-align: center;
  margin-top: ${props => props.theme.spacing.sm};
`;

const InfoText = styled.p`
  font-size: ${props => props.theme.typography.fontSize.sm};
  color: ${props => props.theme.colors.textSecondary};
  text-align: center;
  line-height: ${props => props.theme.typography.lineHeight.relaxed};
`;

const LoadingSpinner = styled.div`
  width: 20px;
  height: 20px;
  border: 2px solid transparent;
  border-top: 2px solid white;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

const CountdownText = styled.span`
  color: ${props => props.theme.colors.textSecondary};
  font-size: ${props => props.theme.typography.fontSize.sm};
`;

const AttemptsWarning = styled.div`
  background: ${props => props.theme.colors.warning}20;
  color: ${props => props.theme.colors.warning};
  padding: ${props => props.theme.spacing.sm};
  border-radius: ${props => props.theme.borderRadius.md};
  font-size: ${props => props.theme.typography.fontSize.sm};
  text-align: center;
  margin-top: ${props => props.theme.spacing.sm};
`;

const LockoutMessage = styled.div`
  background: ${props => props.theme.colors.error}20;
  color: ${props => props.theme.colors.error};
  padding: ${props => props.theme.spacing.md};
  border-radius: ${props => props.theme.borderRadius.md};
  font-size: ${props => props.theme.typography.fontSize.sm};
  text-align: center;
  margin-top: ${props => props.theme.spacing.sm};
`;

const OTPVerification = () => {
  const [otpValues, setOtpValues] = useState(['', '', '', '', '', '']);
  const [resendCountdown, setResendCountdown] = useState(30);
  const [canResend, setCanResend] = useState(false);
  const inputRefs = useRef([]);
  
  // Initialize input refs
  useEffect(() => {
    inputRefs.current = inputRefs.current.slice(0, 6);
  }, []);

  // Countdown timer for resend
  useEffect(() => {
    if (resendCountdown > 0) {
      const timer = setTimeout(() => {
        setResendCountdown(prev => prev - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else {
      setCanResend(true);
    }
  }, [resendCountdown]);

  // Focus first input on mount
  useEffect(() => {
    if (inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, []);

  const handleOtpChange = (index, value) => {
    // Only allow digits and max 1 digit per input
    if (!/^\d?$/.test(value)) return;
    const newOtpValues = [...otpValues];
    newOtpValues[index] = value;
    // Prevent entering more than 6 digits
    if (newOtpValues.join('').length > 6) return;
    setOtpValues(newOtpValues);
    // Move to next input if value is entered
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
    // Do NOT auto submit when all fields are filled
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otpValues[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
    
    if (e.key === 'ArrowLeft' && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
    
    if (e.key === 'ArrowRight' && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (pastedData.length === 6) {
      const newOtpValues = pastedData.split('');
      setOtpValues(newOtpValues);
      inputRefs.current[5]?.focus();
      // Do NOT auto submit
    }
  };

  const handleSubmit = async (otpCode = null) => {
    const otp = otpCode || otpValues.join('');
    if (otp.length !== 6) return;
    // Handle OTP verification logic here
  };

  const handleResendOTP = async () => {
    if (!canResend) return;
    
    // Handle OTP resend logic here
  };

  const handleBack = () => {
    // Handle back navigation
  };

  const otpComplete = otpValues.every(val => val !== '');
  const maskedPhone = phoneNumber ? phoneNumber.replace(/(\+1\d{3})(\d{3})(\d{4})/, '$1-***-$3') : '';

  return (
    <Container>
      <Header>
        <BackButton onClick={handleBack}>
          <FiArrowLeft size={24} />
        </BackButton>
        <FiShield size={48} />
        <Title>Enter Verification Code</Title>
        <Subtitle>
          We sent a 6-digit code to {maskedPhone}
        </Subtitle>
      </Header>
      
      <FormContainer>
        <Form onSubmit={(e) => { e.preventDefault(); handleSubmit(); }}>
          <OTPContainer>
            {otpValues.map((value, index) => (
              <OTPInput
                key={index}
                ref={el => inputRefs.current[index] = el}
                type="text"
                value={value}
                onChange={(e) => handleOtpChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                onPaste={handlePaste}
                maxLength={1}
                error={error}
                filled={value !== ''}
                inputMode="numeric"
                autoComplete="one-time-code"
              />
            ))}
          </OTPContainer>
          
          {error && <ErrorMessage>{error}</ErrorMessage>}
          
          {otpAttempts > 0 && otpAttempts < 3 && (
            <AttemptsWarning>
              {3 - otpAttempts} attempt{3 - otpAttempts !== 1 ? 's' : ''} remaining
            </AttemptsWarning>
          )}
          
          <Button
            type="submit"
            disabled={!otpComplete || isLoading || (otpAttempts >= 2 && !error)}
          >
            {isLoading ? (
              <>
                <LoadingSpinner />
                Verifying...
              </>
            ) : (
              'Verify Code'
            )}
          </Button>
        </Form>
        
        <div style={{ marginTop: '2rem', textAlign: 'center' }}>
          {canResend ? (
            <ResendButton onClick={handleResendOTP} disabled={isLoading}>
              <FiRefreshCw size={16} />
              Resend Code
            </ResendButton>
          ) : (
            <ResendButton disabled>
              Resend code in <CountdownText>{resendCountdown}s</CountdownText>
            </ResendButton>
          )}
        </div>
        
        <InfoText style={{ marginTop: '1rem' }}>
          Didn't receive the code? Check your messages or try resending.
        </InfoText>
      </FormContainer>
    </Container>
  );
};

export default OTPVerification;
