import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { TherapistCard } from '@/components/TherapistCard'
import { Search } from 'lucide-react'

export default function TherapistsPage() {
  const therapists = [
    {
      id: 'therapist_1',
      name: 'Dr. Sarah Chen',
      college: 'College of Psychologists of Ontario',
      regNumber: 'CPO-12345',
      specialties: 'Anxiety,Depression,Academic Stress,CBT',
      languages: 'English,Mandarin',
      locations: 'Downtown Toronto,Virtual',
      bio: 'Specializing in student mental health with 8+ years helping young adults navigate academic and life transitions.',
      photoUrl: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400',
      nightOwl: false,
    },
    {
      id: 'therapist_2',
      name: 'Dr. James Rodriguez',
      college: 'Ontario College of Social Workers',
      regNumber: 'OCSW-67890',
      specialties: 'ADHD,Learning Disabilities,Sleep Issues,Night Owl Sessions',
      languages: 'English,Spanish,French',
      locations: 'North York,Mississauga,Virtual',
      bio: 'Night owl specialist offering sessions until 11 PM. Expert in ADHD and learning support for students.',
      photoUrl: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400',
      nightOwl: true,
    },
    {
      id: 'therapist_3',
      name: 'Dr. Priya Patel',
      college: 'College of Psychologists of Ontario',
      regNumber: 'CPO-54321',
      specialties: 'Anxiety,Cultural Adaptation,Family Therapy,Trauma',
      languages: 'English,Hindi,Gujarati',
      locations: 'Mississauga,Brampton,Virtual',
      bio: 'Specializing in helping international students and multicultural families adapt and thrive.',
      photoUrl: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400',
      nightOwl: false,
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Find Your Perfect Therapist Match</h1>
            <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
              Licensed, vetted therapists specialized in the student experience.
            </p>

            {/* Search */}
            <div className="max-w-2xl mx-auto">
              <div className="flex rounded-lg bg-white overflow-hidden shadow-lg">
                <div className="flex-1 relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <Input placeholder="Search by specialty, language, or name..." className="pl-12 border-0 focus:ring-0 h-14 text-lg" />
                </div>
                <Button size="lg" className="rounded-none">Search</Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Therapist: Ned */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Card id="ned-profile" className="border-blue-200 bg-blue-50">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Badge variant="secondary" className="bg-blue-100 text-blue-800">Featured</Badge>
                  <span className="text-blue-900 font-semibold">Students accepted</span>
                </div>
                <h2 className="text-xl font-bold text-blue-900">Ned Momenz, RP (Qualifying)</h2>
                <p className="text-sm text-blue-800 max-w-2xl">
                  Student‑focused psychotherapist offering practical skills for low mood, anxiety, and study burnout. Evening availability.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Button asChild>
                  <Link href="/book?therapist=ned">Book with Ned</Link>
                </Button>
                <Button asChild variant="outline">
                  <Link href="/#students-coverage">Check Coverage</Link>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Therapist Results */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="space-y-6">
          {therapists.map((t, idx) => (
            <TherapistCard
              key={t.id}
              therapist={t}
              vibeMatchScore={85 - idx * 10}
              nextAvailableSlot={idx === 1 ? 'Tonight 9:00 PM' : 'Today 2:00 PM'}
              onBookClick={(id) => (window.location.href = `/book?therapist=${id}`)}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

