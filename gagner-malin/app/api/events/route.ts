import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { eventType, userId, data } = body

    // TODO: Valider l'event type
    // TODO: Insérer dans la BD pour le tracking
    // Événements à tracker:
    // - signup_started
    // - signup_completed
    // - login
    // - trial_started
    // - subscription_created
    // - opportunity_clicked
    // - opportunity_completed
    // - upgrade_viewed
    // - etc.

    return NextResponse.json(
      {
        success: true,
        event: {
          type: eventType,
          userId,
          timestamp: new Date().toISOString()
        }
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
