import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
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

const SearchContainer = styled.div`
  margin-bottom: 20px;
`;

const SearchInput = styled.input`
  width: 100%;
  padding: 12px;
  border: 1px solid ${props => props.theme.lightGray};
  border-radius: 8px;
  font-size: 16px;
  margin-bottom: 10px;

  &:focus {
    outline: none;
    border-color: ${props => props.theme.primary};
  }
`;

const FilterContainer = styled.div`
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  margin-bottom: 15px;
`;

const FilterButton = styled.button`
  padding: 8px 16px;
  border: 1px solid ${props => props.theme.primary};
  border-radius: 20px;
  background: ${props => props.active ? props.theme.primary : 'white'};
  color: ${props => props.active ? 'white' : props.theme.primary};
  cursor: pointer;
  font-size: 14px;
  transition: all 0.3s ease;

  &:hover {
    background: ${props => props.theme.primary};
    color: white;
  }
`;

const DoctorCard = styled.div`
  background: white;
  border: 1px solid ${props => props.theme.lightGray};
  border-radius: 8px;
  padding: 15px;
  margin-bottom: 15px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  cursor: pointer;
  transition: transform 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0,0,0,0.15);
  }
`;

const DoctorHeader = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 10px;
`;

const DoctorAvatar = styled.div`
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: ${props => props.theme.primary};
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
  font-size: 20px;
  margin-right: 15px;
`;

const DoctorInfo = styled.div`
  flex: 1;
`;

const DoctorName = styled.h4`
  color: ${props => props.theme.primary};
  margin: 0 0 5px 0;
  font-size: 18px;
`;

const DoctorSpecialty = styled.div`
  color: ${props => props.theme.secondary};
  font-weight: 500;
  margin-bottom: 5px;
`;

const DoctorRating = styled.div`
  display: flex;
  align-items: center;
  gap: 5px;
`;

const Star = styled.span`
  color: #ffc107;
  font-size: 14px;
`;

const RatingText = styled.span`
  color: ${props => props.theme.secondary};
  font-size: 14px;
`;

const DoctorDetails = styled.div`
  margin-top: 15px;
  padding-top: 15px;
  border-top: 1px solid ${props => props.theme.lightGray};
`;

const DetailRow = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
`;

const Label = styled.span`
  font-weight: bold;
  color: ${props => props.theme.text};
`;

const Value = styled.span`
  color: ${props => props.theme.secondary};
`;

const QualificationsList = styled.div`
  margin-top: 10px;
`;

const Qualification = styled.div`
  background: #f5f5f5;
  padding: 4px 8px;
  border-radius: 4px;
  display: inline-block;
  margin: 2px 4px 2px 0;
  font-size: 12px;
`;

const AvailabilityTag = styled.span`
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: bold;
  background: ${props => props.available ? '#e8f5e8' : '#ffebee'};
  color: ${props => props.available ? '#2e7d2e' : '#c62828'};
`;

const LoadingSpinner = styled.div`
  text-align: center;
  padding: 20px;
  color: ${props => props.theme.secondary};
`;

const ErrorMessage = styled.div`
  background: #ffebee;
  color: #c62828;
  padding: 10px;
  border-radius: 4px;
  margin-bottom: 15px;
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 40px;
  color: #666;
`;

const DoctorDetailsService = ({ onClose, onSelectDoctor }) => {
  const [doctors, setDoctors] = useState([]);
  const [filteredDoctors, setFilteredDoctors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('ALL');

  const specialties = [
    'ALL',
    'CARDIOLOGY',
    'DERMATOLOGY',
    'GENERAL_MEDICINE',
    'GYNECOLOGY',
    'NEUROLOGY',
    'ORTHOPEDICS',
    'PEDIATRICS',
    'PSYCHIATRY',
    'RADIOLOGY'
  ];

  useEffect(() => {
    loadDoctors();
  }, []);

  useEffect(() => {
    filterDoctors();
  }, [doctors, searchTerm, selectedSpecialty]);

  const loadDoctors = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await patientService.getDoctors();
      setDoctors(data);
    } catch (err) {
      setError('Failed to load doctors');
    } finally {
      setLoading(false);
    }
  };

  const filterDoctors = () => {
    let filtered = doctors;

    // Filter by specialty
    if (selectedSpecialty !== 'ALL') {
      filtered = filtered.filter(doctor => 
        doctor.specialty === selectedSpecialty
      );
    }

    // Filter by search term
    if (searchTerm) {
      const search = searchTerm.toLowerCase();
      filtered = filtered.filter(doctor =>
        doctor.name.toLowerCase().includes(search) ||
        doctor.specialty.toLowerCase().includes(search) ||
        (doctor.qualifications && doctor.qualifications.some(q => 
          q.toLowerCase().includes(search)
        ))
      );
    }

    setFilteredDoctors(filtered);
  };

  const handleSearch = async (term) => {
    setSearchTerm(term);
    
    // If search term is not empty, also search the backend
    if (term.trim()) {
      try {
        const searchResults = await patientService.searchDoctors(term);
        // Merge with existing doctors, avoiding duplicates
        const mergedDoctors = [...doctors];
        searchResults.forEach(searchDoc => {
          if (!mergedDoctors.find(doc => doc.id === searchDoc.id)) {
            mergedDoctors.push(searchDoc);
          }
        });
        setDoctors(mergedDoctors);
      } catch (err) {
        // Ignore search errors, just use local filtering
      }
    }
  };

  const handleDoctorSelect = (doctor) => {
    if (onSelectDoctor) {
      onSelectDoctor(doctor);
    }
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<Star key={i}>★</Star>);
    }

    if (hasHalfStar) {
      stars.push(<Star key="half">☆</Star>);
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<Star key={`empty-${i}`} style={{ color: '#ddd' }}>★</Star>);
    }

    return stars;
  };

  const formatSpecialty = (specialty) => {
    return specialty.replace('_', ' ').toLowerCase()
      .replace(/\b\w/g, l => l.toUpperCase());
  };

  if (loading) {
    return (
      <ServiceContainer>
        <ServiceHeader>Doctor Details</ServiceHeader>
        <LoadingSpinner>Loading doctors...</LoadingSpinner>
      </ServiceContainer>
    );
  }

  return (
    <ServiceContainer>
      <ServiceHeader>Doctor Details</ServiceHeader>
      
      {error && <ErrorMessage>{error}</ErrorMessage>}

      <SearchContainer>
        <SearchInput
          type="text"
          placeholder="Search doctors by name, specialty, or qualifications..."
          value={searchTerm}
          onChange={(e) => handleSearch(e.target.value)}
        />

        <FilterContainer>
          {specialties.map(specialty => (
            <FilterButton
              key={specialty}
              active={selectedSpecialty === specialty}
              onClick={() => setSelectedSpecialty(specialty)}
            >
              {formatSpecialty(specialty)}
            </FilterButton>
          ))}
        </FilterContainer>
      </SearchContainer>

      {filteredDoctors.length === 0 ? (
        <EmptyState>
          <h4>No Doctors Found</h4>
          <p>Try adjusting your search criteria or filters.</p>
        </EmptyState>
      ) : (
        filteredDoctors.map(doctor => (
          <DoctorCard 
            key={doctor.id}
            onClick={() => handleDoctorSelect(doctor)}
          >
            <DoctorHeader>
              <DoctorAvatar>
                {doctor.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
              </DoctorAvatar>
              <DoctorInfo>
                <DoctorName>Dr. {doctor.name}</DoctorName>
                <DoctorSpecialty>{formatSpecialty(doctor.specialty)}</DoctorSpecialty>
                {doctor.rating && (
                  <DoctorRating>
                    {renderStars(doctor.rating)}
                    <RatingText>
                      {doctor.rating} ({doctor.reviewCount || 0} reviews)
                    </RatingText>
                  </DoctorRating>
                )}
              </DoctorInfo>
              <AvailabilityTag available={doctor.available}>
                {doctor.available ? 'Available' : 'Busy'}
              </AvailabilityTag>
            </DoctorHeader>

            <DoctorDetails>
              {doctor.experience && (
                <DetailRow>
                  <Label>Experience:</Label>
                  <Value>{doctor.experience} years</Value>
                </DetailRow>
              )}

              {doctor.consultationFee && (
                <DetailRow>
                  <Label>Consultation Fee:</Label>
                  <Value>${doctor.consultationFee}</Value>
                </DetailRow>
              )}

              {doctor.hospital && (
                <DetailRow>
                  <Label>Hospital:</Label>
                  <Value>{doctor.hospital}</Value>
                </DetailRow>
              )}

              {doctor.location && (
                <DetailRow>
                  <Label>Location:</Label>
                  <Value>{doctor.location}</Value>
                </DetailRow>
              )}

              {doctor.nextAvailable && (
                <DetailRow>
                  <Label>Next Available:</Label>
                  <Value>{new Date(doctor.nextAvailable).toLocaleDateString()}</Value>
                </DetailRow>
              )}

              {doctor.qualifications && doctor.qualifications.length > 0 && (
                <div>
                  <Label style={{ display: 'block', marginBottom: '8px' }}>
                    Qualifications:
                  </Label>
                  <QualificationsList>
                    {doctor.qualifications.map((qualification, index) => (
                      <Qualification key={index}>
                        {qualification}
                      </Qualification>
                    ))}
                  </QualificationsList>
                </div>
              )}

              {doctor.languages && doctor.languages.length > 0 && (
                <DetailRow style={{ marginTop: '10px' }}>
                  <Label>Languages:</Label>
                  <Value>{doctor.languages.join(', ')}</Value>
                </DetailRow>
              )}
            </DoctorDetails>
          </DoctorCard>
        ))
      )}
    </ServiceContainer>
  );
};

export default DoctorDetailsService;
