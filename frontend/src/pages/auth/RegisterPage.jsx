import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../redux/store.js';
import { registerUser } from '../../redux/slices/authSlice.js';
import AuthInput from '../../components/auth/AuthInput';
import AuthButton from '../../components/auth/AuthButton';
import AuthLayout from '../../components/auth/AuthLayout';
import { useAuthForm } from '../../hooks/useAuthForm.js';

const RegisterPage = () => {
  const dispatch = useAppDispatch();
  const { isAuthenticated, isLoading, error } = useAppSelector((s) => s.auth);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [matchError, setMatchError] = useState('');
  const [passwordFocused, setPasswordFocused] = useState(false);

  const { formRef, isExiting, handleNavigate, anim, getDelay, closeError } = useAuthForm(error, false);
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) navigate('/dashboard', { replace: true });
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    if (confirmPassword && password !== confirmPassword) {
      setMatchError('Passwords do not match');
    } else {
      setMatchError('');
    }
  }, [password, confirmPassword]);

  // Password Strength Logic
  const hasLength = password.length >= 8;
  const hasUpper = /[A-Z]/.test(password);
  const hasNumber = /\d/.test(password);
  const hasSpecial = /[^A-Za-z0-9]/.test(password);
  const pwdScore = [hasLength, hasUpper, hasNumber, hasSpecial].filter(Boolean).length;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setMatchError('Passwords do not match');
      return;
    }
    dispatch(registerUser({ name, email, password }));
  };

  const pwdScoreColors = {
    1: 'var(--chart-5)',
    2: 'var(--chart-4)',
    3: '#a3e635', // Yellow-green
    4: 'var(--primary)',
  };
  const activeColor = pwdScoreColors[pwdScore] || 'var(--border)';
  
  const passwordsMatch = confirmPassword.length > 0 && password === confirmPassword;

  return (
    <AuthLayout isExiting={isExiting} error={error} onCloseError={closeError}>
      <div style={anim(0)}>
        <h1 style={{ fontFamily: 'var(--font-sans)', fontSize: 24, fontWeight: 600, color: 'var(--foreground)', letterSpacing: '-0.02em', margin: 0 }}>
          Request Access
        </h1>
        <p style={{ marginTop: 8, marginBottom: 0, fontSize: 13, color: 'var(--muted-foreground)' }}>
          Create a new analyst account
        </p>
      </div>
      
      <form 
        ref={formRef}
        onSubmit={handleSubmit} 
        style={{ 
          marginTop: 24,
          opacity: isLoading ? 0.6 : 1,
          pointerEvents: isLoading ? 'none' : 'auto',
          transition: 'opacity 200ms ease',
        }}
      >
        <div style={anim(getDelay(0))}>
          <AuthInput
            id="reg-name"
            type="text"
            label="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your Name"
            required
          />
        </div>
        <div style={anim(getDelay(1))}>
          <AuthInput
            id="reg-email"
            type="email"
            label="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.com"
            required
          />
        </div>
        <div style={anim(getDelay(2))}>
          <AuthInput
            id="reg-password"
            type="password"
            label="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onFocus={() => setPasswordFocused(true)}
            onBlur={() => setPasswordFocused(false)}
            placeholder="••••••••"
            required
            helperText={
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                {/* Strength Meter */}
                <div style={{
                  display: 'flex', gap: 4, marginTop: 2, height: 4,
                  opacity: password.length > 0 ? 1 : 0,
                  transition: 'opacity 200ms ease'
                }}>
                  {[1, 2, 3, 4].map(num => (
                    <div key={num} style={{ flex: 1, background: 'var(--secondary)', borderRadius: 2, overflow: 'hidden' }}>
                      <div style={{
                        width: pwdScore >= num ? '100%' : '0%',
                        height: '100%',
                        background: activeColor,
                        transition: 'width 250ms ease-out, background 250ms ease-out'
                      }} />
                    </div>
                  ))}
                </div>

                {/* Criteria Checklist */}
                <div style={{
                  display: 'grid',
                  gridTemplateRows: (passwordFocused || password.length > 0) ? '1fr' : '0fr',
                  opacity: (passwordFocused || password.length > 0) ? 1 : 0,
                  transition: 'grid-template-rows 250ms ease, opacity 250ms ease'
                }}>
                  <div style={{ overflow: 'hidden' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, paddingTop: 12, paddingBottom: 4 }}>
                      {[
                        { met: hasLength, label: 'At least 8 characters' },
                        { met: hasUpper, label: 'One uppercase letter' },
                        { met: hasNumber, label: 'One number' },
                        { met: hasSpecial, label: 'One special character' },
                      ].map((item, idx) => (
                        <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <div style={{
                            position: 'relative', width: 14, height: 14, borderRadius: '50%',
                            border: `1px solid ${item.met ? 'var(--primary)' : 'var(--border)'}`,
                            transition: 'border-color 150ms ease',
                            display: 'flex', alignItems: 'center', justifyContent: 'center'
                          }}>
                            <div style={{
                              position: 'absolute', inset: 0, background: 'var(--primary)', borderRadius: '50%',
                              transform: item.met ? 'scale(1)' : 'scale(0.6)',
                              opacity: item.met ? 1 : 0,
                              transition: 'transform 150ms ease, opacity 150ms ease'
                            }} />
                            {item.met && (
                              <svg width="8" height="8" viewBox="0 0 10 10" fill="none" style={{ position: 'relative', zIndex: 1 }}>
                                <path d="M2 5L4 7L8 3" stroke="var(--primary-foreground)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                              </svg>
                            )}
                          </div>
                          <span style={{ fontSize: 12, color: item.met ? 'var(--foreground)' : 'var(--muted-foreground)', transition: 'color 150ms ease' }}>
                            {item.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            }
          />
        </div>
        <div style={anim(getDelay(3))}>
          <AuthInput
            id="reg-confirm"
            type="password"
            label="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="••••••••"
            required
            error={matchError}
            showSuccessCheck={passwordsMatch}
            helperText={
              passwordsMatch && (
                <p style={{ fontSize: 12, color: 'var(--primary)', margin: 0, fontWeight: 500, animation: 'fadeSlideInSmall 150ms ease both' }}>
                  Passwords match
                </p>
              )
            }
          />
        </div>
        <div style={anim(getDelay(0, true, 4))}>
          {/* Soft advisory on weak passwords */}
          <div style={{
            height: (password.length > 0 && pwdScore <= 1) ? 20 : 0,
            opacity: (password.length > 0 && pwdScore <= 1) ? 1 : 0,
            overflow: 'hidden',
            transition: 'height 250ms ease, opacity 250ms ease',
            marginTop: -4,
          }}>
            <p style={{ fontSize: 12, color: 'var(--chart-4)', margin: 0, fontWeight: 500 }}>
              Consider a stronger password
            </p>
          </div>
          <AuthButton 
            isLoading={isLoading} 
            disabled={!!matchError}
            text="Create Account" 
            loadingText="Creating account…" 
          />
        </div>
      </form>
      <p style={{ marginTop: 32, marginBottom: 0, textAlign: 'center', fontSize: 13, color: 'var(--muted-foreground)', ...anim(getDelay(0, true, 4)) }}>
        Already have access?{' '}
        <a href="/login" onClick={handleNavigate('/login')} style={{ fontWeight: 600, color: 'var(--foreground)', textDecoration: 'none', cursor: 'pointer' }} onMouseEnter={(e) => (e.currentTarget.style.textDecoration = 'underline')} onMouseLeave={(e) => (e.currentTarget.style.textDecoration = 'none')}>
          Sign in
        </a>
      </p>
    </AuthLayout>
  );
};

export default RegisterPage;
