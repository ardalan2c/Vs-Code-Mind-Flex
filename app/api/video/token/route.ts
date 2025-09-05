import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { isDemo } from '@/lib/env'
import { fakeVideoToken } from '@/lib/demo'
import { hasLiveKit } from '@/lib/env'

const tokenSchema = z.object({
  roomName: z.string(),
  identity: z.string(),
  appointmentId: z.string(),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { roomName, identity, appointmentId } = tokenSchema.parse(body)

    if (isDemo()) {
      // Return fake token for demo
      const token = fakeVideoToken(roomName, identity)
      return NextResponse.json({
        token,
        wsUrl: 'ws://localhost:7880', // Demo WebSocket URL
        demo: true,
        message: 'Demo video token - no actual video connection',
      })
    }

    if (hasLiveKit()) {
      // In production, generate real LiveKit JWT
      // const { AccessToken } = require('livekit-server-sdk')
      // 
      // const token = new AccessToken(
      //   process.env.LIVEKIT_API_KEY!,
      //   process.env.LIVEKIT_API_SECRET!,
      //   {
      //     identity,
      //     name: identity,
      //   }
      // )
      // 
      // token.addGrant({
      //   roomJoin: true,
      //   room: roomName,
      //   canPublish: true,
      //   canSubscribe: true,
      // })
      // 
      // const jwt = token.toJwt()
      // 
      // return NextResponse.json({
      //   token: jwt,
      //   wsUrl: process.env.LIVEKIT_URL!,
      // })
    }

    return NextResponse.json(
      { error: 'Video service not configured' },
      { status: 500 }
    )
  } catch (error) {
    console.error('Video token error:', error)
    return NextResponse.json(
      { error: 'Failed to generate video token' },
      { status: 500 }
    )
  }
}
