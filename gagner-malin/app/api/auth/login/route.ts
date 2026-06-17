import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, password } = body

    // TODO: Récupérer l'utilisateur de la BD
    // TODO: Vérifier le mot de passe
    // TODO: Créer un JWT ou session

    if (!email || !password) {
      return NextResponse.json(
        { message: 'Email et mot de passe requis' },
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
          isPremium: false
        },
        token: 'jwt_token_here'
      },
      { status: 200 }
    )
  } catch (error) {
    return NextResponse.json(
      { message: 'Erreur serveur' },
      { status: 500 }
    )
  }
}
