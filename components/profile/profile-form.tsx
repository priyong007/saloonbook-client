"use client"

import * as React from "react"
import {
  CameraIcon,
  CircleAlertIcon,
  CircleCheckIcon,
  Loader2Icon,
  MailIcon,
  PhoneIcon,
  UserRoundIcon,
} from "lucide-react"
import { toast } from "sonner"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { authClient, useSession } from "@/lib/auth-client"

const MAX_IMAGE_SIZE = 5 * 1024 * 1024

type ProfileUser = {
  id: string
  name?: string | null
  email?: string | null
  image?: string | null
  phoneNumber?: string | null
}

type Feedback = {
  type: "success" | "error"
  message: string
}

function getInitials(name?: string | null) {
  if (!name) return "U"
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return "U"
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
}

function readFileAsDataUrl(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = () => reject(reader.error ?? new Error("Could not read the image file."))
    reader.readAsDataURL(file)
  })
}

function isValidImageUrl(value: string) {
  try {
    const url = new URL(value)
    return url.protocol === "http:" || url.protocol === "https:"
  } catch {
    return false
  }
}

export function ProfilePageContent({ dashboardLabel }: { dashboardLabel: string }) {
  const { data: session, isPending, refetch } = useSession()
  const user = session?.user as ProfileUser | undefined

  if (isPending) {
    return (
      <div className="mx-auto w-full max-w-3xl">
        <div className="mb-6">
          <p className="text-xs font-semibold tracking-[0.2em] text-amber-800 uppercase">{dashboardLabel}</p>
          <h1 className="mt-2 font-serif text-3xl text-[#392c2c]">My Profile</h1>
          <p className="mt-2 text-sm text-gray-500">Manage your personal information.</p>
        </div>
        <Card className="border-[#eadfd3] bg-white">
          <CardContent className="flex items-center justify-center py-16 text-sm text-muted-foreground">
            <Loader2Icon className="mr-2 size-4 animate-spin" />
            Loading profile...
          </CardContent>
        </Card>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="mx-auto w-full max-w-3xl">
        <div className="mb-6">
          <p className="text-xs font-semibold tracking-[0.2em] text-amber-800 uppercase">{dashboardLabel}</p>
          <h1 className="mt-2 font-serif text-3xl text-[#392c2c]">My Profile</h1>
        </div>
        <Alert variant="destructive">
          <CircleAlertIcon />
          <AlertTitle>Profile unavailable</AlertTitle>
          <AlertDescription>We couldn&apos;t load your profile. Please refresh and try again.</AlertDescription>
        </Alert>
      </div>
    )
  }

  return <ProfileForm key={user.id} user={user} refetch={refetch} dashboardLabel={dashboardLabel} />
}

function ProfileForm({
  user,
  refetch,
  dashboardLabel,
}: {
  user: ProfileUser
  refetch: () => Promise<unknown> | unknown
  dashboardLabel: string
}) {
  const [name, setName] = React.useState(user.name ?? "")
  const [phoneNumber, setPhoneNumber] = React.useState(user.phoneNumber ?? "")
  const [imageValue, setImageValue] = React.useState(user.image ?? "")
  const [imageFile, setImageFile] = React.useState<File | null>(null)
  const [filePreview, setFilePreview] = React.useState<string | null>(null)
  const [isSaving, setIsSaving] = React.useState(false)
  const [feedback, setFeedback] = React.useState<Feedback | null>(null)
  const [errors, setErrors] = React.useState<Record<string, string>>({})
  const fileInputRef = React.useRef<HTMLInputElement | null>(null)

  React.useEffect(() => {
    return () => {
      if (filePreview) URL.revokeObjectURL(filePreview)
    }
  }, [filePreview])

  const previewSrc = filePreview || imageValue.trim() || null

  function clearError(key: string) {
    setErrors((prev) => {
      if (!prev[key]) return prev
      const next = { ...prev }
      delete next[key]
      return next
    })
  }

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0] ?? null
    if (!file) return

    if (!file.type.startsWith("image/")) {
      setErrors((prev) => ({ ...prev, image: "Please choose an image file." }))
      event.target.value = ""
      return
    }
    if (file.size > MAX_IMAGE_SIZE) {
      setErrors((prev) => ({ ...prev, image: "The image must be 5 MB or smaller." }))
      event.target.value = ""
      return
    }

    if (filePreview) URL.revokeObjectURL(filePreview)
    setImageFile(file)
    setFilePreview(URL.createObjectURL(file))
    clearError("image")
    setFeedback(null)
  }

  function handleImageUrlChange(value: string) {
    setImageValue(value)
    if (imageFile) {
      setImageFile(null)
      if (filePreview) URL.revokeObjectURL(filePreview)
      setFilePreview(null)
      if (fileInputRef.current) fileInputRef.current.value = ""
    }
    clearError("image")
    setFeedback(null)
  }

  function resetForm() {
    setName(user.name ?? "")
    setPhoneNumber(user.phoneNumber ?? "")
    setImageValue(user.image ?? "")
    setImageFile(null)
    if (filePreview) URL.revokeObjectURL(filePreview)
    setFilePreview(null)
    if (fileInputRef.current) fileInputRef.current.value = ""
    setErrors({})
    setFeedback(null)
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (isSaving) return

    setFeedback(null)
    const nextErrors: Record<string, string> = {}
    const trimmedName = name.trim()
    const trimmedPhone = phoneNumber.trim()
    const trimmedImage = imageValue.trim()

    if (!trimmedName) nextErrors.name = "Please enter your name."
    if (trimmedImage && !imageFile && !isValidImageUrl(trimmedImage)) {
      nextErrors.image = "Enter a valid image URL."
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    setIsSaving(true)
    try {
      let image: string | null | undefined
      if (imageFile) {
        image = await readFileAsDataUrl(imageFile)
      } else if (trimmedImage) {
        image = trimmedImage
      } else {
        image = null
      }

      const { error } = await authClient.updateUser({
        name: trimmedName,
        image,
        phoneNumber: trimmedPhone || null,
      } as Parameters<typeof authClient.updateUser>[0])

      if (error) {
        const message = error.message || "Could not update your profile. Please try again."
        setFeedback({ type: "error", message })
        toast.error(message)
        return
      }

      await refetch()
      setImageFile(null)
      if (filePreview) URL.revokeObjectURL(filePreview)
      setFilePreview(null)
      if (fileInputRef.current) fileInputRef.current.value = ""
      setFeedback({ type: "success", message: "Your profile has been updated." })
      toast.success("Profile updated successfully.")
    } catch (error) {
      const message = error instanceof Error ? error.message : "Something went wrong. Please try again."
      setFeedback({ type: "error", message })
      toast.error(message)
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div className="mx-auto w-full max-w-3xl">
      <div className="mb-6">
        <p className="text-xs font-semibold tracking-[0.2em] text-amber-800 uppercase">{dashboardLabel}</p>
        <h1 className="mt-2 font-serif text-3xl text-[#392c2c]">My Profile</h1>
        <p className="mt-2 text-sm text-gray-500">Update your name, photo, and phone number.</p>
      </div>

      <Card className="border-[#eadfd3] bg-white shadow-sm">
        <CardHeader className="border-b border-[#eadfd3]/70">
          <CardTitle className="text-[#392c2c]">Personal Information</CardTitle>
          <CardDescription>Keep your account details up to date.</CardDescription>
        </CardHeader>

        <CardContent className="pt-6">
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            {feedback && (
              <Alert
                variant={feedback.type === "error" ? "destructive" : "default"}
                className={feedback.type === "success" ? "border-emerald-600/30 text-emerald-700" : undefined}
              >
                {feedback.type === "success" ? <CircleCheckIcon /> : <CircleAlertIcon />}
                <AlertTitle>{feedback.type === "success" ? "Profile updated" : "Update failed"}</AlertTitle>
                <AlertDescription className="text-current opacity-90">{feedback.message}</AlertDescription>
              </Alert>
            )}

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <Avatar size="lg" className="size-20 ring-2 ring-[#eadfd3]">
                {previewSrc ? <AvatarImage src={previewSrc} alt={name || "Profile image"} /> : null}
                <AvatarFallback className="bg-[#693c4b]/10 text-[#693c4b] text-lg">
                  {getInitials(name || user.name)}
                </AvatarFallback>
              </Avatar>

              <div className="flex flex-col gap-2">
                <p className="text-sm font-medium text-[#392c2c]">Profile photo</p>
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    ref={fileInputRef}
                    id="profile-image-upload"
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleFileChange}
                    disabled={isSaving}
                  />
                  <Button
                    type="button"
                    variant="outline"
                    className="border-[#eadfd3] text-[#392c2c] hover:bg-[#693c4b]/5"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isSaving}
                  >
                    <CameraIcon data-icon="inline-start" />
                    Change photo
                  </Button>
                  {(previewSrc || imageFile) && (
                    <Button
                      type="button"
                      variant="ghost"
                      className="text-muted-foreground hover:text-destructive"
                      onClick={() => {
                        setImageFile(null)
                        setImageValue("")
                        if (filePreview) URL.revokeObjectURL(filePreview)
                        setFilePreview(null)
                        if (fileInputRef.current) fileInputRef.current.value = ""
                        clearError("image")
                      }}
                      disabled={isSaving}
                    >
                      Remove
                    </Button>
                  )}
                </div>
                <p className="text-xs text-muted-foreground">PNG, JPG or WebP, up to 5 MB.</p>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="flex flex-col gap-2 sm:col-span-2">
                <Label htmlFor="profile-name">Full name</Label>
                <div className="relative">
                  <UserRoundIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="profile-name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value)
                      clearError("name")
                      setFeedback(null)
                    }}
                    placeholder="Your full name"
                    className="pl-9"
                    autoComplete="name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "profile-name-error" : undefined}
                    disabled={isSaving}
                  />
                </div>
                {errors.name && (
                  <p id="profile-name-error" className="text-xs text-destructive">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="profile-email">Email</Label>
                <div className="relative">
                  <MailIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="profile-email"
                    value={user.email ?? ""}
                    readOnly
                    disabled
                    className="bg-muted/30 pl-9"
                    autoComplete="email"
                  />
                </div>
                <p className="text-xs text-muted-foreground">Email cannot be changed here.</p>
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="profile-phone">Phone number</Label>
                <div className="relative">
                  <PhoneIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="profile-phone"
                    value={phoneNumber}
                    onChange={(e) => {
                      setPhoneNumber(e.target.value)
                      clearError("phoneNumber")
                      setFeedback(null)
                    }}
                    placeholder="e.g. +1 555 000 0000"
                    className="pl-9"
                    autoComplete="tel"
                    inputMode="tel"
                    aria-invalid={Boolean(errors.phoneNumber)}
                    aria-describedby={errors.phoneNumber ? "profile-phone-error" : undefined}
                    disabled={isSaving}
                  />
                </div>
                {errors.phoneNumber && (
                  <p id="profile-phone-error" className="text-xs text-destructive">
                    {errors.phoneNumber}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-2 sm:col-span-2">
                <Label htmlFor="profile-image-url">Image URL</Label>
                <Input
                  id="profile-image-url"
                  type="url"
                  inputMode="url"
                  value={imageFile ? "" : imageValue}
                  onChange={(e) => handleImageUrlChange(e.target.value)}
                  placeholder="https://example.com/photo.jpg"
                  aria-invalid={Boolean(errors.image)}
                  aria-describedby={errors.image ? "profile-image-error" : "profile-image-help"}
                  disabled={isSaving}
                />
                <p id="profile-image-help" className="text-xs text-muted-foreground">
                  {imageFile ? "Uploaded file selected. Clear it to use an image URL instead." : "Paste an image URL, or use Change photo to upload."}
                </p>
                {errors.image && (
                  <p id="profile-image-error" className="text-xs text-destructive">
                    {errors.image}
                  </p>
                )}
              </div>
            </div>

            <div className="flex flex-col-reverse gap-3 border-t border-[#eadfd3]/70 pt-5 sm:flex-row sm:justify-end">
              <Button
                type="button"
                variant="outline"
                className="border-[#eadfd3] text-[#392c2c] hover:bg-[#693c4b]/5"
                onClick={resetForm}
                disabled={isSaving}
              >
                Reset
              </Button>
              <Button type="submit" className="bg-[#693c4b] text-white hover:bg-[#512d39]" disabled={isSaving}>
                {isSaving ? (
                  <>
                    <Loader2Icon className="animate-spin" data-icon="inline-start" />
                    Saving...
                  </>
                ) : (
                  "Save changes"
                )}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
