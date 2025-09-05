import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { 
  MessageCircle, 
  Send, 
  Paperclip, 
  Phone,
  Video,
  Search,
  ArrowLeft,
  CheckCircle
} from 'lucide-react'
import Link from 'next/link'

export default function PortalMessages() {
  const conversations = [
    {
      id: 1,
      therapist: 'Dr. Sarah Chen',
      lastMessage: 'Hi Emma! Just confirming our session tomorrow at 2 PM. Please make sure you have a quiet space and stable internet connection.',
      timestamp: '2 hours ago',
      unread: 1,
      avatar: 'SC'
    },
    {
      id: 2,
      therapist: 'Admin Team',
      lastMessage: 'Your insurance claim has been processed successfully. You can view the details in your portal.',
      timestamp: '1 day ago',
      unread: 0,
      avatar: 'AT'
    }
  ]

  const currentConversation = {
    therapist: 'Dr. Sarah Chen',
    messages: [
      {
        id: 1,
        from: 'therapist',
        content: 'Hi Emma! How are you feeling after our last session? I wanted to check in and see if you\'ve been practicing the mindfulness techniques we discussed.',
        timestamp: '2 days ago',
        read: true
      },
      {
        id: 2,
        from: 'student',
        content: 'Hi Dr. Chen! I\'ve been trying to practice them daily. The breathing exercises really help when I feel overwhelmed with coursework. I did have a panic attack on Tuesday though.',
        timestamp: '2 days ago',
        read: true
      },
      {
        id: 3,
        from: 'therapist',
        content: 'I\'m glad to hear the techniques are helping! I\'m sorry to hear about the panic attack. Would you like to discuss what triggered it during our session tomorrow? Also, remember you can always use our crisis support if you need immediate help.',
        timestamp: '1 day ago',
        read: true
      },
      {
        id: 4,
        from: 'therapist',
        content: 'Hi Emma! Just confirming our session tomorrow at 2 PM. Please make sure you have a quiet space and stable internet connection.',
        timestamp: '2 hours ago',
        read: false
      }
    ]
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Button variant="ghost" size="sm" asChild className="mr-4">
                <Link href="/portal">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Portal
                </Link>
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Messages</h1>
                <p className="text-gray-600">Secure communication with your care team</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                <CheckCircle className="h-3 w-3 mr-1" />
                End-to-End Encrypted
              </Badge>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-200px)]">
          {/* Conversations List */}
          <Card className="lg:col-span-1">
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Conversations</CardTitle>
                <Button size="sm" variant="outline">
                  <MessageCircle className="h-4 w-4 mr-1" />
                  New
                </Button>
              </div>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search conversations..."
                  className="pl-10"
                />
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="space-y-1">
                {conversations.map((conversation) => (
                  <div
                    key={conversation.id}
                    className="flex items-start space-x-3 p-4 hover:bg-gray-50 cursor-pointer border-l-4 border-l-blue-500"
                  >
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-medium text-sm">
                      {conversation.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-gray-900">
                          {conversation.therapist}
                        </p>
                        {conversation.unread > 0 && (
                          <Badge variant="default" className="h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs">
                            {conversation.unread}
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-gray-600 truncate">
                        {conversation.lastMessage}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        {conversation.timestamp}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Message Thread */}
          <Card className="lg:col-span-2 flex flex-col">
            <CardHeader className="border-b">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-medium text-sm">
                    SC
                  </div>
                  <div>
                    <CardTitle className="text-lg">{currentConversation.therapist}</CardTitle>
                    <CardDescription>College of Psychologists of Ontario • CPO-12345</CardDescription>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm">
                    <Phone className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <Video className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>

            {/* Messages */}
            <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
              {currentConversation.messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.from === 'student' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                    message.from === 'student'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-900'
                  }`}>
                    <p className="text-sm">{message.content}</p>
                    <p className={`text-xs mt-1 ${
                      message.from === 'student' ? 'text-blue-100' : 'text-gray-500'
                    }`}>
                      {message.timestamp}
                    </p>
                  </div>
                </div>
              ))}
            </CardContent>

            {/* Message Input */}
            <div className="border-t p-4">
              <div className="flex space-x-4">
                <div className="flex-1">
                  <Textarea
                    placeholder="Type your message... (Remember: No crisis information via messages - use Crisis Support for emergencies)"
                    className="resize-none"
                    rows={2}
                  />
                </div>
                <div className="flex flex-col space-y-2">
                  <Button variant="outline" size="sm">
                    <Paperclip className="h-4 w-4" />
                  </Button>
                  <Button size="sm">
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              
              {/* Guidelines */}
              <div className="mt-3 p-3 bg-amber-50 border border-amber-200 rounded-md">
                <h4 className="text-sm font-medium text-amber-800 mb-1">Message Guidelines</h4>
                <ul className="text-xs text-amber-700 space-y-1">
                  <li>• Messages are reviewed within 24 hours on business days</li>
                  <li>• For urgent concerns, please call our crisis line or visit emergency services</li>
                  <li>• Keep messages focused on appointment coordination and follow-up questions</li>
                  <li>• All messages are encrypted and PHIPA compliant</li>
                </ul>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}