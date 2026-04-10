export default function CalloutBox({
  title,
  children,
  variant = 'primary',
}: {
  title: string
  children: React.ReactNode
  variant?: 'primary' | 'secondary'
}) {
  const colors = variant === 'primary'
    ? 'bg-primary-50/60 border-l-primary-400'
    : 'bg-secondary-50/60 border-l-secondary-400'

  return (
    <div className={`rounded-2xl p-8 border-l-4 ${colors}`}>
      <h2 className="text-xl font-display font-semibold text-stone-900 mb-3">
        {title}
      </h2>
      <div className="text-stone-700">
        {children}
      </div>
    </div>
  )
}
