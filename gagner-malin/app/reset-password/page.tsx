'use client'

import { FormEvent, useState } from 'react'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'

export default function ResetPassword() {
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  async function handleReset(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)

    const formData = new FormData(e.currentTarget)

    try {
      await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: formData.get('email') }),
      })
      setSuccess(true)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Nav />
      <main className="py-24">
        <div className="container max-w-xl">
          <h1 className="text-5xl font-black">Réinitialiser le mot de passe</h1>

          {success ? (
            <div className="mt-10 card p-8 bg-green-50 border-2 border-green-200">
              <p className="text-green-700">
                Un lien de réinitialisation a été envoyé à ton adresse email. Vérifie ta boîte de réception!
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleReset}
              className="mt-10 grid gap-4 card p-8"
            >
              <div>
                <label className="block text-sm font-semibold mb-2">Email</label>
                <input
                  name="email"
                  type="email"
                  className="w-full border rounded-xl p-4"
                  placeholder="pierre@example.com"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary mt-2"
              >
                {loading ? 'Envoi en cours...' : 'Envoyer le lien'}
              </button>
            </form>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}
