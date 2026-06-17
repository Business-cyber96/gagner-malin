import Nav from '@/components/Nav'
import Footer from '@/components/Footer'

export default function FAQ() {
  const faqs = [
    {
      q: 'Comment fonctionne l\'essai Premium?',
      a: '3 jours gratuits pour tester toutes les fonctionnalités premium, puis 4,99 €/mois. Tu peux annuler à tout moment.'
    },
    {
      q: 'Puis-je annuler mon abonnement?',
      a: 'Bien sûr! Tu peux annuler ton abonnement à tout moment depuis tes paramètres de compte. Pas de frais cachés.'
    },
    {
      q: 'Quelles données vous collectez?',
      a: 'Nous collectons seulement les informations nécessaires pour te proposer les meilleures opportunités selon ton profil et ton objectif.'
    },
    {
      q: 'Comment sont sélectionnées les opportunités?',
      a: 'Nos experts vérifient chaque opportunité pour garantir qu\'elle est fiable, transparente et vraiment utile.'
    },
    {
      q: 'Je suis en France, puis-je utiliser Gagner Malin?',
      a: 'Pour l\'instant, nous sommes disponibles en Belgique uniquement avec des opportunités adaptées au marché belge.'
    }
  ]

  return (
    <>
      <Nav />
      <main className="py-24">
        <div className="container max-w-3xl">
          <h1 className="text-5xl font-black">FAQ</h1>
          <p className="mt-3 text-slate-600">
            Des questions? Voici les réponses aux plus fréquentes.
          </p>

          <div className="mt-12 space-y-4">
            {faqs.map((faq, i) => (
              <details key={i} className="card p-6 group">
                <summary className="font-bold cursor-pointer flex justify-between items-center">
                  {faq.q}
                  <span className="text-slate-400 group-open:hidden">+</span>
                  <span className="text-slate-400 hidden group-open:inline">−</span>
                </summary>
                <p className="mt-4 text-slate-600 leading-relaxed">{faq.a}</p>
              </details>
            ))}
          </div>

          <div className="mt-12 p-8 bg-[#f2e5c7] rounded-2xl text-center">
            <h3 className="font-bold text-lg">Tu n'as pas trouvé ta réponse?</h3>
            <p className="mt-2 text-slate-600">
              Contacte-nous à support@gagnermalin.com, nous t'aiderons!
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
