/**
 * @module pages/Analytics
 * @description Analytics dashboard with interactive chart visualizations. Displays severity distributions, CVE trends, and top affected products.
 */
import { Shield, AlertTriangle, Activity, Package } from 'lucide-react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell,
  BarChart, Bar
} from 'recharts';

import {   // Fetch analytics data on mount — consider memoizing chart data for performance
useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useAppDispatch } from '../../redux/store.js';
import { 
  fetchAllStats, fetchCweStats, fetchVendorStats,
  selectStatsTotal, selectHighSeverity, selectLowSeverity, selectAverageScore,
  selectVendorData, selectCweData, selectStatsLoading
} from '../../redux/slices/statsSlice.js';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{ background: 'var(--card)', border: '1px solid var(--border)', padding: '12px', borderRadius: 'var(--radius-md)', boxShadow: '0 8px 24px rgba(0,0,0,0.4)' }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--foreground)', marginBottom: 8 }}>{label}</div>
        {payload.map((entry, index) => (
          <div key={index} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: 'var(--muted-foreground)' }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: entry.color }} />
            <span>{entry.name}:</span>
            <span style={{ fontWeight: 600, color: 'var(--foreground)', fontFamily: 'var(--font-mono)' }}>{entry.value}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

// Analytics dashboard — renders severity pie chart, trend line, and top-N tables
const Analytics = () => {
  const dispatch = useAppDispatch();
  const total = useSelector(selectStatsTotal) || 0;
  const highSeverity = useSelector(selectHighSeverity) || 0;
  const lowSeverity = useSelector(selectLowSeverity) || 0;
  const averageScore = useSelector(selectAverageScore) || 0;
  const vendorData = useSelector(selectVendorData) || [];
  const cweData = useSelector(selectCweData) || [];
  const isLoading = useSelector(selectStatsLoading);

  useEffect(() => {
    dispatch(fetchAllStats());
    dispatch(fetchVendorStats());
    dispatch(fetchCweStats());
  }, [dispatch]);

  const topVendor = vendorData.length > 0 ? (vendorData[0].name || vendorData[0]._id) : 'N/A';

  const statCards = [
    { label: 'Total Analyzed CVEs', value: Number(total || 0).toLocaleString(), icon: Shield, color: 'var(--primary)' },
    { label: 'High & Critical', value: Number(highSeverity || 0).toLocaleString(), icon: AlertTriangle, color: 'var(--destructive)' },
    { label: 'Avg CVSS Score', value: Number(averageScore || 0).toFixed(1), icon: Activity, color: '#f59e0b' },
    { label: 'Most Affected Vendor', value: topVendor, icon: Package, color: '#3b82f6' },
  ];

  const severityData = [
    { name: 'High/Critical', value: highSeverity, color: '#ef4444' },
    { name: 'Low/Medium', value: lowSeverity, color: '#10B981' },
  ];
  const totalSeverity = highSeverity + lowSeverity;

  const topVendorsData = vendorData.slice(0, 10).map(v => ({
    name: v.name || v._id,
    count: v.count || 0
  }));

  const topCwesData = cweData.slice(0, 15).map(c => ({
    name: c._id || 'Unknown',
    count: c.count || 0
  }));

  return (
    <div style={{ maxWidth: 1280, margin: '0 auto', paddingBottom: 60 }}>
      <div className="animate-fade-in" style={{ marginBottom: 32, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 700, color: 'var(--foreground)', marginBottom: 8, letterSpacing: '-0.01em' }}>
            Analytics
          </h1>
          <p style={{ fontSize: 14, color: 'var(--muted-foreground)' }}>
            Vulnerability trends and intelligence insights.
          </p>
        </div>
        {isLoading && <div className="text-muted-foreground flex items-center gap-2 text-sm"><div className="animate-spin w-4 h-4 border-2 border-primary border-t-transparent rounded-full" /> Syncing Data...</div>}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 stagger" style={{ marginBottom: 24 }}>
        {statCards.map((s, i) => (
          <div key={i} className="card" style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 12, position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: s.color }} />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--muted-foreground)' }}>{s.label}</span>
              <div style={{ width: 32, height: 32, borderRadius: 'var(--radius-md)', background: 'var(--secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <s.icon size={16} style={{ color: s.color }} />
              </div>
            </div>
            <div style={{ fontSize: 32, fontWeight: 700, letterSpacing: '-0.03em', color: 'var(--foreground)', fontFamily: 'var(--font-mono)', lineHeight: 1 }}>
              {s.value}
            </div>
          </div>
        ))}
      </div>
      <div className="card animate-fade-in" style={{ padding: 24, marginBottom: 24, animationDelay: '100ms' }}>
        <h2 style={{ fontSize: 16, fontWeight: 600, color: 'var(--foreground)', marginBottom: 24 }}>Common Weakness Enumerations (Top 15)</h2>
        <div style={{ width: '100%', height: 320, marginLeft: -12 }}>
          <ResponsiveContainer>
            <BarChart data={topCwesData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }} barSize={16}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" strokeOpacity={0.3} />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }} dy={10} interval={0} angle={-45} textAnchor="end" height={60} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--muted-foreground)' }} />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: 'var(--secondary)' }} />
              <Bar dataKey="count" fill="var(--primary)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4" style={{ marginBottom: 24 }}>
        <div className="card animate-fade-in" style={{ padding: 24, animationDelay: '200ms', display: 'flex', flexDirection: 'column' }}>
          <h2 style={{ fontSize: 16, fontWeight: 600, color: 'var(--foreground)', marginBottom: 24 }}>Severity Breakdown</h2>
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ width: '100%', height: 300, position: 'relative' }}>
              <ResponsiveContainer>
                <PieChart>
                  <Tooltip content={<CustomTooltip />} />
                  <Pie
                    data={severityData}
                    cx="50%" cy="50%"
                    innerRadius={70} outerRadius={100}
                    paddingAngle={2} dataKey="value" stroke="none"
                  >
                    {severityData.map((e, i) => <Cell key={i} fill={e.color} />)}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' }}>
                <span style={{ fontSize: 24, fontWeight: 700, color: 'var(--foreground)', fontFamily: 'var(--font-mono)' }}>{totalSeverity}</span>
                <span style={{ fontSize: 12, color: 'var(--muted-foreground)' }}>Total</span>
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 16, flexWrap: 'wrap', marginTop: 16 }}>
            {severityData.map((d, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span style={{ width: 10, height: 10, borderRadius: '50%', background: d.color }} />
                <span style={{ fontSize: 13, color: 'var(--muted-foreground)' }}>{d.name} ({totalSeverity > 0 ? (d.value / totalSeverity * 100).toFixed(1) : 0}%)</span>
              </div>
            ))}
          </div>
        </div>
        <div className="card animate-fade-in" style={{ padding: 24, animationDelay: '300ms' }}>
          <h2 style={{ fontSize: 16, fontWeight: 600, color: 'var(--foreground)', marginBottom: 24 }}>Most Affected Vendors</h2>
          <div style={{ width: '100%', height: 320, marginLeft: -24 }}>
            <ResponsiveContainer>
              <BarChart data={topVendorsData} layout="vertical" margin={{ top: 5, right: 20, left: 24, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="var(--border)" strokeOpacity={0.3} />
                <XAxis type="number" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--muted-foreground)' }} />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--foreground)', fontWeight: 500 }} width={80} />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: 'var(--secondary)' }} />
                <Bar dataKey="count" radius={[0, 4, 4, 0]}>
                  {topVendorsData.map((e, i) => (
                    <Cell key={i} fill={`rgba(59, 130, 246, ${0.4 + (i / topVendorsData.length) * 0.6})`} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>



    </div>
  );
};

export default Analytics;
