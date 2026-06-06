/**
 * @module pages/CVSSCalculator
 * @description Interactive CVSS v3.1 calculator. Allows users to select base metric values and computes the resulting score with severity rating.
 */
import { useState,   // Compute CVSS v3.1 base score using the official formula (FIRST.org spec)
useEffect } from 'react';
import { Copy, Check } from 'lucide-react';

const options = {
  AV: [
    { value: 'N', label: 'Network (N)', desc: 'Vulnerable component is bound to the network stack.' },
    { value: 'A', label: 'Adjacent (A)', desc: 'Vulnerable component is bound to the network stack, but access is limited to same shared physical/logical network.' },
    { value: 'L', label: 'Local (L)', desc: 'Vulnerable component is not bound to the network stack. Attacker requires local access.' },
    { value: 'P', label: 'Physical (P)', desc: 'Attacker requires physical access to the vulnerable component.' }
  ],
  AC: [
    { value: 'L', label: 'Low (L)', desc: 'Specialized access conditions or extenuating circumstances do not exist.' },
    { value: 'H', label: 'High (H)', desc: 'A successful attack depends on conditions beyond the attacker\'s control.' }
  ],
  PR: [
    { value: 'N', label: 'None (N)', desc: 'Attacker is unauthorized prior to attack.' },
    { value: 'L', label: 'Low (L)', desc: 'Attacker requires privileges that provide basic user capabilities.' },
    { value: 'H', label: 'High (H)', desc: 'Attacker requires privileges that provide significant (e.g. administrative) control.' }
  ],
  UI: [
    { value: 'N', label: 'None (N)', desc: 'Vulnerable system can be exploited without interaction from any user.' },
    { value: 'R', label: 'Required (R)', desc: 'Exploitation requires a user to take some action before vulnerability can be exploited.' }
  ],
  S: [
    { value: 'U', label: 'Unchanged (U)', desc: 'An exploited vulnerability can only affect resources managed by the same security authority.' },
    { value: 'C', label: 'Changed (C)', desc: 'An exploited vulnerability can affect resources beyond the security scope managed by the security authority of the vulnerable component.' }
  ],
  CIA: [
    { value: 'N', label: 'None (N)', desc: 'There is no impact to the component.' },
    { value: 'L', label: 'Low (L)', desc: 'Impact is possible but limited.' },
    { value: 'H', label: 'High (H)', desc: 'Total loss or severe impact to the component.' }
  ]
};

const metricGroups = [
  {
    title: 'Exploitability Metrics',
    items: [
      { id: 'AV', label: 'Attack Vector', options: options.AV },
      { id: 'AC', label: 'Attack Complexity', options: options.AC },
      { id: 'PR', label: 'Privileges Required', options: options.PR },
      { id: 'UI', label: 'User Interaction', options: options.UI }
    ]
  },
  {
    title: 'Impact Metrics',
    items: [
      { id: 'S', label: 'Scope', options: options.S },
      { id: 'C', label: 'Confidentiality Impact', options: options.CIA },
      { id: 'I', label: 'Integrity Impact', options: options.CIA },
      { id: 'A', label: 'Availability Impact', options: options.CIA }
    ]
  }
];

const calculateCVSS31Base = (metrics) => {
  const { AV, AC, PR, UI, S, C, I, A } = metrics;
  
  const avVals = { N: 0.85, A: 0.62, L: 0.55, P: 0.2 };
  const acVals = { L: 0.77, H: 0.44 };
  const prUnchanged = { N: 0.85, L: 0.62, H: 0.27 };
  const prChanged = { N: 0.85, L: 0.68, H: 0.50 };
  const uiVals = { N: 0.85, R: 0.62 };
  const ciaVals = { H: 0.56, L: 0.22, N: 0 };
  
  const avVal = avVals[AV];
  const acVal = acVals[AC];
  const prVal = S === 'U' ? prUnchanged[PR] : prChanged[PR];
  const uiVal = uiVals[UI];
  
  const cVal = ciaVals[C];
  const iVal = ciaVals[I];
  const aVal = ciaVals[A];
  
  const iscBase = 1 - ((1 - cVal) * (1 - iVal) * (1 - aVal));
  
  let isc = 0;
  if (S === 'U') {
    isc = 6.42 * iscBase;
  } else {
    isc = 7.52 * (iscBase - 0.029) - 3.25 * Math.pow(iscBase - 0.02, 15);
  }
  
  const exploitability = 8.22 * avVal * acVal * prVal * uiVal;
  
  if (isc <= 0) return 0;
  
  let baseScore = 0;
  if (S === 'U') {
    baseScore = Math.min(isc + exploitability, 10);
  } else {
    baseScore = Math.min(1.08 * (isc + exploitability), 10);
  }
  
  
  const roundup = (val) => {
    return Math.ceil(Math.round(val * 100000) / 10000) / 10;
  };

  return roundup(baseScore);
};

const getSeverity = (score) => {
  if (score === 0.0) return { label: 'NONE', color: '#6b7280' }; 
  if (score >= 0.1 && score <= 3.9) return { label: 'LOW', color: '#10B981' }; 
  if (score >= 4.0 && score <= 6.9) return { label: 'MEDIUM', color: '#f59e0b' }; 
  if (score >= 7.0 && score <= 8.9) return { label: 'HIGH', color: '#f97316' }; 
  if (score >= 9.0) return { label: 'CRITICAL', color: '#ef4444' }; 
  return { label: 'UNKNOWN', color: '#6b7280' };
};

// CVSS v3.1 calculator — interactive metric selection with real-time score computation
const CVSSCalculator = () => {
  const [metrics, setMetrics] = useState({
    AV: 'N', AC: 'L', PR: 'N', UI: 'N', S: 'U', C: 'N', I: 'N', A: 'N'
  });
  
  const [score, setScore] = useState(0.0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setScore(calculateCVSS31Base(metrics));
  }, [metrics]);

  const handleChange = (id, value) => {
    setMetrics(prev => ({ ...prev, [id]: value }));
  };

  const vectorString = `CVSS:3.1/AV:${metrics.AV}/AC:${metrics.AC}/PR:${metrics.PR}/UI:${metrics.UI}/S:${metrics.S}/C:${metrics.C}/I:${metrics.I}/A:${metrics.A}`;
  const severity = getSeverity(score);

  const handleCopy = () => {
    navigator.clipboard.writeText(vectorString);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', paddingBottom: 60 }}>
      <div className="animate-fade-in" style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 24, fontWeight: 700, color: 'var(--foreground)', marginBottom: 8, letterSpacing: '-0.01em' }}>
          CVSS v3.1 Calculator
        </h1>
        <p style={{ fontSize: 14, color: 'var(--muted-foreground)' }}>
          Calculate Base Score for any vulnerability.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 32, alignItems: 'flex-start' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 32, flex: '1 1 60%' }}>
          {metricGroups.map((group, i) => (
            <div key={i} className="card animate-fade-in" style={{ padding: 24, animationDelay: `${i * 100}ms` }}>
              <h2 style={{ fontSize: 16, fontWeight: 600, color: 'var(--foreground)', marginBottom: 20, borderBottom: '1px solid var(--border)', paddingBottom: 12 }}>
                {group.title}
              </h2>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                {group.items.map((item) => (
                  <div key={item.id} style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ flex: '1 1 200px' }}>
                      <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--foreground)' }}>{item.label}</div>
                      <div style={{ fontSize: 12, color: 'var(--muted-foreground)', marginTop: 4, lineHeight: 1.4 }}>
                        {item.options.find(o => o.value === metrics[item.id])?.desc || ''}
                      </div>
                    </div>
                    
                    <select
                      value={metrics[item.id]}
                      onChange={(e) => handleChange(item.id, e.target.value)}
                      style={{
                        padding: '8px 12px', borderRadius: 'var(--radius-md)',
                        background: 'var(--secondary)', border: '1px solid var(--border)',
                        color: 'var(--foreground)', fontSize: 13, outline: 'none', cursor: 'pointer',
                        minWidth: 160
                      }}
                      onFocus={(e) => e.target.style.borderColor = 'var(--primary)'}
                      onBlur={(e) => e.target.style.borderColor = 'var(--border)'}
                    >
                      {item.options.map(o => (
                        <option key={o.value} value={o.value}>{o.label}</option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div style={{ flex: '1 1 30%', position: 'sticky', top: 24 }}>
          <div className="card animate-fade-in" style={{ padding: 32, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', animationDelay: '200ms' }}>
            
            <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--muted-foreground)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 16 }}>
              Base Score
            </div>
            
            <div style={{ fontSize: 64, fontWeight: 800, color: severity.color, lineHeight: 1, fontFamily: 'var(--font-mono)', letterSpacing: '-0.03em', marginBottom: 8 }}>
              {score.toFixed(1)}
            </div>
            
            <div style={{ fontSize: 16, fontWeight: 700, color: severity.color, letterSpacing: '0.05em', marginBottom: 32 }}>
              {severity.label}
            </div>

            <div style={{ width: '100%', padding: 16, background: 'var(--secondary)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', marginBottom: 20 }}>
              <div style={{ fontSize: 11, color: 'var(--muted-foreground)', textTransform: 'uppercase', marginBottom: 8, fontWeight: 600 }}>
                CVSS Vector String
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--foreground)', wordBreak: 'break-all' }}>
                {vectorString}
              </div>
            </div>

            <button
              onClick={handleCopy}
              style={{
                width: '100%', padding: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)',
                color: 'var(--foreground)', fontSize: 13, fontWeight: 500, cursor: 'pointer', transition: 'all var(--dur)'
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--secondary)'; e.currentTarget.style.borderColor = 'var(--primary)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'var(--card)'; e.currentTarget.style.borderColor = 'var(--border)'; }}
            >
              {copied ? <><Check size={16} style={{ color: 'var(--success)' }} /> Copied!</> : <><Copy size={16} /> Copy Vector</>}
            </button>
            
          </div>
        </div>
      </div>
    </div>
  );
};

export default CVSSCalculator;
