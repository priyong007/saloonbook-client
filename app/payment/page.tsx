
import { getSession } from "@/lib/core/server"

import { redirect, notFound } from "next/navigation"
import PaymentClient from "./payment-client"
import { getMyAppointments } from "@/lib/api/appointment"

interface PaymentPageProps {
  searchParams: Promise<{
    appointmentId?: string
  }>
}

export default async function PaymentPage({
  searchParams,
}: PaymentPageProps) {
  // 1. Get appointment ID from URL
  const { appointmentId } = await searchParams

  if (!appointmentId) {
    notFound()
  }

  // 2. Get logged-in user session
  const session = await getSession()

  if (!session) {
    redirect("/sign-in")
  }

  // 3. Fetch real appointments from backend
  const data = await getMyAppointments(session.user.id)

  if (!data?.success || !Array.isArray(data.result)) {
    throw new Error("Failed to fetch appointments")
  }

  // 4. Find the selected appointment
  const appointment = data.result.find(
    (item: any) => item._id.toString() === appointmentId
  )

  if (!appointment) {
    notFound()
  }

  // 5. Check appointment status
  if (
    appointment.appointmentStatus !== "confirmed" ||
    appointment.paymentStatus !== "unpaid"
  ) {
    redirect("/dashboard/appointment")
  }

  // 6. Send real data to client component
  return (
    <PaymentClient
      appointment={appointment}
      customerName={session.user.name ?? "Customer"}
    />
  )
}

