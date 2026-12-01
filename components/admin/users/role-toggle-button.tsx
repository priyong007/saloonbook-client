"use client"

import { ShieldCheck, UserRound } from "lucide-react"

import { Button } from "@/components/ui/button"

import type { ManagedUser, UserRole } from "./types"

interface RoleToggleButtonProps {
  user: Pick<ManagedUser, "id" | "name">
  role: UserRole
  onRoleToggle?: (userId: string, nextRole: UserRole) => void
}

export function RoleToggleButton({
  user,
  role,
  onRoleToggle,
}: RoleToggleButtonProps) {
  const nextRole: UserRole = role === "admin" ? "customer" : "admin"
  const label = nextRole === "admin" ? "Make admin" : "Make customer"

  return (
    <Button
      type="button"
      size="sm"
      variant="outline"
      title={`${label}: ${user.name}`}
      aria-label={`${label}: ${user.name}`}
      onClick={() => onRoleToggle?.(user.id, nextRole)}
    >
      {nextRole === "admin" ? <ShieldCheck /> : <UserRound />}
      {label}
    </Button>
  )
}
