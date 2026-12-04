import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, ShieldPlus } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await register(name, email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page-center">
      <div className="vault-card">
        <span className="badge">Zero-Trust Onboarding</span>
        <h1 style={{ fontSize: '1.75rem', marginTop: '0.75rem' }}>Create Vault Identity</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', marginTop: '0.35rem' }}>
          Register an encrypted profile backed by salted bcrypt hashing.
        </p>

        {error && <div className="alert-error">{error}</div>}

        <form onSubmit={handleSubmit} className="form-stack">
          <div className="input-group">
            <label>Full Name</label>
            <div className="input-wrapper">
              <User size={18} color="#86A399" />
              <input
                type="text"
                placeholder="Alex Mercer"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="input-group">
            <label>Email Address</label>
            <div className="input-wrapper">
              <Mail size={18} color="#86A399" />
              <input
                type="email"
                placeholder="alex@aethervault.io"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="input-group">
            <label>Master Password (min 6 chars)</label>
            <div className="input-wrapper">
              <Lock size={18} color="#86A399" />
              <input
                type="password"
                placeholder="••••••••"
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <button type="submit" className="btn-primary" disabled={submitting}>
            {submitting ? 'Provisioning...' : 'Provision Vault'} <ShieldPlus size={18} />
          </button>
        </form>

        <p style={{ marginTop: '1.5rem', textAlign: 'center', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
          Already have an identity?{' '}
          <Link to="/login" style={{ color: '#34D399', textDecoration: 'none', fontWeight: 600 }}>
            Unlock Vault
          </Link>
        </p>
      </div>
    </div>
  );
}