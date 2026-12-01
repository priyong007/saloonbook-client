
"use client"

import { useMemo, useState } from "react"
import { Search } from "lucide-react"
import { toast } from "sonner"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import { Input } from "@/components/ui/input"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

import type {
  ManagedUser,
  RoleFilter,
  StatusFilter,
  UserRole,
} from "./types"

import { UserDetailsSheet } from "./user-details-sheet"
import { UserStats } from "./user-stats"
import { UserTableRow } from "./user-table-row"
import { updateUserRole } from "@/lib/actions/users"



interface UsersTableProps {
  users: ManagedUser[]
  total?: number
}

export function UsersTable({ users, total }: UsersTableProps) {
  const [query, setQuery] = useState("")
  const [roleFilter, setRoleFilter] = useState<RoleFilter>("all")
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all")

  // Store updated roles from API
  const [roleOverrides, setRoleOverrides] = useState<
    Record<string, UserRole>
  >({})

  // Store blocked status
  const [blockOverrides, setBlockOverrides] = useState<
    Record<string, boolean>
  >({})

  const [selectedUserId, setSelectedUserId] = useState<string | null>(null)
  const [isDetailsOpen, setIsDetailsOpen] = useState(false)

  // Merge original users with updated UI state
  const displayUsers = useMemo(
    () =>
      users.map((user) => ({
        ...user,
        role: roleOverrides[user.id] ?? user.role,
        banned: blockOverrides[user.id] ?? user.banned,
      })),
    [users, roleOverrides, blockOverrides]
  )

  // Search and filter users
  const filteredUsers = useMemo(() => {
    const search = query.trim().toLowerCase()

    return displayUsers.filter((user) => {
      const matchesSearch =
        !search ||
        user.name.toLowerCase().includes(search) ||
        user.email.toLowerCase().includes(search)

      const matchesRole =
        roleFilter === "all" || user.role === roleFilter

      const matchesStatus =
        statusFilter === "all" ||
        (statusFilter === "blocked" ? user.banned : !user.banned)

      return matchesSearch && matchesRole && matchesStatus
    })
  }, [displayUsers, query, roleFilter, statusFilter])

  // Selected user for details sheet
  const selectedUser =
    displayUsers.find((user) => user.id === selectedUserId) ?? null

  // Update user role using backend API
  async function handleRoleToggle(
    userId: string,
    nextRole: UserRole
  ) {
    try {
      const result = await updateUserRole(userId, nextRole)

      if (!result.success) {
        throw new Error(result.message || "Role update failed")
      }

      // Update UI only after successful API response
      setRoleOverrides((current) => ({
        ...current,
        [userId]: nextRole,
      }))

      toast.success("User role updated successfully!")
    } catch (error) {
      console.error("Role update error:", error)

      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to update user role"
      )
    }
  }

  // Block / Unblock user (UI only for now)
  function handleBlockToggle(userId: string, shouldBlock: boolean) {
    setBlockOverrides((current) => ({
      ...current,
      [userId]: shouldBlock,
    }))
  }

  // View user details
  function handleView(userId: string) {
    setSelectedUserId(userId)
    setIsDetailsOpen(true)
  }

  return (
    <div className="space-y-6">
      <UserStats users={displayUsers} />

      <Card>
        <CardHeader>
          <CardTitle>All users</CardTitle>

          <CardDescription>
            Review registered accounts, change roles, and manage access.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          {/* Search and Filters */}
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />

              <Input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search by name or email..."
                aria-label="Search users"
                className="h-9 pl-9"
              />
            </div>

            <select
              value={roleFilter}
              onChange={(event) =>
                setRoleFilter(event.target.value as RoleFilter)
              }
              aria-label="Filter by role"
              className="h-9 w-full rounded-lg border border-input bg-transparent px-2.5 text-sm sm:w-36"
            >
              <option value="all">All roles</option>
              <option value="customer">Customers</option>
              <option value="admin">Admins</option>
            </select>

            <select
              value={statusFilter}
              onChange={(event) =>
                setStatusFilter(event.target.value as StatusFilter)
              }
              aria-label="Filter by status"
              className="h-9 w-full rounded-lg border border-input bg-transparent px-2.5 text-sm sm:w-36"
            >
              <option value="all">All statuses</option>
              <option value="active">Active</option>
              <option value="blocked">Blocked</option>
            </select>
          </div>

          {/* Users Table */}
          <div className="w-full overflow-x-auto rounded-md border">
            <Table className="min-w-960px">
              <TableHeader>
                <TableRow>
                  <TableHead>User</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Joined</TableHead>
                  <TableHead className="text-right">
                    Actions
                  </TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {filteredUsers.length > 0 ? (
                  filteredUsers.map((user) => (
                    <UserTableRow
                      key={user.id}
                      user={user}
                      onView={handleView}
                      onRoleToggle={handleRoleToggle}
                      onBlockToggle={handleBlockToggle}
                    />
                  ))
                ) : (
                  <TableRow>
                    <TableCell
                      colSpan={5}
                      className="h-32 text-center text-muted-foreground"
                    >
                      No users match your filters.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>

          {/* Total Users */}
          <p className="text-sm text-muted-foreground">
            Showing {filteredUsers.length} of {displayUsers.length} users
            {total && total > displayUsers.length
              ? ` · ${total} registered in total`
              : ""}
          </p>
        </CardContent>
      </Card>

      {/* User Details Sheet */}
      <UserDetailsSheet
        user={selectedUser}
        open={isDetailsOpen}
        onOpenChange={setIsDetailsOpen}
        onRoleToggle={handleRoleToggle}
        onBlockToggle={handleBlockToggle}
      />
    </div>
  )
}

