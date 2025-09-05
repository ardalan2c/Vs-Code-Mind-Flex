import type { Metadata } from 'next'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Users, Calendar, Clock, Heart, MapPin, CheckCircle, ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Student Therapy Groups – Mind Flex Therapy',
  description: 'Campus Cohorts™: student-friendly group therapy with practical skills and community. Join our featured 6‑week “Defeat Depression” course.',
  openGraph: {
    title: 'Student Therapy Groups – Mind Flex Therapy',
    description: 'Campus Cohorts™: group therapy for GTA students with practical skills and community.',
    type: 'website',
  },
}

export default function GroupsPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="h-6 w-6 text-primary" />
            <span className="text-lg font-bold">Mind Flex Therapy</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-sm font-medium hover:text-primary transition-colors">Home</Link>
            <Link href="/therapists" className="text-sm font-medium hover:text-primary transition-colors">Therapists</Link>
            <Link href="/groups" className="text-sm font-medium hover:text-primary transition-colors">Groups</Link>
            <Link href="/resources" className="text-sm font-medium hover:text-primary transition-colors">Resources</Link>
            <Link href="/fees" className="text-sm font-medium hover:text-primary transition-colors">Fees</Link>
            <Link href="/portal" className="text-sm font-medium hover:text-primary transition-colors">Portal</Link>
          </nav>
          <div className="flex items-center gap-3">
            <Button size="sm" asChild>
              <Link href="/book">Book Now</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="py-16 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
        <div className="container text-center space-y-4">
          <Badge variant="secondary">Campus Cohorts™</Badge>
          <h1 className="text-4xl font-bold tracking-tight">Group Therapy for GTA Students</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Learn evidence‑based skills with peers who get it. Small groups, student‑friendly scheduling, and a safe, supportive vibe.
          </p>
          <div className="flex items-center justify-center gap-3">
            <Button asChild size="lg">
              <Link href="/book?group=defeat-depression">See Availability</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/book">Check Coverage</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Group: Defeat Depression */}
      <section className="py-10">
        <div className="container">
          <Card className="overflow-hidden">
            <CardHeader className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="space-y-1">
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-primary" />
                  Defeat Depression — 6‑Week Student Course
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                  CBT‑based skills for low mood, motivation and academic stress
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="secondary">Beginner‑friendly</Badge>
                <Badge variant="secondary">Max 10 students</Badge>
                <Badge variant="secondary">Direct billing eligible</Badge>
              </div>
            </CardHeader>
            <CardContent className="grid md:grid-cols-3 gap-6">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="h-4 w-4" />
                  <span>Next Start: Mon, Oct 7</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="h-4 w-4" />
                  <span>6 weekly sessions · 75 minutes</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <MapPin className="h-4 w-4" />
                  <span>Virtual · GTA students</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-green-700">
                  <CheckCircle className="h-4 w-4" />
                  <span>Students accepted · Insurance receipts provided</span>
                </div>
                <div className="pt-2 flex gap-2">
                  <Button asChild>
                    <Link href="/book?group=defeat-depression">Reserve a Spot</Link>
                  </Button>
                  <Button asChild variant="outline">
                    <Link href="/book">Check Coverage</Link>
                  </Button>
                </div>
              </div>
              <div className="md:col-span-2">
                <div className="grid sm:grid-cols-2 gap-3">
                  <div className="p-3 rounded-lg border">
                    <div className="font-medium mb-1">What you’ll learn</div>
                    <ul className="text-sm text-muted-foreground list-disc pl-5 space-y-1">
                      <li>CBT tools for negative thoughts</li>
                      <li>Activation for low motivation</li>
                      <li>Sleep & study rhythm resets</li>
                      <li>Planning and exam stress skills</li>
                    </ul>
                  </div>
                  <div className="p-3 rounded-lg border">
                    <div className="font-medium mb-1">Who it’s for</div>
                    <ul className="text-sm text-muted-foreground list-disc pl-5 space-y-1">
                      <li>Undergrad/grad students feeling low or stuck</li>
                      <li>New to therapy or returning to skills</li>
                      <li>Looking for community + structure</li>
                    </ul>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Backlinks */}
      <section className="py-10">
        <div className="container">
          <div className="flex flex-wrap items-center justify-center gap-3 text-sm">
            <Button asChild variant="outline" size="sm">
              <Link href="/book">Check coverage</Link>
            </Button>
            <Button asChild variant="outline" size="sm">
              <Link href="/therapists#ned-profile">Meet Ned</Link>
            </Button>
            <Button asChild variant="outline" size="sm">
              <Link href="/fees">View Fees</Link>
            </Button>
            <Button asChild size="sm">
              <Link href="/book">
                Book Now
                <ArrowRight className="h-4 w-4 ml-1" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}

