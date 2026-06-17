import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { opportunities } from '@/lib/data'

export default function Opportunites() {
  return (
    <>
      <Nav />
      <main className="py-24">
        <div className="container">
          <div className="mb-10">
            <h1 className="text-5xl font-black">Opportunités</h1>
            <p className="mt-2 text-slate-600">
              Découvre toutes les offres disponibles pour toi en Belgique.
            </p>
          </div>

          <div className="mb-8 flex gap-4 flex-wrap">
            <select className="border rounded-lg px-4 py-2 text-sm">
              <option>Toutes les catégories</option>
              <option>Cashback</option>
              <option>Mission</option>
              <option>Bonus</option>
            </select>
            <select className="border rounded-lg px-4 py-2 text-sm">
              <option>Tous les niveaux</option>
              <option>Facile</option>
              <option>Moyen</option>
              <option>Difficile</option>
            </select>
            <select className="border rounded-lg px-4 py-2 text-sm">
              <option>Gratuit + Premium</option>
              <option>Gratuit seulement</option>
              <option>Premium seulement</option>
            </select>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {opportunities.map((o) => (
              <article key={o.title} className="card p-6 hover:shadow-lg transition">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="text-sm text-[#8a6122] font-semibold">
                      {o.category}
                    </div>
                    <h2 className="mt-2 text-2xl font-bold">{o.title}</h2>
                  </div>
                  {o.premium_only && (
                    <span className="bg-[#c57a1f] text-white text-xs px-3 py-1 rounded-full font-semibold">
                      Premium
                    </span>
                  )}
                </div>

                <p className="mt-3 text-slate-600">{o.description}</p>

                <div className="mt-6 grid grid-cols-3 gap-4 text-sm border-t pt-4">
                  <div>
                    <span className="text-slate-500">Gain</span>
                    <div className="font-bold text-lg">{o.gain_estimate}€</div>
                  </div>
                  <div>
                    <span className="text-slate-500">Temps</span>
                    <div className="font-bold">{o.time_estimate}</div>
                  </div>
                  <div>
                    <span className="text-slate-500">Niveau</span>
                    <div className="font-bold">{o.difficulty}</div>
                  </div>
                </div>

                <a
                  href={o.affiliate_link}
                  className="btn btn-primary mt-6 w-full justify-center"
                >
                  Voir l'offre
                </a>
              </article>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
