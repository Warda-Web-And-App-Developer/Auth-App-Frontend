import { Link, useNavigate } from 'react-router-dom';
import { LogOut, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Logo from './Logo';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <Link to="/" style={{ textDecoration: 'none' }}>
        <Logo />
      </Link>

      <div className="nav-links">
        {user ? (
          <>
            <span className="badge">
              <ShieldCheck size={14} /> {user.role}
            </span>
            <button onClick={handleLogout} className="btn-outline">
              <LogOut size={16} /> Disconnect
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="btn-outline">
              Sign In
            </Link>
            <Link to="/register" className="btn-primary" style={{ textDecoration: 'none' }}>
              Create Vault
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}