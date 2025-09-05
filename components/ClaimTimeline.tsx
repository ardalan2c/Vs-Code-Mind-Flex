'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { CheckCircle, Clock, XCircle, AlertCircle, RefreshCw } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ClaimStep {
  id: string
  title: string
  status: 'completed' | 'current' | 'pending' | 'rejected'
  date?: string
  description?: string
  rejectionReason?: string
}

interface ClaimTimelineProps {
  claimId: string
  status: 'NOT_SUBMITTED' | 'SUBMITTED' | 'PENDING' | 'PAID' | 'REJECTED'
  submittedAt?: string
  insurer: string
  amount?: number
  onRetry?: () => void
}

const getStepsFromStatus = (
  status: ClaimTimelineProps['status'],
  submittedAt?: string,
  rejectionReason?: string
): ClaimStep[] => {
  const baseSteps: ClaimStep[] = [
    {
      id: 'created',
      title: 'Claim Created',
      status: 'completed',
      description: 'Receipt generated and claim prepared',
    },
    {
      id: 'submitted',
      title: 'Submitted to Insurer',
      status: status === 'NOT_SUBMITTED' ? 'pending' : 'completed',
      date: submittedAt,
      description: 'Claim sent to insurance provider for processing',
    },
    {
      id: 'processing',
      title: 'Under Review',
      status:
        status === 'SUBMITTED' || status === 'PENDING'
          ? 'current'
          : status === 'PAID'
          ? 'completed'
          : status === 'REJECTED'
          ? 'rejected'
          : 'pending',
      description: 'Insurance provider reviewing claim details',
    },
    {
      id: 'decision',
      title: status === 'REJECTED' ? 'Claim Rejected' : 'Claim Approved',
      status:
        status === 'PAID'
          ? 'completed'
          : status === 'REJECTED'
          ? 'rejected'
          : 'pending',
      description:
        status === 'REJECTED'
          ? rejectionReason || 'Claim was rejected by insurer'
          : 'Payment processed and reimbursement issued',
    },
  ]

  return baseSteps
}

const StatusIcon = ({ status }: { status: ClaimStep['status'] }) => {
  switch (status) {
    case 'completed':
      return <CheckCircle className="h-5 w-5 text-green-600" />
    case 'current':
      return <Clock className="h-5 w-5 text-blue-600 animate-pulse" />
    case 'rejected':
      return <XCircle className="h-5 w-5 text-red-600" />
    default:
      return <div className="h-5 w-5 rounded-full border-2 border-gray-300" />
  }
}

const StatusBadge = ({ status }: { status: ClaimTimelineProps['status'] }) => {
  const config = {
    NOT_SUBMITTED: { label: 'Not Submitted', variant: 'secondary' as const },
    SUBMITTED: { label: 'Submitted', variant: 'default' as const },
    PENDING: { label: 'Under Review', variant: 'default' as const },
    PAID: { label: 'Paid', variant: 'default' as const },
    REJECTED: { label: 'Rejected', variant: 'destructive' as const },
  }

  const { label, variant } = config[status]
  return <Badge variant={variant}>{label}</Badge>
}

export function ClaimTimeline({ 
  claimId, 
  status, 
  submittedAt, 
  insurer, 
  amount,
  onRetry 
}: ClaimTimelineProps) {
  const steps = getStepsFromStatus(status, submittedAt)
  const isRejected = status === 'REJECTED'
  
  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              ClaimTrack™ 
              <StatusBadge status={status} />
            </CardTitle>
            <CardDescription>
              Claim {claimId} • {insurer}
              {amount && ` • $${(amount / 100).toFixed(2)}`}
            </CardDescription>
          </div>
          {isRejected && onRetry && (
            <Button 
              onClick={onRetry} 
              variant="outline" 
              size="sm"
              className="bg-orange-50 border-orange-200 text-orange-700 hover:bg-orange-100"
            >
              <RefreshCw className="h-4 w-4 mr-1" />
              Rejection Rescue™
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-start gap-3">
              <div className="flex-shrink-0 mt-0.5">
                <StatusIcon status={step.status} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h4 className={cn(
                    "font-medium",
                    step.status === 'completed' && "text-green-700",
                    step.status === 'current' && "text-blue-700",
                    step.status === 'rejected' && "text-red-700",
                    step.status === 'pending' && "text-gray-500"
                  )}>
                    {step.title}
                  </h4>
                  {step.date && (
                    <span className="text-sm text-gray-500">
                      {new Date(step.date).toLocaleDateString()}
                    </span>
                  )}
                </div>
                {step.description && (
                  <p className={cn(
                    "text-sm mt-1",
                    step.status === 'rejected' ? "text-red-600" : "text-gray-600"
                  )}>
                    {step.description}
                  </p>
                )}
                {step.status === 'rejected' && step.rejectionReason && (
                  <div className="mt-2 p-3 bg-red-50 border border-red-200 rounded-md">
                    <div className="flex items-start gap-2">
                      <AlertCircle className="h-4 w-4 text-red-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-sm font-medium text-red-800">
                          Rejection Reason
                        </p>
                        <p className="text-sm text-red-700 mt-1">
                          {step.rejectionReason}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              {index < steps.length - 1 && (
                <div className="absolute left-[22px] mt-8 w-px h-6 bg-gray-200" 
                     style={{ marginLeft: '-1px' }} />
              )}
            </div>
          ))}
        </div>

        {status === 'PENDING' && (
          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-md">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-blue-600" />
              <span className="text-sm font-medium text-blue-800">
                Processing Timeline
              </span>
            </div>
            <p className="text-sm text-blue-700 mt-1">
              Most claims are processed within 5-10 business days. You'll receive an email 
              notification once your claim is approved or if additional information is needed.
            </p>
          </div>
        )}

        {status === 'PAID' && (
          <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-md">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-green-600" />
              <span className="text-sm font-medium text-green-800">
                Payment Complete
              </span>
            </div>
            <p className="text-sm text-green-700 mt-1">
              Your reimbursement has been processed. Funds typically appear in your account 
              within 2-3 business days.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}