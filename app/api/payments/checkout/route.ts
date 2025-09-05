import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { isDemo } from '@/lib/env'
import { fakePayment } from '@/lib/demo'
import { hasStripe } from '@/lib/env'

const checkoutSchema = z.object({
  appointmentId: z.string().optional(),
  groupId: z.string().optional(),
  amount: z.number(),
  currency: z.string().default('CAD'),
  returnUrl: z.string(),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { appointmentId, groupId, amount, currency, returnUrl } = checkoutSchema.parse(body)

    if (isDemo()) {
      // Return fake payment intent for demo
      const fakePaymentIntent = fakePayment()
      return NextResponse.json({
        paymentIntent: fakePaymentIntent,
        clientSecret: `${fakePaymentIntent.id}_secret_demo`,
        demo: true,
        message: 'Demo payment - will automatically succeed',
      })
    }

    if (hasStripe()) {
      // In production, create real Stripe PaymentIntent
      // const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!)
      // const paymentIntent = await stripe.paymentIntents.create({
      //   amount: amount * 100, // Convert to cents
      //   currency: currency.toLowerCase(),
      //   metadata: {
      //     ...(appointmentId && { appointmentId }),
      //     ...(groupId && { groupId }),
      //   },
      // })
      // 
      // return NextResponse.json({
      //   paymentIntent,
      //   clientSecret: paymentIntent.client_secret,
      // })
    }

    return NextResponse.json(
      { error: 'Payment processing not configured' },
      { status: 500 }
    )
  } catch (error) {
    console.error('Checkout error:', error)
    return NextResponse.json(
      { error: 'Failed to create checkout session' },
      { status: 500 }
    )
  }
}
