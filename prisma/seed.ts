import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database...')

  // Clean existing data
  await prisma.auditLog.deleteMany()
  await prisma.waitlistEntry.deleteMany()
  await prisma.coverageMap.deleteMany()
  await prisma.fileAsset.deleteMany()
  await prisma.message.deleteMany()
  await prisma.note.deleteMany()
  await prisma.assessment.deleteMany()
  await prisma.intakeForm.deleteMany()
  await prisma.receipt.deleteMany()
  await prisma.claim.deleteMany()
  await prisma.payment.deleteMany()
  await prisma.groupRegistration.deleteMany()
  await prisma.groupSession.deleteMany()
  await prisma.appointment.deleteMany()
  await prisma.availability.deleteMany()
  await prisma.therapistProfile.deleteMany()
  await prisma.studentProfile.deleteMany()
  await prisma.user.deleteMany()

  // Create Admin user
  const admin = await prisma.user.create({
    data: {
      email: 'admin@mindflex.ca',
      name: 'Admin User',
      role: 'ADMIN',
    },
  })

  // Create Therapists
  const therapist1 = await prisma.user.create({
    data: {
      email: 'dr.sarah@mindflex.ca',
      name: 'Dr. Sarah Chen',
      role: 'THERAPIST',
      therapist: {
        create: {
          college: 'College of Psychologists of Ontario',
          regNumber: 'CPO-12345',
          specialties: 'Anxiety,Depression,Academic Stress,CBT',
          languages: 'English,Mandarin',
          locations: 'Downtown Toronto,Virtual',
          bio: 'Specializing in student mental health with over 8 years of experience helping young adults navigate academic and life transitions.',
          photoUrl: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400',
          nightOwl: false,
        },
      },
    },
  })

  const therapist2 = await prisma.user.create({
    data: {
      email: 'dr.james@mindflex.ca',
      name: 'Dr. James Rodriguez',
      role: 'THERAPIST',
      therapist: {
        create: {
          college: 'Ontario College of Social Workers',
          regNumber: 'OCSW-67890',
          specialties: 'ADHD,Learning Disabilities,Sleep Issues,Night Owl Sessions',
          languages: 'English,Spanish,French',
          locations: 'North York,Mississauga,Virtual',
          bio: 'Night owl specialist offering sessions until 11 PM. Expert in ADHD and learning support for students.',
          photoUrl: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400',
          nightOwl: true,
        },
      },
    },
  })

  // Create Students
  const students = await Promise.all([
    prisma.user.create({
      data: {
        email: 'emma.student@mail.utoronto.ca',
        name: 'Emma Thompson',
        role: 'STUDENT',
        student: {
          create: {
            school: 'University of Toronto',
            program: 'Computer Science',
            gradYear: 2025,
            insurer: 'Green Shield Canada',
            memberId: 'GSC123456',
            language: 'English',
            verified: true,
          },
        },
      },
    }),
    prisma.user.create({
      data: {
        email: 'alex.chen@torontomu.ca',
        name: 'Alex Chen',
        role: 'STUDENT',
        student: {
          create: {
            school: 'Toronto Metropolitan University',
            program: 'Business Administration',
            gradYear: 2024,
            insurer: 'Sun Life',
            memberId: 'SL789012',
            language: 'English',
            verified: true,
          },
        },
      },
    }),
    prisma.user.create({
      data: {
        email: 'maria.garcia@yorku.ca',
        name: 'Maria Garcia',
        role: 'STUDENT',
        student: {
          create: {
            school: 'York University',
            program: 'Psychology',
            gradYear: 2026,
            insurer: 'Canada Life',
            memberId: 'CL345678',
            language: 'English',
            verified: true,
          },
        },
      },
    }),
  ])

  // Create Coverage Maps
  const schools = ['University of Toronto', 'Toronto Metropolitan University', 'York University']
  const insurers = ['Green Shield Canada', 'Sun Life', 'Canada Life']
  const clinicianTypes = ['Psychologist', 'Social Worker', 'Psychotherapist']

  for (const school of schools) {
    for (const insurer of insurers) {
      for (const clinicianType of clinicianTypes) {
        await prisma.coverageMap.create({
          data: {
            school,
            insurer,
            clinicianType,
            annualCapCents: clinicianType === 'Psychologist' ? 150000 : 100000, // $1500 or $1000
            typicalCopayCents: clinicianType === 'Psychologist' ? 2000 : 1500, // $20 or $15
            directBillable: insurer !== 'Sun Life', // Sun Life requires reimbursement
          },
        })
      }
    }
  }

  // Create Availability for therapists (including night owl hours)
  const today = new Date()
  const availabilityData = []

  // Regular hours for therapist1 (9 AM - 6 PM)
  for (let day = 0; day < 14; day++) {
    const date = new Date(today)
    date.setDate(date.getDate() + day)
    date.setHours(9, 0, 0, 0)

    for (let hour = 9; hour < 18; hour++) {
      const start = new Date(date)
      start.setHours(hour)
      const end = new Date(start)
      end.setHours(hour + 1)

      availabilityData.push({
        therapistId: therapist1.id,
        start,
        end,
        modality: 'VIDEO',
        location: 'Virtual',
      })
    }
  }

  // Night owl hours for therapist2 (2 PM - 11 PM)
  for (let day = 0; day < 14; day++) {
    const date = new Date(today)
    date.setDate(date.getDate() + day)

    for (let hour = 14; hour < 23; hour++) {
      const start = new Date(date)
      start.setHours(hour, 0, 0, 0)
      const end = new Date(start)
      end.setHours(hour + 1)

      availabilityData.push({
        therapistId: therapist2.id,
        start,
        end,
        modality: hour > 18 ? 'VIDEO' : 'IN_PERSON',
        location: hour > 18 ? 'Virtual' : 'North York Office',
      })
    }
  }

  await prisma.availability.createMany({
    data: availabilityData,
  })

  // Create sample appointment
  const futureDate = new Date(today)
  futureDate.setDate(futureDate.getDate() + 3)
  futureDate.setHours(14, 0, 0, 0)
  const appointmentEnd = new Date(futureDate)
  appointmentEnd.setHours(15, 0, 0, 0)

  const appointment = await prisma.appointment.create({
    data: {
      studentId: students[0].id,
      therapistId: therapist1.id,
      start: futureDate,
      end: appointmentEnd,
      modality: 'VIDEO',
      location: 'Virtual',
      status: 'CONFIRMED',
    },
  })

  // Create payment for appointment
  await prisma.payment.create({
    data: {
      appointmentId: appointment.id,
      studentId: students[0].id,
      amountCents: 15000, // $150
      currency: 'CAD',
      method: 'credit_card',
      status: 'succeeded',
    },
  })

  // Create claim for appointment
  await prisma.claim.create({
    data: {
      appointmentId: appointment.id,
      insurer: 'Green Shield Canada',
      submittedAt: new Date(),
      status: 'PENDING',
    },
  })

  // Create receipt
  await prisma.receipt.create({
    data: {
      appointmentId: appointment.id,
      pdfUrl: '/receipts/demo-receipt.pdf',
    },
  })

  // Create Group Sessions
  const groupSessions = await Promise.all([
    prisma.groupSession.create({
      data: {
        title: 'Mindfulness for Exam Stress',
        description: 'Learn mindfulness techniques to manage exam anxiety and improve focus during study sessions.',
        capacity: 12,
        start: new Date(today.getTime() + 5 * 24 * 60 * 60 * 1000), // 5 days from now
        end: new Date(today.getTime() + 5 * 24 * 60 * 60 * 1000 + 90 * 60 * 1000), // 90 minutes later
        tags: 'Mindfulness,Exam Stress,Study Skills',
      },
    }),
    prisma.groupSession.create({
      data: {
        title: 'Building Healthy Sleep Habits',
        description: 'Practical strategies for improving sleep quality and managing all-nighters during busy academic periods.',
        capacity: 8,
        start: new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
        end: new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000 + 60 * 60 * 1000), // 60 minutes later
        tags: 'Sleep,Wellness,Academic Performance',
      },
    }),
  ])

  // Register students for groups
  await prisma.groupRegistration.create({
    data: {
      groupId: groupSessions[0].id,
      studentId: students[1].id,
    },
  })

  // Create sample messages
  await prisma.message.create({
    data: {
      fromId: therapist1.id,
      toId: students[0].id,
      body: 'Hi Emma! Just confirming our session tomorrow at 2 PM. Please make sure you have a quiet space and stable internet connection.',
    },
  })

  // Create intake forms
  await prisma.intakeForm.create({
    data: {
      studentId: students[0].id,
      type: 'initial_intake',
      answers: JSON.stringify({
        concerns: ['Academic stress', 'Sleep issues'],
        previousTherapy: false,
        medications: [],
        emergencyContact: 'John Thompson - Father - 416-555-0123',
      }),
      signedAt: new Date(),
    },
  })

  // Create assessments
  await prisma.assessment.create({
    data: {
      studentId: students[0].id,
      tool: 'PHQ-9',
      score: 8, // Mild depression
    },
  })

  await prisma.assessment.create({
    data: {
      studentId: students[0].id,
      tool: 'GAD-7',
      score: 12, // Moderate anxiety
    },
  })

  // Create waitlist entries
  await prisma.waitlistEntry.create({
    data: {
      studentId: students[2].id,
      filters: JSON.stringify({
        specialty: 'ADHD',
        language: 'Spanish',
        nightOwl: true,
      }),
    },
  })

  console.log('✅ Database seeded successfully!')
  console.log(`Created:`)
  console.log(`- 1 Admin user`)
  console.log(`- 2 Therapists (1 night owl)`)
  console.log(`- 3 Students`)
  console.log(`- ${schools.length * insurers.length * clinicianTypes.length} Coverage maps`)
  console.log(`- ${availabilityData.length} Availability slots`)
  console.log(`- 1 Sample appointment with payment & claim`)
  console.log(`- 2 Group sessions`)
  console.log(`- Sample forms, assessments, and messages`)
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })