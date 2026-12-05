import Link from 'next/link'
import { getFormation, FormationId, CATALOGUE_SFT } from '@/lib/formations'

// Encadré « Se former » vers une formation SFT Services.
// Sobre et informatif : on présente la formation, sans promesse commerciale.
export default function FormationSFT({ id }: { id: FormationId }) {
  const f = getFormation(id)
  if (!f) return null

  return (
    <aside className="not-prose my-10 rounded-2xl border border-stone-900/[0.08] bg-white p-6">
      <p className="text-sm text-stone-500 mb-1">Se former</p>
      <p className="font-display text-lg font-semibold text-stone-900 mb-2">{f.titre}</p>
      <p className="text-stone-700 text-sm leading-relaxed mb-3">{f.accroche}</p>
      <p className="text-stone-600 text-sm mb-4">{f.format}</p>
      <a
        href={f.url}
        target="_blank"
        rel="noopener"
        className="inline-block text-sm font-medium text-stone-900 hover:text-primary-800 underline underline-offset-4 decoration-primary-300 hover:decoration-primary-700"
      >
        Voir le programme sur SFT Services
      </a>
      <span className="text-stone-400 text-sm"> · </span>
      <a
        href={CATALOGUE_SFT}
        target="_blank"
        rel="noopener"
        className="text-sm text-stone-600 hover:text-stone-900 underline underline-offset-4 decoration-stone-300"
      >
        prochaines dates
      </a>
      {f.animee && (
        <p className="text-xs text-stone-500 mt-4">
          Formation animée par{' '}
          <Link href="/a-propos" className="text-stone-600 underline underline-offset-2 hover:text-stone-900">
            l&apos;auteur de ce site
          </Link>
          .
        </p>
      )}
    </aside>
  )
}
