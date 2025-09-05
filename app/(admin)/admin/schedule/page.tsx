import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Calendar, Clock, Video, MapPin, Users, Plus } from 'lucide-react'

export default function AdminSchedule() {
  const schedule = [
    {
      id: '1',
      time: '9:00 AM',
      duration: 60,
      client: 'Emma Thompson',
      clientEmail: 'emma.student@mail.utoronto.ca',
      therapist: 'Dr. Sarah Chen',
      type: 'Video Call',
      status: 'confirmed',
      notes: 'Follow-up session, anxiety management'
    },
    {
      id: '2',
      time: '10:30 AM',
      duration: 60,
      client: 'Alex Chen',
      clientEmail: 'alex.chen@torontomu.ca',
      therapist: 'Dr. James Rodriguez',
      type: 'In-Person',
      location: 'North York Office',
      status: 'confirmed',
      notes: 'ADHD coaching session'
    },
    {
      id: '3',
      time: '12:00 PM',
      duration: 90,
      client: 'Campus Cohort: Exam Stress',
      therapist: 'Dr. Sarah Chen',
      type: 'Group Session',
      participants: 8,
      status: 'confirmed',
      notes: 'Group mindfulness session'
    },
    {
      id: '4',
      time: '2:00 PM',
      duration: 60,
      client: 'Maria Garcia',
      clientEmail: 'maria.garcia@yorku.ca',
      therapist: 'Dr. Sarah Chen',
      type: 'Video Call',
      status: 'pending',
      notes: 'Initial intake session'
    },
    {
      id: '5',
      time: '8:00 PM',
      duration: 60,
      client: 'Night Owl Session - Available',
      therapist: 'Dr. James Rodriguez',
      type: 'Open Slot',
      status: 'available',
      notes: 'Night owl availability'
    }
  ]

  const therapists = [
    {
      name: 'Dr. Sarah Chen',
      schedule: '9 AM - 6 PM',
      todayBooked: 4,
      todayAvailable: 2
    },
    {
      name: 'Dr. James Rodriguez',
      schedule: '2 PM - 11 PM (Night Owl)',
      todayBooked: 2,
      todayAvailable: 4
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Schedule Management</h1>
              <p className="text-gray-600">Today's appointments and availability</p>
            </div>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Appointment
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* Therapist Availability */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5 text-blue-600" />
                Therapist Availability
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {therapists.map((therapist, index) => (
                  <div key={index} className="p-3 border rounded-lg">
                    <div className="font-medium text-sm mb-1">{therapist.name}</div>
                    <div className="text-xs text-gray-600 mb-2">{therapist.schedule}</div>
                    <div className="flex justify-between text-xs">
                      <span>Booked: {therapist.todayBooked}</span>
                      <span className="text-green-600">Available: {therapist.todayAvailable}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card>
            <CardHeader>
              <CardTitle>Today's Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Total Sessions</span>
                  <Badge variant="default">8</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Group Sessions</span>
                  <Badge variant="secondary">1</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Night Owl Sessions</span>
                  <Badge variant="outline">2</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Pending Confirmations</span>
                  <Badge variant="destructive">1</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Night Owl Feature */}
          <Card className="bg-gradient-to-br from-purple-50 to-indigo-50 border-purple-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-purple-900">
                <Clock className="h-5 w-5" />
                Night Owl Hours
              </CardTitle>
              <CardDescription className="text-purple-700">
                Extended hours for busy students
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="text-sm">
                  <strong>Dr. James Rodriguez</strong>
                  <br />
                  Available until 11 PM
                </div>
                <div className="text-xs text-purple-600">
                  Perfect for students with packed daytime schedules
                </div>
                <Button size="sm" variant="outline" className="w-full border-purple-300 text-purple-700 hover:bg-purple-100">
                  Book Night Session
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Schedule Grid */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-green-600" />
              Today's Schedule
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {schedule.map((appointment) => (
                <div 
                  key={appointment.id} 
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="text-center min-w-[80px]">
                      <div className="font-medium text-sm">{appointment.time}</div>
                      <div className="text-xs text-gray-500">{appointment.duration}min</div>
                    </div>
                    
                    <div className="flex-1">
                      <div className="font-medium text-sm mb-1">{appointment.client}</div>
                      {appointment.clientEmail && (
                        <div className="text-xs text-gray-600 mb-1">{appointment.clientEmail}</div>
                      )}
                      <div className="text-xs text-gray-600">
                        with {appointment.therapist}
                      </div>
                      {appointment.notes && (
                        <div className="text-xs text-gray-500 mt-1">{appointment.notes}</div>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      {appointment.type === 'Video Call' && (
                        <div className="flex items-center gap-1 text-blue-600">
                          <Video className="h-4 w-4" />
                          <span className="text-xs">Video</span>
                        </div>
                      )}
                      {appointment.type === 'In-Person' && (
                        <div className="flex items-center gap-1 text-green-600">
                          <MapPin className="h-4 w-4" />
                          <span className="text-xs">{appointment.location}</span>
                        </div>
                      )}
                      {appointment.type === 'Group Session' && (
                        <div className="flex items-center gap-1 text-purple-600">
                          <Users className="h-4 w-4" />
                          <span className="text-xs">{appointment.participants} participants</span>
                        </div>
                      )}
                      {appointment.type === 'Open Slot' && (
                        <div className="flex items-center gap-1 text-gray-500">
                          <Clock className="h-4 w-4" />
                          <span className="text-xs">Available</span>
                        </div>
                      )}
                    </div>

                    <Badge 
                      variant={
                        appointment.status === 'confirmed' ? 'default' :
                        appointment.status === 'pending' ? 'secondary' :
                        'outline'
                      }
                    >
                      {appointment.status}
                    </Badge>
                  </div>

                  <div className="flex items-center gap-2 ml-4">
                    <Button size="sm" variant="outline">
                      Edit
                    </Button>
                    {appointment.status === 'confirmed' && appointment.type === 'Video Call' && (
                      <Button size="sm">
                        Join Call
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}