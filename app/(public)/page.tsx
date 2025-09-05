import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { CoverageWizard } from '@/components/CoverageWizard'
import { 
  Heart, 
  Shield, 
  Clock, 
  Moon, 
  Users, 
  CheckCircle,
  ArrowRight,
  AlertTriangle,
  Phone
} from 'lucide-react'
import Link from 'next/link'

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Crisis Banner */}
      <div className="crisis-banner p-4">
        <div className="container flex items-center justify-between">
          <div className="flex items-center gap-3">
            <AlertTriangle className="h-5 w-5" />
            <span className="font-semibold">Crisis Support Available 24/7</span>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-1">
              <Phone className="h-4 w-4" />
              <span>988 - Mental Health Crisis Line</span>
            </div>
            <Button size="sm" variant="destructive" asChild>
              <Link href="/resources">Get Help Now</Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold">Mind Flex Therapy</span>
          </div>
          
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-sm font-medium hover:text-primary transition-colors">
              Home
            </Link>
            <Link href="/therapists" className="text-sm font-medium hover:text-primary transition-colors">
              Therapists
            </Link>
            <Link href="/groups" className="text-sm font-medium hover:text-primary transition-colors">
              Groups
            </Link>
            <Link href="/resources" className="text-sm font-medium hover:text-primary transition-colors">
              Resources
            </Link>
            <Link href="/fees" className="text-sm font-medium hover:text-primary transition-colors">
              Fees
            </Link>
            <Link href="/portal" className="text-sm font-medium hover:text-primary transition-colors">
              Portal
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <Button size="sm" asChild>
              <Link href="/book">Book Now</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
        <div className="container text-center space-y-8">
          <div className="space-y-4">
            <Badge className="mb-4" variant="secondary">
              Toronto GTA Student Mental Health Platform
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
              Therapy That Fits Your
              <span className="text-primary"> Student Life</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Navigate insurance, book sessions within 72 hours, and access care that understands 
              the unique pressures of student life in the GTA.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" asChild>
              <Link href="/book">
                Start with Coverage Check
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="/therapists">Browse Therapists</Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-12">
            <div className="flex flex-col items-center gap-2">
              <Shield className="h-8 w-8 text-primary" />
              <h3 className="font-semibold">Insurance Navigation</h3>
              <p className="text-sm text-muted-foreground text-center">
                Know your coverage before you book
              </p>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Clock className="h-8 w-8 text-primary" />
              <h3 className="font-semibold">72-Hour Guarantee</h3>
              <p className="text-sm text-muted-foreground text-center">
                Start therapy within 3 days, guaranteed
              </p>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Moon className="h-8 w-8 text-primary" />
              <h3 className="font-semibold">Night Owl Hours</h3>
              <p className="text-sm text-muted-foreground text-center">
                Sessions available until 11 PM
              </p>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Users className="h-8 w-8 text-primary" />
              <h3 className="font-semibold">Campus Groups</h3>
              <p className="text-sm text-muted-foreground text-center">
                Connect with other students
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Coverage Wizard Section */}
      <section id="students-coverage" className="py-20">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">
              Stop Guessing About Your Coverage
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Our Coverage Coach™ gives you exact co-pay amounts and coverage details 
              before you book, so there are no surprises.
            </p>
          </div>
          
          <CoverageWizard />
        </div>
      </section>

      {/* Night Owl Section */}
      <section className="py-20 bg-indigo-950 text-indigo-100">
        <div className="container">
          <div className="flex items-center justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Moon className="h-8 w-8" />
                <h2 className="text-3xl font-bold">Night Owl Hours Available</h2>
              </div>
              <p className="text-xl text-indigo-200 max-w-2xl">
                Late-night anxiety keeping you up? Busy schedule during the day? 
                Some of our therapists offer sessions until 11 PM.
              </p>
              <div className="flex items-center gap-4">
                <Badge variant="secondary" className="text-indigo-900">
                  Sessions until 11 PM
                </Badge>
                <Badge variant="secondary" className="text-indigo-900">
                  Evening & Weekend slots
                </Badge>
              </div>
            </div>
            <div className="hidden lg:block">
              <div className="text-6xl opacity-20">🌙</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-12">
            Everything You Need for Student Mental Health
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  72-Hour Start Guarantee
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  We guarantee you'll have your first session within 72 hours of booking, 
                  or we'll help you find alternative resources immediately.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-blue-600" />
                  ClaimTrack™ & Receipts
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Submit insurance claims directly through our platform and track their progress. 
                  Get insurer-perfect receipts automatically.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-purple-600" />
                  Campus Cohorts™
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Join group sessions with other students from your campus. 
                  Share experiences and build community while working on similar challenges.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container text-center space-y-8">
          <h2 className="text-3xl font-bold">Ready to Get Started?</h2>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            Join thousands of GTA students who've found the mental health support they need.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/book">Check Your Coverage & Book</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/resources">Browse Resources</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Heart className="h-6 w-6 text-primary" />
                <span className="text-lg font-bold">Mind Flex Therapy</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Student-first mental health platform for the Toronto GTA.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/book">Individual Therapy</Link></li>
                <li><Link href="/groups">Group Sessions</Link></li>
                <li><Link href="/resources">Crisis Support</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/resources">Resources</Link></li>
                <li><Link href="/fees">Pricing & Coverage</Link></li>
                <li><Link href="/privacy">Privacy Policy</Link></li>
                <li><Link href="/terms">Terms of Service</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Crisis Support</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>988 - Mental Health Crisis Line</li>
                <li>911 - Emergency Services</li>
                <li>416-408-4357 - Distress Centre</li>
              </ul>
            </div>
          </div>
          
          <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
            © 2024 Mind Flex Therapy Inc. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}
