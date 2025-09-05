'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { formatCurrency } from '@/lib/utils'
import { CheckCircle, ArrowRight, School, Shield, UserCheck } from 'lucide-react'

interface CoverageResult {
  coverage: {
    school: string
    insurer: string
    clinicianType: string
    annualCapCents: number
    typicalCopayCents: number
    directBillable: boolean
  }
  sessionFee: number
  estimatedCopay: number
  annualCapRemaining: number
  directBilling: boolean
  message: string
}

export function CoverageWizard() {
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [school, setSchool] = useState('')
  const [insurer, setInsurer] = useState('')
  const [clinicianType, setClinicianType] = useState('')
  const [result, setResult] = useState<CoverageResult | null>(null)

  const schools = [
    'University of Toronto',
    'Toronto Metropolitan University', 
    'York University',
    'Ryerson University',
    'OCAD University',
    'Centennial College'
  ]

  const insurers = [
    'Green Shield Canada',
    'Sun Life',
    'Canada Life',
    'Manulife',
    'Desjardins',
    'Blue Cross'
  ]

  const clinicianTypes = [
    'Psychologist',
    'Social Worker',
    'Psychotherapist',
    'Counselling Therapist'
  ]

  const handleCheckCoverage = async () => {
    setLoading(true)
    try {
      const response = await fetch('/api/coverage/check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ school, insurer, clinicianType }),
      })
      
      const data = await response.json()
      setResult(data)
      setStep(4)
    } catch (error) {
      console.error('Coverage check failed:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader className="text-center">
        <CardTitle className="flex items-center gap-2 justify-center">
          <Shield className="h-6 w-6 text-primary" />
          Coverage Coach™
        </CardTitle>
        <p className="text-muted-foreground">
          Get personalized coverage details and co-pay estimates
        </p>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Step 1: School Selection */}
        {step === 1 && (
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <School className="h-5 w-5 text-primary" />
              <h3 className="text-lg font-semibold">Select Your School</h3>
            </div>
            
            <Input
              placeholder="Start typing your school name..."
              value={school}
              onChange={(e) => setSchool(e.target.value)}
              className="w-full"
            />
            
            <div className="grid grid-cols-2 gap-2">
              {schools
                .filter(s => s.toLowerCase().includes(school.toLowerCase()))
                .map((schoolName) => (
                  <Button
                    key={schoolName}
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setSchool(schoolName)
                      setStep(2)
                    }}
                    className="text-left justify-start"
                  >
                    {schoolName}
                  </Button>
                ))}
            </div>
            
            {school && !schools.some(s => s.toLowerCase() === school.toLowerCase()) && (
              <Button 
                onClick={() => setStep(2)} 
                className="w-full"
                disabled={!school.trim()}
              >
                Continue with "{school}" <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            )}
          </div>
        )}

        {/* Step 2: Insurer Selection */}
        {step === 2 && (
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <span className="text-sm text-muted-foreground">School: {school}</span>
            </div>
            
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-primary" />
              <h3 className="text-lg font-semibold">Select Your Insurer</h3>
            </div>
            
            <Input
              placeholder="Start typing your insurance provider..."
              value={insurer}
              onChange={(e) => setInsurer(e.target.value)}
              className="w-full"
            />
            
            <div className="grid grid-cols-2 gap-2">
              {insurers
                .filter(i => i.toLowerCase().includes(insurer.toLowerCase()))
                .map((insurerName) => (
                  <Button
                    key={insurerName}
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setInsurer(insurerName)
                      setStep(3)
                    }}
                    className="text-left justify-start"
                  >
                    {insurerName}
                  </Button>
                ))}
            </div>
            
            {insurer && !insurers.some(i => i.toLowerCase() === insurer.toLowerCase()) && (
              <Button 
                onClick={() => setStep(3)} 
                className="w-full"
                disabled={!insurer.trim()}
              >
                Continue with "{insurer}" <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            )}
            
            <Button variant="outline" onClick={() => setStep(1)}>
              ← Back
            </Button>
          </div>
        )}

        {/* Step 3: Clinician Type */}
        {step === 3 && (
          <div className="space-y-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-600" />
                <span className="text-sm text-muted-foreground">School: {school}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-600" />
                <span className="text-sm text-muted-foreground">Insurer: {insurer}</span>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <UserCheck className="h-5 w-5 text-primary" />
              <h3 className="text-lg font-semibold">Preferred Clinician Type</h3>
            </div>
            
            <div className="grid grid-cols-1 gap-3">
              {clinicianTypes.map((type) => (
                <Button
                  key={type}
                  variant="outline"
                  onClick={() => {
                    setClinicianType(type)
                    handleCheckCoverage()
                  }}
                  className="text-left justify-start h-auto p-4"
                  disabled={loading}
                >
                  <div>
                    <div className="font-semibold">{type}</div>
                    <div className="text-sm text-muted-foreground">
                      {type === 'Psychologist' && 'Highest coverage, specialized training'}
                      {type === 'Social Worker' && 'Good coverage, holistic approach'}
                      {type === 'Psychotherapist' && 'Moderate coverage, therapy focus'}
                      {type === 'Counselling Therapist' && 'Variable coverage, counselling focus'}
                    </div>
                  </div>
                </Button>
              ))}
            </div>
            
            <Button variant="outline" onClick={() => setStep(2)}>
              ← Back
            </Button>
          </div>
        )}

        {/* Step 4: Results */}
        {step === 4 && result && (
          <div className="space-y-6">
            <div className="text-center">
              <CheckCircle className="h-12 w-12 text-green-600 mx-auto mb-2" />
              <h3 className="text-xl font-semibold text-green-700">Coverage Found!</h3>
              <p className="text-sm text-muted-foreground">{result.message}</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card>
                <CardContent className="p-4">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary">
                      {formatCurrency(result.estimatedCopay)}
                    </div>
                    <div className="text-sm text-muted-foreground">Your Co-pay</div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-4">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600">
                      {formatCurrency(result.annualCapRemaining)}
                    </div>
                    <div className="text-sm text-muted-foreground">Remaining This Year</div>
                  </div>
                </CardContent>
              </Card>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span>Session Fee</span>
                <span className="font-semibold">{formatCurrency(result.sessionFee)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Insurance Coverage</span>
                <span className="font-semibold text-green-600">
                  {formatCurrency(result.sessionFee - result.estimatedCopay)}
                </span>
              </div>
              <div className="flex items-center justify-between border-t pt-2">
                <span className="font-semibold">You Pay</span>
                <span className="font-bold text-primary">{formatCurrency(result.estimatedCopay)}</span>
              </div>
            </div>
            
            <div className="flex items-center justify-center gap-2">
              {result.directBilling ? (
                <>
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <Badge variant="secondary">Direct Billing Available</Badge>
                </>
              ) : (
                <Badge variant="outline">Reimbursement Required</Badge>
              )}
            </div>
            
            <Button 
              className="w-full" 
              size="lg"
              onClick={() => window.location.href = '/book'}
            >
              Book Your First Session
            </Button>
            
            <Button 
              variant="outline" 
              onClick={() => {
                setStep(1)
                setResult(null)
                setSchool('')
                setInsurer('')
                setClinicianType('')
              }}
              className="w-full"
            >
              Check Different Coverage
            </Button>
          </div>
        )}
        
        {loading && (
          <div className="text-center py-8">
            <div className="animate-spin h-8 w-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-2"></div>
            <p>Checking your coverage...</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}