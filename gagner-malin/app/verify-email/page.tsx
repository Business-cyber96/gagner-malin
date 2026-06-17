export default function VerifyEmail() {
  return (
    <main className="min-h-screen flex items-center justify-center p-8 bg-[#f7f4ee]">
      <div className="card p-10 max-w-lg text-center">
        <div className="text-6xl mb-6">✓</div>
        <h1 className="text-4xl font-black">Vérifie ton email</h1>
        <p className="mt-4 text-slate-600">
          Un lien de confirmation vient d'être envoyé à ton adresse email.
          Clique sur le lien pour activer ton compte.
        </p>
        <p className="mt-4 text-sm text-slate-500">
          Pas reçu? Vérifie tes spams ou réessaie plus tard.
        </p>
      </div>
    </main>
  )
}
