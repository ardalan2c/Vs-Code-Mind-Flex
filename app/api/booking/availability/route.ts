import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient, Modality } from '@prisma/client'
import { z } from 'zod'

const prisma = new PrismaClient()

const availabilitySchema = z.object({
  therapistId: z.string().optional(),
  date: z.string().optional(),
  modality: z.enum(['VIDEO', 'IN_PERSON']).optional(),
  location: z.string().optional(),
  specialties: z.array(z.string()).optional(),
  languages: z.array(z.string()).optional(),
  nightOwl: z.boolean().optional(),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const filters = availabilitySchema.parse(body)

    const startDate = filters.date ? new Date(filters.date) : new Date()
    const endDate = new Date(startDate)
    endDate.setDate(endDate.getDate() + 14) // 2 weeks ahead

    // Build therapist filter
    const therapistWhere: any = {}
    
    if (filters.specialties?.length) {
      therapistWhere.specialties = {
        contains: filters.specialties.join(',')
      }
    }

    if (filters.languages?.length) {
      therapistWhere.languages = {
        contains: filters.languages.join(',')
      }
    }

    if (filters.nightOwl !== undefined) {
      therapistWhere.nightOwl = filters.nightOwl
    }

    // Get available slots
    const availability = await prisma.availability.findMany({
      where: {
        start: {
          gte: startDate,
          lte: endDate,
        },
        ...(filters.therapistId && { therapistId: filters.therapistId }),
        ...(filters.modality && { modality: filters.modality as Modality }),
        ...(filters.location && { location: { contains: filters.location } }),
        therapist: therapistWhere,
      },
      include: {
        therapist: {
          include: {
            user: true,
          },
        },
      },
      orderBy: {
        start: 'asc',
      },
    })

    // Check for existing appointments
    const bookedSlots = await prisma.appointment.findMany({
      where: {
        start: {
          gte: startDate,
          lte: endDate,
        },
        status: {
          in: ['PENDING', 'CONFIRMED'],
        },
      },
      select: {
        therapistId: true,
        start: true,
        end: true,
      },
    })

    // Filter out booked slots
    const availableSlots = availability.filter(slot => {
      return !bookedSlots.some(booked => 
        booked.therapistId === slot.therapistId &&
        booked.start.getTime() === slot.start.getTime()
      )
    })

    // Group by date and therapist
    const groupedSlots = availableSlots.reduce((acc, slot) => {
      const date = slot.start.toISOString().split('T')[0]
      if (!acc[date]) acc[date] = {}
      
      const therapistId = slot.therapistId
      if (!acc[date][therapistId]) {
        acc[date][therapistId] = {
          therapist: slot.therapist,
          slots: [],
        }
      }
      
      acc[date][therapistId].slots.push({
        id: slot.id,
        start: slot.start,
        end: slot.end,
        modality: slot.modality,
        location: slot.location,
      })
      
      return acc
    }, {} as any)

    return NextResponse.json({
      availability: groupedSlots,
      totalSlots: availableSlots.length,
      dateRange: {
        start: startDate,
        end: endDate,
      },
    })
  } catch (error) {
    console.error('Availability check error:', error)
    return NextResponse.json(
      { error: 'Failed to check availability' },
      { status: 500 }
    )
  }
}