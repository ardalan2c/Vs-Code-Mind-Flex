import { NextAuthConfig } from 'next-auth'
import { PrismaClient, Role } from '@prisma/client'
import { isDemo } from './env'

const prisma = new PrismaClient()

export const authConfig: NextAuthConfig = {
  pages: {
    signIn: '/login',
    error: '/login',
  },
  providers: [],
  session: {
    strategy: 'jwt',
  },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user
      const isOnDashboard = nextUrl.pathname.startsWith('/portal') || nextUrl.pathname.startsWith('/admin')
      
      if (isOnDashboard) {
        return isLoggedIn
      }
      
      return true
    },
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role
        token.id = user.id
      }
      return token
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.role = token.role as Role
        session.user.id = token.id as string
      }
      return session
    },
  },
}

// Demo authentication functions
export async function demoLogin(role: Role) {
  if (!isDemo()) {
    throw new Error('Demo login only available in demo mode')
  }

  // Find a user with the specified role
  const user = await prisma.user.findFirst({
    where: { role },
    include: {
      student: true,
      therapist: true,
    },
  })

  if (!user) {
    throw new Error(`No ${role} user found`)
  }

  return {
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
    profile: user.role === Role.STUDENT ? user.student : user.role === Role.THERAPIST ? user.therapist : null,
  }
}

export async function getCurrentUser() {
  // This would normally use next-auth's getServerSession
  // For demo purposes, we'll return a default user
  if (isDemo()) {
    return {
      id: 'demo-user',
      email: 'demo@mindflex.ca',
      name: 'Demo User',
      role: Role.STUDENT as Role,
    }
  }
  
  return null
}

declare module 'next-auth' {
  interface User {
    role: Role
  }
  
  interface Session {
    user: {
      id: string
      email: string
      name?: string
      role: Role
    }
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    role: Role
    id: string
  }
}
