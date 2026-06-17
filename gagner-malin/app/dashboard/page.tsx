import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { opportunities } from '@/lib/data'

export default function Dashboard() {
  // TODO: Récupérer les données réelles de l'utilisateur
  const userName = 'Pierre'

  return (
    <>
      <Nav />
      <main className="py-24">
        <div className="container">
          <div className="mb-12">
            <h1 className="text-5xl font-black">Bienvenue, {userName}!</h1>
            <p className="mt-2 text-slate-600">Voici tes opportunités personnalisées pour cette semaine.</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            <div className="card p-6">
              <h2 className="font-bold text-lg">Opportunités recommandées</h2>
              <ul className="mt-4 space-y-3">
                {opportunities.slice(0, 3).map((o) => (
                  <li key={o.title} className="text-sm text-slate-600">
                    <span className="font-semibold">{o.title}</span> - {o.gain_estimate}€
                  </li>
                ))}
              </ul>
              <a href="/opportunites" className="text-sm text-[#c57a1f] font-semibold mt-4 inline-block">
                Voir tous →
              </a>
            </div>

            <div className="card p-6">
              <h2 className="font-bold text-lg">Plan de la semaine</h2>
              <p className="mt-4 text-sm text-slate-600">
                Ajusté selon ton profil et ton objectif mensuel.
              </p>
              <div className="mt-4 space-y-2">
                <div className="text-sm font-semibold">Jour 1: Cashback</div>
                <div className="text-sm font-semibold">Jour 3: Mission</div>
                <div className="text-sm font-semibold">Jour 5: Bonus</div>
              </div>
            </div>

            <div className="card p-6 bg-[#111a2e] text-white">
              <h2 className="font-bold text-lg">Potentiel estimé</h2>
              <div className="mt-4 text-5xl font-black">145 €</div>
              <p className="mt-2 text-white/70 text-sm">Ce mois</p>
              <p className="mt-4 text-white/80 text-sm">
                En fonction des opportunités disponibles pour ton profil.
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
