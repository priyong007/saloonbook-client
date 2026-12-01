"use client"

import type { ReactNode } from "react"

import { CopyButton } from "@/components/copy-button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"

import { BlockUserButton } from "./block-user-button"
import { RoleToggleButton } from "./role-toggle-button"
import type { ManagedUser, UserRole } from "./types"
import { formatDate, getInitials } from "./utils"
import { AccountStatusBadge, RoleBadge } from "./user-badges"

interface UserDetailsSheetProps {
  user: ManagedUser | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onRoleToggle?: (userId: string, nextRole: UserRole) => void
  onBlockToggle?: (userId: string, shouldBlock: boolean) => void
}

function DetailItem({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="space-y-1">
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className="text-sm font-medium">{value}</dd>
    </div>
  )
}

export function UserDetailsSheet({
  user,
  open,
  onOpenChange,
  onRoleToggle,
  onBlockToggle,
}: UserDetailsSheetProps) {
  if (!user) return null

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full overflow-y-auto sm:max-w-md">
        <SheetHeader>
          <div className="flex items-center gap-3 pr-8">
            <Avatar size="lg">
              {user.image ? (
                <AvatarImage src={user.image} alt={user.name} />
              ) : null}
              <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
            </Avatar>

            <div className="min-w-0">
              <SheetTitle className="truncate">{user.name}</SheetTitle>
              <SheetDescription className="truncate">
                {user.email}
              </SheetDescription>
            </div>
          </div>
        </SheetHeader>

        <div className="space-y-4 px-4">
          <dl className="grid grid-cols-2 gap-4 rounded-lg border p-4">
            <DetailItem label="Role" value={<RoleBadge role={user.role} />} />
            <DetailItem
              label="Account status"
              value={<AccountStatusBadge banned={user.banned} />}
            />
            <DetailItem
              label="Email status"
              value={user.emailVerified ? "Verified" : "Not verified"}
            />
            <DetailItem label="Joined" value={formatDate(user.createdAt)} />
            <DetailItem
              label="Last updated"
              value={formatDate(user.updatedAt)}
            />
            <DetailItem
              label="Ban expires"
              value={formatDate(user.banExpiresAt)}
            />
          </dl>

          <div className="space-y-2">
            <p className="text-xs font-medium text-muted-foreground">User ID</p>
            <div className="flex items-center gap-2">
              <code className="min-w-0 flex-1 truncate rounded-md bg-muted px-2 py-1.5 text-xs">
                {user.id}
              </code>
              <CopyButton value={user.id} label="Copy user ID" />
            </div>
          </div>

          {user.banned ? (
            <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-200">
              <p className="font-medium">This user is blocked.</p>
              <p className="mt-1 text-muted-foreground">
                Reason: {user.banReason || "No reason provided"}
              </p>
              <p className="mt-1 text-muted-foreground">
                Blocked users cannot access protected platform features.
              </p>
            </div>
          ) : null}
        </div>

        <SheetFooter className="flex-row flex-wrap">
          <RoleToggleButton
            user={user}
            role={user.role}
            onRoleToggle={onRoleToggle}
          />
          <BlockUserButton user={user} onBlockToggle={onBlockToggle} />
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
