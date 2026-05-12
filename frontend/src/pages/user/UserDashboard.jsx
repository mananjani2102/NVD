import { useState, useEffect, useMemo } from 'react';
import { useSelector } from 'react-redux';
import { NavLink } from 'react-router-dom';
import {
  ShieldCheck, AlertTriangle, TrendingUp,
  ArrowUpRight, ArrowDownRight, Clock,
  Activity, ExternalLink, Zap, Eye,
  Shield, Server, Cpu, Globe, X, Loader2
} from 'lucide-react';
import {
  PieChart, Pie, Cell, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar,
  Area, AreaChart
} from 'recharts';
import { fetchNvdCves } from '../../services/nvdApiService.js';
import { useWatchlist } from '../../hooks/useWatchlist.js';
import { getRecentKEV } from '../../services/cisaService.js';
import { selectStatsLastFetched } from '../../redux/slices/statsSlice.js';

const CACHE_TTL = 5 * 60 * 1000; 
let dashCache = { recent: [], total: null };

const recentActivity = [
  { action: 'New critical CVE published', detail: 'CVE-2026-3841 — Apache Struts RCE', time: '2h ago', type: 'critical' },
  { action: 'Severity upgraded', detail: 'CVE-2026-3790 escalated to High', time: '5h ago', type: 'warning' },
  { action: 'Batch analysis completed', detail: '47 vulnerabilities processed', time: '8h ago', type: 'success' },
  { action: 'Vendor advisory ingested', detail: 'Microsoft — 12 security patches', time: '1d ago', type: 'info' },
  { action: 'NVD mirror synced', detail: 'Database updated successfully', time: '1d ago', type: 'success' },
];

const ChartTooltip = ({ children }) => (
  <div style={{
    background: 'var(--card)', border: '1px solid var(--border)',
    color: 'var(--foreground)',
    padding: '8px 12px', borderRadius: 'var(--radius-md)',
    boxShadow: '0 8px 24px -4px rgba(0,0,0,0.25)',
    fontSize: 12,
    position: 'relative', zIndex: 10,
  }}>
    {children}
  </div>
);

const PieTooltipContent = ({ active, payload, totalCVEs }) => {
  if (!active || !payload?.length) return null;
  const d = payload[0];
  const total = totalCVEs || 1;
  return (
    <ChartTooltip>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
        <span style={{ width: 8, height: 8, borderRadius: 2, background: d.payload?.color }} />
        <span style={{ fontWeight: 600 }}>{d.name}</span>
      </div>
      <span style={{ color: 'var(--muted-foreground)' }}>
        {d.value.toLocaleString()} ({((d.value / total) * 100).toFixed(1)}%)
      </span>
    </ChartTooltip>
  );
};

const AreaTooltipContent = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: 'rgba(15, 20, 30, 0.95)',
      border: '1px solid rgba(255,255,255,0.1)',
      borderRadius: 8,
      padding: '8px 12px',
      boxShadow: '0 8px 24px -4px rgba(0,0,0,0.5)',
      color: '#fff',
      position: 'relative', zIndex: 10,
    }}>
      <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)', marginBottom: 4 }}>{label}</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <span style={{ width: 8, height: 8, borderRadius: '50%', background: payload[0].color || '#10B981' }} />
        <span style={{ fontWeight: 600, fontSize: 14, fontFamily: 'var(--font-mono)' }}>
          {payload[0].value} CVEs
        </span>
      </div>
    </div>
  );
};

const BarTooltipContent = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <ChartTooltip>
      <div className="overline" style={{ marginBottom: 4 }}>CVSS {label}</div>
      <div style={{ fontWeight: 600, fontSize: 15, fontFamily: 'var(--font-mono)' }}>
        {payload[0].value.toLocaleString()}
      </div>
    </ChartTooltip>
  );
};

const SeverityBadge = ({ severity }) => (
  <span className={`badge badge-${severity.toLowerCase()}`} style={{ minWidth: 80, textAlign: 'center', display: 'inline-block' }}>{severity}</span>
);

const CardHeader = ({ title, subtitle, action }) => (
  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
    <div>
      <h2 style={{ fontSize: 15, fontWeight: 600, color: 'var(--foreground)', letterSpacing: '-0.01em' }}>{title}</h2>
      {subtitle && <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.45)', marginTop: 4 }}>{subtitle}</p>}
    </div>
    {action}
  </div>
);

const ActivityTypeIcon = ({ type }) => {
  const map = {
    critical: { bg: 'rgba(239,68,68,0.1)', color: '#ef4444', Icon: Zap },
    warning: { bg: 'rgba(245,158,11,0.1)', color: '#f59e0b', Icon: AlertTriangle },
    success: { bg: 'rgba(16,185,129,0.1)', color: '#10B981', Icon: ShieldCheck },
    info: { bg: 'rgba(16,185,129,0.1)', color: '#10B981', Icon: Activity },
  };
  const c = map[type] || map.info;
  return (
    <div className="activity-icon" style={{ background: c.bg }}>
      <c.Icon size={14} style={{ color: c.color }} />
    </div>
  );
};

const getBarColor = (range) => {
  if (range === '8-10') return '#ef4444';
  if (range === '6-8') return '#f97316';
  if (range === '4-6') return '#f59e0b';
  return '#10B981';
};

const UserDashboard = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [realRecent, setRealRecent] = useState(dashCache.recent);
  const [realTotal, setRealTotal] = useState(dashCache.total);
  const { watchlist, removeFromWatchlist } = useWatchlist();
  const topWatchlist = watchlist.slice(-5).reverse();

  
  const [kevLoading, setKevLoading] = useState(true);
  const [kevData, setKevData] = useState([]);
  const [kevTotal, setKevTotal] = useState(0);
  const [kevError, setKevError] = useState(false);
  const lastFetched = useSelector(selectStatsLastFetched);

  const severityData = useMemo(() => {
    let critical = 0, high = 0, medium = 0, low = 0;
    realRecent.forEach(v => {
      const score = v.cvssScore || 0;
      if (score >= 9.0) critical++;
      else if (score >= 7.0) high++;
      else if (score >= 4.0) medium++;
      else low++;
    });
    return [
      { name: 'Critical', value: critical, color: '#ef4444' },
      { name: 'High', value: high, color: '#f97316' },
      { name: 'Medium', value: medium, color: '#f59e0b' },
      { name: 'Low', value: low, color: '#10B981' },
    ];
  }, [realRecent]);

  const cvssDistribution = useMemo(() => {
    const bins = { '0-2': 0, '2-4': 0, '4-6': 0, '6-8': 0, '8-10': 0 };
    realRecent.forEach(v => {
      const score = v.cvssScore || 0;
      if (score < 2) bins['0-2']++;
      else if (score < 4) bins['2-4']++;
      else if (score < 6) bins['4-6']++;
      else if (score < 8) bins['6-8']++;
      else bins['8-10']++;
    });
    return [
      { range: '0-2', count: bins['0-2'] },
      { range: '2-4', count: bins['2-4'] },
      { range: '4-6', count: bins['4-6'] },
      { range: '6-8', count: bins['6-8'] },
      { range: '8-10', count: bins['8-10'] },
    ];
  }, [realRecent]);

  const topVendors = useMemo(() => {
    const vendorCounts = {};
    realRecent.forEach(v => {
      if (v.description) {
        const firstWord = v.description.split(' ')[0].replace(/[^a-zA-Z0-9]/g, '');
        if (firstWord) {
          vendorCounts[firstWord] = (vendorCounts[firstWord] || 0) + 1;
        }
      }
    });
    return Object.entries(vendorCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([name, count]) => ({ name, count }));
  }, [realRecent]);

  const maxVendor = topVendors.length > 0 ? topVendors[0].count : 1;

  const trendData = useMemo(() => {
    const months = [];
    const now = new Date();
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      months.push({
        month: d.toLocaleString('default', { month: 'short' }),
        monthNum: d.getMonth(),
        year: d.getFullYear(),
        count: 0,
        prev: 0
      });
    }

    realRecent.forEach(v => {
      if (!v.publishedDate) return;
      const d = new Date(v.publishedDate);
      const m = months.find(m => m.monthNum === d.getMonth() && m.year === d.getFullYear());
      if (m) m.count++;
    });

    return months;
  }, [realRecent]);

  const stats = useMemo(() => {
    const criticalCount = realRecent.filter(v => (v.cvssScore || 0) >= 9.0).length;
    
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();
    const thisMonthCount = realRecent.filter(v => {
      if (!v.publishedDate) return false;
      const d = new Date(v.publishedDate);
      return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
    }).length;

    const underAnalysisCount = realRecent.filter(v => 
      v.vulnStatus === 'AWAITING_ANALYSIS' || v.vulnStatus === 'Awaiting Analysis' || v.status === 'AWAITING_ANALYSIS'
    ).length;

    return [
      { label: 'Total CVEs', value: realTotal !== null ? realTotal.toLocaleString() : '0', icon: Shield, color: '#10B981', trend: '+12.5%', up: true },
      { label: 'Critical', value: criticalCount.toString(), icon: AlertTriangle, color: '#ef4444', trend: '+4.2%', up: true },
      { label: 'This Month', value: thisMonthCount.toString(), icon: TrendingUp, color: '#34D399', trend: '-2.1%', up: false },
      { label: 'Under Analysis', value: underAnalysisCount.toString(), icon: Eye, color: '#f59e0b', trend: '+18.4%', up: true },
      { label: 'KEV Count', value: kevTotal.toLocaleString(), icon: AlertTriangle, color: '#f97316', trend: 'CISA', up: true },
    ];
  }, [realRecent, realTotal, kevTotal]);

  const totalCVEs = useMemo(() => severityData.reduce((a, d) => a + d.value, 0), [severityData]);

  useEffect(() => {
    let isMounted = true;
    const loadDashboard = async () => {
      const isFresh = lastFetched && (Date.now() - lastFetched < CACHE_TTL);
      if (isFresh && realRecent.length > 0) {
        setIsLoading(false);
        return;
      }
      try {
        const response = await fetchNvdCves({ resultsPerPage: 5 });
        if (isMounted) {
          setRealRecent(response.vulnerabilities);
          setRealTotal(response.totalResults);
          dashCache.recent = response.vulnerabilities;
          dashCache.total = response.totalResults;
          setIsLoading(false);
        }
      } catch (error) {
        console.error("Dashboard NVD fetch error:", error);
        if (isMounted) setIsLoading(false);
      }
    };

    const loadKev = async () => {
      try {
        setKevLoading(true);
        setKevError(false);
        const res = await getRecentKEV(5);
        if (isMounted) {
          setKevData(res.vulnerabilities);
          setKevTotal(res.count);
          setKevLoading(false);
        }
      } catch (err) {
        console.error("Dashboard KEV fetch error:", err);
        if (isMounted) {
          setKevError(true);
          setKevLoading(false);
        }
      }
    };

    loadDashboard();
    loadKev();
    return () => { isMounted = false; };
  }, []);

  const handleRetryKev = async () => {
    try {
      setKevLoading(true);
      setKevError(false);
      const res = await getRecentKEV(5);
      setKevData(res.vulnerabilities);
      setKevTotal(res.count);
      setKevLoading(false);
    } catch (err) {
      setKevError(true);
      setKevLoading(false);
    }
  };

  const displayTotalCVEs = totalCVEs;
  const criticalRatio = displayTotalCVEs ? (severityData.find((d) => d.name === 'Critical')?.value || 0) / displayTotalCVEs : 0;
  const totalSeries = trendData.map((d) => ({ month: d.month, y: d.count }));
  const criticalSeries = trendData.map((d) => ({ month: d.month, y: Math.max(0, Math.round(d.count * criticalRatio)) }));
  const thisMonthSeries = trendData.map((d) => ({ month: d.month, y: d.prev }));
  const underAnalysisTarget = Number(stats.find((s) => s.label === 'Under Analysis')?.value?.replace(/,/g, '') || 1);
  const underAnalysisSeries = (() => {
    const sum = trendData.reduce((a, d) => a + d.count, 0) || 1;
    let running = 0;
    return trendData.map((d) => {
      running += d.count;
      return { month: d.month, y: Math.round((running / sum) * underAnalysisTarget) };
    });
  })();

  const seriesByLabel = {
    'Total CVEs': totalSeries,
    'Critical': criticalSeries,
    'This Month': thisMonthSeries,
    'Under Analysis': underAnalysisSeries,
  };

  const KpiSparkline = ({ data, color, gradId }) => (
    <div style={{
      width: '100%',
      height: 48,
      position: 'relative',
      overflow: 'visible',
      marginTop: 'auto',
      paddingLeft: 8,
      paddingRight: 8,
      borderBottomLeftRadius: 'inherit',
      borderBottomRightRadius: 'inherit'
    }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.25} />
              <stop offset="100%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <Area
            type="monotone"
            dataKey="y"
            stroke={color}
            strokeWidth={2}
            fill={`url(#${gradId})`}
            dot={false}
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );

  if (isLoading && realRecent.length === 0) {
    return (
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div className="skel" style={{ width: 200, height: 24, marginBottom: 6 }} />
        <div className="skel" style={{ width: 300, height: 16, marginBottom: 24 }} />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4" style={{ marginBottom: 24 }}>
          {[1, 2, 3, 4, 5].map(i => <div key={i} className="skel" style={{ height: 120, borderRadius: 'var(--radius-xl)' }} />)}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="skel lg:col-span-8" style={{ height: 320, borderRadius: 'var(--radius-xl)' }} />
          <div className="skel lg:col-span-4" style={{ height: 320, borderRadius: 'var(--radius-xl)' }} />
        </div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 1280, margin: '0 auto' }}>
      <div className="animate-fade-in" style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 18, fontWeight: 600, color: 'var(--foreground)', letterSpacing: '-0.01em', marginBottom: 4 }}>
          Threat Intelligence
        </h1>
        <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.45)', marginTop: 4 }}>
          Real-time vulnerability monitoring and analysis
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 stagger" style={{ marginBottom: 24 }}>
        {stats.map((s, i) => {
          const sValue = (i === 0 && realTotal !== null) ? realTotal.toLocaleString() : (s.label === 'KEV Count' ? (kevLoading ? '...' : kevTotal.toLocaleString()) : s.value);
          return (
            <div key={i} className="card" style={{
              padding: '16px 18px 14px',
              position: 'relative',
              overflow: 'hidden',
              isolation: 'isolate',
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
            }}>
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: s.color, zIndex: 1 }} />

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'relative', zIndex: 2 }}>
                <span style={{ fontSize: 12, fontWeight: 500, color: 'var(--muted-foreground)' }}>{s.label}</span>
                <div style={{
                  width: 28, height: 28, borderRadius: 'var(--radius-md)',
                  background: 'var(--secondary)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <s.icon size={14} style={{ color: s.color }} />
                </div>
              </div>

              <div style={{ fontSize: 28, fontWeight: 700, letterSpacing: '-0.03em', color: 'var(--foreground)', lineHeight: 1, fontFamily: 'var(--font-mono)', position: 'relative', zIndex: 2 }}>
                {sValue}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 6, position: 'relative', zIndex: 2 }}>
                <span style={{
                  display: 'inline-flex', alignItems: 'center', gap: 2,
                  padding: '2px 6px', borderRadius: 'var(--radius-sm)',
                  fontWeight: 600, fontSize: 11, fontFamily: 'var(--font-mono)',
                  background: s.up ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)',
                  color: s.up ? '#10B981' : '#ef4444',
                }}>
                  {s.up ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                  {s.trend}
                </span>
                <span style={{ fontSize: 11, color: 'var(--muted-foreground)' }}>vs last month</span>
              </div>

              <KpiSparkline data={seriesByLabel[s.label]} color={s.color} gradId={`kpiGrad-${i}`} />
            </div>
          )
        })}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-10 gap-4 stagger" style={{ marginBottom: 24 }}>
        <div className="card lg:col-span-7" style={{ padding: '16px', display: 'flex', flexDirection: 'column' }}>
          <CardHeader title="Vulnerability Trends" subtitle="6-month discovery timeline" />
          <div style={{ flex: 1, minHeight: 240, marginLeft: -12 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10B981" stopOpacity={0.15} />
                    <stop offset="100%" stopColor="#10B981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="rgba(255,255,255,0.06)" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }} dy={8} />
                <YAxis ticks={[0, 85, 170, 255, 340]} axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }} width={36} />
                <Tooltip content={<AreaTooltipContent />} cursor={{ stroke: 'rgba(255,255,255,0.15)', strokeWidth: 1 }} />
                <Area
                  type="monotone" dataKey="count"
                  stroke="#10B981" strokeWidth={2}
                  fill="url(#areaGrad)"
                  dot={false}
                  activeDot={{ r: 4, fill: '#10B981', stroke: 'var(--card)', strokeWidth: 2 }}
                  animationDuration={600}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="card lg:col-span-3" style={{ padding: '16px', display: 'flex', flexDirection: 'column' }}>
          <CardHeader title="Severity Breakdown" subtitle="CVSSv3 classification" />
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: 200 }}>
            <div style={{ position: 'relative', width: 160, height: 160 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Tooltip content={<PieTooltipContent totalCVEs={totalCVEs} />} />
                  <Pie
                    data={severityData}
                    cx="50%" cy="50%"
                    innerRadius="68%" outerRadius="92%"
                    paddingAngle={2} dataKey="value" stroke="none"
                    animationDuration={600}
                  >
                    {severityData.map((e, i) => <Cell key={i} fill={e.color} />)}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div style={{
                position: 'absolute', inset: 0,
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                pointerEvents: 'none',
              }}>
                <span style={{ fontSize: 22, fontWeight: 700, color: 'var(--foreground)', fontFamily: 'var(--font-mono)', lineHeight: 1 }}>
                  {displayTotalCVEs.toLocaleString()}
                </span>
                <span style={{ fontSize: 11, color: 'var(--muted-foreground)', marginTop: 2 }}>Total</span>
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginTop: 24, width: '100%' }}>
              {severityData.map((d, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ width: 12, height: 12, borderRadius: '50%', background: d.color, flexShrink: 0 }} />
                  <span style={{ fontSize: 13, color: 'var(--muted-foreground)' }}>{d.name}</span>
                  <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--foreground)', fontFamily: 'var(--font-mono)', marginLeft: 'auto' }}>{d.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="stagger" style={{ marginBottom: 24 }}>
        <div className="card" style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden', isolation: 'isolate' }}>
          <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <h2 style={{ fontSize: 15, fontWeight: 600, color: 'var(--foreground)', letterSpacing: '-0.01em' }}>Recent Vulnerabilities</h2>
            <button className="flex items-center gap-2 px-[14px] py-[6px] rounded-[6px] border border-[rgba(255,255,255,0.15)] bg-transparent hover:bg-white/5 transition-colors text-[13px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer">
              View all <ExternalLink size={14} />
            </button>
          </div>
          <div style={{ overflowX: 'auto', flex: 1 }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th style={{ paddingLeft: 20 }}>CVE ID</th>
                  <th className="hidden sm:table-cell">Description</th>
                  <th>Severity</th>
                  <th>CVSS</th>
                  <th className="hidden md:table-cell" style={{ paddingRight: 20 }}>Published</th>
                </tr>
              </thead>
              <tbody>
                {realRecent.map(v => ({
                  id: v.cveId,
                  desc: v.description,
                  severity: v.severity || 'Unknown',
                  cvss: v.cvssScore !== null ? v.cvssScore : 0,
                  date: v.publishedDate ? new Date(v.publishedDate).toLocaleDateString('en-GB') : 'Unknown'
                })).map((v, i) => (
                  <tr key={i} className="hover:bg-white/5 transition-colors duration-150 ease-in-out">
                    <td className="py-3" style={{ paddingLeft: 20 }}>
                      <span style={{ fontWeight: 600, color: 'var(--primary)', fontFamily: 'var(--font-mono)', fontSize: 12 }}>
                        {v.id}
                      </span>
                    </td>
                    <td className="hidden sm:table-cell py-3">
                      <span style={{ color: 'var(--muted-foreground)', fontSize: 12, display: 'block', maxWidth: 280, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {v.desc}
                      </span>
                    </td>
                    <td className="py-3"><SeverityBadge severity={v.severity} /></td>
                    <td className="py-3">
                      <span style={{
                        fontWeight: 600, fontFamily: 'var(--font-mono)', fontSize: 13,
                        color: v.cvss >= 9 ? '#ef4444' : v.cvss >= 7 ? '#f97316' : v.cvss >= 4 ? '#f59e0b' : '#10B981',
                      }}>
                        {v.cvss.toFixed(1)}
                      </span>
                    </td>
                    <td className="hidden md:table-cell py-3" style={{ paddingRight: 20 }}>
                      <span style={{ fontSize: 12, color: 'var(--muted-foreground)', display: 'flex', alignItems: 'center', gap: 4 }}>
                        <Clock size={12} />{v.date}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 stagger" style={{ marginBottom: 24 }}>
        <div className="card" style={{ padding: '16px', display: 'flex', flexDirection: 'column' }}>
          <CardHeader title="CVSS Distribution" subtitle="Score range analysis" />
          <div style={{ flex: 1, minHeight: 220, marginLeft: -12 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={cvssDistribution} margin={{ top: 4, right: 8, left: 0, bottom: 0 }} barSize={28}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" strokeOpacity={0.5} />
                <XAxis dataKey="range" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }} dy={8} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }} width={36} />
                <Tooltip content={<BarTooltipContent />} cursor={{ fill: 'var(--accent)', radius: 4 }} />
                <Bar dataKey="count" radius={[4, 4, 0, 0]} animationDuration={600}>
                  {cvssDistribution.map((e, i) => <Cell key={i} fill={getBarColor(e.range)} fillOpacity={0.85} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="card" style={{ padding: 16 }}>
          <CardHeader title="Threat Feed" subtitle="Recent system detections and analyst activity" />
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {recentActivity.map((a, i) => (
              <div key={i} className="activity-row">
                <ActivityTypeIcon type={a.type} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--foreground)', lineHeight: 1.4 }}>{a.action}</div>
                  <div style={{ fontSize: 12, color: 'var(--muted-foreground)', marginTop: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{a.detail}</div>
                </div>
                <span style={{ fontSize: 11, color: 'var(--muted-foreground)', flexShrink: 0, fontFamily: 'var(--font-mono)' }}>{a.time}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="card" style={{ padding: 16 }}>
          <CardHeader title="Vendor Impact" subtitle="Exposure by vulnerability count" />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {topVendors.map((v, i) => (
              <div key={i}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span style={{
                      width: 20, height: 20, borderRadius: 'var(--radius-sm)',
                      background: 'var(--secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 11, fontWeight: 600, color: 'var(--muted-foreground)', fontFamily: 'var(--font-mono)',
                    }}>
                      {i + 1}
                    </span>
                    <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--foreground)' }}>{v.name}</span>
                  </div>
                  <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--foreground)', fontFamily: 'var(--font-mono)' }}>{v.count}</span>
                </div>
                <div className="vendor-bar-track">
                  <div className="vendor-bar-fill" style={{ width: `${(v.count / maxVendor) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="stagger" style={{ marginBottom: 24 }}>
        <div className="card" style={{ padding: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
            <h2 style={{ fontSize: 15, fontWeight: 600, color: 'var(--foreground)', letterSpacing: '-0.01em' }}>My Watchlist</h2>
            <NavLink to="/vulnerabilities" className="flex items-center gap-2 px-[14px] py-[6px] rounded-[6px] border border-[rgba(255,255,255,0.15)] bg-transparent hover:bg-white/5 transition-colors text-[13px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer" style={{ textDecoration: 'none' }}>
              View all <ExternalLink size={14} />
            </NavLink>
          </div>
          {topWatchlist.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '32px 16px' }}>
              <p style={{ fontSize: 13, color: 'var(--muted-foreground)' }}>No saved CVEs yet. Star a CVE to save it here.</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {topWatchlist.map((cveId, idx) => (
                <div key={cveId} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 0', borderBottom: idx === topWatchlist.length - 1 ? 'none' : '1px solid var(--border)' }}>
                  <NavLink to={`/vulnerabilities/${cveId}`} style={{ fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 600, color: 'var(--primary)', textDecoration: 'none' }}>
                    {cveId}
                  </NavLink>
                  <button
                    onClick={() => removeFromWatchlist(cveId)}
                    title="Remove"
                    style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--muted-foreground)' }}
                    onMouseEnter={e => e.currentTarget.style.color = 'var(--destructive)'}
                    onMouseLeave={e => e.currentTarget.style.color = 'var(--muted-foreground)'}
                  >
                    <X size={14} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <div className="stagger" style={{ marginBottom: 24 }}>
        <div className="card" style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden', isolation: 'isolate' }}>
          <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
            <div>
              <h2 style={{ fontSize: 16, fontWeight: 600, color: 'var(--foreground)', letterSpacing: '-0.01em', display: 'flex', alignItems: 'center', gap: 8 }}>
                <AlertTriangle size={16} style={{ color: 'var(--warning)' }} />
                ⚠ Actively Exploited — CISA KEV
              </h2>
              <p style={{ fontSize: 13, color: 'var(--muted-foreground)', marginTop: 4 }}>
                Vulnerabilities confirmed exploited in the wild by CISA.
              </p>
            </div>
            <a href="https://www.cisa.gov/known-exploited-vulnerabilities-catalog" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-[14px] py-[6px] rounded-[6px] border border-[rgba(255,255,255,0.15)] bg-transparent hover:bg-white/5 transition-colors text-[13px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer" style={{ textDecoration: 'none' }}>
              View Full Catalog <ExternalLink size={14} />
            </a>
          </div>

          <div style={{ overflowX: 'auto', flex: 1, minHeight: 200 }}>
            {kevLoading ? (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: 200, flexDirection: 'column', gap: 12 }}>
                <Loader2 size={24} className="animate-spin text-[var(--primary)]" />
                <span className="text-[13px] text-[var(--muted-foreground)]">Loading CISA feed...</span>
              </div>
            ) : kevError ? (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: 200, flexDirection: 'column', gap: 12 }}>
                <AlertTriangle size={24} style={{ color: 'var(--destructive)' }} />
                <span className="text-[13px] text-[var(--muted-foreground)]">CISA feed unavailable</span>
                <button onClick={handleRetryKev} style={{ background: 'var(--secondary)', border: '1px solid var(--border)', color: 'var(--foreground)', padding: '6px 16px', borderRadius: 'var(--radius-md)', fontSize: 13, cursor: 'pointer' }}>
                  Retry
                </button>
              </div>
            ) : (
              <table className="data-table">
                <thead>
                  <tr>
                    <th style={{ paddingLeft: 20 }}>CVE ID</th>
                    <th>Vendor/Product</th>
                    <th>Vulnerability</th>
                    <th>Date Added</th>
                    <th style={{ paddingRight: 20 }}>Action Required</th>
                  </tr>
                </thead>
                <tbody>
                  {kevData.map((v, i) => (
                    <tr key={i} className="hover:bg-white/5 transition-colors duration-150 ease-in-out">
                      <td className="py-3" style={{ paddingLeft: 20 }}>
                        <NavLink to={`/vulnerabilities/${v.cveID}`} style={{ fontWeight: 600, color: 'var(--primary)', fontFamily: 'var(--font-mono)', fontSize: 12, textDecoration: 'none' }} onMouseEnter={(e) => e.currentTarget.style.textDecoration = 'underline'} onMouseLeave={(e) => e.currentTarget.style.textDecoration = 'none'}>
                          {v.cveID}
                        </NavLink>
                      </td>
                      <td className="py-3">
                        <div style={{ fontSize: 13, color: 'var(--foreground)', fontWeight: 500 }}>{v.vendorProject}</div>
                        <div style={{ fontSize: 12, color: 'var(--muted-foreground)' }}>{v.product}</div>
                      </td>
                      <td className="py-3">
                        <span style={{ color: 'var(--foreground)', fontSize: 13, display: 'block', maxWidth: 300, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={v.vulnerabilityName}>
                          {v.vulnerabilityName}
                        </span>
                      </td>
                      <td className="py-3">
                        <span style={{ fontSize: 13, color: 'var(--muted-foreground)', display: 'flex', alignItems: 'center', gap: 4 }}>
                          <Clock size={12} />{v.dateAdded}
                        </span>
                      </td>
                      <td className="py-3" style={{ paddingRight: 20 }}>
                        <span style={{ color: 'var(--warning)', fontSize: 12, display: 'block', maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={v.requiredAction}>
                          {v.requiredAction}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>

    </div>
  );
};

export default UserDashboard;
