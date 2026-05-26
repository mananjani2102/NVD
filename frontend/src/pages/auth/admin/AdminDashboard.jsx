import { Users, ShieldAlert, TrendingUp, Activity, Server, AlertCircle, Database } from 'lucide-react'
import { useState, useEffect } from 'react'
import api from '../../../services/api'

const AdminDashboard = () => {
  const [dashData, setDashData] = useState({ totalUsers: 0, totalVulnerabilities: 0 });

  useEffect(() => {
    const fetchDash = async () => {
      try {
        const res = await api.get('/admin/dashboard');
        if (res.data?.success) {
          setDashData(res.data.data);
        }
      } catch (err) {
        console.error('Failed to fetch admin dash:', err);
      }
    };
    fetchDash();
  }, []);

  const stats = [
    { label: 'Total Users', value: dashData.totalUsers.toLocaleString(), icon: Users, color: 'var(--chart-1)' },
    { label: 'Total CVEs', value: dashData.totalVulnerabilities.toLocaleString(), icon: Database, color: 'var(--chart-2)' },
    { label: 'Ingestion Rate', value: 'Active', icon: TrendingUp, color: 'var(--chart-3)' },
    { label: 'System Health', value: '99.9%', icon: Activity, color: 'var(--chart-4)' },
  ]

  return (
    <div className="max-w-[1280px] mx-auto animate-fade-in">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground mb-2">Platform Overview</h1>
        <p className="text-sm text-muted-foreground">System health, user metrics, and database synchronization status.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6 stagger">
        {stats.map((stat, i) => (
          <div key={i} className="card p-5 relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-1 h-full" style={{ backgroundColor: stat.color }} />
            <div className="flex items-start justify-between">
              <div>
                <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1 block">{stat.label}</span>
                <span className="text-2xl font-bold text-foreground font-mono">{stat.value}</span>
              </div>
              <div className="w-10 h-10 rounded-lg flex items-center justify-center transition-colors" style={{ backgroundColor: 'var(--secondary)' }}>
                <stat.icon size={20} style={{ color: stat.color }} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 stagger">
        <div className="card p-6 lg:col-span-2 flex flex-col">
          <h2 className="text-[15px] font-semibold text-foreground border-b border-border pb-4 mb-4 flex items-center gap-2">
            <Server size={16} className="text-primary" />
            Infrastructure Status
          </h2>
          <div className="flex-1 flex items-center justify-center border border-dashed border-border rounded-xl bg-secondary/50 min-h-[240px]">
            <div className="text-center">
              <Activity size={32} className="text-muted-foreground opacity-50 mx-auto mb-3" />
              <p className="text-sm text-muted-foreground font-medium">Detailed infrastructure analytics coming soon.</p>
              <p className="text-xs text-muted-foreground mt-1">All core services are operating normally.</p>
            </div>
          </div>
        </div>
        <div className="card p-6 flex flex-col">
          <h2 className="text-[15px] font-semibold text-foreground border-b border-border pb-4 mb-4 flex items-center gap-2">
            <AlertCircle size={16} className="text-chart-5" />
            System Alerts
          </h2>
          <div className="flex-1 flex flex-col gap-3">
            {[
              { title: 'Database Backup Complete', time: '2h ago', type: 'success' },
              { title: 'New Admin User Created', time: '1d ago', type: 'info' }
            ].map((alert, i) => (
              <div key={i} className="p-3 rounded-lg border border-border bg-secondary flex gap-3 items-start">
                <div className="w-2 h-2 rounded-full mt-1.5 shrink-0" style={{
                  backgroundColor: alert.type === 'critical' ? 'var(--chart-5)' :
                    alert.type === 'warning' ? 'var(--chart-3)' :
                      alert.type === 'success' ? 'var(--chart-4)' : 'var(--chart-1)'
                }} />
                <div>
                  <div className="text-[13px] font-medium text-foreground">{alert.title}</div>
                  <div className="text-[11px] text-muted-foreground font-mono mt-1">{alert.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}

export default AdminDashboard
