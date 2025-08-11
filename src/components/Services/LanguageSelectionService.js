import React, { useState, useContext } from 'react';
import styled from 'styled-components';
import { AuthContext } from '../../contexts/AuthContext';
import { patientService } from '../../services/patientService';

const ServiceContainer = styled.div`
  padding: 20px;
  min-height: 400px;
`;

const ServiceHeader = styled.h3`
  color: ${props => props.theme.primary};
  margin-bottom: 20px;
  text-align: center;
`;

const CurrentLanguage = styled.div`
  background: #e3f2fd;
  border: 1px solid #2196f3;
  border-radius: 8px;
  padding: 15px;
  margin-bottom: 20px;
  text-align: center;
`;

const LanguageInfo = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 10px;
`;

const LanguageFlag = styled.span`
  font-size: 24px;
  margin-right: 10px;
`;

const LanguageName = styled.span`
  font-size: 18px;
  font-weight: bold;
  color: #1976d2;
`;

const LanguageDescription = styled.div`
  color: #0d47a1;
  font-size: 14px;
`;

const LanguageGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 15px;
  margin-bottom: 20px;
`;

const LanguageCard = styled.div`
  background: white;
  border: 1px solid ${props => props.selected ? props.theme.primary : props.theme.lightGray};
  border-radius: 8px;
  padding: 15px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: ${props => props.selected ? '0 4px 8px rgba(0,0,0,0.15)' : '0 2px 4px rgba(0,0,0,0.1)'};

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0,0,0,0.15);
    border-color: ${props => props.theme.primary};
  }
`;

const LanguageCardHeader = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 10px;
`;

const LanguageCardFlag = styled.span`
  font-size: 32px;
  margin-right: 12px;
`;

const LanguageCardInfo = styled.div`
  flex: 1;
`;

const LanguageCardName = styled.h4`
  margin: 0 0 5px 0;
  color: ${props => props.theme.text};
  font-size: 16px;
`;

const LanguageCardNative = styled.div`
  color: ${props => props.theme.secondary};
  font-size: 14px;
`;

const SelectedIndicator = styled.div`
  color: ${props => props.theme.primary};
  font-weight: bold;
  font-size: 12px;
  margin-top: 8px;
  text-align: center;
`;

const SaveButton = styled.button`
  background: ${props => props.theme.primary};
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 16px;
  width: 100%;
  margin-top: 20px;

  &:hover {
    opacity: 0.9;
  }

  &:disabled {
    background: #ccc;
    cursor: not-allowed;
  }
`;

const SuccessMessage = styled.div`
  background: #e8f5e8;
  color: #2e7d2e;
  padding: 15px;
  border-radius: 4px;
  margin-bottom: 20px;
  text-align: center;
`;

const ErrorMessage = styled.div`
  background: #ffebee;
  color: #c62828;
  padding: 15px;
  border-radius: 4px;
  margin-bottom: 20px;
  text-align: center;
`;

const LanguageInfo2 = styled.div`
  background: #f5f5f5;
  border-radius: 8px;
  padding: 15px;
  margin-top: 20px;
`;

const InfoTitle = styled.h4`
  margin: 0 0 10px 0;
  color: ${props => props.theme.text};
`;

const InfoText = styled.p`
  color: ${props => props.theme.secondary};
  line-height: 1.5;
  margin: 0;
  font-size: 14px;
`;

const LanguageSelectionService = ({ onClose }) => {
  const { user, updateUser } = useContext(AuthContext);
  const [selectedLanguage, setSelectedLanguage] = useState(user?.preferredLanguage || 'ENGLISH');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const languages = [
    {
      code: 'ENGLISH',
      name: 'English',
      nativeName: 'English',
      flag: '🇺🇸',
      description: 'Default language'
    },
    {
      code: 'SPANISH',
      name: 'Spanish',
      nativeName: 'Español',
      flag: '🇪🇸',
      description: 'Idioma español'
    },
    {
      code: 'FRENCH',
      name: 'French',
      nativeName: 'Français',
      flag: '🇫🇷',
      description: 'Langue française'
    },
    {
      code: 'GERMAN',
      name: 'German',
      nativeName: 'Deutsch',
      flag: '🇩🇪',
      description: 'Deutsche Sprache'
    },
    {
      code: 'ITALIAN',
      name: 'Italian',
      nativeName: 'Italiano',
      flag: '🇮🇹',
      description: 'Lingua italiana'
    },
    {
      code: 'PORTUGUESE',
      name: 'Portuguese',
      nativeName: 'Português',
      flag: '🇵🇹',
      description: 'Língua portuguesa'
    },
    {
      code: 'CHINESE',
      name: 'Chinese',
      nativeName: '中文',
      flag: '🇨🇳',
      description: '中文语言'
    },
    {
      code: 'JAPANESE',
      name: 'Japanese',
      nativeName: '日本語',
      flag: '🇯🇵',
      description: '日本語'
    },
    {
      code: 'KOREAN',
      name: 'Korean',
      nativeName: '한국어',
      flag: '🇰🇷',
      description: '한국어'
    },
    {
      code: 'ARABIC',
      name: 'Arabic',
      nativeName: 'العربية',
      flag: '🇸🇦',
      description: 'اللغة العربية'
    },
    {
      code: 'HINDI',
      name: 'Hindi',
      nativeName: 'हिन्दी',
      flag: '🇮🇳',
      description: 'हिन्दी भाषा'
    },
    {
      code: 'RUSSIAN',
      name: 'Russian',
      nativeName: 'Русский',
      flag: '🇷🇺',
      description: 'Русский язык'
    }
  ];

  const getCurrentLanguage = () => {
    return languages.find(lang => lang.code === (user?.preferredLanguage || 'ENGLISH'));
  };

  const handleLanguageSelect = (languageCode) => {
    setSelectedLanguage(languageCode);
    setError('');
    setSuccess('');
  };

  const handleSaveLanguage = async () => {
    if (selectedLanguage === user?.preferredLanguage) {
      setError('Please select a different language to update.');
      return;
    }

    setLoading(true);
    setError('');
    setSuccess('');

    try {
      await patientService.updateLanguage(user.id, selectedLanguage);
      
      // Update user context
      updateUser({
        ...user,
        preferredLanguage: selectedLanguage
      });

      setSuccess('Language preference updated successfully! The interface will update to reflect your selection.');
      
      // In a real app, you might want to trigger a language change event here
      // or refresh certain components to reflect the new language
      
    } catch (err) {
      setError('Failed to update language preference. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const currentLanguage = getCurrentLanguage();

  return (
    <ServiceContainer>
      <ServiceHeader>Language Selection</ServiceHeader>

      {success && <SuccessMessage>{success}</SuccessMessage>}
      {error && <ErrorMessage>{error}</ErrorMessage>}

      <CurrentLanguage>
        <LanguageInfo>
          <LanguageFlag>{currentLanguage?.flag}</LanguageFlag>
          <LanguageName>{currentLanguage?.name}</LanguageName>
        </LanguageInfo>
        <LanguageDescription>
          Currently selected language: {currentLanguage?.nativeName}
        </LanguageDescription>
      </CurrentLanguage>

      <div>
        <h4 style={{ marginBottom: '15px', color: '#333' }}>
          Select Your Preferred Language:
        </h4>
        
        <LanguageGrid>
          {languages.map(language => (
            <LanguageCard
              key={language.code}
              selected={selectedLanguage === language.code}
              onClick={() => handleLanguageSelect(language.code)}
            >
              <LanguageCardHeader>
                <LanguageCardFlag>{language.flag}</LanguageCardFlag>
                <LanguageCardInfo>
                  <LanguageCardName>{language.name}</LanguageCardName>
                  <LanguageCardNative>{language.nativeName}</LanguageCardNative>
                </LanguageCardInfo>
              </LanguageCardHeader>
              
              {selectedLanguage === language.code && (
                <SelectedIndicator>✓ Selected</SelectedIndicator>
              )}
            </LanguageCard>
          ))}
        </LanguageGrid>

        <SaveButton 
          onClick={handleSaveLanguage}
          disabled={loading || selectedLanguage === user?.preferredLanguage}
        >
          {loading ? 'Updating...' : 'Save Language Preference'}
        </SaveButton>
      </div>

      <LanguageInfo2>
        <InfoTitle>Language Support Information</InfoTitle>
        <InfoText>
          • All system messages, notifications, and appointment confirmations will be displayed in your selected language.
          <br />
          • Medical documents and prescriptions will be available in both English and your preferred language when possible.
          <br />
          • Our support team can communicate in multiple languages. Your language preference helps us assign the right agent.
          <br />
          • You can change your language preference at any time through this menu.
          <br />
          • Some medical terminology may remain in English for accuracy and regulatory compliance.
        </InfoText>
      </LanguageInfo2>
    </ServiceContainer>
  );
};

export default LanguageSelectionService;
