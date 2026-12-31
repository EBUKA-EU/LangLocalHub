import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter } from 'react-router-dom';
import AppRoutes from './routes/AppRoutes';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { AuthProvider } from './context/AuthContext';
import WakingNotice from './components/layouts/WakingNotice';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      {/* Also provides the React Query client, which is replaced on login and logout */}
      <AuthProvider>
        <AppRoutes />
        <WakingNotice />
        <ReactQueryDevtools initialIsOpen={false} />
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
)
