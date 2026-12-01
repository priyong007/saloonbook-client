"use client"

import { Eye } from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { TableCell, TableRow } from "@/components/ui/table"
import { cn } from "@/lib/utils"

import { BlockUserButton } from "./block-user-button"
import { RoleToggleButton } from "./role-toggle-button"
import type { ManagedUser, UserRole } from "./types"
import { formatDate, getInitials } from "./utils"
import { AccountStatusBadge, RoleBadge } from "./user-badges"

interface UserTableRowProps {
  user: ManagedUser
  onView: (userId: string) => void
  onRoleToggle: (userId: string, nextRole: UserRole) => void
  onBlockToggle: (userId: string, shouldBlock: boolean) => void
}

export function UserTableRow({
  user,
  onView,
  onRoleToggle,
  onBlockToggle,
}: UserTableRowProps) {
  return (
    <TableRow className={cn(user.banned && "bg-red-50/60")}>
      <TableCell>
        <div className="flex items-center gap-3">
          <Avatar size="sm">
            {user.image ? (
              <AvatarImage src={user.image} alt={user.name} />
            ) : null}
            <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
          </Avatar>

          <div className="max-w-56">
            <p className="truncate font-medium">{user.name}</p>
            <p className="truncate text-xs text-muted-foreground">
              {user.email}
            </p>
          </div>
        </div>
      </TableCell>

      <TableCell>
        <RoleBadge role={user.role} />
      </TableCell>

      <TableCell>
        <AccountStatusBadge banned={user.banned} />
      </TableCell>

      <TableCell className="text-muted-foreground">
        {formatDate(user.createdAt)}
      </TableCell>

      <TableCell className="text-right">
        <div className="flex items-center justify-end gap-2">
          <Button
            type="button"
            size="icon-sm"
            variant="ghost"
            title={`View details for ${user.name}`}
            aria-label={`View details for ${user.name}`}
            onClick={() => onView(user.id)}
          >
            <Eye />
          </Button>

          <RoleToggleButton
            user={user}
            role={user.role}
            onRoleToggle={onRoleToggle}
          />

          <BlockUserButton user={user} onBlockToggle={onBlockToggle} />
        </div>
      </TableCell>
    </TableRow>
  )
}
