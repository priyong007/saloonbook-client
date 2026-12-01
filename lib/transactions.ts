import "server-only"

import type { ObjectId } from "mongodb"
import type Stripe from "stripe"

import { db } from "@/lib/db"

type PaymentDocument = {
  _id: ObjectId
  sessionId?: string
  session_id?: string
  status?: string
  payment_status?: string
  paymentStatus?: string
  customer_email?: string
  customerEmail?: string
  userId?: string
  appointmentId?: string | ObjectId
  payment_date?: string | Date
  paymentDate?: string | Date
  payment_intent?: string
  paymentIntent?: string
}

type AppointmentDocument = {
  _id: ObjectId
  userName?: string
  userEmail?: string
  serviceName?: string
  category?: string
  appointmentDate?: string
  price?: number
}

type UserDocument = {
  _id: ObjectId
  name?: string
  email?: string
}

export type Transaction = {
  id: string
  customerName: string
  customerEmail: string
  serviceName: string | null
  serviceCategory: string | null
  appointmentDate: string | null
  amount: number | null
  amountSource: "stripe" | "appointment" | null
  currency: string | null
  sessionId: string | null
  paymentStatus: string
  transactionDate: string | null
}

export type TransactionsResult = {
  transactions: Transaction[]
  stripeAvailable: boolean
}

function toIsoString(value: string | Date | null | undefined): string | null {
  if (!value) return null

  const date = value instanceof Date ? value : new Date(value)
  return Number.isNaN(date.getTime()) ? null : date.toISOString()
}

async function getStripeSessions() {
  const sessions = new Map<string, Stripe.Checkout.Session>()

  if (!process.env.STRIPE_SECRET_KEY) {
    return sessions
  }

  try {
    const { stripe } = await import("@/lib/stripe")

    let startingAfter: string | undefined

    for (let page = 0; page < 10; page += 1) {
      const result = await stripe.checkout.sessions.list({
        limit: 100,
        ...(startingAfter ? { starting_after: startingAfter } : {}),
      })

      for (const session of result.data) {
        sessions.set(session.id, session)
      }

      if (!result.has_more || result.data.length === 0) break

      startingAfter = result.data[result.data.length - 1].id
    }
  } catch (error) {
    console.error("Failed to load Stripe checkout sessions:", error)
  }

  return sessions
}

export async function getTransactions(): Promise<TransactionsResult> {
  const [payments, appointments, users, stripeSessions] = await Promise.all([
    db.collection<PaymentDocument>("payments").find({}).toArray(),
    db.collection<AppointmentDocument>("appointments").find({}).toArray(),
    db.collection<UserDocument>("user").find({}).toArray(),
    getStripeSessions(),
  ])

  const appointmentById = new Map(
    appointments.map((appointment) => [appointment._id.toString(), appointment])
  )
  const userById = new Map(users.map((user) => [user._id.toString(), user]))

  const transactions = payments.map((payment) => {
    const sessionId = payment.sessionId ?? payment.session_id ?? null
    const stripeSession = sessionId ? stripeSessions.get(sessionId) : undefined

    const rawAppointmentId =
      payment.appointmentId ?? stripeSession?.metadata?.appointmentId
    const appointmentId = rawAppointmentId ? String(rawAppointmentId) : null
    const appointment = appointmentId
      ? appointmentById.get(appointmentId)
      : undefined

    const user = payment.userId ? userById.get(payment.userId) : undefined

    const stripeAmount =
      typeof stripeSession?.amount_total === "number"
        ? stripeSession.amount_total / 100
        : null
    const appointmentAmount =
      typeof appointment?.price === "number" ? appointment.price : null

    const amount = stripeAmount ?? appointmentAmount
    const amountSource =
      stripeAmount !== null
        ? "stripe"
        : appointmentAmount !== null
          ? "appointment"
          : null

    const currency =
      stripeAmount !== null
        ? (stripeSession?.currency?.toUpperCase() ?? null)
        : appointmentAmount !== null
          ? "BDT"
          : null

    const paymentStatus = (
      payment.payment_status ??
      payment.paymentStatus ??
      stripeSession?.payment_status ??
      payment.status ??
      "unknown"
    ).toLowerCase()

    return {
      id: payment._id.toString(),
      customerName:
        appointment?.userName ||
        user?.name ||
        stripeSession?.customer_details?.name ||
        "Unknown customer",
      customerEmail:
        appointment?.userEmail ||
        payment.customer_email ||
        payment.customerEmail ||
        user?.email ||
        stripeSession?.customer_details?.email ||
        "—",
      serviceName: appointment?.serviceName ?? null,
      serviceCategory: appointment?.category ?? null,
      appointmentDate: appointment?.appointmentDate ?? null,
      amount,
      amountSource,
      currency,
      sessionId,
      paymentStatus,
      transactionDate:
        toIsoString(payment.payment_date ?? payment.paymentDate) ??
        (stripeSession?.created
          ? new Date(stripeSession.created * 1000).toISOString()
          : null),
    } satisfies Transaction
  })

  transactions.sort((a, b) => {
    const aTime = a.transactionDate ? new Date(a.transactionDate).getTime() : 0
    const bTime = b.transactionDate ? new Date(b.transactionDate).getTime() : 0
    return bTime - aTime
  })

  return {
    transactions,
    stripeAvailable: stripeSessions.size > 0,
  }
}
