import { Ban, ShieldCheck, UserRound, Users } from "lucide-react"

import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"

import type { ManagedUser } from "./types"

interface UserStatsProps {
  users: ManagedUser[]
}

export function UserStats({ users }: UserStatsProps) {
  const stats = [
    {
      label: "Total users",
      value: users.length,
      icon: Users,
      iconClassName: "text-muted-foreground",
      valueClassName: "",
    },
    {
      label: "Customers",
      value: users.filter((user) => user.role === "customer").length,
      icon: UserRound,
      iconClassName: "text-sky-600",
      valueClassName: "text-sky-600",
    },
    {
      label: "Admins",
      value: users.filter((user) => user.role === "admin").length,
      icon: ShieldCheck,
      iconClassName: "text-violet-600",
      valueClassName: "text-violet-600",
    },
    {
      label: "Blocked",
      value: users.filter((user) => user.banned).length,
      icon: Ban,
      iconClassName: "text-red-600",
      valueClassName: "text-red-600",
    },
  ]

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon

        return (
          <Card key={stat.label}>
            <CardContent className="flex items-center justify-between p-5">
              <div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p
                  className={cn("mt-2 text-2xl font-bold", stat.valueClassName)}
                >
                  {stat.value}
                </p>
              </div>
              <Icon className={cn("size-8", stat.iconClassName)} />
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
