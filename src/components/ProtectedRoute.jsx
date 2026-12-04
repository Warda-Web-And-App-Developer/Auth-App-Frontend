import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="page-center">
        <p style={{ color: '#34D399', letterSpacing: '0.08em' }}>VERIFYING VAULT KEY...</p>
      </div>
    );
  }

  return user ? children : <Navigate to="/login" replace />;
}