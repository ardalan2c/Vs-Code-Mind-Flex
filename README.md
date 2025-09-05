# Mind Flex Therapy - Student Mental Health Platform

A comprehensive student-first therapy platform for the Toronto GTA with insurance navigation, 72-hour booking guarantee, and specialized features for student mental health.

## 🌟 Key Features

- **Coverage Coach™**: Personalized insurance coverage guidance and co-pay calculations
- **72-Hour Start Guarantee**: Guaranteed first session within 72 hours or alternative support
- **Night Owl Hours**: Sessions available until 11 PM for busy students
- **Campus Cohorts™**: Group sessions organized by school and shared experiences  
- **ClaimTrack™**: Automated insurance claim submission and status tracking
- **Telehealth Ready**: Secure video sessions with LiveKit integration
- **Student-Centric UX**: Crisis gate, pathway plans, study sprints, sleep tracking
- **RBAC**: Role-based access for students, therapists, and administrators

## 🚀 Quick Start

### Demo Mode (Recommended for Testing)

```bash
# 1. Install dependencies
npm install
# or
pnpm install

# 2. Set up database and seed with demo data
npm run db:push
npm run db:seed

# 3. Start development server
npm run dev
# or 
npm run demo

# 4. Open http://localhost:3000
```

The app will run in **demo mode** by default with:
- SQLite database with seeded data
- Mock payment processing
- Fake video tokens
- Console-only emails/SMS
- One-click demo logins for all user types

### Production Setup

1. **Environment Variables**: Copy `.env.example` to `.env` and configure:

```env
DEMO_MODE=false
DATABASE_URL="postgresql://user:pass@host:port/db"
AUTH_SECRET=your-secret-here
STRIPE_SECRET_KEY=sk_live_...
LIVEKIT_API_KEY=your-livekit-key
# ... see .env.example for all variables
```

2. **Database**: Switch to PostgreSQL for production
3. **Services**: Configure Stripe, LiveKit, Resend, Twilio as needed

## 📋 Tech Stack

- **Framework**: Next.js 15 (App Router) + TypeScript
- **Database**: Prisma + SQLite (demo) / PostgreSQL (production)
- **UI**: TailwindCSS + shadcn/ui + Framer Motion
- **Auth**: Next-Auth.js (demo login in dev mode)
- **Payments**: Stripe (test mode)
- **Video**: LiveKit (optional)
- **Email**: Resend (optional)
- **Analytics**: PostHog (proxied, optional)

## 🎯 User Roles & Access

### Student Portal (`/portal`)
- Book therapy sessions with coverage guidance
- View upcoming sessions and join video calls
- Track insurance claims and download receipts
- Access wellness tools (Pathway Plans, Study Sprints, Sleep Sync)
- Secure messaging with therapists
- Complete intake forms and assessments

### Therapist Portal (`/portal`)  
- Manage schedule and availability
- View client profiles and session history
- Write and lock clinical notes (DAP/SOAP)
- Process direct billing and claims
- Access client assessments and forms

### Admin Dashboard (`/admin`)
- Platform analytics and reporting
- User management and verification
- Claims processing and rejection rescue
- Financial reporting and insurer analysis
- System configuration and content management

## 🏗️ Project Structure

```
mindflex/
├── app/
│   ├── (public)/           # Public marketing pages
│   ├── (portal)/          # Protected student/therapist portal
│   ├── (admin)/           # Admin-only pages
│   ├── api/               # API routes
│   └── layout.tsx         # Root layout
├── components/
│   ├── ui/               # shadcn/ui components
│   ├── CoverageWizard.tsx
│   ├── TherapistCard.tsx
│   └── ...               # Feature components
├── lib/
│   ├── auth.ts           # Authentication logic
│   ├── rbac.ts           # Role-based access control
│   ├── demo.ts           # Demo mode helpers
│   └── utils.ts          # Utilities
├── prisma/
│   ├── schema.prisma     # Database schema
│   └── seed.ts           # Seed script
└── styles/
    └── globals.css       # Global styles
```

## 📊 Database Schema

Key models:
- **Users**: Base user model with role-based profiles
- **StudentProfile**: School, insurer, verification status
- **TherapistProfile**: Credentials, specialties, night owl availability
- **Appointments**: Bookings with status tracking
- **Claims**: Insurance claim lifecycle management
- **CoverageMap**: School/insurer/clinician coverage rules
- **GroupSessions**: Campus cohort group therapy sessions

## 🔌 API Endpoints

- `POST /api/coverage/check` - Coverage and co-pay lookup
- `POST /api/booking/availability` - Therapist availability search
- `POST /api/booking/create` - Create appointment with payment
- `POST /api/claims/submit` - Submit insurance claim
- `POST /api/video/token` - Generate video session token
- `POST /api/waitlist/join` - Join therapist waitlist

## 🎨 Design System

Built with accessibility in mind:
- AODA/WCAG 2.2 AA compliance
- High contrast mode support  
- Keyboard navigation
- Screen reader optimized
- Reduced motion support
- Crisis-safe color palette

## 🔒 Security & Privacy

- PHI data never logged or tracked
- Session recording disabled
- RBAC middleware protection
- Input validation with Zod
- SQL injection prevention via Prisma
- XSS protection with Next.js
- Secrets management via environment variables

## 🚀 Deployment

### Vercel (Recommended)

1. **Connect Repository**: Link your GitHub repo to Vercel

2. **Environment Variables**: Add all variables from `.env.example`

3. **Database**: 
   ```bash
   # For production, use Neon, PlanetScale, or other managed Postgres
   DATABASE_URL="postgresql://..."
   ```

4. **Build Settings**:
   - Build Command: `npm run build`
   - Install Command: `npm install`
   - Output Directory: `.next`

5. **Deploy**: Push to main branch, Vercel auto-deploys

### Manual Deployment

```bash
# Build for production
npm run build

# Start production server  
npm start
```

## 🧪 Demo Data

The seed script creates:
- 1 Admin user
- 2 Therapists (1 night owl specialist)
- 3 Students from different GTA schools
- Coverage maps for major insurers
- Sample appointments, claims, and group sessions
- 14 days of availability slots

## 📱 Mobile Support

Fully responsive design optimized for:
- Mobile booking flow
- Touch-friendly therapy session controls
- Offline capability for forms
- Push notifications (when configured)

## 🔧 Development Commands

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run db:push      # Push schema to database
npm run db:seed      # Seed database with demo data
npm run demo         # Start in demo mode
npm run lint         # Run linting
```

## 🌐 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 📞 Support

- **Crisis Support**: 988 (Mental Health Crisis Line)
- **Technical Issues**: Built with demo mode for testing
- **Documentation**: Comprehensive inline comments

## 📄 License

© 2024 Mind Flex Therapy Inc. All rights reserved.

---

**Built for Toronto GTA students** 🍁  
*Empowering student mental health with accessible, insurance-savvy therapy*