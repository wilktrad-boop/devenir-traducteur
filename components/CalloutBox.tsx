// Encadré de renvoi en fin de page. La variante est conservée pour compatibilité,
// mais les deux rendent le même encadré sobre : la couleur reste au contenu.
export default function CalloutBox({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
  variant?: 'primary' | 'secondary'
}) {
  return (
    <div className="rounded-2xl border border-stone-900/[0.08] bg-white p-6 md:p-8">
      <h2 className="text-xl font-display font-semibold text-stone-900 mt-0 mb-3">
        {title}
      </h2>
      <div className="text-stone-700">
        {children}
      </div>
    </div>
  )
}
