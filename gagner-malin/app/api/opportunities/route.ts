import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  try {
    // TODO: Récupérer les opportunités de la BD
    // TODO: Filtrer selon le pays (BE)
    // TODO: Filtrer selon les filtres de l'utilisateur

    return NextResponse.json(
      {
        success: true,
        data: [
          {
            id: '1',
            title: 'Cashback course',
            category: 'Cashback',
            description: 'Remise immédiate',
            gain_estimate: 12,
            time_estimate: '5 min',
            difficulty: 'Facile',
            country: 'BE',
            premium_only: false
          }
        ]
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

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // TODO: Vérifier les droits admin
    // TODO: Valider les données
    // TODO: Insérer dans la BD

    return NextResponse.json(
      {
        success: true,
        created: body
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
