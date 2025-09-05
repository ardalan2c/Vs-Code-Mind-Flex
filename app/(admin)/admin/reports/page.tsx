import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { 
  TrendingUp, 
  BarChart3, 
  PieChart, 
  Calendar,
  Download,
  Filter,
  Users,
  DollarSign,
  Clock,
  Target
} from 'lucide-react'

export default function AdminReports() {
  const monthlyMetrics = {
    totalRevenue: 142500,
    totalSessions: 342,
    averageSessionFee: 150,
    clientRetention: 87.3,
    therapistUtilization: 92.1,
    claimSuccessRate: 89.3,
    nightOwlSessions: 48,
    groupSessions: 16
  }

  const topPerformingServices = [
    { service: 'Individual Therapy', sessions: 256, revenue: 38400 },
    { service: 'ADHD Coaching', sessions: 48, revenue: 7200 },
    { service: 'Group Sessions', sessions: 16, revenue: 4800 },
    { service: 'Crisis Support', sessions: 12, revenue: 1800 },
    { service: 'Night Owl Sessions', sessions: 10, revenue: 1500 }
  ]

  const insurerBreakdown = [
    { insurer: 'Green Shield Canada', claims: 89, successRate: 94.1, avgProcessing: '6.2 days' },
    { insurer: 'Sun Life', claims: 67, successRate: 87.8, avgProcessing: '8.1 days' },
    { insurer: 'Canada Life', claims: 45, successRate: 91.2, avgProcessing: '7.3 days' },
    { insurer: 'Other/Self-Pay', claims: 23, successRate: 100, avgProcessing: 'N/A' }
  ]

  const clientDemographics = [
    { school: 'University of Toronto', students: 89, percentage: 35.2 },
    { school: 'Toronto Metropolitan University', students: 67, percentage: 26.5 },
    { school: 'York University', students: 54, percentage: 21.3 },
    { school: 'Other GTA Schools', students: 43, percentage: 17.0 }
  ]

  const therapistPerformance = [
    {
      name: 'Dr. Sarah Chen',
      sessions: 186,
      revenue: 27900,
      rating: 4.9,
      speciality: 'Anxiety, Depression, CBT',
      nightOwl: false
    },
    {
      name: 'Dr. James Rodriguez',
      sessions: 156,
      revenue: 23400,
      rating: 4.8,
      speciality: 'ADHD, Learning Disabilities',
      nightOwl: true
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Analytics & Reports</h1>
              <p className="text-gray-600">Performance insights and business metrics</p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline">
                <Calendar className="h-4 w-4 mr-2" />
                Date Range
              </Button>
              <Button variant="outline">
                <Filter className="h-4 w-4 mr-2" />
                Filters
              </Button>
              <Button>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Monthly Revenue</CardTitle>
              <DollarSign className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${(monthlyMetrics.totalRevenue / 100).toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                +15.2% from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Sessions</CardTitle>
              <Users className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{monthlyMetrics.totalSessions}</div>
              <p className="text-xs text-muted-foreground">
                Avg ${monthlyMetrics.averageSessionFee}/session
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Client Retention</CardTitle>
              <Target className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{monthlyMetrics.clientRetention}%</div>
              <p className="text-xs text-muted-foreground">
                +3.1% improvement
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Night Owl Sessions</CardTitle>
              <Clock className="h-4 w-4 text-indigo-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{monthlyMetrics.nightOwlSessions}</div>
              <p className="text-xs text-muted-foreground">
                14% of total sessions
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Top Services */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-blue-600" />
                Top Performing Services
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topPerformingServices.map((service, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="font-medium text-sm">{service.service}</div>
                      <div className="text-xs text-gray-600">{service.sessions} sessions</div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium text-sm">${(service.revenue / 100).toLocaleString()}</div>
                      <div className="text-xs text-gray-600">
                        ${(service.revenue / service.sessions / 100).toFixed(0)}/session
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Therapist Performance */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-green-600" />
                Therapist Performance
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {therapistPerformance.map((therapist, index) => (
                  <div key={index} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div className="font-medium">{therapist.name}</div>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline">⭐ {therapist.rating}</Badge>
                        {therapist.nightOwl && (
                          <Badge variant="secondary" className="bg-purple-100 text-purple-800">
                            Night Owl
                          </Badge>
                        )}
                      </div>
                    </div>
                    <div className="text-sm text-gray-600 mb-2">{therapist.speciality}</div>
                    <div className="flex justify-between text-sm">
                      <span>{therapist.sessions} sessions</span>
                      <span className="font-medium">${(therapist.revenue / 100).toLocaleString()}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Insurance Claims */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PieChart className="h-5 w-5 text-orange-600" />
                Insurance Claims Analysis
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {insurerBreakdown.map((insurer, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <div className="font-medium text-sm">{insurer.insurer}</div>
                      <div className="text-xs text-gray-600">{insurer.claims} claims</div>
                    </div>
                    <div className="text-right">
                      <div className={`text-sm font-medium ${
                        insurer.successRate >= 90 ? 'text-green-600' : 
                        insurer.successRate >= 80 ? 'text-orange-600' : 'text-red-600'
                      }`}>
                        {insurer.successRate}% success
                      </div>
                      <div className="text-xs text-gray-600">
                        {insurer.avgProcessing}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Student Demographics */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5 text-purple-600" />
                Student Demographics
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {clientDemographics.map((demo, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="font-medium text-sm">{demo.school}</div>
                      <div className="text-xs text-gray-600">{demo.students} students</div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-sm font-medium">{demo.percentage}%</div>
                      <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-purple-500 rounded-full transition-all duration-300"
                          style={{ width: `${demo.percentage}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Key Insights */}
        <Card className="mt-6 bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-blue-900">
              <TrendingUp className="h-5 w-5" />
              Key Insights
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="p-4 bg-white rounded-lg border border-blue-200">
                <div className="text-sm font-medium text-blue-900 mb-1">Night Owl Success</div>
                <div className="text-xs text-blue-700">
                  14% of sessions happen after 6 PM, showing strong demand for flexible scheduling
                </div>
              </div>
              <div className="p-4 bg-white rounded-lg border border-blue-200">
                <div className="text-sm font-medium text-blue-900 mb-1">Claims Efficiency</div>
                <div className="text-xs text-blue-700">
                  Rejection Rescue™ improved claim success rate from 73% to 89.3%
                </div>
              </div>
              <div className="p-4 bg-white rounded-lg border border-blue-200">
                <div className="text-sm font-medium text-blue-900 mb-1">Student Satisfaction</div>
                <div className="text-xs text-blue-700">
                  87% retention rate with average 4.85-star therapist ratings
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}