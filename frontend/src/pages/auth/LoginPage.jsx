import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../redux/store.js';
import { loginUser } from '../../redux/slices/authSlice.js';
import AuthInput from '../../components/auth/AuthInput';
import CustomCheckbox from '../../components/auth/CustomCheckbox';
import AuthButton from '../../components/auth/AuthButton';
import AuthLayout from '../../components/auth/AuthLayout';
import { useAuthForm } from '../../hooks/useAuthForm.js';

const LoginPage = () => {
  const dispatch = useAppDispatch();
  const { isAuthenticated, isLoading, error } = useAppSelector((s) => s.auth);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  const { formRef, isExiting, handleNavigate, anim, getDelay, closeError } = useAuthForm(error, true);
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) navigate('/dashboard', { replace: true });
  }, [isAuthenticated, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(loginUser({ email, password }));
  };

  return (
    <AuthLayout isExiting={isExiting} error={error} onCloseError={closeError}>
      <div style={anim(0)}>
        <h1 style={{ fontFamily: 'var(--font-sans)', fontSize: 24, fontWeight: 600, color: 'var(--foreground)', letterSpacing: '-0.02em', margin: 0 }}>
          Welcome back
        </h1>
        <p style={{ marginTop: 8, marginBottom: 0, fontSize: 13, color: 'var(--muted-foreground)' }}>
          Sign in to your account to continue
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
            id="login-email"
            type="email"
            label="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.com"
            required
          />
        </div>
        <div style={anim(getDelay(1))}>
          <AuthInput
            id="login-password"
            type="password"
            label="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            required
            rightLabel={
              <Link to="/forgot-password" style={{ fontSize: 12, fontWeight: 500, color: 'var(--primary)', textDecoration: 'none' }} onMouseEnter={(e) => (e.currentTarget.style.textDecoration = 'underline')} onMouseLeave={(e) => (e.currentTarget.style.textDecoration = 'none')}>
                Forgot password?
              </Link>
            }
          />
        </div>
        <div style={{ marginTop: 8, ...anim(getDelay(2)) }}>
          <CustomCheckbox
            id="login-remember"
            label="Remember my device"
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
          />
        </div>
        <div style={anim(getDelay(0, true, 3))}>
          <AuthButton 
            isLoading={isLoading} 
            text="Sign In" 
            loadingText="Authenticating…" 
          />
        </div>
      </form>
      <p style={{ marginTop: 32, marginBottom: 0, textAlign: 'center', fontSize: 13, color: 'var(--muted-foreground)', ...anim(getDelay(0, true, 3)) }}>
        Need an account?{' '}
        <a href="/register" onClick={handleNavigate('/register')} style={{ fontWeight: 600, color: 'var(--foreground)', textDecoration: 'none', cursor: 'pointer' }} onMouseEnter={(e) => (e.currentTarget.style.textDecoration = 'underline')} onMouseLeave={(e) => (e.currentTarget.style.textDecoration = 'none')}>
          Request access
        </a>
      </p>
    </AuthLayout>
  );
};

export default LoginPage;
