import Logo from '../brand/Logo'

const Footer = () => {
  return (
    <footer
      className="border-t px-6 py-4 text-center text-sm"
      style={{
        backgroundColor: 'var(--card)',
        borderColor: 'var(--border)',
        color: 'var(--muted-foreground)',
      }}
    >
      <div className="flex items-center justify-center gap-2">
        <Logo size={16} showWordmark={false} />
        <span>&copy; {new Date().getFullYear()} NVD Dashboard. All rights reserved.</span>
      </div>
    </footer>
  )
}

export default Footer
\n\n// TODO: Implement core logic for Footer.jsx\n
