import Nav from '@/components/Nav'
import Footer from '@/components/Footer'

export default function CommentCaMarche() {
  return (
    <>
      <Nav />
      <main className="py-24">
        <div className="container max-w-4xl">
          <h1 className="text-5xl font-black">Comment ça marche?</h1>
          <p className="mt-6 text-lg text-slate-600">
            Gagner Malin te permet de trouver rapidement des opportunités vérifiées
            pour augmenter tes revenus sans effort supplémentaire.
          </p>

          <div className="mt-16 space-y-12">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-3xl font-bold">1. Crée ton compte</h2>
                <p className="mt-4 text-slate-600">
                  Inscris-toi en 2 minutes avec ton prénom, email et objectif mensuel.
                  Nous ajustons toutes les recommandations selon ton profil et ta localisation.
                </p>
              </div>
              <div className="card p-8 bg-[#f2e5c7]">
                <div className="text-center text-5xl">📝</div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="card p-8 bg-[#f2e5c7] order-last md:order-first">
                <div className="text-center text-5xl">🎯</div>
              </div>
              <div>
                <h2 className="text-3xl font-bold">2. Découvre les opportunités</h2>
                <p className="mt-4 text-slate-600">
                  Accède à un catalogue d'opportunités vérifiées: cashback, missions,
                  bonus, offres rémunérées. Chacune affiche le gain estimé et le temps nécessaire.
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-3xl font-bold">3. Actionne les meilleures pour toi</h2>
                <p className="mt-4 text-slate-600">
                  Clique sur une opportunité, suis les instructions et gagne.
                  Chaque action te rapproche de ton objectif mensuel.
                </p>
              </div>
              <div className="card p-8 bg-[#f2e5c7]">
                <div className="text-center text-5xl">⚡</div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="card p-8 bg-[#f2e5c7] order-last md:order-first">
                <div className="text-center text-5xl">💰</div>
              </div>
              <div>
                <h2 className="text-3xl font-bold">4. Augmente tes revenus</h2>
                <p className="mt-4 text-slate-600">
                  Avec le Premium, débloquer le tri intelligent, les alertes,
                  et les recommandations personnalisées basées sur ton profil.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-16 p-8 bg-[#111a2e] text-white rounded-2xl text-center">
            <h3 className="text-2xl font-bold">Prêt à commencer?</h3>
            <p className="mt-2 text-white/80">
              Crée ton compte gratuitement et découvre tes premières opportunités.
            </p>
            <a href="/signup" className="btn btn-primary mt-6">
              Commencer maintenant
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
