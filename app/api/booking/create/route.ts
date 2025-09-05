import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient, ApptStatus, Modality } from '@prisma/client'
import { z } from 'zod'
import { isDemo } from '@/lib/env'
import { fakePayment, logAnalytics } from '@/lib/demo'

const prisma = new PrismaClient()

const bookingSchema = z.object({
  studentId: z.string(),
  therapistId: z.string(),
  availabilityId: z.string(),
  modality: z.enum(['VIDEO', 'IN_PERSON']),
  location: z.string().optional(),
  paymentMethodId: z.string().optional(),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { studentId, therapistId, availabilityId, modality, location, paymentMethodId } = bookingSchema.parse(body)

    // Get the availability slot
    const availability = await prisma.availability.findUnique({
      where: { id: availabilityId },
      include: {
        therapist: {
          include: {
            user: true,
          },
        },
      },
    })

    if (!availability) {
      return NextResponse.json(
        { error: 'Availability slot not found' },
        { status: 404 }
      )
    }

    // Check if slot is already booked
    const existing = await prisma.appointment.findFirst({
      where: {
        therapistId,
        start: availability.start,
        status: {
          in: ['PENDING', 'CONFIRMED'],
        },
      },
    })

    if (existing) {
      return NextResponse.json(
        { error: 'This time slot is no longer available' },
        { status: 409 }
      )
    }

    // Create appointment
    const appointment = await prisma.appointment.create({
      data: {
        studentId,
        therapistId,
        start: availability.start,
        end: availability.end,
        modality: modality as Modality,
        location: location || availability.location,
        status: ApptStatus.PENDING,
      },
      include: {
        student: {
          include: {
            user: true,
          },
        },
        therapist: {
          include: {
            user: true,
          },
        },
      },
    })

    // Handle payment
    let paymentResult = null
    if (isDemo()) {
      // In demo mode, automatically succeed payment
      paymentResult = fakePayment()
      
      await prisma.payment.create({
        data: {
          appointmentId: appointment.id,
          studentId,
          amountCents: 15000, // $150
          currency: 'CAD',
          method: 'demo_card',
          stripePiId: paymentResult.id,
          status: 'succeeded',
        },
      })

      // Auto-confirm appointment in demo
      await prisma.appointment.update({
        where: { id: appointment.id },
        data: { status: ApptStatus.CONFIRMED },
      })
    } else {
      // In production, would process payment with Stripe
      // For now, keep as PENDING until payment is processed
    }

    // Remove the availability slot (it's now booked)
    await prisma.availability.delete({
      where: { id: availabilityId },
    })

    logAnalytics('booking_created', {
      appointmentId: appointment.id,
      therapistId,
      studentId,
      modality,
      within72Hours: isWithin72Hours(appointment.start),
    })

    return NextResponse.json({
      appointment,
      payment: paymentResult,
      message: isDemo() 
        ? 'Appointment booked and confirmed (demo mode)'
        : 'Appointment created, awaiting payment confirmation',
    })
  } catch (error) {
    console.error('Booking creation error:', error)
    return NextResponse.json(
      { error: 'Failed to create booking' },
      { status: 500 }
    )
  }
}

function isWithin72Hours(appointmentDate: Date): boolean {
  const now = new Date()
  const diffHours = (appointmentDate.getTime() - now.getTime()) / (1000 * 60 * 60)
  return diffHours <= 72 && diffHours > 0
}
