import Link from "next/link"
import { redirect } from "next/navigation"
import {
  CalendarClock,
  CalendarCheck2,
  CheckCircle2,
  CircleX,
  ClipboardList,
  ArrowRight,
} from "lucide-react"

import { getMyAppointments } from "@/lib/api/appointment"
import { getSession } from "@/lib/core/server"

interface Appointment {
  _id: string
  appointmentStatus?: string
  status?: string
}

const getAppointmentStatus = (appointment: Appointment) =>
  (appointment.appointmentStatus || appointment.status || "pending").toLowerCase()

const OverviewPage = async () => {
  const session = await getSession()

  if (!session?.user?.id) {
    redirect("/sign-in")
  }

  let appointments: Appointment[] = []
  let hasError = false

  try {
    const data = await getMyAppointments(session.user.id)
    appointments = Array.isArray(data?.result) ? data.result : []
  } catch (error) {
    console.error("Failed to load customer overview:", error)
    hasError = true
  }

  const totalRequests = appointments.length
  const pending = appointments.filter(
    (appointment) => getAppointmentStatus(appointment) === "pending"
  ).length
  const confirmed = appointments.filter(
    (appointment) => getAppointmentStatus(appointment) === "confirmed"
  ).length
  const cancelled = appointments.filter(
    (appointment) => getAppointmentStatus(appointment) === "cancelled"
  ).length

  const stats = [
    {
      label: "Total Appointment Requests",
      value: totalRequests,
      description: "All appointment requests you have submitted",
      icon: ClipboardList,
      iconClass: "bg-[#693c4b]/10 text-[#693c4b]",
      valueClass: "text-[#392c2c]",
    },
    {
      label: "Pending Appointments",
      value: pending,
      description: "Waiting for admin confirmation",
      icon: CalendarClock,
      iconClass: "bg-amber-100 text-amber-700",
      valueClass: "text-amber-600",
    },
    {
      label: "Confirmed Appointments",
      value: confirmed,
      description: "Approved and ready to attend",
      icon: CheckCircle2,
      iconClass: "bg-emerald-100 text-emerald-700",
      valueClass: "text-emerald-600",
    },
    {
      label: "Cancelled Appointments",
      value: cancelled,
      description: "Requests that were cancelled",
      icon: CircleX,
      iconClass: "bg-red-100 text-red-700",
      valueClass: "text-red-600",
    },
  ]

  return (
    <div className="mx-auto w-full max-w-7xl">
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-amber-800 uppercase">
            Customer Dashboard
          </p>

          <h1 className="mt-2 font-serif text-3xl text-[#392c2c]">Overview</h1>

          <p className="mt-2 text-sm text-gray-500">
            A quick summary of your salon appointment requests.
          </p>
        </div>

        <Link
          href="/dashboard/customer/my-appointments"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#693c4b] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#512d39]"
        >
          <CalendarCheck2 size={16} />
          View My Appointments
          <ArrowRight size={16} />
        </Link>
      </div>

      {hasError && (
        <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          Appointment statistics could not be loaded. Please try again later.
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon

          return (
            <div
              key={stat.label}
              className="rounded-2xl border border-[#eadfd3] bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-gray-500">
                    {stat.label}
                  </p>

                  <h2 className={`mt-3 text-3xl font-semibold ${stat.valueClass}`}>
                    {stat.value}
                  </h2>
                </div>

                <div className={`rounded-xl p-3 ${stat.iconClass}`}>
                  <Icon size={22} aria-hidden="true" />
                </div>
              </div>

              <p className="mt-4 text-xs text-gray-400">{stat.description}</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default OverviewPage
