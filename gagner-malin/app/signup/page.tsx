'use client'

import { FormEvent, useState } from 'react'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'

export default function Signup() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSignup(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const formData = new FormData(e.currentTarget)
    const data = {
      firstName: formData.get('firstName'),
      email: formData.get('email'),
      password: formData.get('password'),
      country: formData.get('country'),
      goal: formData.get('goal'),
    }

    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      const result = await res.json()
      if (!res.ok) {
        setError(result.message || 'Erreur lors de l\'inscription')
        return
      }

      // Redirect to verify email
      window.location.href = '/verify-email'
    } catch (err) {
      setError('Une erreur est survenue')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Nav />
      <main className="py-24">
        <div className="container max-w-2xl">
          <h1 className="text-5xl font-black">Créer un compte</h1>
          <form
            onSubmit={handleSignup}
            className="mt-10 grid gap-4 card p-8"
          >
            {error && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
                {error}
              </div>
            )}

            <div>
              <label className="block text-sm font-semibold mb-2">Prénom</label>
              <input
                name="firstName"
                className="w-full border rounded-xl p-4"
                placeholder="Pierre"
                required
              />
            </div>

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

            <div>
              <label className="block text-sm font-semibold mb-2">Mot de passe</label>
              <input
                name="password"
                type="password"
                className="w-full border rounded-xl p-4"
                placeholder="••••••••"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Pays</label>
              <select name="country" className="w-full border rounded-xl p-4" required>
                <option value="BE">Belgique</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Objectif mensuel (€)</label>
              <input
                name="goal"
                type="number"
                className="w-full border rounded-xl p-4"
                placeholder="200"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary mt-2"
            >
              {loading ? 'Inscription en cours...' : 'S\'inscrire'}
            </button>

            <p className="text-sm text-slate-600 text-center">
              Déjà inscrit?{' '}
              <a href="/login" className="font-semibold text-[#c57a1f]">
                Se connecter
              </a>
            </p>
          </form>
        </div>
      </main>
      <Footer />
    </>
  )
}
