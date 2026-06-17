import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email } = body

    // TODO: Vérifier que l'email existe
    // TODO: Générer un token de reset
    // TODO: Envoyer l'email avec le lien

    if (!email) {
      return NextResponse.json(
        { message: 'Email requis' },
        { status: 400 }
      )
    }

    // Simulation - À remplacer par la vraie logique
    return NextResponse.json(
      {
        success: true,
        message: 'Un lien de réinitialisation a été envoyé.'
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
