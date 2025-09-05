'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Heart, User, UserCheck, Shield } from 'lucide-react'

export default function LoginPage() {
  const handleDemoLogin = (role: string) => {
    // In demo mode, set a simple cookie and redirect
    document.cookie = `user-role=${role}; path=/`
    if (role === 'ADMIN') {
      window.location.href = '/admin'
    } else {
      window.location.href = '/portal'
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5 flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        {/* Logo */}
        <div className="text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Heart className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold">Mind Flex Therapy</span>
          </div>
          <Badge variant="secondary">Demo Mode</Badge>
        </div>

        {/* Login Card */}
        <Card>
          <CardHeader>
            <CardTitle className="text-center">Choose Demo Login</CardTitle>
            <p className="text-sm text-muted-foreground text-center">
              Select a role to explore the platform
            </p>
          </CardHeader>
          
          <CardContent className="space-y-4">
            <Button 
              onClick={() => handleDemoLogin('STUDENT')}
              variant="outline"
              size="lg"
              className="w-full h-auto p-4 flex flex-col items-start"
            >
              <div className="flex items-center gap-2 mb-2">
                <User className="h-5 w-5 text-blue-600" />
                <span className="font-semibold">Login as Student</span>
              </div>
              <span className="text-sm text-muted-foreground">
                Access portal, book sessions, view claims
              </span>
            </Button>

            <Button 
              onClick={() => handleDemoLogin('THERAPIST')}
              variant="outline"
              size="lg"
              className="w-full h-auto p-4 flex flex-col items-start"
            >
              <div className="flex items-center gap-2 mb-2">
                <UserCheck className="h-5 w-5 text-green-600" />
                <span className="font-semibold">Login as Therapist</span>
              </div>
              <span className="text-sm text-muted-foreground">
                Manage schedule, view clients, write notes
              </span>
            </Button>

            <Button 
              onClick={() => handleDemoLogin('ADMIN')}
              variant="outline"
              size="lg"
              className="w-full h-auto p-4 flex flex-col items-start"
            >
              <div className="flex items-center gap-2 mb-2">
                <Shield className="h-5 w-5 text-purple-600" />
                <span className="font-semibold">Login as Admin</span>
              </div>
              <span className="text-sm text-muted-foreground">
                Full platform access, reports, user management
              </span>
            </Button>

            <div className="pt-4 border-t">
              <p className="text-xs text-muted-foreground text-center">
                In production, this would be replaced with secure email magic links or OAuth
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="text-center">
          <Button variant="ghost" asChild>
            <a href="/">← Back to Home</a>
          </Button>
        </div>
      </div>
    </div>
  )
}