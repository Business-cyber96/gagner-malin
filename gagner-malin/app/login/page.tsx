'use client'

import { FormEvent, useState } from 'react'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'

export default function Login() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleLogin(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const formData = new FormData(e.currentTarget)
    const data = {
      email: formData.get('email'),
      password: formData.get('password'),
    }

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      const result = await res.json()
      if (!res.ok) {
        setError(result.message || 'Erreur de connexion')
        return
      }

      // Redirect to dashboard
      window.location.href = '/dashboard'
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
          <h1 className="text-5xl font-black">Se connecter</h1>
          <form
            onSubmit={handleLogin}
            className="mt-10 grid gap-4 card p-8"
          >
            {error && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
                {error}
              </div>
            )}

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

            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary mt-2"
            >
              {loading ? 'Connexion en cours...' : 'Se connecter'}
            </button>

            <a
              href="/reset-password"
              className="text-sm text-slate-600 text-center hover:text-[#c57a1f]"
            >
              Mot de passe oublié?
            </a>

            <p className="text-sm text-slate-600 text-center">
              Pas encore inscrit?{' '}
              <a href="/signup" className="font-semibold text-[#c57a1f]">
                Créer un compte
              </a>
            </p>
          </form>
        </div>
      </main>
      <Footer />
    </>
  )
}
