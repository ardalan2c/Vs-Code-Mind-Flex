'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { 
  Clock, 
  Play, 
  Pause, 
  RotateCcw, 
  CheckCircle, 
  Coffee, 
  Brain,
  TrendingUp,
  Calendar
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface StudySprintProps {
  id: string
  title: string
  description: string
  duration: number // minutes
  completed: boolean
  startedAt?: Date | null
  completedAt?: Date | null
  moodBefore?: number | null
  moodAfter?: number | null
  focusScore?: number | null
  breaks?: number
  scheduled?: boolean
  scheduledFor?: Date
  isRunning?: boolean
  currentTime?: number // current elapsed time in minutes
  onStart?: () => void
  onPause?: () => void
  onResume?: () => void
  onComplete?: () => void
  onReset?: () => void
  onSchedule?: () => void
}

const formatTime = (minutes: number) => {
  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60
  if (hours > 0) {
    return `${hours}h ${mins}m`
  }
  return `${mins}m`
}

const formatDateTime = (date: Date) => {
  return date.toLocaleDateString() + ' at ' + date.toLocaleTimeString([], { 
    hour: '2-digit', 
    minute: '2-digit' 
  })
}

const MoodIndicator = ({ mood, label }: { mood: number; label: string }) => {
  const moodConfig = {
    1: { emoji: '😟', color: 'text-red-600', label: 'Very Low' },
    2: { emoji: '😕', color: 'text-orange-600', label: 'Low' },
    3: { emoji: '😐', color: 'text-yellow-600', label: 'Neutral' },
    4: { emoji: '🙂', color: 'text-blue-600', label: 'Good' },
    5: { emoji: '😊', color: 'text-green-600', label: 'Great' }
  }

  const config = moodConfig[mood as keyof typeof moodConfig] || moodConfig[3]

  return (
    <div className="flex items-center gap-1">
      <span className="text-lg">{config.emoji}</span>
      <div className="text-xs">
        <div className="font-medium">{label}</div>
        <div className={cn("text-xs", config.color)}>{config.label}</div>
      </div>
    </div>
  )
}

export function StudySprintTile({
  id,
  title,
  description,
  duration,
  completed,
  startedAt,
  completedAt,
  moodBefore,
  moodAfter,
  focusScore,
  breaks = 0,
  scheduled = false,
  scheduledFor,
  isRunning = false,
  currentTime = 0,
  onStart,
  onPause,
  onResume,
  onComplete,
  onReset,
  onSchedule
}: StudySprintProps) {
  const progressPercentage = isRunning ? (currentTime / duration) * 100 : completed ? 100 : 0

  return (
    <Card className={cn(
      "w-full transition-all duration-200",
      completed && "border-green-200 bg-green-50",
      isRunning && "border-blue-200 bg-blue-50 shadow-md",
      scheduled && !completed && !isRunning && "border-amber-200 bg-amber-50"
    )}>
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between">
          <div className="flex-1 min-w-0">
            <CardTitle className="flex items-center gap-2 text-base">
              {completed && <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0" />}
              {isRunning && <Brain className="h-4 w-4 text-blue-600 flex-shrink-0 animate-pulse" />}
              {scheduled && !isRunning && !completed && <Calendar className="h-4 w-4 text-amber-600 flex-shrink-0" />}
              <span className="truncate">{title}</span>
            </CardTitle>
            <CardDescription className="mt-1">
              {description}
            </CardDescription>
          </div>
          <div className="flex items-center gap-2 ml-2">
            <Badge variant={completed ? "default" : isRunning ? "default" : "secondary"}>
              <Clock className="h-3 w-3 mr-1" />
              {formatTime(duration)}
            </Badge>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        {/* Progress Bar for Running/Completed Sprints */}
        {(isRunning || completed) && (
          <div className="mb-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">
                {isRunning ? "Progress" : "Completed"}
              </span>
              <span className="text-sm text-gray-600">
                {isRunning ? `${formatTime(currentTime)} / ${formatTime(duration)}` : formatTime(duration)}
              </span>
            </div>
            <Progress value={progressPercentage} className="h-2" />
          </div>
        )}

        {/* Scheduled Info */}
        {scheduled && scheduledFor && !isRunning && !completed && (
          <div className="mb-4 p-3 bg-amber-100 border border-amber-200 rounded-md">
            <div className="flex items-center gap-2 mb-1">
              <Calendar className="h-4 w-4 text-amber-600" />
              <span className="text-sm font-medium text-amber-800">
                Scheduled
              </span>
            </div>
            <p className="text-sm text-amber-700">
              {formatDateTime(scheduledFor)}
            </p>
          </div>
        )}

        {/* Completed Sprint Stats */}
        {completed && moodBefore !== null && moodAfter !== null && (
          <div className="mb-4 space-y-3">
            <div className="flex items-center justify-between">
              <MoodIndicator mood={moodBefore} label="Before" />
              <div className="flex-1 mx-4">
                <div className="h-px bg-gray-300 relative">
                  <TrendingUp className="h-4 w-4 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-green-600" />
                </div>
              </div>
              <MoodIndicator mood={moodAfter} label="After" />
            </div>

            <div className="grid grid-cols-2 gap-4 pt-3 border-t border-gray-200">
              {focusScore !== null && (
                <div className="text-center">
                  <div className="text-lg font-bold text-blue-600">{focusScore}/10</div>
                  <div className="text-xs text-gray-600">Focus Score</div>
                </div>
              )}
              {breaks > 0 && (
                <div className="text-center">
                  <div className="text-lg font-bold text-orange-600 flex items-center justify-center gap-1">
                    <Coffee className="h-4 w-4" />
                    {breaks}
                  </div>
                  <div className="text-xs text-gray-600">Breaks</div>
                </div>
              )}
            </div>

            {completedAt && (
              <div className="text-xs text-gray-500 text-center pt-2 border-t border-gray-200">
                Completed {formatDateTime(completedAt)}
              </div>
            )}
          </div>
        )}

        {/* Running Sprint Info */}
        {isRunning && (
          <div className="mb-4 p-3 bg-blue-100 border border-blue-200 rounded-md">
            <div className="flex items-center gap-2 mb-1">
              <Brain className="h-4 w-4 text-blue-600 animate-pulse" />
              <span className="text-sm font-medium text-blue-800">
                Focus Session Active
              </span>
            </div>
            <p className="text-sm text-blue-700">
              Stay focused! {formatTime(duration - currentTime)} remaining
            </p>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-2">
          {!isRunning && !completed && !scheduled && onStart && (
            <Button onClick={onStart} className="flex-1">
              <Play className="h-4 w-4 mr-1" />
              Start Sprint
            </Button>
          )}

          {!isRunning && !completed && scheduled && onStart && (
            <Button onClick={onStart} variant="outline" className="flex-1">
              <Play className="h-4 w-4 mr-1" />
              Start Now
            </Button>
          )}

          {isRunning && onPause && (
            <Button onClick={onPause} variant="outline" className="flex-1">
              <Pause className="h-4 w-4 mr-1" />
              Pause
            </Button>
          )}

          {!isRunning && !completed && currentTime > 0 && onResume && (
            <Button onClick={onResume} className="flex-1">
              <Play className="h-4 w-4 mr-1" />
              Resume
            </Button>
          )}

          {isRunning && currentTime >= duration && onComplete && (
            <Button onClick={onComplete} className="flex-1 bg-green-600 hover:bg-green-700">
              <CheckCircle className="h-4 w-4 mr-1" />
              Complete
            </Button>
          )}

          {!isRunning && !completed && !scheduled && onSchedule && (
            <Button onClick={onSchedule} variant="outline" size="sm">
              <Calendar className="h-4 w-4 mr-1" />
              Schedule
            </Button>
          )}

          {(completed || (!isRunning && currentTime > 0)) && onReset && (
            <Button onClick={onReset} variant="ghost" size="sm">
              <RotateCcw className="h-4 w-4 mr-1" />
              Reset
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}