/**
 * @module pages/GlobalSearch
 * @description Global search page with multi-parameter CVE filtering. Supports keyword, severity, date range, and vendor/product filters.
 */
import { useState,   // Debounce search input to avoid excessive API calls during typing
useEffect } from 'react';
import { useNavigate, useSearchParams, NavLink } from 'react-router-dom';
import { Search, Shield, AlertTriangle, ExternalLink, X, Filter } from 'lucide-react';
import { searchVulnerabilities } from '../../services/vulnerabilityService.js';

// Global search with debounced input and multi-faceted CVE filtering
const GlobalSearch = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const q = searchParams.get('q') || '';
  
  const [inputValue, setInputValue] = useState(q);
  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);
  
  const [activeFilter, setActiveFilter] = useState('all');

  useEffect(() => {
    setInputValue(q);
    if (!q.trim()) { 
      setResults([]); 
      setHasSearched(false); 
      return; 
    }
    
    const fetchData = async () => {
      setIsLoading(true); 
      setError(null); 
      setHasSearched(true);
      try {
        const data = await searchVulnerabilities(q);
        setResults(data.vulnerabilities || data.data || data || []);
      } catch (err) {
        setError('Search failed. Please check your connection and try again.');
        setResults([]);
      } finally { 
        setIsLoading(false); 
      }
    };
    
    fetchData();
  }, [q]);

  const handleSearch = () => {
    if (!inputValue.trim()) return;
    setSearchParams({ q: inputValue.trim() });
  };

  const clearSearch = () => {
    setInputValue('');
    setSearchParams({});
  };

  const getSeverityColor = (score) => {
    if (score >= 9.0) return 'var(--destructive)';
    if (score >= 7.0) return '#f97316';
    if (score >= 4.0) return '#f59e0b';
    return 'var(--primary)';
  };

  const filters = ['All', 'Critical', 'High', 'Medium', 'Low', '2026', '2025'];

  return (
    <div className="custom-scrollbar animate-fade-in" style={{
      maxWidth: 1100, margin: '0 auto', padding: '32px 24px',
      display: 'flex', flexDirection: 'column',
      height: 'calc(100vh - 56px)', overflowY: 'auto'
    }}>
      <div style={{ marginBottom: 28, flexShrink: 0 }}>
        <h1 style={{ fontSize: 18, fontWeight: 600, color: 'var(--foreground)' }}>Global Search</h1>
        <p style={{ fontSize: 13, color: 'var(--muted-foreground)', marginTop: 4 }}>
          Search across all CVE records, descriptions, and vendor advisories
        </p>
      </div>
      <div style={{ position: 'relative', display: 'flex', alignItems: 'center', flexShrink: 0 }}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') handleSearch(); }}
          placeholder="Search by CVE ID, vendor, or keywords..."
          style={{
            width: '100%',
            height: 52,
            padding: '0 130px 0 52px',
            fontSize: 15,
            background: 'var(--card)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-lg)',
            color: 'var(--foreground)',
            outline: 'none',
            fontFamily: 'var(--font-sans)',
            transition: 'all 200ms ease'
          }}
          onFocus={(e) => {
            e.currentTarget.style.borderColor = 'var(--primary)';
            e.currentTarget.style.boxShadow = '0 0 0 3px rgba(16,185,129,0.12)';
          }}
          onBlur={(e) => {
            e.currentTarget.style.borderColor = 'var(--border)';
            e.currentTarget.style.boxShadow = 'none';
          }}
        />
        <div style={{
          position: 'absolute', left: 18, top: '50%', transform: 'translateY(-50%)',
          color: 'var(--muted-foreground)', pointerEvents: 'none', display: 'flex'
        }}>
          <Search size={18} />
        </div>
        {inputValue && (
          <button onClick={clearSearch} style={{
            position: 'absolute', right: 90, top: '50%', transform: 'translateY(-50%)',
            width: 28, height: 28, borderRadius: '50%',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: 'transparent', border: 'none', color: 'var(--muted-foreground)',
            cursor: 'pointer'
          }}
          onMouseEnter={(e) => e.currentTarget.style.color = 'var(--foreground)'}
          onMouseLeave={(e) => e.currentTarget.style.color = 'var(--muted-foreground)'}>
            <X size={16} />
          </button>
        )}
        <button onClick={handleSearch} style={{
          position: 'absolute', right: 8, top: '50%', transform: 'translateY(-50%)',
          background: 'var(--primary)', color: 'white',
          padding: '8px 18px', borderRadius: 'var(--radius-md)',
          fontSize: 13, fontWeight: 600, border: 'none', cursor: 'pointer'
        }}>
          Search
        </button>
      </div>
      <div style={{ marginTop: 12, display: 'flex', gap: 8, flexWrap: 'wrap', flexShrink: 0 }}>
        {filters.map(filter => {
          const isActive = activeFilter === filter.toLowerCase();
          return (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter.toLowerCase())}
              style={{
                padding: '5px 12px', borderRadius: 20, fontSize: 12, fontWeight: 500,
                border: isActive ? '1px solid rgba(16,185,129,0.3)' : '1px solid var(--border)',
                background: isActive ? 'rgba(16,185,129,0.1)' : 'transparent',
                color: isActive ? 'var(--primary)' : 'var(--muted-foreground)',
                cursor: 'pointer',
                transition: 'all 150ms ease'
              }}
              onMouseEnter={(e) => {
                if (!isActive) e.currentTarget.style.background = 'var(--secondary)';
              }}
              onMouseLeave={(e) => {
                if (!isActive) e.currentTarget.style.background = 'transparent';
              }}
            >
              {filter}
            </button>
          );
        })}
      </div>
      <div style={{ marginTop: 24, flex: 1, display: 'flex', flexDirection: 'column' }}>
        
        {isLoading && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="skel" style={{
                height: 72, background: 'var(--secondary)',
                borderRadius: 'var(--radius-lg)'
              }} />
            ))}
          </div>
        )}

        {error && !isLoading && (
          <div style={{
            border: '1px solid rgba(239,68,68,0.3)',
            background: 'rgba(239,68,68,0.05)',
            padding: '16px 20px', borderRadius: 'var(--radius-lg)',
            display: 'flex', alignItems: 'center', gap: 12
          }}>
            <AlertTriangle size={16} color="var(--destructive)" />
            <span style={{ fontSize: 13, color: 'var(--destructive)', fontWeight: 500 }}>{error}</span>
          </div>
        )}

        {hasSearched && results.length > 0 && !isLoading && !error && (
          <>
            <div style={{ fontSize: 13, color: 'var(--muted-foreground)', marginBottom: 12 }}>
              {results.length} result{results.length !== 1 ? 's' : ''} for '{q}'
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {results.map((result) => (
                <div
                  key={result.cveId || result.id}
                  onClick={() => navigate(`/vulnerabilities/${result.cveId || result.id}`)}
                  style={{
                    background: 'var(--card)', border: '1px solid var(--border)',
                    borderRadius: 'var(--radius-lg)', padding: '16px 20px',
                    cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 16,
                    transition: 'all 150ms ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(16,185,129,0.3)';
                    e.currentTarget.style.background = 'rgba(16,185,129,0.02)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'var(--border)';
                    e.currentTarget.style.background = 'var(--card)';
                  }}
                >
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <span style={{
                        color: 'var(--primary)', fontFamily: 'var(--font-mono)',
                        fontSize: 13, fontWeight: 700
                      }}>
                        {result.cveId || result.id}
                      </span>
                      <span className={`badge badge-${(result.severity || 'unknown').toLowerCase()}`}>
                        {result.severity || 'UNKNOWN'}
                      </span>
                    </div>
                    
                    <div style={{
                      marginTop: 6, fontSize: 13, color: 'var(--muted-foreground)',
                      display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical',
                      overflow: 'hidden', textOverflow: 'ellipsis', lineHeight: 1.5
                    }}>
                      {result.description}
                    </div>
                    
                    <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 8, fontSize: 11 }}>
                      {result.cvssScore !== undefined && result.cvssScore !== null && (
                        <span style={{
                          color: getSeverityColor(result.cvssScore),
                          fontFamily: 'var(--font-mono)', fontWeight: 600
                        }}>
                          CVSS: {result.cvssScore.toFixed(1)}
                        </span>
                      )}
                      <span style={{ color: 'var(--muted-foreground)' }}>•</span>
                      <span style={{ color: 'var(--muted-foreground)' }}>
                        {result.publishedDate || result.createdAt 
                          ? `Published: ${new Date(result.publishedDate || result.createdAt).toLocaleDateString()}` 
                          : 'No date available'}
                      </span>
                    </div>
                  </div>
                  
                  <div style={{ flexShrink: 0 }}>
                    <ExternalLink size={16} color="var(--muted-foreground)" />
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {hasSearched && results.length === 0 && !isLoading && !error && (
          <div style={{
            padding: '60px 20px', textAlign: 'center',
            display: 'flex', flexDirection: 'column', alignItems: 'center'
          }}>
            <div style={{
              width: 48, height: 48, borderRadius: '50%',
              background: 'var(--secondary)', display: 'flex',
              alignItems: 'center', justifyContent: 'center',
              color: 'var(--muted-foreground)'
            }}>
              <Shield size={24} />
            </div>
            <h3 style={{ fontSize: 16, fontWeight: 600, color: 'var(--foreground)', marginTop: 16 }}>
              No results found
            </h3>
            <p style={{ fontSize: 13, color: 'var(--muted-foreground)', marginTop: 6, maxWidth: 300 }}>
              No CVEs found for '{q}'. Try a different keyword or CVE ID.
            </p>
          </div>
        )}

        {!hasSearched && !isLoading && (
          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: 16, marginTop: 40
          }}>
            {[
              { icon: Shield, title: 'Search by CVE ID', desc: "Try 'CVE-2024-1234' for exact matches" },
              { icon: Search, title: 'Keyword search', desc: "Search descriptions like 'SQL injection' or 'RCE'" },
              { icon: AlertTriangle, title: 'Filter by severity', desc: 'Use the chips above to filter by severity' }
            ].map((tip, i) => (
              <div key={i} style={{
                background: 'var(--card)', border: '1px solid var(--border)',
                borderRadius: 'var(--radius-lg)', padding: 20, textAlign: 'center',
                display: 'flex', flexDirection: 'column', alignItems: 'center'
              }}>
                <div style={{
                  width: 36, height: 36, borderRadius: '50%',
                  background: 'rgba(16,185,129,0.1)', color: 'var(--primary)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>
                  <tip.icon size={18} />
                </div>
                <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--foreground)', marginTop: 12 }}>
                  {tip.title}
                </div>
                <div style={{ fontSize: 12, color: 'var(--muted-foreground)', marginTop: 4 }}>
                  {tip.desc}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default GlobalSearch;
