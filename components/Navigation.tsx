import Link from 'next/link'

export default function Navigation() {
  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="container-custom">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="text-2xl font-bold text-primary-700 hover:text-primary-800">
            Devenir Traducteur
          </Link>
          <div className="flex space-x-6">
            <Link 
              href="/se-former" 
              className="text-gray-700 hover:text-primary-600 font-medium transition-colors"
            >
              Se former
            </Link>
            <Link 
              href="/developper-son-activite" 
              className="text-gray-700 hover:text-primary-600 font-medium transition-colors"
            >
              Développer son activité
            </Link>
            <Link 
              href="/portraits" 
              className="text-gray-700 hover:text-primary-600 font-medium transition-colors"
            >
              Portraits
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}




