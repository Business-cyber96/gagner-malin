import Nav from '@/components/Nav'
import Footer from '@/components/Footer'

export default function Pricing() {
  return (
    <>
      <Nav />
      <main className="py-24">
        <div className="container">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-black tracking-tight">
              Trouve rapidement des opportunités qui peuvent te rapporter plus que ton abonnement.
            </h1>
            <p className="mt-5 text-lg md:text-2xl text-slate-600">
              Commence gratuitement, teste le Premium, et garde seulement ce qui t'aide vraiment à améliorer ton budget.
            </p>
          </div>

          <div className="mt-12 grid lg:grid-cols-2 gap-6">
            <div className="card p-8">
              <div className="text-sm uppercase tracking-[.2em] text-slate-500">Gratuit</div>
              <div className="mt-4 text-5xl font-black">0 €</div>
              <ul className="mt-6 space-y-3 text-slate-600">
                <li>✓ 10 opportunités</li>
                <li>✓ 3 catégories</li>
                <li>✓ Accès immédiat</li>
                <li>✓ Aperçu du potentiel</li>
              </ul>
              <a
                className="btn btn-secondary mt-8 w-full justify-center"
                href="/signup"
              >
                Commencer gratuitement
              </a>
            </div>

            <div className="card p-8 border-2 border-[#c57a1f] bg-[#fff8ee]">
              <div className="text-sm uppercase tracking-[.2em] text-[#8a6122] font-bold">
                Recommandé
              </div>
              <div className="mt-4 text-5xl font-black">3 jours</div>
              <p className="mt-2 text-slate-600">gratuits puis 4,99 €/mois</p>
              <ul className="mt-6 space-y-3 text-slate-700">
                <li>✓ Toutes les opportunités</li>
                <li>✓ Tri intelligent</li>
                <li>✓ Alertes</li>
                <li>✓ Plan de la semaine</li>
                <li>✓ Estimation du gain potentiel</li>
              </ul>
              <a
                className="btn btn-primary mt-8 w-full justify-center"
                href="/signup"
              >
                Essayer gratuitement
              </a>
            </div>
          </div>

          <div className="mt-16 p-8 bg-slate-50 rounded-2xl text-center">
            <h3 className="text-xl font-bold">Sans surprise, sans engagement</h3>
            <p className="mt-2 text-slate-600">
              Essai avant facturation • Résiliable à tout moment • Nouvelles opportunités chaque semaine
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
