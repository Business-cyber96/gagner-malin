import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { opportunities } from '@/lib/data'

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <section className="py-24">
          <div className="container grid lg:grid-cols-[1.1fr_.9fr] gap-12 items-center">
            <div>
              <span className="inline-flex rounded-full bg-[#f2e5c7] px-4 py-2 text-sm font-semibold text-[#8a6122]">
                Plateforme d'opportunités utiles
              </span>
              <h1 className="mt-6 text-5xl md:text-7xl font-black tracking-tight leading-[.95]">
                Trouve plus vite les opportunités qui valent vraiment le coup.
              </h1>
              <p className="mt-6 max-w-xl text-lg md:text-2xl text-slate-600">
                Cashback, bonus, missions et offres utiles triés selon ton profil, avec une estimation claire du gain et du temps nécessaire.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a className="btn btn-primary" href="/signup">
                  Commencer gratuitement
                </a>
                <a className="btn btn-secondary" href="/comment-ca-marche">
                  Voir comment ça marche
                </a>
              </div>
            </div>
            <div className="card p-8 bg-[#111a2e] text-white">
              <div className="text-sm text-white/70">Potentiel estimé ce mois</div>
              <div className="mt-3 text-6xl font-black">145 €</div>
              <ul className="mt-8 space-y-3 text-white/85">
                <li>✓ Opportunités triées</li>
                <li>✓ Temps estimé par offre</li>
                <li>✓ Accès rapide aux meilleures pistes</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="container">
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">
              Cartes d'opportunités
            </h2>
            <div className="mt-10 grid md:grid-cols-3 gap-6">
              {opportunities.map((o) => (
                <div key={o.title} className="card p-6">
                  <div className="text-sm text-[#8a6122] font-semibold">
                    {o.category}
                  </div>
                  <h3 className="mt-2 text-2xl font-bold">{o.title}</h3>
                  <p className="mt-2 text-slate-600">{o.description}</p>
                  <div className="mt-5 flex justify-between text-sm text-slate-500">
                    <span>{o.gain_estimate} €</span>
                    <span>{o.time_estimate}</span>
                    <span>{o.difficulty}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
