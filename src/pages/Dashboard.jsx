import { useState } from 'react';
import { Shield, KeyRound, Calendar, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const { user, updateProfile } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [bio, setBio] = useState(user?.bio || '');
  const [status, setStatus] = useState('');
  const [saving, setSaving] = useState(false);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setStatus('');
    try {
      await updateProfile({ name, bio });
      setStatus('Identity record updated in MongoDB.');
    } catch {
      setStatus('Failed to update profile.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="dashboard-container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <span className="badge">Active Session Verified</span>
          <h1 style={{ fontSize: '2rem', marginTop: '0.5rem' }}>Welcome, {user?.name}</h1>
          <p style={{ color: 'var(--text-muted)' }}>{user?.email}</p>
        </div>
      </div>

      <div className="flex-row-wrap">
        <div className="stat-card">
          <Shield size={22} color="#10B981" />
          <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Vault Clearance</span>
          <strong style={{ fontSize: '1.2rem', textTransform: 'capitalize' }}>{user?.role} Access</strong>
        </div>

        <div className="stat-card">
          <KeyRound size={22} color="#10B981" />
          <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Auth Strategy</span>
          <strong style={{ fontSize: '1.2rem' }}>JWT + HttpOnly Cookie</strong>
        </div>

        <div className="stat-card">
          <Calendar size={22} color="#10B981" />
          <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Provisioned On</span>
          <strong style={{ fontSize: '1.2rem' }}>
            {new Date(user?.createdAt).toLocaleDateString()}
          </strong>
        </div>
      </div>

      <div className="vault-card" style={{ maxWidth: '100%' }}>
        <h2 style={{ fontSize: '1.3rem' }}>Identity Metadata</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.25rem' }}>
          Update your encrypted profile details stored in MongoDB Atlas.
        </p>

        {status && (
          <div className="alert-success" style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <CheckCircle2 size={16} /> {status}
          </div>
        )}

        <form onSubmit={handleSave} className="form-stack">
          <div className="input-group">
            <label>Display Name</label>
            <div className="input-wrapper">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="input-group">
            <label>Security Status / Bio</label>
            <div className="input-wrapper">
              <textarea
                rows="3"
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                maxLength={160}
              />
            </div>
          </div>

          <div>
            <button type="submit" className="btn-primary" disabled={saving}>
              {saving ? 'Syncing...' : 'Save Identity Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}