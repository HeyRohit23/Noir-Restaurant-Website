import { Toaster } from 'react-hot-toast';
import AppRoutes from './routes/AppRoutes.jsx';
import { AuthProvider } from './context/AuthContext.jsx';

export default function App() {
  return (
    <AuthProvider>
      <AppRoutes />
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: '#16161a',
            color: '#f5f1e6',
            border: '1px solid rgba(200,162,74,0.35)',
          },
          success: { iconTheme: { primary: '#c8a24a', secondary: '#0d0d0f' } },
        }}
      />
    </AuthProvider>
  );
}
