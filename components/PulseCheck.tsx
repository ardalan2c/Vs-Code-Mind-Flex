'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Slider } from '@/components/ui/slider'
import { Textarea } from '@/components/ui/textarea'
import { 
  Heart, 
  Brain, 
  Moon, 
  BookOpen, 
  Users, 
  TrendingUp,
  Plus,
  CheckCircle,
  Target,
  Calendar,
  Award
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface PulseCheckEntry {
  week: string
  mood: number
  stress: number
  sleep: number
  academic: number
  social: number
  overall: string
  goals: string[]
  wins: string[]
  challenges: string[]
}

interface PulseCheckProps {
  currentEntry?: PulseCheckEntry
  previousEntries?: PulseCheckEntry[]
  onSubmit?: (entry: PulseCheckEntry) => void
  isEditable?: boolean
}

const ScoreIndicator = ({ 
  score, 
  label, 
  icon: Icon, 
  color = "blue" 
}: { 
  score: number; 
  label: string; 
  icon: any; 
  color?: string 
}) => {
  const colorConfig = {
    blue: { bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-700', icon: 'text-blue-600' },
    green: { bg: 'bg-green-50', border: 'border-green-200', text: 'text-green-700', icon: 'text-green-600' },
    purple: { bg: 'bg-purple-50', border: 'border-purple-200', text: 'text-purple-700', icon: 'text-purple-600' },
    orange: { bg: 'bg-orange-50', border: 'border-orange-200', text: 'text-orange-700', icon: 'text-orange-600' },
    pink: { bg: 'bg-pink-50', border: 'border-pink-200', text: 'text-pink-700', icon: 'text-pink-600' },
  }

  const config = colorConfig[color as keyof typeof colorConfig] || colorConfig.blue

  return (
    <div className={cn(
      "p-3 rounded-lg border",
      config.bg,
      config.border
    )}>
      <div className="flex items-center gap-2 mb-2">
        <Icon className={cn("h-4 w-4", config.icon)} />
        <span className={cn("text-sm font-medium", config.text)}>{label}</span>
      </div>
      <div className="flex items-center gap-2">
        <span className={cn("text-2xl font-bold", config.text)}>{score}</span>
        <span className="text-gray-500 text-sm">/10</span>
        <div className="flex-1">
          <div className="w-full bg-gray-200 rounded-full h-1.5">
            <div 
              className={cn(
                "h-1.5 rounded-full transition-all duration-300",
                score >= 7 ? "bg-green-500" : score >= 5 ? "bg-yellow-500" : "bg-red-500"
              )}
              style={{ width: `${score * 10}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

const ListSection = ({ 
  title, 
  items, 
  icon: Icon, 
  color = "gray",
  emptyMessage 
}: { 
  title: string; 
  items: string[]; 
  icon: any; 
  color?: string;
  emptyMessage?: string;
}) => {
  const colorConfig = {
    green: { icon: 'text-green-600', bg: 'bg-green-50', border: 'border-green-200' },
    blue: { icon: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-200' },
    orange: { icon: 'text-orange-600', bg: 'bg-orange-50', border: 'border-orange-200' },
    gray: { icon: 'text-gray-600', bg: 'bg-gray-50', border: 'border-gray-200' }
  }

  const config = colorConfig[color as keyof typeof colorConfig] || colorConfig.gray

  return (
    <div>
      <div className="flex items-center gap-2 mb-3">
        <Icon className={cn("h-4 w-4", config.icon)} />
        <h4 className="font-medium text-gray-900">{title}</h4>
        <span className="text-sm text-gray-500">({items.length})</span>
      </div>
      {items.length > 0 ? (
        <div className="space-y-2">
          {items.map((item, index) => (
            <div key={index} className={cn(
              "p-2 rounded border text-sm",
              config.bg,
              config.border
            )}>
              {item}
            </div>
          ))}
        </div>
      ) : (
        <p className="text-sm text-gray-500 italic">{emptyMessage || `No ${title.toLowerCase()} recorded`}</p>
      )}
    </div>
  )
}

export function PulseCheck({ 
  currentEntry, 
  previousEntries = [], 
  onSubmit, 
  isEditable = false 
}: PulseCheckProps) {
  const [isCompleted, setIsCompleted] = useState(!!currentEntry?.week)
  
  // Show current entry if it exists, otherwise show form for this week
  const displayEntry = currentEntry || {
    week: `Week of ${new Date().toLocaleDateString()}`,
    mood: 5,
    stress: 5,
    sleep: 5,
    academic: 5,
    social: 5,
    overall: 'Getting started',
    goals: [],
    wins: [],
    challenges: []
  }

  const thisWeekCompleted = !!currentEntry?.week

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Heart className="h-5 w-5 text-pink-600" />
              Weekly Pulse Check
            </CardTitle>
            <CardDescription>
              Track your wellbeing and progress each week
            </CardDescription>
          </div>
          <div className="flex items-center gap-2">
            {thisWeekCompleted && (
              <Badge variant="default" className="bg-green-100 text-green-800">
                <CheckCircle className="h-3 w-3 mr-1" />
                This Week Complete
              </Badge>
            )}
            <Badge variant="secondary">
              <Calendar className="h-3 w-3 mr-1" />
              {displayEntry.week}
            </Badge>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        {thisWeekCompleted ? (
          // Show completed entry
          <div className="space-y-6">
            <div>
              <h3 className="font-medium mb-4 flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-blue-600" />
                This Week's Scores
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <ScoreIndicator score={displayEntry.mood} label="Mood" icon={Heart} color="pink" />
                <ScoreIndicator score={displayEntry.stress} label="Stress Level" icon={Brain} color="orange" />
                <ScoreIndicator score={displayEntry.sleep} label="Sleep Quality" icon={Moon} color="purple" />
                <ScoreIndicator score={displayEntry.academic} label="Academic Progress" icon={BookOpen} color="blue" />
              </div>
              <div className="mt-4">
                <ScoreIndicator score={displayEntry.social} label="Social Connection" icon={Users} color="green" />
              </div>
            </div>

            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Award className="h-4 w-4 text-blue-600" />
                <span className="font-medium text-blue-900">Overall Feeling</span>
              </div>
              <p className="text-blue-800">&ldquo;{displayEntry.overall}&rdquo;</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <ListSection 
                title="Goals" 
                items={displayEntry.goals} 
                icon={Target} 
                color="blue"
                emptyMessage="No goals set this week"
              />
              <ListSection 
                title="Wins" 
                items={displayEntry.wins} 
                icon={CheckCircle} 
                color="green"
                emptyMessage="Add your wins and accomplishments"
              />
              <ListSection 
                title="Challenges" 
                items={displayEntry.challenges} 
                icon={Brain} 
                color="orange"
                emptyMessage="No challenges recorded"
              />
            </div>

            {previousEntries.length > 0 && (
              <div className="pt-6 border-t border-gray-200">
                <h3 className="font-medium mb-4">Previous Weeks</h3>
                <div className="space-y-2">
                  {previousEntries.slice(0, 3).map((entry, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <span className="text-sm font-medium">{entry.week}</span>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <span>Mood: {entry.mood}/10</span>
                        <span>Stress: {entry.stress}/10</span>
                        <span>Sleep: {entry.sleep}/10</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          // Show form to complete this week's check
          <div className="space-y-6">
            <div className="text-center py-8">
              <Heart className="h-12 w-12 text-pink-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Weekly Check-In
              </h3>
              <p className="text-gray-600 mb-4">
                Take 2 minutes to reflect on your week and track your wellbeing
              </p>
              <Button onClick={() => setIsCompleted(false)}>
                <Plus className="h-4 w-4 mr-1" />
                Start This Week's Check-In
              </Button>
            </div>
            
            {previousEntries.length > 0 && (
              <div className="pt-6 border-t border-gray-200">
                <h3 className="font-medium mb-4">Your Progress</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {['mood', 'stress', 'sleep', 'academic'].map((metric) => {
                    const latest = previousEntries[0]?.[metric as keyof PulseCheckEntry] as number || 0
                    const previous = previousEntries[1]?.[metric as keyof PulseCheckEntry] as number || 0
                    const trend = latest > previous ? 'up' : latest < previous ? 'down' : 'same'
                    
                    return (
                      <div key={metric} className="text-center p-3 bg-gray-50 rounded-lg">
                        <div className="text-2xl font-bold text-gray-900 mb-1">
                          {latest}/10
                        </div>
                        <div className="text-sm text-gray-600 capitalize mb-1">
                          {metric}
                        </div>
                        {trend !== 'same' && (
                          <div className={cn(
                            "text-xs flex items-center justify-center gap-1",
                            trend === 'up' ? "text-green-600" : "text-red-600"
                          )}>
                            <TrendingUp className={cn(
                              "h-3 w-3",
                              trend === 'down' && "rotate-180"
                            )} />
                            {trend === 'up' ? '+' : ''}{(latest - previous).toFixed(1)}
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}