import Nav from '@/components/Nav'
import Footer from '@/components/Footer'

export default function Guides() {
  const guides = [
    {
      title: 'Commencer avec Gagner Malin',
      description: 'Guide complet pour créer ton compte et découvrir tes premières opportunités.',
      readTime: '5 min'
    },
    {
      title: 'Maximiser tes gains',
      description: 'Stratégies pour augmenter ton revenu avec les opportunités disponibles.',
      readTime: '8 min'
    },
    {
      title: 'Utiliser le Premium',
      description: 'Tout savoir sur les fonctionnalités premium et comment en tirer parti.',
      readTime: '6 min'
    }
  ]

  return (
    <>
      <Nav />
      <main className="py-24">
        <div className="container">
          <div className="mb-12">
            <h1 className="text-5xl font-black">Guides</h1>
            <p className="mt-2 text-slate-600">
              Apprends comment tirer le meilleur parti de Gagner Malin.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {guides.map((guide) => (
              <article key={guide.title} className="card p-6 hover:shadow-lg transition">
                <h2 className="text-2xl font-bold">{guide.title}</h2>
                <p className="mt-3 text-slate-600">{guide.description}</p>
                <div className="mt-6 flex justify-between items-center">
                  <span className="text-sm text-slate-500">{guide.readTime}</span>
                  <a href="#" className="text-[#c57a1f] font-semibold hover:underline">
                    Lire →
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
