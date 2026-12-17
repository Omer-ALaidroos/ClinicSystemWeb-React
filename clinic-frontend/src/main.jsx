/**
 * Application Entry Point
 * Wraps App with all providers: StrictMode, Theme (RTL), React Query, Auth.
 */

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import ThemeProvider from './app/providers/ThemeProvider';
import { AuthProvider } from './context/AuthContext';
import App from './app/App';
import './styles/fonts.css';
import './styles/variables.css';
import './index.css';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <App />
        </AuthProvider>
      </QueryClientProvider>
    </ThemeProvider>
  </StrictMode>
);
