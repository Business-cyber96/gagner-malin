import Link from 'next/link'

export default function Nav() {
  return (
    <header className="border-b border-black/5 bg-white/60 backdrop-blur">
      <div className="container flex items-center justify-between py-5">
        <Link href="/" className="font-extrabold text-xl">
          Gagner <span className="text-[#c57a1f]">Malin</span>
        </Link>
        <nav className="hidden md:flex gap-8 text-sm text-slate-600">
          <Link href="/">Accueil</Link>
          <Link href="/opportunites">Opportunités</Link>
          <Link href="/pricing">Tarifs</Link>
          <Link href="/guides">Guides</Link>
        </nav>
        <div className="flex gap-3">
          <Link className="btn btn-secondary text-sm" href="/login">
            Se connecter
          </Link>
          <Link className="btn btn-primary text-sm" href="/signup">
            Commencer gratuitement
          </Link>
        </div>
      </div>
    </header>
  )
}
