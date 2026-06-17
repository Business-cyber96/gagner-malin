import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { firstName, email, password, country, goal } = body

    // TODO: Ajouter la validation
    // TODO: Hasher le mot de passe
    // TODO: Insérer dans la base de données
    // TODO: Envoyer l'email de vérification

    if (!email || !password || !firstName) {
      return NextResponse.json(
        { message: 'Informations manquantes' },
        { status: 400 }
      )
    }

    // Simulation - À remplacer par la vraie logique
    return NextResponse.json(
      {
        success: true,
        user: {
          id: 'user_' + Math.random().toString(36).substr(2, 9),
          email,
          firstName,
          country,
          goal,
          isPremium: false
        },
        message: 'Inscription réussie. Vérifie ton email.'
      },
      { status: 201 }
    )
  } catch (error) {
    return NextResponse.json(
      { message: 'Erreur serveur' },
      { status: 500 }
    )
  }
}
