'use client'

import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Star, MapPin, Clock, Moon, Heart, Calendar } from 'lucide-react'
import { getInitials } from '@/lib/utils'

interface TherapistCardProps {
  therapist: {
    id: string
    name: string
    college: string
    regNumber: string
    specialties: string
    languages: string
    locations: string
    bio?: string
    photoUrl?: string
    nightOwl: boolean
  }
  vibeMatchScore?: number
  nextAvailableSlot?: string
  onBookClick?: (therapistId: string) => void
}

export function TherapistCard({ 
  therapist, 
  vibeMatchScore = 0,
  nextAvailableSlot,
  onBookClick 
}: TherapistCardProps) {
  const [expanded, setExpanded] = useState(false)
  
  const specialties = therapist.specialties.split(',').filter(Boolean)
  const languages = therapist.languages.split(',').filter(Boolean)
  const locations = therapist.locations.split(',').filter(Boolean)

  const getVibeColor = (score: number) => {
    if (score >= 80) return 'text-green-600 bg-green-50'
    if (score >= 60) return 'text-blue-600 bg-blue-50'
    if (score >= 40) return 'text-yellow-600 bg-yellow-50'
    return 'text-gray-600 bg-gray-50'
  }

  const getVibeLabel = (score: number) => {
    if (score >= 80) return 'Excellent Match'
    if (score >= 60) return 'Good Match'
    if (score >= 40) return 'Fair Match'
    return 'Basic Match'
  }

  return (
    <Card className="hover:shadow-lg transition-shadow duration-200">
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <Avatar className="h-16 w-16">
            <AvatarImage src={therapist.photoUrl} alt={therapist.name} />
            <AvatarFallback className="text-lg font-semibold">
              {getInitials(therapist.name)}
            </AvatarFallback>
          </Avatar>
          
          <div className="flex-1 space-y-3">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-xl font-semibold">{therapist.name}</h3>
                <p className="text-sm text-muted-foreground">
                  {therapist.college} • {therapist.regNumber}
                </p>
              </div>
              
              {vibeMatchScore > 0 && (
                <div className={`px-3 py-1 rounded-full flex items-center gap-1 ${getVibeColor(vibeMatchScore)}`}>
                  <Heart className="h-4 w-4" />
                  <span className="text-sm font-semibold">
                    {vibeMatchScore}% {getVibeLabel(vibeMatchScore)}
                  </span>
                </div>
              )}
            </div>
            
            {/* Quick Info */}
            <div className="flex flex-wrap gap-2">
              {therapist.nightOwl && (
                <Badge variant="secondary" className="flex items-center gap-1">
                  <Moon className="h-3 w-3" />
                  Night Owl
                </Badge>
              )}
              
              {specialties.slice(0, 3).map((specialty, index) => (
                <Badge key={index} variant="outline">
                  {specialty.trim()}
                </Badge>
              ))}
              
              {specialties.length > 3 && (
                <Badge variant="outline">
                  +{specialties.length - 3} more
                </Badge>
              )}
            </div>
            
            {/* Bio Preview */}
            <p className="text-sm text-muted-foreground line-clamp-2">
              {therapist.bio || 'Experienced therapist specializing in student mental health and wellness.'}
            </p>
            
            {/* Availability Info */}
            {nextAvailableSlot && (
              <div className="flex items-center gap-1 text-sm text-green-600">
                <Clock className="h-4 w-4" />
                <span>Next available: {nextAvailableSlot}</span>
              </div>
            )}
            
            {/* Actions */}
            <div className="flex items-center gap-3 pt-2">
              <Button 
                onClick={() => onBookClick?.(therapist.id)}
                size="lg"
                className="flex-1"
              >
                <Calendar className="mr-2 h-4 w-4" />
                Book Session
              </Button>
              
              <Button 
                variant="outline"
                size="lg"
                onClick={() => setExpanded(!expanded)}
              >
                {expanded ? 'Less Info' : 'More Info'}
              </Button>
            </div>
          </div>
        </div>
        
        {/* Expanded Details */}
        {expanded && (
          <div className="mt-6 pt-6 border-t space-y-4">
            <div>
              <h4 className="font-semibold mb-2">Specializations</h4>
              <div className="flex flex-wrap gap-2">
                {specialties.map((specialty, index) => (
                  <Badge key={index} variant="outline">
                    {specialty.trim()}
                  </Badge>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-2">Languages</h4>
              <div className="flex flex-wrap gap-2">
                {languages.map((language, index) => (
                  <Badge key={index} variant="secondary">
                    {language.trim()}
                  </Badge>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-2 flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                Locations
              </h4>
              <div className="flex flex-wrap gap-2">
                {locations.map((location, index) => (
                  <Badge key={index} variant="outline">
                    {location.trim()}
                  </Badge>
                ))}
              </div>
            </div>
            
            {therapist.bio && (
              <div>
                <h4 className="font-semibold mb-2">About</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {therapist.bio}
                </p>
              </div>
            )}
            
            {therapist.nightOwl && (
              <div className="bg-indigo-50 dark:bg-indigo-950 p-4 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Moon className="h-5 w-5 text-indigo-600" />
                  <h4 className="font-semibold text-indigo-700 dark:text-indigo-300">
                    Night Owl Hours Available
                  </h4>
                </div>
                <p className="text-sm text-indigo-600 dark:text-indigo-400">
                  Sessions available until 11 PM for students with busy schedules, 
                  late-night anxiety, or different time preferences.
                </p>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

// Avatar components are provided via '@/components/ui/avatar'
