export type UserRole = "admin" | "customer"

/**
 * UI-only view model. Keeping this separate from the auth library type means
 * client components receive plain, serializable values (ISO date strings).
 */
export interface ManagedUser {
  id: string
  name: string
  email: string
  image?: string | null
  role: UserRole
  banned: boolean
  banReason?: string | null
  banExpiresAt?: string | null
  emailVerified?: boolean | null
  createdAt: string
  updatedAt: string
}

export type RoleFilter = "all" | UserRole
export type StatusFilter = "all" | "active" | "blocked"
