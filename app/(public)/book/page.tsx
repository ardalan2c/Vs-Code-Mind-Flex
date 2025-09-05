'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { TherapistCard } from '@/components/TherapistCard'
import { 
  Filter, 
  Search, 
  MapPin, 
  Clock, 
  Moon, 
  Calendar,
  CheckCircle
} from 'lucide-react'

// Mock data for demo
const mockTherapists = [
  {
    id: 'therapist-1',
    name: 'Dr. Sarah Chen',
    college: 'College of Psychologists of Ontario',
    regNumber: 'CPO-12345',
    specialties: 'Anxiety,Depression,Academic Stress,CBT',
    languages: 'English,Mandarin',
    locations: 'Downtown Toronto,Virtual',
    bio: 'Specializing in student mental health with over 8 years of experience helping young adults navigate academic and life transitions.',
    photoUrl: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400',
    nightOwl: false,
  },
  {
    id: 'therapist-2',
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
]

export default function BookPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedSpecialties, setSelectedSpecialties] = useState<string[]>([])
  const [selectedLocation, setSelectedLocation] = useState('')
  const [nightOwlOnly, setNightOwlOnly] = useState(false)
  const [showFilters, setShowFilters] = useState(false)
  
  const specialties = [
    'Anxiety', 'Depression', 'Academic Stress', 'CBT', 
    'ADHD', 'Learning Disabilities', 'Sleep Issues', 
    'Relationship Issues', 'Trauma', 'Eating Disorders'
  ]
  
  const locations = [
    'Virtual', 'Downtown Toronto', 'North York', 
    'Mississauga', 'Scarborough', 'Etobicoke'
  ]

  const filteredTherapists = mockTherapists.filter(therapist => {
    const matchesSearch = !searchTerm || 
      therapist.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      therapist.specialties.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesSpecialties = selectedSpecialties.length === 0 ||
      selectedSpecialties.some(specialty => 
        therapist.specialties.includes(specialty)
      )
    
    const matchesLocation = !selectedLocation ||
      therapist.locations.includes(selectedLocation)
    
    const matchesNightOwl = !nightOwlOnly || therapist.nightOwl
    
    return matchesSearch && matchesSpecialties && matchesLocation && matchesNightOwl
  })

  const handleBookTherapist = (therapistId: string) => {
    // In a real app, this would open a booking modal or navigate to booking flow
    alert(`Booking with therapist ${therapistId} - This would open the booking calendar in the full app.`)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-background/95 backdrop-blur">
        <div className="container flex h-16 items-center justify-between">
          <h1 className="text-2xl font-bold">Book Your Session</h1>
          <Button asChild>
            <a href="/">← Back to Home</a>
          </Button>
        </div>
      </header>

      <div className="container py-8">
        {/* 72-Hour Guarantee Banner */}
        <div className="success-state p-4 rounded-lg mb-8">
          <div className="flex items-center gap-3">
            <CheckCircle className="h-6 w-6 text-green-600" />
            <div>
              <h3 className="font-semibold text-green-800">72-Hour Start Guarantee</h3>
              <p className="text-sm text-green-700">
                We guarantee your first session within 72 hours, or we'll help you find immediate alternative support.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sticky top-4">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <Filter className="h-5 w-5" />
                    Filters
                  </span>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    className="lg:hidden"
                    onClick={() => setShowFilters(!showFilters)}
                  >
                    {showFilters ? 'Hide' : 'Show'}
                  </Button>
                </CardTitle>
              </CardHeader>
              
              <CardContent className={`space-y-6 ${showFilters || 'hidden lg:block'}`}>
                {/* Search */}
                <div>
                  <label className="text-sm font-medium mb-2 block">Search</label>
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search therapists..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-9"
                    />
                  </div>
                </div>

                {/* Location */}
                <div>
                  <label className="text-sm font-medium mb-2 block flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    Location
                  </label>
                  <select 
                    value={selectedLocation}
                    onChange={(e) => setSelectedLocation(e.target.value)}
                    className="w-full p-2 border rounded-md text-sm"
                  >
                    <option value="">All locations</option>
                    {locations.map(location => (
                      <option key={location} value={location}>{location}</option>
                    ))}
                  </select>
                </div>

                {/* Specialties */}
                <div>
                  <label className="text-sm font-medium mb-2 block">Specializations</label>
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {specialties.map(specialty => (
                      <label key={specialty} className="flex items-center gap-2 text-sm">
                        <input
                          type="checkbox"
                          checked={selectedSpecialties.includes(specialty)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSelectedSpecialties([...selectedSpecialties, specialty])
                            } else {
                              setSelectedSpecialties(selectedSpecialties.filter(s => s !== specialty))
                            }
                          }}
                          className="rounded"
                        />
                        {specialty}
                      </label>
                    ))}
                  </div>
                </div>

                {/* Night Owl */}
                <div className="night-owl p-3 rounded-lg">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={nightOwlOnly}
                      onChange={(e) => setNightOwlOnly(e.target.checked)}
                      className="rounded"
                    />
                    <Moon className="h-4 w-4 text-indigo-400" />
                    <span className="text-sm font-medium text-indigo-200">
                      Night Owl Hours Only
                    </span>
                  </label>
                  <p className="text-xs text-indigo-300 mt-1">
                    Sessions available until 11 PM
                  </p>
                </div>

                {/* Clear Filters */}
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => {
                    setSearchTerm('')
                    setSelectedSpecialties([])
                    setSelectedLocation('')
                    setNightOwlOnly(false)
                  }}
                  className="w-full"
                >
                  Clear All Filters
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Therapist List */}
          <div className="lg:col-span-3 space-y-6">
            {/* Results Header */}
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">
                {filteredTherapists.length} Therapist{filteredTherapists.length !== 1 ? 's' : ''} Available
              </h2>
              
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-green-600" />
                <span className="text-sm text-green-600 font-medium">
                  Next available: Today
                </span>
              </div>
            </div>

            {/* Therapist Cards */}
            <div className="space-y-6">
              {filteredTherapists.map((therapist, index) => (
                <TherapistCard
                  key={therapist.id}
                  therapist={therapist}
                  vibeMatchScore={85 - index * 10} // Demo scoring
                  nextAvailableSlot="Today 2:00 PM"
                  onBookClick={handleBookTherapist}
                />
              ))}
            </div>

            {/* No Results */}
            {filteredTherapists.length === 0 && (
              <Card>
                <CardContent className="text-center py-12">
                  <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No therapists match your filters</h3>
                  <p className="text-muted-foreground mb-4">
                    Try adjusting your search criteria or removing some filters.
                  </p>
                  <Button 
                    onClick={() => {
                      setSearchTerm('')
                      setSelectedSpecialties([])
                      setSelectedLocation('')
                      setNightOwlOnly(false)
                    }}
                  >
                    Clear All Filters
                  </Button>
                </CardContent>
              </Card>
            )}

            {/* Waitlist CTA */}
            <Card>
              <CardContent className="p-6">
                <div className="text-center space-y-4">
                  <h3 className="text-lg font-semibold">Don't see the perfect match?</h3>
                  <p className="text-muted-foreground">
                    Join our waitlist and we'll notify you when a therapist matching your preferences becomes available.
                  </p>
                  <Button variant="outline">
                    Join Waitlist
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}