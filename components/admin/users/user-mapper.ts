import type { UserWithRole } from "better-auth/plugins/admin"

import type { ManagedUser, UserRole } from "./types"

function toIsoString(value: Date | string | null | undefined): string | null {
  if (!value) return null

  const date = value instanceof Date ? value : new Date(value)
  return Number.isNaN(date.getTime()) ? null : date.toISOString()
}

export function toManagedUser(user: UserWithRole): ManagedUser {
  const role: UserRole = user.role === "admin" ? "admin" : "customer"

  return {
    id: user.id,
    name: user.name || "Unnamed user",
    email: user.email,
    image: user.image ?? null,
    role,
    banned: user.banned === true,
    banReason: user.banReason ?? null,
    banExpiresAt: toIsoString(user.banExpires),
    emailVerified: user.emailVerified ?? null,
    createdAt: toIsoString(user.createdAt) ?? new Date(0).toISOString(),
    updatedAt: toIsoString(user.updatedAt) ?? new Date(0).toISOString(),
  }
}
