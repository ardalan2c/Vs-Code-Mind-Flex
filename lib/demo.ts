import { isDemo } from './env'

export function fakePayment() {
  return {
    id: `pi_demo_${Date.now()}`,
    status: 'succeeded',
    amount: 15000,
    currency: 'cad',
    created: Math.floor(Date.now() / 1000),
  }
}

export function fakeClaim() {
  const statuses = ['PENDING', 'PAID', 'REJECTED']
  const randomStatus = statuses[Math.floor(Math.random() * statuses.length)]
  
  return {
    id: `claim_demo_${Date.now()}`,
    status: randomStatus,
    submittedAt: new Date().toISOString(),
    rejectionReason: randomStatus === 'REJECTED' ? 'Missing therapist signature' : null,
  }
}

export function fakeVideoToken(roomName: string, identity: string) {
  return `demo_token_${roomName}_${identity}_${Date.now()}`
}

export function fakeHealthImport() {
  const nights = []
  const today = new Date()
  
  for (let i = 0; i < 30; i++) {
    const date = new Date(today)
    date.setDate(date.getDate() - i)
    
    nights.push({
      date: date.toISOString().split('T')[0],
      bedtime: '23:' + (Math.floor(Math.random() * 60)).toString().padStart(2, '0'),
      fallAsleepTime: Math.floor(Math.random() * 30) + 10, // 10-40 minutes
      wakeTime: '7:' + (Math.floor(Math.random() * 60)).toString().padStart(2, '0'),
      totalSleep: Math.floor(Math.random() * 3) + 6, // 6-9 hours
      quality: Math.floor(Math.random() * 5) + 1, // 1-5 rating
    })
  }
  
  return nights
}

export function fakeStudentVerification(email: string) {
  const studentDomains = [
    'mail.utoronto.ca',
    'torontomu.ca', 
    'yorku.ca',
    'ryerson.ca',
    'utsc.utoronto.ca',
    'utm.utoronto.ca'
  ]
  
  const domain = email.split('@')[1]
  return {
    verified: studentDomains.includes(domain?.toLowerCase() || ''),
    school: getSchoolFromDomain(domain),
    eligibleForStudentPricing: true
  }
}

function getSchoolFromDomain(domain: string) {
  const schoolMap: Record<string, string> = {
    'mail.utoronto.ca': 'University of Toronto',
    'utsc.utoronto.ca': 'University of Toronto Scarborough',
    'utm.utoronto.ca': 'University of Toronto Mississauga',
    'torontomu.ca': 'Toronto Metropolitan University',
    'ryerson.ca': 'Toronto Metropolitan University', // Legacy domain
    'yorku.ca': 'York University'
  }
  
  return schoolMap[domain?.toLowerCase()] || 'Unknown School'
}

export function logAnalytics(event: string, properties: Record<string, any> = {}) {
  if (isDemo()) {
    console.log('📊 [DEMO ANALYTICS]', event, properties)
  }
  // In production, would send to PostHog
}

export function sendEmail(to: string, subject: string, body: string) {
  if (isDemo()) {
    console.log('📧 [DEMO EMAIL]')
    console.log(`To: ${to}`)
    console.log(`Subject: ${subject}`)
    console.log(`Body: ${body}`)
    return Promise.resolve({ id: `email_demo_${Date.now()}` })
  }
  // In production, would use Resend
}

export function sendSMS(to: string, message: string) {
  if (isDemo()) {
    console.log('📱 [DEMO SMS]')
    console.log(`To: ${to}`)
    console.log(`Message: ${message}`)
    return Promise.resolve({ sid: `sms_demo_${Date.now()}` })
  }
  // In production, would use Twilio
}

// Additional demo data for UI components
export const DEMO_COVERAGES = [
  {
    school: 'University of Toronto',
    insurer: 'Green Shield Canada',
    clinicianType: 'Psychologist',
    annualCapCents: 150000, // $1500
    typicalCopayCents: 2000, // $20
    directBillable: true
  },
  {
    school: 'Toronto Metropolitan University',
    insurer: 'Sun Life',
    clinicianType: 'Social Worker',
    annualCapCents: 100000, // $1000
    typicalCopayCents: 1500, // $15
    directBillable: false
  },
  {
    school: 'York University',
    insurer: 'Canada Life',
    clinicianType: 'Psychotherapist',
    annualCapCents: 120000, // $1200
    typicalCopayCents: 1800, // $18
    directBillable: true
  }
]

export function getDemoCoverage(school: string, insurer: string, clinicianType: string) {
  const coverage = DEMO_COVERAGES.find(
    c => c.school === school && c.insurer === insurer && c.clinicianType === clinicianType
  )
  
  return coverage || {
    school,
    insurer,
    clinicianType,
    annualCapCents: 100000, // Default $1000
    typicalCopayCents: 1500, // Default $15
    directBillable: Math.random() > 0.3 // 70% are direct billable
  }
}

export const DEMO_THERAPISTS = [
  {
    id: 'therapist_1',
    name: 'Dr. Sarah Chen',
    college: 'College of Psychologists of Ontario',
    regNumber: 'CPO-12345',
    specialties: ['Anxiety', 'Depression', 'Academic Stress', 'CBT'],
    languages: ['English', 'Mandarin'],
    locations: ['Downtown Toronto', 'Virtual'],
    bio: 'Specializing in student mental health with over 8 years of experience helping young adults navigate academic and life transitions.',
    photoUrl: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400',
    nightOwl: false,
    vibeScore: 8.4,
    programTags: ['Study Skills', 'Transition Support', 'Mindfulness']
  },
  {
    id: 'therapist_2',
    name: 'Dr. James Rodriguez',
    college: 'Ontario College of Social Workers',
    regNumber: 'OCSW-67890',
    specialties: ['ADHD', 'Learning Disabilities', 'Sleep Issues', 'Night Owl Sessions'],
    languages: ['English', 'Spanish', 'French'],
    locations: ['North York', 'Mississauga', 'Virtual'],
    bio: 'Night owl specialist offering sessions until 11 PM. Expert in ADHD and learning support for students.',
    photoUrl: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400',
    nightOwl: true,
    vibeScore: 9.1,
    programTags: ['ADHD Coaching', 'Sleep Hygiene', 'Late Night Support']
  }
]

// Pathway Plans demo data
export const DEMO_PATHWAYS = [
  {
    id: 'pathway_1',
    title: 'Academic Stress Recovery',
    description: 'A structured 8-week program to build resilience and manage academic pressures',
    milestones: [
      { week: 1, title: 'Stress Assessment & Goal Setting', completed: true },
      { week: 2, title: 'Time Management Strategies', completed: true },
      { week: 3, title: 'Mindfulness & Relaxation Techniques', completed: true },
      { week: 4, title: 'Cognitive Restructuring', completed: false },
      { week: 5, title: 'Study-Life Balance', completed: false },
      { week: 6, title: 'Social Support Building', completed: false },
      { week: 7, title: 'Exam Preparation Strategies', completed: false },
      { week: 8, title: 'Maintaining Progress', completed: false }
    ],
    currentWeek: 3,
    progress: 37.5
  }
]

// Study Sprints demo data
export const DEMO_STUDY_SPRINTS = [
  {
    id: 'sprint_1',
    title: 'Exam Prep Focus Session',
    description: 'Deep work session with structured breaks and mood tracking',
    duration: 120, // minutes
    completed: true,
    startedAt: new Date('2024-09-02T14:00:00'),
    completedAt: new Date('2024-09-02T16:00:00'),
    moodBefore: 6,
    moodAfter: 8,
    focusScore: 8.5,
    breaks: 3
  },
  {
    id: 'sprint_2',
    title: 'Research & Writing',
    description: 'Focused writing session for term paper',
    duration: 90,
    completed: false,
    startedAt: null,
    moodBefore: null,
    moodAfter: null,
    focusScore: null,
    breaks: 0,
    scheduled: true,
    scheduledFor: new Date('2024-09-05T10:00:00')
  }
]

// Sleep diary demo data
export const DEMO_SLEEP_DATA = [
  {
    date: '2024-09-01',
    bedtime: '23:30',
    fallAsleepTime: '00:15',
    wakeTime: '07:30',
    sleepQuality: 7,
    hoursSlept: 7.25,
    mood: 'Refreshed',
    caffeine: '2 cups coffee',
    notes: 'Good night, felt rested'
  },
  {
    date: '2024-09-02',
    bedtime: '01:00',
    fallAsleepTime: '01:45',
    wakeTime: '08:00',
    sleepQuality: 5,
    hoursSlept: 6.25,
    mood: 'Groggy',
    caffeine: '3 cups coffee, 1 energy drink',
    notes: 'Stressed about exam, took too long to fall asleep'
  },
  {
    date: '2024-09-03',
    bedtime: '22:45',
    fallAsleepTime: '23:15',
    wakeTime: '07:00',
    sleepQuality: 8,
    hoursSlept: 7.75,
    mood: 'Alert',
    caffeine: '1 cup coffee',
    notes: 'Used sleep meditation app, worked well'
  }
]

export function getDemoSleepRecommendation() {
  return {
    optimalBedtime: '23:00',
    optimalWakeTime: '07:00',
    averageSleepQuality: 6.7,
    weeklyTrend: 'improving',
    recommendations: [
      'Try to maintain consistent bedtime around 11 PM',
      'Consider reducing caffeine after 2 PM',
      'Continue using relaxation techniques before bed'
    ]
  }
}

// Weekly Pulse Check demo data
export const DEMO_PULSE_CHECKS = [
  {
    week: 'Week of Sep 2',
    mood: 6,
    stress: 7,
    sleep: 6,
    academic: 7,
    social: 8,
    overall: 'Managing well',
    goals: ['Finish term paper', 'Improve sleep schedule', 'Practice mindfulness daily'],
    wins: ['Completed practice exam', 'Had coffee with friend', 'Slept 8 hours Monday night'],
    challenges: ['Procrastination on reading', 'Social anxiety in group project']
  }
]
