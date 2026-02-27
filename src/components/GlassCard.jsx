export function GlassCard({ className = '', children }) {
  return (
    <div
      className={[
        'rounded-3xl bg-white/55 border border-white/70 backdrop-blur-xl shadow-2xl shadow-indigo-900/10',
        className,
      ].join(' ')}
    >
      {children}
    </div>
  )
}

