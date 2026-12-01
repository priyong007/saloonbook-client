import { Ban, CircleCheck, ShieldCheck, UserRound } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

import type { UserRole } from "./types"

export function RoleBadge({ role }: { role: UserRole }) {
  const isAdmin = role === "admin"

  return (
    <Badge
      variant="outline"
      className={cn(
        "gap-1",
        isAdmin
          ? "border-violet-200 bg-violet-100 text-violet-700 hover:bg-violet-100"
          : "border-sky-200 bg-sky-100 text-sky-700 hover:bg-sky-100"
      )}
    >
      {isAdmin ? <ShieldCheck /> : <UserRound />}
      <span className="capitalize">{role}</span>
    </Badge>
  )
}

export function AccountStatusBadge({ banned }: { banned: boolean }) {
  return (
    <Badge
      variant="outline"
      className={cn(
        "gap-1",
        banned
          ? "border-red-200 bg-red-100 text-red-700 hover:bg-red-100"
          : "border-emerald-200 bg-emerald-100 text-emerald-700 hover:bg-emerald-100"
      )}
    >
      {banned ? <Ban /> : <CircleCheck />}
      {banned ? "Blocked" : "Active"}
    </Badge>
  )
}
