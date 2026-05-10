import { useState, useRef, useEffect } from 'react';
import { Eye, EyeOff } from 'lucide-react';

const AuthInput = ({
  id,
  type = 'text',
  label,
  value,
  onChange,
  required = false,
  error = '',
  placeholder = '',
  rightLabel = null,
  showSuccessCheck = false,
  helperText = null,
  onFocus,
  onBlur,
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [hasBlurred, setHasBlurred] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const wrapperRef = useRef(null);

  const isPassword = type === 'password';
  const inputType = isPassword ? (showPassword ? 'text' : 'password') : type;
  const isEmail = type === 'email';
  const isValidEmail = isEmail && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  const hasError = (hasBlurred && required && !value) || error;
  
  const showCheckmark = (isEmail && !showSuccessCheck ? isValidEmail : showSuccessCheck);

  const handleKeyDown = (e) => {
    if (isPassword && e.getModifierState('CapsLock')) {
      // Optional: Handle caps lock warning if needed
    }
  };

  const handleMouseMove = (e) => {
    if (!wrapperRef.current) return;
    const rect = wrapperRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    wrapperRef.current.style.setProperty('--mouse-x', `${x}px`);
    wrapperRef.current.style.setProperty('--mouse-y', `${y}px`);
  };

  const displayError = typeof error === 'string' && error ? error : null;

  return (
    <div style={{ marginTop: 24, marginBottom: 16 }}>
      <style>{`
        @keyframes draw-check-path {
          to { stroke-dashoffset: 0; }
        }
      `}</style>

      {/* Spacer header for floating label and right label to sit safely without overlapping */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', height: 18, position: 'relative', zIndex: 10 }}>
        {rightLabel && (
          <div>
            {rightLabel}
          </div>
        )}
      </div>

      <div 
        ref={wrapperRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={{ position: 'relative', borderRadius: 'var(--radius-md)' }}
      >
        {/* Floating Label */}
        <label
          htmlFor={id}
          style={{
            position: 'absolute',
            left: 12,
            top: isFocused || value ? -22 : 10,
            transform: isFocused || value ? 'scale(0.85)' : 'scale(1)',
            transformOrigin: 'left top',
            fontFamily: 'var(--font-sans)',
            fontSize: 13,
            fontWeight: isFocused || value ? 600 : 400,
            color: hasError ? 'var(--chart-5)' : isFocused ? 'var(--primary)' : 'var(--muted-foreground)',
            transition: 'all 160ms cubic-bezier(0.4, 0, 0.2, 1)',
            pointerEvents: 'none',
            zIndex: 10,
          }}
        >
          {label}
        </label>

        {/* Spotlight Border Glow */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: 'inherit',
            padding: 1,
            background: `radial-gradient(60px circle at var(--mouse-x, -100px) var(--mouse-y, -100px), rgba(16,185,129,0.5), transparent 100%)`,
            WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
            opacity: isHovered && !isFocused && !hasError ? 1 : 0,
            transition: 'opacity 300ms ease',
            pointerEvents: 'none',
            zIndex: 2,
          }}
        />

        <input
          id={id}
          type={inputType}
          required={required}
          value={value}
          onChange={onChange}
          onFocus={(e) => {
            setIsFocused(true);
            if (onFocus) onFocus(e);
          }}
          onBlur={(e) => {
            setIsFocused(false);
            setHasBlurred(true);
            if (onBlur) onBlur(e);
          }}
          onKeyDown={handleKeyDown}
          placeholder={isFocused ? placeholder : ''}
          style={{
            width: '100%',
            boxSizing: 'border-box',
            height: 40,
            padding: '0 12px',
            paddingRight: isPassword ? (showSuccessCheck ? 64 : 40) : (isEmail || showSuccessCheck ? 36 : 12),
            fontFamily: 'var(--font-sans)',
            fontSize: 13,
            color: 'var(--foreground)',
            background: isFocused ? 'rgba(0,0,0,0.2)' : 'rgba(0,0,0,0.1)',
            border: `1px solid ${hasError ? 'var(--chart-5)' : isFocused ? 'var(--primary)' : 'rgba(255,255,255,0.08)'}`,
            borderRadius: 'var(--radius-md)',
            outline: 'none',
            boxShadow: isFocused ? '0 0 0 3px rgba(16,185,129,0.15)' : 'none',
            transition: 'border-color 180ms ease-out, box-shadow 180ms ease-out, background 180ms ease-out',
            position: 'relative',
            zIndex: 1,
          }}
        />

        {showCheckmark && (
          <div
            style={{
              position: 'absolute',
              right: isPassword ? 40 : 12,
              top: 0,
              height: 40,
              display: 'flex',
              alignItems: 'center',
              pointerEvents: 'none',
              zIndex: 3,
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path 
                d="M20 6L9 17l-5-5" 
                stroke="var(--primary)" 
                strokeWidth="2.5" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                style={{
                  strokeDasharray: 24,
                  strokeDashoffset: 24,
                  animation: 'draw-check-path 400ms cubic-bezier(0.34, 1.56, 0.64, 1) forwards'
                }}
              />
            </svg>
          </div>
        )}

        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            tabIndex={-1}
            style={{
              position: 'absolute',
              right: 0,
              top: 0,
              height: 40,
              width: 40,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: 'var(--muted-foreground)',
              zIndex: 3,
            }}
          >
            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        )}
      </div>

      {displayError && (
        <p style={{ fontSize: 12, color: 'var(--chart-5)', marginTop: 6, fontWeight: 500 }}>
          {displayError}
        </p>
      )}

      {helperText && !displayError && (
        <div style={{ marginTop: 6 }}>
          {helperText}
        </div>
      )}
    </div>
  );
};

export default AuthInput;
\n\n// TODO: Implement core logic for AuthInput.jsx\n
