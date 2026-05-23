import { useState, useEffect } from 'react'
import { Plus, Search, MoreHorizontal, Database, Filter, UploadCloud, Loader2, AlertCircle, Trash, Edit } from 'lucide-react'
import api from '../../../services/api.js'

const ManageVulnerabilities = () => {
  const [cves, setCves] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let isMounted = true
    const fetchCves = async () => {
      try {
        const response = await api.get('/admin/vulnerabilities')
        if (isMounted) {
          setCves(response.data.data)
        }
      } catch (err) {
        if (isMounted) {
          setError(err.response?.data?.message || 'Failed to load vulnerabilities')
        }
      } finally {
        if (isMounted) setIsLoading(false)
      }
    }
    fetchCves()
    return () => { isMounted = false }
  }, [])
  return (
    <div className="max-w-[1280px] mx-auto animate-fade-in">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-foreground mb-1">CVE Management</h1>
          <p className="text-sm text-muted-foreground">Administer the vulnerability database, manual overrides, and ingestions.</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all bg-secondary text-foreground hover:bg-secondary/80 border border-border shadow-sm"
          >
            <UploadCloud size={16} className="text-muted-foreground" />
            <span className="text-[13px]">Manual Sync</span>
          </button>
          <button
            className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all bg-primary text-primary-foreground hover:opacity-90 shadow-sm"
          >
            <Plus size={16} />
            <span className="text-[13px]">Create Record</span>
          </button>
        </div>
      </div>

      <div className="card overflow-hidden flex flex-col min-h-[400px]">
        <div className="p-4 border-b border-border flex items-center justify-between bg-secondary/30">
          <div className="relative w-full max-w-sm">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search CVE records..."
              className="w-full h-9 pl-9 pr-4 rounded-md bg-background border border-border text-[13px] text-foreground outline-none focus:border-primary transition-colors"
            />
          </div>
          <div className="flex items-center gap-2">
            <button className="h-9 px-3 rounded-md bg-background border border-border text-[13px] font-medium text-foreground hover:bg-secondary transition-colors flex items-center gap-2">
              <Filter size={14} className="text-muted-foreground" />
              Advanced Filters
            </button>
          </div>
        </div>
        {isLoading ? (
          <div className="flex-1 flex items-center justify-center p-12 text-center">
            <Loader2 className="animate-spin text-primary" size={32} />
          </div>
        ) : error ? (
          <div className="flex-1 flex items-center justify-center p-12 text-center text-destructive">
            <div className="flex flex-col items-center gap-2">
              <AlertCircle size={32} />
              <p>{error}</p>
            </div>
          </div>
        ) : cves.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-12 text-center">
            <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mb-4 border border-border">
              <Database size={24} className="text-muted-foreground opacity-50" />
            </div>
            <h3 className="text-base font-semibold text-foreground mb-1">No Custom Records Found</h3>
            <p className="text-[13px] text-muted-foreground max-w-sm mx-auto mb-6">
              The platform is currently fully synced with NVD. You haven't created any custom vulnerability records or overrides yet.
            </p>
            <button className="text-[13px] font-semibold text-primary hover:underline">
              View NVD Sync Logs
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th className="w-40 pl-6">CVE ID</th>
                  <th>Description</th>
                  <th className="w-32">Severity</th>
                  <th className="w-32">CVSS Score</th>
                  <th className="w-16 pr-6"></th>
                </tr>
              </thead>
              <tbody>
                {cves.map((c, i) => (
                  <tr key={c.cveId || i}>
                    <td className="pl-6 font-mono text-[13px] font-semibold text-primary">
                      {c.cveId}
                    </td>
                    <td>
                      <div className="text-[13px] text-foreground truncate max-w-sm" title={c.description}>
                        {c.description || 'No description provided.'}
                      </div>
                    </td>
                    <td>
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-md border text-[11px] font-semibold uppercase tracking-wider ${
                        c.severity === 'CRITICAL' ? 'bg-destructive/10 border-destructive/20 text-destructive' :
                        c.severity === 'HIGH' ? 'bg-orange-500/10 border-orange-500/20 text-orange-500' :
                        c.severity === 'MEDIUM' ? 'bg-warning/10 border-warning/20 text-warning' :
                        'bg-success/10 border-success/20 text-success'
                      }`}>
                        {c.severity || 'UNKNOWN'}
                      </span>
                    </td>
                    <td>
                      <span className="font-mono text-[13px] font-bold text-foreground">
                        {c.cvssScore ? c.cvssScore.toFixed(1) : 'N/A'}
                      </span>
                    </td>
                    <td className="pr-6 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button className="icon-btn text-muted-foreground hover:text-primary"><Edit size={14}/></button>
                        <button className="icon-btn text-muted-foreground hover:text-destructive"><Trash size={14}/></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

export default ManageVulnerabilities
