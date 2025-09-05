import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Calendar, 
  Video, 
  FileText, 
  CreditCard, 
  TrendingUp,
  Moon,
  Target,
  Clock,
  CheckCircle,
  MessageCircle
} from 'lucide-react'

export default function PortalPage() {
  const nextSession = {
    therapist: "Dr. Sarah Chen",
    date: "Tomorrow",
    time: "2:00 PM",
    type: "Video Session",
  }

  const recentClaim = {
    status: "Paid",
    amount: "$150.00",
    date: "Nov 15, 2024"
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-background/95 backdrop-blur">
        <div className="container flex h-16 items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Student Portal</h1>
            <p className="text-sm text-muted-foreground">Welcome back, Emma!</p>
          </div>
          <Button asChild>
            <a href="/login">Logout</a>
          </Button>
        </div>
      </header>

      <div className="container py-8 space-y-8">
        {/* Next Session Card */}
        <Card className="border-primary/20 bg-primary/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Video className="h-5 w-5 text-primary" />
              Your Next Session
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold">{nextSession.therapist}</p>
                <p className="text-sm text-muted-foreground">
                  {nextSession.date} at {nextSession.time}
                </p>
              </div>
              <div className="text-right">
                <Badge variant="secondary">{nextSession.type}</Badge>
              </div>
            </div>
            <Button className="w-full" size="lg">
              <Video className="mr-2 h-4 w-4" />
              Join Session
            </Button>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Calendar className="h-5 w-5" />
                Book Session
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Schedule your next therapy session
              </p>
              <Button asChild className="w-full">
                <a href="/book">Book Now</a>
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <MessageCircle className="h-5 w-5" />
                Messages
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Secure messaging with your therapist
              </p>
              <Button variant="outline" asChild className="w-full">
                <a href="/portal/messages">View Messages</a>
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <FileText className="h-5 w-5" />
                Forms & Assessments
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Complete intake forms and assessments
              </p>
              <Button variant="outline" asChild className="w-full">
                <a href="/portal/forms">View Forms</a>
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Dashboard Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Claims & Receipts */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5" />
                Claims & Receipts
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <div>
                  <p className="font-medium text-green-800">Recent Claim</p>
                  <p className="text-sm text-green-600">{recentClaim.date}</p>
                </div>
                <div className="text-right">
                  <Badge className="bg-green-600">{recentClaim.status}</Badge>
                  <p className="text-sm font-medium text-green-800">{recentClaim.amount}</p>
                </div>
              </div>
              <Button variant="outline" className="w-full">
                View All Claims
              </Button>
            </CardContent>
          </Card>

          {/* Progress Tracking */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Your Progress
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Sessions Completed</span>
                  <span className="font-medium">4 of 8</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-primary h-2 rounded-full" style={{ width: '50%' }}></div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Wellness Goals</span>
                  <span className="font-medium">3 of 5</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{ width: '60%' }}></div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Wellness Tools */}
        <Card>
          <CardHeader>
            <CardTitle>Wellness Tools & Resources</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 border rounded-lg space-y-2">
                <div className="flex items-center gap-2">
                  <Target className="h-5 w-5 text-blue-600" />
                  <h4 className="font-semibold">Pathway Plans™</h4>
                </div>
                <p className="text-sm text-muted-foreground">
                  Track your therapeutic goals and milestones
                </p>
                <Button variant="outline" size="sm">View Plan</Button>
              </div>

              <div className="p-4 border rounded-lg space-y-2">
                <div className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-purple-600" />
                  <h4 className="font-semibold">Study Sprints™</h4>
                </div>
                <p className="text-sm text-muted-foreground">
                  14-day focused productivity challenges
                </p>
                <Button variant="outline" size="sm">Start Sprint</Button>
              </div>

              <div className="p-4 border rounded-lg space-y-2">
                <div className="flex items-center gap-2">
                  <Moon className="h-5 w-5 text-indigo-600" />
                  <h4 className="font-semibold">Sleep Sync+</h4>
                </div>
                <p className="text-sm text-muted-foreground">
                  Track sleep patterns and improve rest quality
                </p>
                <Button variant="outline" size="sm">Log Sleep</Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Weekly Check-in */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-600" />
              Weekly Pulse Check
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">How are you feeling this week?</p>
                <p className="text-sm text-muted-foreground">
                  Quick 30-second check-in to track your mental wellness
                </p>
              </div>
              <Button>Take Pulse Check</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}