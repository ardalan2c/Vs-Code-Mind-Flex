import type { Metadata } from 'next'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Heart, AlertTriangle, Phone, Moon, CheckCircle, ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Student Mental Health Resources – Mind Flex Therapy',
  description: 'Practical, student‑friendly mental health guides: sleep checklist, 15‑minute activation, and grounding + breathing techniques.',
  openGraph: {
    title: 'Student Mental Health Resources – Mind Flex Therapy',
    description: 'Quick, practical guides for sleep, activation, and grounding.',
    type: 'website',
  },
}

export default function ResourcesPage() {
  return (
    <div className="min-h-screen bg-background">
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
          <Badge variant="secondary">Student Resources</Badge>
          <h1 className="text-4xl font-bold tracking-tight">Quick, Practical Tools You Can Use Today</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Three short guides to help you steady your mind, restart momentum, and improve tonight’s sleep.
          </p>
          <div className="flex items-center justify-center gap-3">
            <Button asChild size="lg" variant="outline">
              <Link href="/book">Check Coverage</Link>
            </Button>
            <Button asChild size="lg">
              <Link href="/therapists#ned-profile">Meet Ned</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Mini-Guides */}
      <section className="py-10">
        <div className="container grid gap-6 md:grid-cols-3">
          {/* Sleep Checklist */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Moon className="h-5 w-5 text-primary" /> Sleep Checklist (Tonight)
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground space-y-2">
              <ul className="list-disc pl-5 space-y-1">
                <li>Set a target lights‑out and wake‑up (aim 7–9h)</li>
                <li>Cut caffeine after 2pm; dim screens 1h before bed</li>
                <li>Park worries on paper; prep tomorrow’s first task</li>
                <li>Try 4‑7‑8 breathing for 2 minutes in bed</li>
              </ul>
            </CardContent>
          </Card>

          {/* 15‑Min Activation */}
          <Card>
            <CardHeader>
              <CardTitle>15‑Minute Activation</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground space-y-2">
              <ol className="list-decimal pl-5 space-y-1">
                <li>Pick one tiny task you’re avoiding</li>
                <li>Set a 15‑minute timer; remove distractions</li>
                <li>Start anywhere; perfection not required</li>
                <li>Stop at 15; optional round two after a stretch</li>
              </ol>
            </CardContent>
          </Card>

          {/* Grounding & Breathing */}
          <Card>
            <CardHeader>
              <CardTitle>Grounding + Breathing</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground space-y-2">
              <div>
                <div className="font-medium">5‑4‑3‑2‑1 Grounding</div>
                <p>5 things you see · 4 you feel · 3 you hear · 2 you smell · 1 you taste.</p>
              </div>
              <div>
                <div className="font-medium">Box Breathing</div>
                <p>Inhale 4 · hold 4 · exhale 4 · hold 4. Repeat 4 cycles.</p>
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

