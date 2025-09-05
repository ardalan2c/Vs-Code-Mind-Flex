'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { CheckCircle, Circle, Clock, ArrowRight, Target, Calendar } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Milestone {
  week: number
  title: string
  completed: boolean
  description?: string
  resources?: string[]
}

interface PathwayPlanProps {
  id: string
  title: string
  description: string
  milestones: Milestone[]
  currentWeek: number
  progress: number
  estimatedCompletion?: string
  onStartWeek?: (week: number) => void
  onViewResources?: (week: number) => void
}

const MilestoneIcon = ({ completed, isCurrent }: { completed: boolean; isCurrent: boolean }) => {
  if (completed) {
    return <CheckCircle className="h-5 w-5 text-green-600" />
  } else if (isCurrent) {
    return <Clock className="h-5 w-5 text-blue-600 animate-pulse" />
  } else {
    return <Circle className="h-5 w-5 text-gray-400" />
  }
}

export function PathwayPlan({
  id,
  title,
  description,
  milestones,
  currentWeek,
  progress,
  estimatedCompletion,
  onStartWeek,
  onViewResources
}: PathwayPlanProps) {
  const completedMilestones = milestones.filter(m => m.completed).length
  const totalMilestones = milestones.length
  const currentMilestone = milestones.find(m => m.week === currentWeek)
  const nextMilestone = milestones.find(m => !m.completed && m.week > currentWeek)

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5 text-blue-600" />
              {title}
            </CardTitle>
            <CardDescription className="mt-2">
              {description}
            </CardDescription>
          </div>
          <Badge variant="secondary">
            Week {currentWeek} of {totalMilestones}
          </Badge>
        </div>

        <div className="mt-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">Overall Progress</span>
            <span className="text-sm text-gray-600">
              {completedMilestones}/{totalMilestones} milestones
            </span>
          </div>
          <Progress value={progress} className="h-2" />
          <p className="text-xs text-gray-500 mt-1">
            {progress.toFixed(1)}% complete
          </p>
        </div>
      </CardHeader>

      <CardContent>
        <div className="space-y-4">
          {currentMilestone && (
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="h-4 w-4 text-blue-600" />
                <span className="font-medium text-blue-900">Current Week</span>
              </div>
              <h4 className="font-medium text-blue-900 mb-1">
                Week {currentMilestone.week}: {currentMilestone.title}
              </h4>
              {currentMilestone.description && (
                <p className="text-sm text-blue-800 mb-3">
                  {currentMilestone.description}
                </p>
              )}
              <div className="flex gap-2">
                {onStartWeek && (
                  <Button size="sm" onClick={() => onStartWeek(currentMilestone.week)}>
                    Continue Week {currentMilestone.week}
                  </Button>
                )}
                {onViewResources && currentMilestone.resources && (
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => onViewResources(currentMilestone.week)}
                  >
                    View Resources
                  </Button>
                )}
              </div>
            </div>
          )}

          <div className="space-y-3">
            <h4 className="font-medium text-gray-900">Pathway Milestones</h4>
            {milestones.map((milestone, index) => {
              const isCurrent = milestone.week === currentWeek
              const isPast = milestone.week < currentWeek
              const isFuture = milestone.week > currentWeek

              return (
                <div key={milestone.week} className="flex items-start gap-3">
                  <div className="flex-shrink-0 mt-0.5">
                    <MilestoneIcon 
                      completed={milestone.completed} 
                      isCurrent={isCurrent}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h5 className={cn(
                        "font-medium",
                        milestone.completed && "text-green-700",
                        isCurrent && "text-blue-700",
                        isFuture && !milestone.completed && "text-gray-500"
                      )}>
                        Week {milestone.week}: {milestone.title}
                      </h5>
                      {isCurrent && (
                        <Badge variant="default" className="bg-blue-100 text-blue-800">
                          Current
                        </Badge>
                      )}
                      {milestone.completed && (
                        <Badge variant="default" className="bg-green-100 text-green-800">
                          Complete
                        </Badge>
                      )}
                    </div>
                    {milestone.description && (
                      <p className="text-sm text-gray-600 mt-1">
                        {milestone.description}
                      </p>
                    )}
                    {milestone.resources && milestone.resources.length > 0 && (
                      <div className="mt-2">
                        <p className="text-xs text-gray-500 mb-1">Resources:</p>
                        <div className="flex flex-wrap gap-1">
                          {milestone.resources.map((resource, i) => (
                            <Badge key={i} variant="outline" className="text-xs">
                              {resource}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                  {index < milestones.length - 1 && (
                    <div className="absolute left-[22px] mt-8 w-px h-6 bg-gray-200" 
                         style={{ marginLeft: '-1px' }} />
                  )}
                </div>
              )
            })}
          </div>

          {nextMilestone && (
            <div className="mt-6 p-4 bg-gray-50 border border-gray-200 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <ArrowRight className="h-4 w-4 text-gray-600" />
                <span className="font-medium text-gray-900">Up Next</span>
              </div>
              <h4 className="font-medium text-gray-900 mb-1">
                Week {nextMilestone.week}: {nextMilestone.title}
              </h4>
              {nextMilestone.description && (
                <p className="text-sm text-gray-600">
                  {nextMilestone.description}
                </p>
              )}
            </div>
          )}

          {estimatedCompletion && (
            <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Calendar className="h-4 w-4 text-green-600" />
                <span className="font-medium text-green-900">Estimated Completion</span>
              </div>
              <p className="text-sm text-green-800">
                Based on your current progress, you're on track to complete this pathway by {estimatedCompletion}.
              </p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}