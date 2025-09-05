'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Moon, 
  Sun, 
  Coffee, 
  TrendingUp, 
  TrendingDown, 
  Minus,
  Import,
  Plus,
  Smartphone,
  Clock
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface SleepEntry {
  date: string
  bedtime: string
  fallAsleepTime: string
  wakeTime: string
  sleepQuality: number
  hoursSlept: number
  mood: string
  caffeine?: string
  notes?: string
}

interface SleepRecommendation {
  optimalBedtime: string
  optimalWakeTime: string
  averageSleepQuality: number
  weeklyTrend: 'improving' | 'declining' | 'stable'
  recommendations: string[]
}

interface SleepDiaryProps {
  entries: SleepEntry[]
  recommendation: SleepRecommendation
  onAddEntry?: () => void
  onImportHealth?: () => void
  onViewInsights?: () => void
}

const QualityIndicator = ({ quality }: { quality: number }) => {
  const qualityConfig = {
    1: { color: 'bg-red-500', label: 'Poor' },
    2: { color: 'bg-orange-500', label: 'Fair' },
    3: { color: 'bg-yellow-500', label: 'Good' },
    4: { color: 'bg-blue-500', label: 'Very Good' },
    5: { color: 'bg-green-500', label: 'Excellent' }
  }

  const config = qualityConfig[quality as keyof typeof qualityConfig] || qualityConfig[3]

  return (
    <div className="flex items-center gap-2">
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((level) => (
          <div
            key={level}
            className={cn(
              "h-2 w-2 rounded-full",
              level <= quality ? config.color : 'bg-gray-200'
            )}
          />
        ))}
      </div>
      <span className="text-sm text-gray-600">{config.label}</span>
    </div>
  )
}

const TrendIcon = ({ trend }: { trend: 'improving' | 'declining' | 'stable' }) => {
  switch (trend) {
    case 'improving':
      return <TrendingUp className="h-4 w-4 text-green-600" />
    case 'declining':
      return <TrendingDown className="h-4 w-4 text-red-600" />
    default:
      return <Minus className="h-4 w-4 text-gray-600" />
  }
}

const formatTime = (time: string) => {
  const [hours, minutes] = time.split(':')
  const hour = parseInt(hours)
  const period = hour >= 12 ? 'PM' : 'AM'
  const displayHour = hour === 0 ? 12 : hour > 12 ? hour - 12 : hour
  return `${displayHour}:${minutes} ${period}`
}

const RecentEntries = ({ entries }: { entries: SleepEntry[] }) => {
  return (
    <div className="space-y-3">
      {entries.slice(0, 7).map((entry) => (
        <div key={entry.date} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
          <div className="flex items-center gap-3">
            <div className="text-center">
              <div className="text-sm font-medium">
                {new Date(entry.date).toLocaleDateString([], { month: 'short', day: 'numeric' })}
              </div>
              <div className="text-xs text-gray-500">
                {new Date(entry.date).toLocaleDateString([], { weekday: 'short' })}
              </div>
            </div>
            <div className="flex items-center gap-1">
              <Moon className="h-4 w-4 text-indigo-600" />
              <span className="text-sm">{formatTime(entry.bedtime)}</span>
            </div>
            <div className="flex items-center gap-1">
              <Sun className="h-4 w-4 text-amber-600" />
              <span className="text-sm">{formatTime(entry.wakeTime)}</span>
            </div>
            <div className="text-sm font-medium">
              {entry.hoursSlept}h
            </div>
          </div>
          <div className="flex items-center gap-3">
            <QualityIndicator quality={entry.sleepQuality} />
            <Badge 
              variant="outline" 
              className={cn(
                "text-xs",
                entry.mood === 'Refreshed' && "border-green-200 text-green-700",
                entry.mood === 'Alert' && "border-blue-200 text-blue-700",
                entry.mood === 'Groggy' && "border-orange-200 text-orange-700"
              )}
            >
              {entry.mood}
            </Badge>
          </div>
        </div>
      ))}
    </div>
  )
}

const Insights = ({ recommendation, entries }: { recommendation: SleepRecommendation; entries: SleepEntry[] }) => {
  const averageHours = entries.reduce((sum, entry) => sum + entry.hoursSlept, 0) / entries.length
  const consistencyScore = 8.2 // Demo score

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <Card className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">Sleep Quality</span>
            <TrendIcon trend={recommendation.weeklyTrend} />
          </div>
          <div className="text-2xl font-bold text-blue-600">
            {recommendation.averageSleepQuality.toFixed(1)}/5
          </div>
          <p className="text-xs text-gray-600 mt-1">
            {recommendation.weeklyTrend} this week
          </p>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">Avg Hours</span>
            <Clock className="h-4 w-4 text-gray-600" />
          </div>
          <div className="text-2xl font-bold text-purple-600">
            {averageHours.toFixed(1)}h
          </div>
          <p className="text-xs text-gray-600 mt-1">
            per night
          </p>
        </Card>
      </div>

      <Card className="p-4">
        <div className="flex items-center gap-2 mb-3">
          <Moon className="h-4 w-4 text-indigo-600" />
          <span className="font-medium">Optimal Sleep Window</span>
        </div>
        <div className="flex items-center justify-between bg-indigo-50 border border-indigo-200 rounded-lg p-3">
          <div className="text-center">
            <div className="text-sm text-indigo-600 mb-1">Bedtime</div>
            <div className="font-semibold text-indigo-900">
              {formatTime(recommendation.optimalBedtime)}
            </div>
          </div>
          <div className="h-8 w-px bg-indigo-300" />
          <div className="text-center">
            <div className="text-sm text-indigo-600 mb-1">Wake Time</div>
            <div className="font-semibold text-indigo-900">
              {formatTime(recommendation.optimalWakeTime)}
            </div>
          </div>
        </div>
      </Card>

      <Card className="p-4">
        <h4 className="font-medium mb-3">Personalized Recommendations</h4>
        <ul className="space-y-2">
          {recommendation.recommendations.map((rec, index) => (
            <li key={index} className="flex items-start gap-2 text-sm">
              <div className="h-1.5 w-1.5 rounded-full bg-blue-600 mt-2 flex-shrink-0" />
              <span className="text-gray-700">{rec}</span>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  )
}

export function SleepDiary({ 
  entries, 
  recommendation, 
  onAddEntry, 
  onImportHealth, 
  onViewInsights 
}: SleepDiaryProps) {
  const [activeTab, setActiveTab] = useState('recent')

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Moon className="h-5 w-5 text-indigo-600" />
              Sleep Sync+
            </CardTitle>
            <CardDescription>
              Track your sleep patterns and get personalized insights
            </CardDescription>
          </div>
          <div className="flex items-center gap-2">
            {onImportHealth && (
              <Button 
                onClick={onImportHealth} 
                variant="outline" 
                size="sm"
                className="bg-blue-50 border-blue-200 text-blue-700 hover:bg-blue-100"
              >
                <Import className="h-4 w-4 mr-1" />
                Import Health
              </Button>
            )}
            {onAddEntry && (
              <Button onClick={onAddEntry} size="sm">
                <Plus className="h-4 w-4 mr-1" />
                Log Sleep
              </Button>
            )}
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="recent">Recent Sleep</TabsTrigger>
            <TabsTrigger value="insights">Insights</TabsTrigger>
          </TabsList>
          
          <TabsContent value="recent" className="mt-4">
            <RecentEntries entries={entries} />
            
            {entries.length === 0 && (
              <div className="text-center py-8">
                <Moon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Start Tracking Your Sleep
                </h3>
                <p className="text-gray-600 mb-4">
                  Log your sleep patterns to get personalized recommendations
                </p>
                <div className="flex justify-center gap-2">
                  {onAddEntry && (
                    <Button onClick={onAddEntry}>
                      <Plus className="h-4 w-4 mr-1" />
                      Add First Entry
                    </Button>
                  )}
                  {onImportHealth && (
                    <Button variant="outline" onClick={onImportHealth}>
                      <Smartphone className="h-4 w-4 mr-1" />
                      Import from Health App
                    </Button>
                  )}
                </div>
              </div>
            )}
          </TabsContent>
          
          <TabsContent value="insights" className="mt-4">
            {entries.length > 0 ? (
              <Insights recommendation={recommendation} entries={entries} />
            ) : (
              <div className="text-center py-8">
                <TrendingUp className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Insights Coming Soon
                </h3>
                <p className="text-gray-600">
                  Log a few nights of sleep data to see personalized insights and recommendations
                </p>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}