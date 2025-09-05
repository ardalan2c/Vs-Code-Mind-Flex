import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient, ClaimStatus } from '@prisma/client'
import { z } from 'zod'
import { isDemo } from '@/lib/env'
import { fakeClaim, logAnalytics } from '@/lib/demo'

const prisma = new PrismaClient()

const submitClaimSchema = z.object({
  appointmentId: z.string(),
  insurer: z.string(),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { appointmentId, insurer } = submitClaimSchema.parse(body)

    // Check if claim already exists
    const existingClaim = await prisma.claim.findUnique({
      where: { appointmentId },
    })

    if (existingClaim) {
      return NextResponse.json(
        { error: 'Claim already submitted for this appointment' },
        { status: 409 }
      )
    }

    // Get appointment details
    const appointment = await prisma.appointment.findUnique({
      where: { id: appointmentId },
      include: {
        student: {
          include: { user: true },
        },
        therapist: {
          include: { user: true },
        },
      },
    })

    if (!appointment) {
      return NextResponse.json(
        { error: 'Appointment not found' },
        { status: 404 }
      )
    }

    if (appointment.status !== 'COMPLETED') {
      return NextResponse.json(
        { error: 'Can only submit claims for completed appointments' },
        { status: 400 }
      )
    }

    let claimStatus = ClaimStatus.SUBMITTED
    let submittedAt = new Date()

    if (isDemo()) {
      // In demo mode, randomize the claim status for variety
      const demoResult = fakeClaim()
      claimStatus = demoResult.status as ClaimStatus
    }

    const claim = await prisma.claim.create({
      data: {
        appointmentId,
        insurer,
        submittedAt,
        status: claimStatus,
      },
      include: {
        appointment: {
          include: {
            student: {
              include: { user: true },
            },
            therapist: {
              include: { user: true },
            },
          },
        },
      },
    })

    logAnalytics('claim_submitted', {
      claimId: claim.id,
      appointmentId,
      insurer,
      status: claimStatus,
    })

    return NextResponse.json({
      claim,
      message: isDemo() 
        ? `Demo claim created with status: ${claimStatus}`
        : 'Claim submitted successfully',
    })
  } catch (error) {
    console.error('Claim submission error:', error)
    return NextResponse.json(
      { error: 'Failed to submit claim' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const studentId = searchParams.get('studentId')
    const status = searchParams.get('status')

    const where: any = {}
    
    if (studentId) {
      where.appointment = {
        studentId,
      }
    }

    if (status) {
      where.status = status as ClaimStatus
    }

    const claims = await prisma.claim.findMany({
      where,
      include: {
        appointment: {
          include: {
            student: {
              include: { user: true },
            },
            therapist: {
              include: { user: true },
            },
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    })

    return NextResponse.json({ claims })
  } catch (error) {
    console.error('Claims fetch error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch claims' },
      { status: 500 }
    )
  }
}
