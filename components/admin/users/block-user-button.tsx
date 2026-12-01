"use client"

import { useState } from "react"
import { Ban, CircleCheck } from "lucide-react"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"

import type { ManagedUser } from "./types"

interface BlockUserButtonProps {
  user: Pick<ManagedUser, "id" | "name" | "banned">
  onBlockToggle?: (userId: string, shouldBlock: boolean) => void
}

export function BlockUserButton({ user, onBlockToggle }: BlockUserButtonProps) {
  const [isConfirmOpen, setIsConfirmOpen] = useState(false)

  if (user.banned) {
    return (
      <Button
        type="button"
        size="sm"
        variant="outline"
        title={`Unblock ${user.name}`}
        onClick={() => onBlockToggle?.(user.id, false)}
      >
        <CircleCheck />
        Unblock
      </Button>
    )
  }

  return (
    <AlertDialog open={isConfirmOpen} onOpenChange={setIsConfirmOpen}>
      <AlertDialogTrigger
        render={<Button type="button" size="sm" variant="destructive" />}
        title={`Block ${user.name}`}
      >
        <Ban />
        Block
      </AlertDialogTrigger>

      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Block this user?</AlertDialogTitle>
          <AlertDialogDescription>
            {user.name} will lose access to protected platform features until
            they are unblocked.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction
            type="button"
            onClick={() => {
              onBlockToggle?.(user.id, true)
              setIsConfirmOpen(false)
            }}
          >
            Block user
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
