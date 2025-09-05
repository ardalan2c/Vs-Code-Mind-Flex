import { Role } from '@prisma/client'
import { redirect } from 'next/navigation'

export function hasRole(userRole: Role, requiredRole: Role | Role[]): boolean {
  const required = Array.isArray(requiredRole) ? requiredRole : [requiredRole]
  return required.includes(userRole)
}

export function requireRole(userRole: Role | undefined, requiredRole: Role | Role[]) {
  if (!userRole) {
    redirect('/login')
  }

  if (!hasRole(userRole, requiredRole)) {
    redirect('/unauthorized')
  }
}

export function canAccessPortal(userRole: Role | undefined): boolean {
  if (!userRole) return false
  return hasRole(userRole, [Role.STUDENT, Role.THERAPIST])
}

export function canAccessAdmin(userRole: Role | undefined): boolean {
  if (!userRole) return false
  return hasRole(userRole, [Role.ADMIN, Role.THERAPIST])
}

export function canManageUsers(userRole: Role | undefined): boolean {
  if (!userRole) return false
  return hasRole(userRole, Role.ADMIN)
}

export function canViewAllClients(userRole: Role | undefined): boolean {
  if (!userRole) return false
  return hasRole(userRole, [Role.ADMIN, Role.THERAPIST])
}

export function canCreateAppointments(userRole: Role | undefined): boolean {
  if (!userRole) return false
  return hasRole(userRole, [Role.STUDENT, Role.ADMIN])
}

export function canManageAppointments(userRole: Role | undefined): boolean {
  if (!userRole) return false
  return hasRole(userRole, [Role.THERAPIST, Role.ADMIN])
}

export function canViewReports(userRole: Role | undefined): boolean {
  if (!userRole) return false
  return hasRole(userRole, Role.ADMIN)
}

export function canSubmitClaims(userRole: Role | undefined): boolean {
  if (!userRole) return false
  return hasRole(userRole, [Role.STUDENT, Role.THERAPIST, Role.ADMIN])
}

export function canProcessClaims(userRole: Role | undefined): boolean {
  if (!userRole) return false
  return hasRole(userRole, Role.ADMIN)
}

export function getRoleDisplayName(role: Role): string {
  switch (role) {
    case Role.STUDENT:
      return 'Student'
    case Role.THERAPIST:
      return 'Therapist'
    case Role.ADMIN:
      return 'Administrator'
    default:
      return 'User'
  }
}

export function getDefaultRoute(role: Role): string {
  switch (role) {
    case Role.STUDENT:
      return '/portal'
    case Role.THERAPIST:
      return '/portal'
    case Role.ADMIN:
      return '/admin'
    default:
      return '/'
  }
}