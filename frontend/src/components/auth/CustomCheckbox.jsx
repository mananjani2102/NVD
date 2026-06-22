const CustomCheckbox = ({ id, label, checked, onChange }) => {
  return (
    <label
      htmlFor={id}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        cursor: 'pointer',
        userSelect: 'none',
      }}
    >
      <div style={{ position: 'relative', width: 16, height: 16, flexShrink: 0 }}>
        {/* Hidden native input for accessibility */}
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={onChange}
          style={{
            position: 'absolute',
            opacity: 0,
            width: 0,
            height: 0,
            margin: 0,
          }}
        />
        {/* Custom styled box */}
        <div
          style={{
            width: '100%',
            height: '100%',
            boxSizing: 'border-box',
            border: `1px solid ${checked ? 'var(--primary)' : 'var(--border)'}`,
            borderRadius: 4,
            background: checked ? 'var(--primary)' : 'transparent',
            transition: 'background 200ms ease-out, border-color 200ms ease-out',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {/* Animated checkmark */}
          <svg
            width="10"
            height="10"
            viewBox="0 0 10 10"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M2 5L4 7L8 3"
              stroke="var(--primary-foreground)"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="10"
              strokeDashoffset={checked ? 0 : 10}
              style={{ transition: 'stroke-dashoffset 200ms ease-out' }}
            />
          </svg>
        </div>
      </div>
      <span style={{ fontSize: 13, color: 'var(--foreground)' }}>{label}</span>
    </label>
  );
};

export default CustomCheckbox;
