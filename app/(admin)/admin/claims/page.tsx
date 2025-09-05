import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ClaimTimeline } from '@/components/ClaimTimeline'
import { 
  FileText, 
  AlertCircle, 
  CheckCircle, 
  Clock, 
  RefreshCw,
  Download,
  Filter
} from 'lucide-react'

export default function AdminClaims() {
  const claimsQueue = [
    {
      id: 'CLM-001',
      client: 'Emma Thompson',
      therapist: 'Dr. Sarah Chen',
      appointment: '2024-09-02 14:00',
      insurer: 'Green Shield Canada',
      amount: 15000, // cents
      status: 'REJECTED' as const,
      submittedAt: '2024-09-03T09:00:00Z',
      rejectionReason: 'Missing therapist registration number',
      priority: 'high'
    },
    {
      id: 'CLM-002',
      client: 'Alex Chen',
      therapist: 'Dr. James Rodriguez',
      appointment: '2024-09-01 16:00',
      insurer: 'Sun Life',
      amount: 12000,
      status: 'PENDING' as const,
      submittedAt: '2024-09-02T10:30:00Z',
      priority: 'normal'
    },
    {
      id: 'CLM-003',
      client: 'Maria Garcia',
      therapist: 'Dr. Sarah Chen',
      appointment: '2024-08-30 11:00',
      insurer: 'Canada Life',
      amount: 15000,
      status: 'PAID' as const,
      submittedAt: '2024-08-31T14:00:00Z',
      priority: 'low'
    },
    {
      id: 'CLM-004',
      client: 'Student Group Session',
      therapist: 'Dr. Sarah Chen',
      appointment: '2024-08-28 12:00',
      insurer: 'Multiple',
      amount: 6000, // per participant
      status: 'SUBMITTED' as const,
      submittedAt: '2024-08-29T08:00:00Z',
      priority: 'normal'
    }
  ]

  const stats = {
    totalClaims: claimsQueue.length,
    pendingReview: claimsQueue.filter(c => c.status === 'PENDING').length,
    rejected: claimsQueue.filter(c => c.status === 'REJECTED').length,
    paid: claimsQueue.filter(c => c.status === 'PAID').length,
    avgProcessingTime: '7.2 days',
    successRate: '89.3%'
  }

  const handleRejectionRescue = (claimId: string) => {
    console.log(`Starting Rejection Rescue™ for claim ${claimId}`)
    // In demo, this would trigger the automated fix process
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Claims Management</h1>
              <p className="text-gray-600">Insurance claim processing and Rejection Rescue™</p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline">
                <Filter className="h-4 w-4 mr-2" />
                Filter Claims
              </Button>
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Claims</CardTitle>
              <FileText className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalClaims}</div>
              <p className="text-xs text-muted-foreground">
                This month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Under Review</CardTitle>
              <Clock className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.pendingReview}</div>
              <p className="text-xs text-muted-foreground">
                Avg: {stats.avgProcessingTime}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Rejected</CardTitle>
              <AlertCircle className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.rejected}</div>
              <p className="text-xs text-muted-foreground">
                Need Rejection Rescue™
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
              <CheckCircle className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.successRate}</div>
              <p className="text-xs text-muted-foreground">
                With Rejection Rescue™
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Rejection Rescue Banner */}
        <Card className="mb-6 bg-gradient-to-r from-orange-50 to-red-50 border-orange-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-orange-900">
              <RefreshCw className="h-5 w-5" />
              Rejection Rescue™ System
            </CardTitle>
            <CardDescription className="text-orange-700">
              Automated claim fixing and resubmission for common rejection reasons
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600 mb-1">94%</div>
                <div className="text-sm text-orange-800">Auto-Fix Rate</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600 mb-1">2.1 hrs</div>
                <div className="text-sm text-orange-800">Avg Fix Time</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600 mb-1">$47K</div>
                <div className="text-sm text-orange-800">Recovered This Month</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Claims Queue */}
        <div className="space-y-6">
          {claimsQueue.map((claim) => (
            <Card key={claim.id} className={`${
              claim.status === 'REJECTED' ? 'border-red-200 bg-red-50' :
              claim.status === 'PENDING' ? 'border-orange-200 bg-orange-50' :
              claim.status === 'PAID' ? 'border-green-200 bg-green-50' :
              'border-blue-200 bg-blue-50'
            }`}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg">
                      Claim {claim.id}
                    </CardTitle>
                    <CardDescription>
                      {claim.client} • {claim.therapist} • {new Date(claim.appointment).toLocaleDateString()}
                    </CardDescription>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={
                      claim.priority === 'high' ? 'destructive' :
                      claim.priority === 'normal' ? 'default' :
                      'secondary'
                    }>
                      {claim.priority} priority
                    </Badge>
                    <Badge variant="outline">
                      ${(claim.amount / 100).toFixed(2)}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2">
                    <ClaimTimeline
                      claimId={claim.id}
                      status={claim.status}
                      submittedAt={claim.submittedAt}
                      insurer={claim.insurer}
                      amount={claim.amount}
                      onRetry={() => handleRejectionRescue(claim.id)}
                    />
                  </div>
                  
                  <div className="space-y-4">
                    <Card>
                      <CardHeader className="pb-3">
                        <CardTitle className="text-sm">Claim Details</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Client:</span>
                          <span className="font-medium">{claim.client}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Therapist:</span>
                          <span className="font-medium">{claim.therapist}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Insurer:</span>
                          <span className="font-medium">{claim.insurer}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Amount:</span>
                          <span className="font-medium">${(claim.amount / 100).toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Submitted:</span>
                          <span className="font-medium">
                            {new Date(claim.submittedAt).toLocaleDateString()}
                          </span>
                        </div>
                      </CardContent>
                    </Card>

                    {claim.status === 'REJECTED' && (
                      <Card className="border-red-200 bg-red-50">
                        <CardHeader className="pb-3">
                          <CardTitle className="text-sm text-red-800 flex items-center gap-2">
                            <AlertCircle className="h-4 w-4" />
                            Rejection Rescue™
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-red-700 mb-3">
                            {claim.rejectionReason}
                          </p>
                          <Button 
                            onClick={() => handleRejectionRescue(claim.id)}
                            className="w-full bg-red-600 hover:bg-red-700"
                            size="sm"
                          >
                            <RefreshCw className="h-4 w-4 mr-1" />
                            Auto-Fix & Resubmit
                          </Button>
                        </CardContent>
                      </Card>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}