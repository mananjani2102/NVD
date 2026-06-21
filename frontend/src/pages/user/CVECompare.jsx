/**
 * @module pages/CVECompare
 * @description Side-by-side CVE comparison tool. Allows users to select two vulnerabilities and view detailed metric differences including CVSS scores and attack vectors.
 */
import { useState, useEffect } from 'react';
import { fetchNvdCveById } from '../../services/nvdApiService.js';
import { Loader2, AlertCircle } from 'lucide-react';

// CVE comparison view — fetches two CVEs and renders side-by-side diff table
const CVECompare = () => {
  const [cve1, setCve1] = useState('');
  const [cve2, setCve2] = useState('');
  const [recentCves, setRecentCves] = useState([]);
  
  const [data1, setData1] = useState(null);
  const [data2, setData2] = useState(null);
  const [hasCompared, setHasCompared] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('nvd_recent_cves');
      if (stored) {
        setRecentCves(JSON.parse(stored).slice(0, 5));
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  const handleCompare = async () => {
    if (!cve1 || !cve2) return;
    setIsLoading(true);
    setError(null);
    setHasCompared(false);
    
    try {
      const [res1, res2] = await Promise.all([
        fetchNvdCveById(cve1.trim()).catch(() => null),
        fetchNvdCveById(cve2.trim()).catch(() => null)
      ]);
      
      setData1(res1);
      setData2(res2);
      setHasCompared(true);
    } catch (err) {
      setError('Failed to compare CVEs.');
    } finally {
      setIsLoading(false);
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity?.toUpperCase()) {
      case 'CRITICAL': return '#ef4444'; 
      case 'HIGH': return '#f97316'; 
      case 'MEDIUM': return '#f59e0b'; 
      case 'LOW': return '#10B981'; 
      default: return 'var(--muted-foreground)';
    }
  };

  const getCvssBg = (score1, score2, isCol1) => {
    if (score1 == null || score2 == null) return 'transparent';
    if (score1 === score2) return 'transparent';
    const higher1 = score1 > score2;
    if (isCol1) {
      return higher1 ? 'rgba(239, 68, 68, 0.15)' : 'rgba(16, 185, 129, 0.15)';
    } else {
      return !higher1 ? 'rgba(239, 68, 68, 0.15)' : 'rgba(16, 185, 129, 0.15)';
    }
  };

  const getDateBg = (date1, date2, isCol1) => {
    if (!date1 || !date2) return 'transparent';
    const d1 = new Date(date1).getTime();
    const d2 = new Date(date2).getTime();
    if (d1 === d2) return 'transparent';
    const older1 = d1 < d2;
    if (isCol1) {
      return older1 ? 'rgba(245, 158, 11, 0.15)' : 'transparent';
    } else {
      return !older1 ? 'rgba(245, 158, 11, 0.15)' : 'transparent';
    }
  };

  const rows = [
    { label: 'CVE ID', field: 'cveId' },
    { label: 'Severity', field: 'severity' },
    { label: 'CVSS Score', field: 'cvssScore' },
    { label: 'Attack Vector', field: 'attackVector' },
    { label: 'Attack Complexity', field: 'attackComplexity' },
    { label: 'Privileges Required', field: 'privilegesRequired' },
    { label: 'User Interaction', field: 'userInteraction' },
    { label: 'Scope', field: 'scope' },
    { label: 'Confidentiality', field: 'confidentiality' },
    { label: 'Integrity', field: 'integrity' },
    { label: 'Availability', field: 'availability' },
    { label: 'Published Date', field: 'publishedDate' },
    { label: 'Status', field: 'status' },
  ];

  return (
    <div style={{ maxWidth: 1280, margin: '0 auto', paddingBottom: 40 }}>
      <div className="animate-fade-in" style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 22, fontWeight: 600, color: 'var(--foreground)', marginBottom: 4 }}>
          CVE Comparison
        </h1>
        <p style={{ fontSize: 13, color: 'var(--muted-foreground)' }}>
          Compare two vulnerabilities side-by-side.
        </p>
      </div>
      <div className="card animate-fade-in" style={{ padding: 24, marginBottom: 24 }}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6" style={{ marginBottom: 20 }}>
          <div>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: 'var(--foreground)', marginBottom: 8 }}>CVE #1</label>
            <div style={{ display: 'flex', gap: 8 }}>
              <input
                type="text"
                value={cve1}
                onChange={e => setCve1(e.target.value)}
                placeholder="Enter CVE ID (e.g. CVE-2026-3841)"
                style={{
                  flex: 1, height: 36, padding: '0 12px', borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border)', background: 'var(--secondary)',
                  color: 'var(--foreground)', fontSize: 13, outline: 'none'
                }}
              />
              <select
                onChange={e => { if (e.target.value) setCve1(e.target.value); }}
                style={{
                  height: 36, padding: '0 12px', borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border)', background: 'var(--card)',
                  color: 'var(--foreground)', fontSize: 13, outline: 'none', cursor: 'pointer',
                  maxWidth: '120px'
                }}
              >
                <option value="">Recent</option>
                {recentCves.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>
          

          <div>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: 'var(--foreground)', marginBottom: 8 }}>CVE #2</label>
            <div style={{ display: 'flex', gap: 8 }}>
              <input
                type="text"
                value={cve2}
                onChange={e => setCve2(e.target.value)}
                placeholder="Enter CVE ID (e.g. CVE-2026-3841)"
                style={{
                  flex: 1, height: 36, padding: '0 12px', borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border)', background: 'var(--secondary)',
                  color: 'var(--foreground)', fontSize: 13, outline: 'none'
                }}
              />
              <select
                onChange={e => { if (e.target.value) setCve2(e.target.value); }}
                style={{
                  height: 36, padding: '0 12px', borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border)', background: 'var(--card)',
                  color: 'var(--foreground)', fontSize: 13, outline: 'none', cursor: 'pointer',
                  maxWidth: '120px'
                }}
              >
                <option value="">Recent</option>
                {recentCves.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>
        </div>

        {error && (
          <div style={{ padding: '12px', marginBottom: '16px', background: 'rgba(239, 68, 68, 0.1)', color: 'var(--destructive)', borderRadius: 'var(--radius-md)', fontSize: 13, display: 'flex', alignItems: 'center', gap: 8 }}>
            <AlertCircle size={16} />
            {error}
          </div>
        )}

        <div style={{ textAlign: 'center' }}>
          <button
            onClick={handleCompare}
            disabled={!cve1 || !cve2 || isLoading}
            style={{
              height: 36, padding: '0 24px', borderRadius: 'var(--radius-md)',
              background: 'var(--primary)', color: 'white', fontSize: 13, fontWeight: 600,
              border: 'none', cursor: (!cve1 || !cve2 || isLoading) ? 'not-allowed' : 'pointer',
              opacity: (!cve1 || !cve2 || isLoading) ? 0.5 : 1,
              display: 'inline-flex', alignItems: 'center', gap: 8, justifyContent: 'center'
            }}
          >
            {isLoading ? <><Loader2 size={16} className="animate-spin" /> Comparing...</> : 'Compare'}
          </button>
        </div>
      </div>
      {hasCompared && (
        <div className="card animate-fade-in" style={{ overflow: 'hidden' }}>
          <table className="data-table" style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                <th style={{ width: '20%', padding: '16px 20px', background: 'var(--secondary)', borderBottom: '1px solid var(--border)' }}>Attribute</th>
                <th style={{ width: '40%', padding: '16px 20px', background: 'var(--secondary)', borderBottom: '1px solid var(--border)' }}>{data1 ? data1.cveId : cve1}</th>
                <th style={{ width: '40%', padding: '16px 20px', background: 'var(--secondary)', borderBottom: '1px solid var(--border)' }}>{data2 ? data2.cveId : cve2}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => {
                const val1 = data1 ? data1[row.field] : null;
                const val2 = data2 ? data2[row.field] : null;

                let bg1 = 'transparent';
                let bg2 = 'transparent';
                let color1 = 'var(--foreground)';
                let color2 = 'var(--foreground)';
                let display1 = val1 || 'N/A';
                let display2 = val2 || 'N/A';

                if (!data1) display1 = <span style={{color: 'var(--destructive)'}}>CVE not found</span>;
                if (!data2) display2 = <span style={{color: 'var(--destructive)'}}>CVE not found</span>;

                if (data1 && data2) {
                  if (row.field === 'cvssScore') {
                    bg1 = getCvssBg(val1, val2, true);
                    bg2 = getCvssBg(val1, val2, false);
                  } else if (row.field === 'severity') {
                    color1 = getSeverityColor(val1);
                    color2 = getSeverityColor(val2);
                  } else if (row.field === 'publishedDate') {
                    bg1 = getDateBg(val1, val2, true);
                    bg2 = getDateBg(val1, val2, false);
                    if (val1) display1 = new Date(val1).toLocaleDateString();
                    if (val2) display2 = new Date(val2).toLocaleDateString();
                  }
                } else if (data1 && !data2) {
                    if (row.field === 'severity') color1 = getSeverityColor(val1);
                    if (row.field === 'publishedDate' && val1) display1 = new Date(val1).toLocaleDateString();
                } else if (!data1 && data2) {
                    if (row.field === 'severity') color2 = getSeverityColor(val2);
                    if (row.field === 'publishedDate' && val2) display2 = new Date(val2).toLocaleDateString();
                }

                return (
                  <tr key={row.field} style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={{ padding: '12px 20px', fontWeight: 600, color: 'var(--muted-foreground)', fontSize: 13 }}>
                      {row.label}
                    </td>
                    <td style={{ padding: '12px 20px', background: bg1, color: color1, fontSize: 13, fontWeight: row.field === 'cvssScore' ? 600 : 400, fontFamily: row.field === 'cvssScore' ? 'var(--font-mono)' : 'inherit' }}>
                      {display1}
                    </td>
                    <td style={{ padding: '12px 20px', background: bg2, color: color2, fontSize: 13, fontWeight: row.field === 'cvssScore' ? 600 : 400, fontFamily: row.field === 'cvssScore' ? 'var(--font-mono)' : 'inherit' }}>
                      {display2}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default CVECompare;
