import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { formatDate, formatCurrency } from '../../utils/helpers';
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

const OrderCard = styled.div`
  background: white;
  border: 1px solid ${props => props.theme.lightGray};
  border-radius: 8px;
  padding: 15px;
  margin-bottom: 15px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
`;

const OrderHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
  padding-bottom: 10px;
  border-bottom: 1px solid ${props => props.theme.lightGray};
`;

const OrderNumber = styled.h4`
  color: ${props => props.theme.primary};
  margin: 0;
  font-size: 16px;
`;

const StatusBadge = styled.span`
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: bold;
  background: ${props => {
    switch (props.status) {
      case 'CONFIRMED': return '#4CAF50';
      case 'PROCESSING': return '#2196F3';
      case 'SHIPPED': return '#FF9800';
      case 'DELIVERED': return '#4CAF50';
      case 'CANCELLED': return '#F44336';
      default: return '#9E9E9E';
    }
  }};
  color: white;
`;

const OrderInfo = styled.div`
  margin-bottom: 8px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Label = styled.span`
  font-weight: bold;
  color: ${props => props.theme.text};
`;

const Value = styled.span`
  color: ${props => props.theme.secondary};
`;

const ItemsList = styled.div`
  background: #f9f9f9;
  border-radius: 4px;
  padding: 10px;
  margin: 10px 0;
`;

const ItemRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 5px 0;
  border-bottom: 1px solid #eee;

  &:last-child {
    border-bottom: none;
  }
`;

const TrackingInfo = styled.div`
  background: #e3f2fd;
  border: 1px solid #2196f3;
  border-radius: 4px;
  padding: 10px;
  margin-top: 10px;
`;

const TrackingStep = styled.div`
  display: flex;
  align-items: center;
  padding: 8px 0;
  position: relative;

  &:not(:last-child)::after {
    content: '';
    position: absolute;
    left: 8px;
    top: 25px;
    width: 2px;
    height: 20px;
    background: ${props => props.completed ? '#4CAF50' : '#ddd'};
  }
`;

const TrackingDot = styled.div`
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: ${props => props.completed ? '#4CAF50' : '#ddd'};
  margin-right: 12px;
  flex-shrink: 0;
`;

const TrackingText = styled.div`
  flex: 1;
`;

const TrackingTime = styled.div`
  font-size: 12px;
  color: #666;
  margin-top: 2px;
`;

const ActionButton = styled.button`
  background: ${props => props.theme.primary};
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  margin-top: 10px;

  &:hover {
    opacity: 0.9;
  }

  &:disabled {
    background: #ccc;
    cursor: not-allowed;
  }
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

const OrderTrackingService = ({ patientId, onClose }) => {
  const [orders, setOrders] = useState([]);
  const [trackingData, setTrackingData] = useState({});
  const [loading, setLoading] = useState(false);
  const [trackingLoading, setTrackingLoading] = useState({});
  const [error, setError] = useState('');

  useEffect(() => {
    loadOrders();
  }, [patientId]);

  const loadOrders = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await patientService.getOrders(patientId);
      setOrders(data);
    } catch (err) {
      setError('Failed to load orders');
    } finally {
      setLoading(false);
    }
  };

  const loadTrackingInfo = async (orderId) => {
    if (trackingData[orderId]) {
      // Already loaded, just toggle visibility
      return;
    }

    setTrackingLoading({ ...trackingLoading, [orderId]: true });
    try {
      const data = await patientService.trackDelivery(orderId);
      setTrackingData({ ...trackingData, [orderId]: data });
    } catch (err) {
      setError('Failed to load tracking information');
    } finally {
      setTrackingLoading({ ...trackingLoading, [orderId]: false });
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'CONFIRMED': return '#4CAF50';
      case 'PROCESSING': return '#2196F3';
      case 'SHIPPED': return '#FF9800';
      case 'DELIVERED': return '#4CAF50';
      case 'CANCELLED': return '#F44336';
      default: return '#9E9E9E';
    }
  };

  const canTrack = (order) => {
    return ['SHIPPED', 'PROCESSING'].includes(order.status);
  };

  const renderTrackingInfo = (orderId) => {
    const tracking = trackingData[orderId];
    if (!tracking) return null;

    return (
      <TrackingInfo>
        <Label style={{ display: 'block', marginBottom: '10px' }}>
          Tracking Details
        </Label>
        {tracking.trackingNumber && (
          <div style={{ marginBottom: '10px' }}>
            <strong>Tracking Number:</strong> {tracking.trackingNumber}
          </div>
        )}
        {tracking.estimatedDelivery && (
          <div style={{ marginBottom: '10px' }}>
            <strong>Estimated Delivery:</strong> {formatDate(tracking.estimatedDelivery)}
          </div>
        )}
        
        {tracking.steps && tracking.steps.length > 0 && (
          <div>
            <strong style={{ display: 'block', marginBottom: '10px' }}>
              Delivery Progress:
            </strong>
            {tracking.steps.map((step, index) => (
              <TrackingStep key={index} completed={step.completed}>
                <TrackingDot completed={step.completed} />
                <TrackingText>
                  <div>{step.description}</div>
                  {step.timestamp && (
                    <TrackingTime>
                      {formatDate(step.timestamp)}
                    </TrackingTime>
                  )}
                  {step.location && (
                    <TrackingTime>
                      {step.location}
                    </TrackingTime>
                  )}
                </TrackingText>
              </TrackingStep>
            ))}
          </div>
        )}
      </TrackingInfo>
    );
  };

  if (loading) {
    return (
      <ServiceContainer>
        <ServiceHeader>Order Tracking</ServiceHeader>
        <LoadingSpinner>Loading orders...</LoadingSpinner>
      </ServiceContainer>
    );
  }

  return (
    <ServiceContainer>
      <ServiceHeader>Order Tracking</ServiceHeader>
      
      {error && <ErrorMessage>{error}</ErrorMessage>}

      {orders.length === 0 ? (
        <EmptyState>
          <h4>No Orders Found</h4>
          <p>You don't have any orders to track. Your orders will appear here once you make a purchase.</p>
        </EmptyState>
      ) : (
        orders.map(order => (
          <OrderCard key={order.id}>
            <OrderHeader>
              <OrderNumber>Order #{order.orderNumber}</OrderNumber>
              <StatusBadge status={order.status}>
                {order.status.replace('_', ' ')}
              </StatusBadge>
            </OrderHeader>

            <OrderInfo>
              <Label>Order Date:</Label>
              <Value>{formatDate(order.orderDate)}</Value>
            </OrderInfo>

            <OrderInfo>
              <Label>Total Amount:</Label>
              <Value>{formatCurrency(order.totalAmount)}</Value>
            </OrderInfo>

            {order.expectedDelivery && (
              <OrderInfo>
                <Label>Expected Delivery:</Label>
                <Value>{formatDate(order.expectedDelivery)}</Value>
              </OrderInfo>
            )}

            {order.deliveryAddress && (
              <OrderInfo>
                <Label>Delivery Address:</Label>
                <Value style={{ maxWidth: '60%', textAlign: 'right' }}>
                  {order.deliveryAddress}
                </Value>
              </OrderInfo>
            )}

            {order.items && order.items.length > 0 && (
              <div>
                <Label style={{ display: 'block', marginBottom: '8px' }}>
                  Items ({order.items.length}):
                </Label>
                <ItemsList>
                  {order.items.map((item, index) => (
                    <ItemRow key={index}>
                      <div>
                        <div style={{ fontWeight: 'bold' }}>{item.name}</div>
                        {item.description && (
                          <div style={{ fontSize: '12px', color: '#666' }}>
                            {item.description}
                          </div>
                        )}
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div>Qty: {item.quantity}</div>
                        <div style={{ fontWeight: 'bold' }}>
                          {formatCurrency(item.price)}
                        </div>
                      </div>
                    </ItemRow>
                  ))}
                </ItemsList>
              </div>
            )}

            {canTrack(order) && (
              <ActionButton
                onClick={() => loadTrackingInfo(order.id)}
                disabled={trackingLoading[order.id]}
              >
                {trackingLoading[order.id] ? 'Loading...' : 
                 trackingData[order.id] ? 'Refresh Tracking' : 'Track Order'}
              </ActionButton>
            )}

            {renderTrackingInfo(order.id)}
          </OrderCard>
        ))
      )}
    </ServiceContainer>
  );
};

export default OrderTrackingService;
