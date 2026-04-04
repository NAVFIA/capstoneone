export function GlassCard({ className = '', children }) {
  return (
    <div
      className={[
        'rounded-3xl bg-white/70 border border-purple-200/60 backdrop-blur-xl shadow-lg hover:shadow-xl transition-all duration-300',
        className,
      ].join(' ')}
    >
      {children}
    </div>
  )
}

