import { ShieldAlert } from "lucide-react"

import { toManagedUser } from "@/components/admin/users/user-mapper"
import { UsersTable } from "@/components/admin/users/users-table"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { getUsers } from "@/lib/api/user"
import { requireAdminPage } from "@/lib/require-admin"

const AdminUsersPage = async () => {
  await requireAdminPage()

  const { users, total } = await getUsers()
  const managedUsers = users.map(toManagedUser)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Manage Users</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          View all registered accounts and control who can access the platform.
        </p>
      </div>

      <Alert>
        <ShieldAlert />
        <AlertTitle>Access control</AlertTitle>
        <AlertDescription>
          Blocked users cannot access protected platform features. Unblock a
          user to restore their access.
        </AlertDescription>
      </Alert>

      <UsersTable users={managedUsers} total={total} />
    </div>
  )
}

export default AdminUsersPage
