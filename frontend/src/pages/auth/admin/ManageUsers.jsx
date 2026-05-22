import { useState, useEffect } from 'react'
import { UserPlus, Search, Shield, MoreHorizontal, User, ShieldAlert, Mail, Loader2, AlertCircle } from 'lucide-react'
import api from '../../../services/api.js'

const ManageUsers = () => {
  const [users, setUsers] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let isMounted = true
    const fetchUsers = async () => {
      try {
        const response = await api.get('/admin/users')
        if (isMounted) {
          setUsers(response.data.data)
        }
      } catch (err) {
        if (isMounted) {
          setError(err.response?.data?.message || 'Failed to load users')
        }
      } finally {
        if (isMounted) setIsLoading(false)
      }
    }
    fetchUsers()
    return () => { isMounted = false }
  }, [])
  return (
    <div className="max-w-[1280px] mx-auto animate-fade-in">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-foreground mb-1">Manage Users</h1>
          <p className="text-sm text-muted-foreground">Control access, roles, and permissions across the platform.</p>
        </div>
        <button
          className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all bg-primary text-primary-foreground hover:opacity-90 shadow-sm"
        >
          <UserPlus size={16} />
          <span className="text-[13px]">Provision User</span>
        </button>
      </div>

      <div className="card overflow-hidden">
        <div className="p-4 border-b border-border flex items-center justify-between bg-secondary/30">
          <div className="relative w-full max-w-sm">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search by name, email, or role..."
              className="w-full h-9 pl-9 pr-4 rounded-md bg-background border border-border text-[13px] text-foreground outline-none focus:border-primary transition-colors"
            />
          </div>
          <div className="flex items-center gap-2">
            <button className="h-9 px-3 rounded-md bg-background border border-border text-[13px] font-medium text-foreground hover:bg-secondary transition-colors">
              Filter Roles
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th className="w-12 pl-6"></th>
                <th>User Details</th>
                <th className="w-32">Role</th>
                <th className="w-40">Status</th>
                <th className="w-40">Last Active</th>
                <th className="w-16 pr-6"></th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan="6" className="text-center py-8">
                    <Loader2 className="animate-spin mx-auto text-primary" size={24} />
                  </td>
                </tr>
              ) : error ? (
                <tr>
                  <td colSpan="6" className="text-center py-8 text-destructive">
                    <div className="flex items-center justify-center gap-2"><AlertCircle size={16}/> {error}</div>
                  </td>
                </tr>
              ) : users.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center py-8 text-muted-foreground">
                    No users found
                  </td>
                </tr>
              ) : users.map((u, i) => (
                <tr key={u._id || i}>
                  <td className="pl-6">
                    <div className="w-8 h-8 rounded-full bg-secondary border border-border flex items-center justify-center text-xs font-bold text-foreground">
                      {u.name ? u.name[0].toUpperCase() : 'U'}
                    </div>
                  </td>
                  <td>
                    <div className="font-medium text-[13px] text-foreground">{u.name}</div>
                    <div className="text-[12px] text-muted-foreground flex items-center gap-1.5 mt-0.5">
                      <Mail size={10} /> {u.email}
                    </div>
                  </td>
                  <td>
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-secondary border border-border text-[11px] font-semibold text-foreground uppercase tracking-wider">
                      {u.role === 'admin' ? <ShieldAlert size={12} className="text-chart-5" /> : <Shield size={12} className="text-primary" />}
                      {u.role}
                    </div>
                  </td>
                  <td>
                    <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-success/10 border border-success/20 text-success text-[11px] font-semibold uppercase tracking-wider">
                      <div className="w-1.5 h-1.5 rounded-full bg-success"></div>
                      Active
                    </div>
                  </td>
                  <td>
                    <span className="text-[12px] text-muted-foreground font-mono">
                      {u.createdAt ? new Date(u.createdAt).toLocaleDateString() : 'N/A'}
                    </span>
                  </td>
                  <td className="pr-6 text-right">
                    <button className="icon-btn ml-auto">
                      <MoreHorizontal size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default ManageUsers
