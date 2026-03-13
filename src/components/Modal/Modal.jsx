import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Modal.module.css';
import { authService } from '../../services/authService';

const Modal = ({ isOpen, onClose, role, onLogin }) => {
  if (!isOpen) return null;

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    onLogin(role);
    navigate(`/${role}`);
  };

  const roleConfig = {
    doctor: {
      badge: 'Doctor Portal',
      dotColor: 'var(--doc-color)',
      badgeColor: 'var(--doc-color)',
      title: 'Welcome back, Doctor.',
      subtitle: 'Sign in to view your schedule, patient history, and upcoming appointments.',
      submitText: 'Sign In to Doctor Portal',
      submitClass: styles.docSubmit,
      demoNoteBg: 'var(--doc-bg)',
      demoNoteBorder: 'var(--doc-bg)',
      demoNoteText: 'var(--doc-color)'
    },
    receptionist: {
      badge: 'Receptionist Portal',
      dotColor: 'var(--rec-color)',
      badgeColor: 'var(--rec-color)',
      title: 'Manage the queue.',
      subtitle: 'Access appointment bookings, patient check-ins, and scheduling tools.',
      submitText: 'Sign In to Reception Portal',
      submitClass: styles.recSubmit,
      demoNoteBg: 'var(--rec-bg)',
      demoNoteBorder: 'var(--rec-bg)',
      demoNoteText: 'var(--rec-color)'
    },
    patient: {
      badge: 'Patient Portal',
      dotColor: 'var(--pat-color)',
      badgeColor: 'var(--pat-color)',
      title: 'Your health, your schedule.',
      subtitle: 'Book, reschedule, or track appointments with ease.',
      submitText: 'Continue to Patient Portal',
      submitClass: styles.patSubmit,
      demoNoteBg: 'var(--pat-bg)',
      demoNoteBorder: 'var(--pat-bg)',
      demoNoteText: 'var(--pat-color)'
    }
  };

  const config = roleConfig[role] || roleConfig.patient;

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button className={styles.modalClose} onClick={onClose}>
          <svg viewBox="0 0 12 12">
            <path d="M1 1l10 10M11 1L1 11" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
        <div className={styles.modalRoleBadge} style={{ color: config.badgeColor }}>
          <div className={styles.modalRoleDot} style={{ background: config.dotColor }} />
          {config.badge}
        </div>
        <h3>{config.title}</h3>
        <p>{config.subtitle}</p>

        <div
          className={styles.demoNote}
          style={{
            backgroundColor: config.demoNoteBg,
            borderColor: config.demoNoteBorder,
            color: config.demoNoteText,
            border: '1px solid'
          }}
        >
          <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 16v-4M12 8h.01" />
          </svg>
          Demo mode — {role === 'patient' ? 'click Continue' : 'click Sign In'} to enter
        </div>

        <form onSubmit={handleSubmit}>
          {role === 'patient' ? (
            <>
              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label>First Name</label>
                  <input type="text" placeholder="Priya" value={firstName} onChange={(e) => setFirstName(e.target.value)} />
                </div>
                <div className={styles.formGroup}>
                  <label>Last Name</label>
                  <input type="text" placeholder="Sharma" value={lastName} onChange={(e) => setLastName(e.target.value)} />
                </div>
              </div>
              <div className={styles.formGroup}>
                <label>Email / Phone</label>
                <input type="text" placeholder="you@email.com or +91 98…" value={email} onChange={(e) => setEmail(e.target.value)} />
              </div>
            </>
          ) : (
            <div className={styles.formGroup}>
              <label>{role === 'doctor' ? 'Medical ID / Email' : 'Email Address'}</label>
              <input type="email" placeholder={role === 'doctor' ? 'doctor@clinic.com' : 'reception@clinic.com'} value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
          )}

          <div className={styles.formGroup}>
            <label>Password</label>
            <input type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>

          {error && <div style={{ color: 'red', marginBottom: '16px', fontSize: '0.9rem' }}>{error}</div>}

          <button
            type="submit"
            className={`${styles.formSubmit}`}
            disabled={isLoading}
            style={{
              backgroundColor: role === 'doctor' ? 'var(--doc-color)' : role === 'receptionist' ? 'var(--rec-color)' : 'var(--black)',
              opacity: isLoading ? 0.7 : 1,
              cursor: isLoading ? 'not-allowed' : 'pointer'
            }}
          >
            {isLoading ? 'Signing in...' : config.submitText}
          </button>
        </form>

        <p className={styles.formFooter}>
          {role === 'patient' ? (
            <>Already have an account? <a href="#">Sign in</a></>
          ) : (
            <><a href="#">Forgot password?</a> &nbsp;·&nbsp; <a href="#">{role === 'doctor' ? 'Register account' : 'Contact admin'}</a></>
          )}
        </p>
      </div>
    </div>
  );
};

export default Modal;
