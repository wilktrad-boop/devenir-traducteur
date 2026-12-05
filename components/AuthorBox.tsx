import Link from 'next/link'

// Ligne auteur + date de mise à jour, affichée sous le chapeau des pages clés.
// La date est passée en ISO (AAAA-MM-JJ) et affichée en clair.
export default function AuthorBox({ updated }: { updated: string }) {
  const date = new Date(`${updated}T12:00:00`).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  return (
    <p className="text-sm text-stone-600">
      Par{' '}
      <Link href="/a-propos" className="font-medium text-stone-800 hover:text-primary-800 underline underline-offset-2 decoration-stone-300">
        Willy Paul
      </Link>
      , traducteur indépendant et formateur pour SFT Services · Mis à jour le{' '}
      <time dateTime={updated}>{date}</time>
    </p>
  )
}
