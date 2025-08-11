import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import styled, { createGlobalStyle, ThemeProvider } from 'styled-components';
import ChatInterface from './components/Chat/ChatInterface';
import AgentDashboard from './components/Agent/AgentDashboard';
import { AuthProvider } from './contexts/AuthContext';
import { ChatProvider } from './contexts/ChatContext';
import { TicketProvider } from './contexts/TicketContext';
import { theme } from './styles/theme';

const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
    background: ${props => props.theme.colors.background};
    color: ${props => props.theme.colors.text};
    height: 100vh;
    overflow: hidden;
  }

  #root {
    height: 100vh;
  }
`;

const AppContainer = styled.div`
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
`;

const ChatContainer = styled.div`
  width: 100%;
  max-width: 400px;
  height: 600px;
  background: white;
  border-radius: 20px;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.15);
  overflow: hidden;
  position: relative;

  @media (max-width: 768px) {
    width: 100vw;
    height: 100vh;
    border-radius: 0;
    max-width: none;
  }
`;

const AgentContainer = styled.div`
  width: 100vw;
  height: 100vh;
  background: #f5f7fa;
`;

function ChatApp() {
  return (
    <AppContainer>
      <ChatContainer>
        <ChatInterface />
      </ChatContainer>
    </AppContainer>
  );
}

function AgentApp() {
  return (
    <AgentContainer>
      <AgentDashboard />
    </AgentContainer>
  );
}

function App() {
  return (
    <ThemeProvider theme={theme}>
      <GlobalStyle />
      <AuthProvider>
        <TicketProvider>
          <ChatProvider>
            <Router>
              <Routes>
                <Route path="/" element={<ChatApp />} />
                <Route path="/agent" element={<AgentApp />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Router>
          </ChatProvider>
        </TicketProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
