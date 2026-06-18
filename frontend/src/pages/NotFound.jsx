/**
 * @module pages/NotFound
 * @description 404 Not Found page with animated illustration and navigation link. Displayed when no route matches the current URL.
 */
import { Link } from 'react-router-dom'
import { AlertTriangle, Home } from 'lucide-react'

// 404 page with fade-in animation and back-to-dashboard navigation
const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center bg-background px-4">
      <div className="card p-10 max-w-md w-full flex flex-col items-center animate-fade-in relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-1 bg-chart-3" />
        
        <div className="w-20 h-20 rounded-full bg-chart-3/10 flex items-center justify-center mb-6">
          <AlertTriangle size={36} className="text-chart-3" />
        </div>
        
        <h1 className="text-5xl font-mono font-bold mb-2 text-foreground">404</h1>
        <h2 className="text-lg font-semibold text-foreground mb-3">Endpoint Not Found</h2>
        
        <p className="text-[13px] text-muted-foreground mb-8 leading-relaxed">
          The requested resource could not be located on the server. Please verify the URL or return to the dashboard.
        </p>
        
        <Link
          to="/"
          className="flex items-center justify-center gap-2 w-full h-10 rounded-lg font-medium transition-all bg-primary text-primary-foreground hover:opacity-90 shadow-sm"
        >
          <Home size={16} />
          Return Home
        </Link>
      </div>
    </div>
  )
}

export default NotFound
