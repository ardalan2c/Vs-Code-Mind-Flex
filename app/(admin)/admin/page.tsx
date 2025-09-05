import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { 
  Users, 
  Calendar, 
  DollarSign, 
  AlertTriangle,
  TrendingUp,
  Clock,
  CheckCircle,
  FileText
} from 'lucide-react'
import Link from 'next/link'

export default function AdminDashboard() {
  const stats = {
    totalClients: 156,
    todayAppointments: 8,
    pendingClaims: 12,
    monthlyRevenue: 47800,
    completionRate: 94.2,
    averageWaitTime: 2.3
  }

  const recentActivity = [
    {
      type: 'appointment',
      message: 'New booking: Emma Thompson with Dr. Sarah Chen',
      time: '10 minutes ago',
      status: 'confirmed'
    },
    {
      type: 'claim',
      message: 'Claim rejected: Missing therapist signature',
      time: '25 minutes ago',
      status: 'action_required'
    },
    {
      type: 'payment',
      message: 'Payment received: $150 from Alex Chen',
      time: '1 hour ago',
      status: 'completed'
    },
    {
      type: 'registration',
      message: 'New client registration: Maria Garcia',
      time: '2 hours ago',
      status: 'pending_verification'
    }
  ]

  const upcomingAppointments = [
    {
      time: '10:00 AM',
      client: 'Emma Thompson',
      therapist: 'Dr. Sarah Chen',
      type: 'Video Call',
      status: 'confirmed'
    },
    {
      time: '11:30 AM',
      client: 'Alex Chen',
      therapist: 'Dr. James Rodriguez',
      type: 'In-Person',
      status: 'confirmed'
    },
    {
      time: '2:00 PM',
      client: 'Maria Garcia',
      therapist: 'Dr. Sarah Chen',
      type: 'Video Call',
      status: 'pending'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600">Mind Flex Therapy Operations Center</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Clients</CardTitle>
              <Users className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalClients}</div>
              <p className="text-xs text-muted-foreground">
                +12 from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Today's Sessions</CardTitle>
              <Calendar className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.todayAppointments}</div>
              <p className="text-xs text-muted-foreground">
                3 remaining today
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Monthly Revenue</CardTitle>
              <DollarSign className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${(stats.monthlyRevenue / 100).toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                +8% from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Claims</CardTitle>
              <AlertTriangle className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.pendingClaims}</div>
              <p className="text-xs text-muted-foreground">
                2 require attention
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-blue-600" />
                Recent Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="text-sm text-gray-900">{activity.message}</p>
                      <p className="text-xs text-gray-500">{activity.time}</p>
                    </div>
                    <Badge 
                      variant={
                        activity.status === 'completed' ? 'default' :
                        activity.status === 'action_required' ? 'destructive' :
                        'secondary'
                      }
                      className="ml-2"
                    >
                      {activity.status.replace('_', ' ')}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Today's Schedule */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-green-600" />
                Today's Schedule
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {upcomingAppointments.map((apt, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-sm">{apt.time}</span>
                        <Badge variant="outline" className="text-xs">
                          {apt.type}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600">
                        {apt.client} → {apt.therapist}
                      </p>
                    </div>
                    <Badge 
                      variant={apt.status === 'confirmed' ? 'default' : 'secondary'}
                    >
                      {apt.status}
                    </Badge>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t">
                <Button asChild className="w-full" variant="outline">
                  <Link href="/admin/schedule">
                    View Full Schedule
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Button asChild className="h-20 flex-col">
            <Link href="/admin/clients">
              <Users className="h-6 w-6 mb-2" />
              Manage Clients
            </Link>
          </Button>
          
          <Button asChild className="h-20 flex-col" variant="outline">
            <Link href="/admin/schedule">
              <Calendar className="h-6 w-6 mb-2" />
              Schedule
            </Link>
          </Button>
          
          <Button asChild className="h-20 flex-col" variant="outline">
            <Link href="/admin/claims">
              <FileText className="h-6 w-6 mb-2" />
              Claims Queue
            </Link>
          </Button>
          
          <Button asChild className="h-20 flex-col" variant="outline">
            <Link href="/admin/reports">
              <TrendingUp className="h-6 w-6 mb-2" />
              Reports
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}