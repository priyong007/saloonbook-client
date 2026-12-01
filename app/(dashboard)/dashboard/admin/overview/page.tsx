import {
  CalendarCheck2,
  CalendarClock,
  CheckCircle2,
  CircleAlertIcon,
  ClipboardList,
  CreditCard,
  Scissors,
  UsersRound,
} from "lucide-react"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { getAdminAppointments } from "@/lib/api/appointment"
import { getServices } from "@/lib/api/services"
import { getCustomerCount } from "@/lib/api/user"

interface Appointment {
  _id: string
  appointmentStatus?: string
  status?: string
  paymentStatus?: string
}

interface Service {
  _id?: string
  id?: string | number
  status?: string
}

const getAppointmentStatus = (appointment: Appointment) =>
  (appointment.appointmentStatus || appointment.status || "pending").toLowerCase()

const isSuccessfulPayment = (appointment: Appointment) =>
  ["paid", "succeeded", "success", "successful"].includes(
    (appointment.paymentStatus || "").toLowerCase()
  )

const toArray = <T,>(value: unknown): T[] => (Array.isArray(value) ? (value as T[]) : [])

const AdminOverviewPage = async () => {
  const [customersResult, servicesResult, appointmentsResult] =
    await Promise.allSettled([
      getCustomerCount(),
      getServices(),
      getAdminAppointments(),
    ])

  if (customersResult.status === "rejected") {
    console.error("Failed to load customer count:", customersResult.reason)
  }
  if (servicesResult.status === "rejected") {
    console.error("Failed to load services:", servicesResult.reason)
  }
  if (appointmentsResult.status === "rejected") {
    console.error("Failed to load appointments:", appointmentsResult.reason)
  }

  const customers =
    customersResult.status === "fulfilled" ? customersResult.value : null

  const services =
    servicesResult.status === "fulfilled"
      ? toArray<Service>(servicesResult.value)
      : null

  const appointments =
    appointmentsResult.status === "fulfilled" &&
    appointmentsResult.value?.success
      ? toArray<Appointment>(appointmentsResult.value.result)
      : null

  const activeServices = services
    ? services.filter((service) => service.status?.toLowerCase() === "active").length
    : null

  const totalAppointments = appointments ? appointments.length : null
  const pendingAppointments = appointments
    ? appointments.filter((item) => getAppointmentStatus(item) === "pending").length
    : null
  const confirmedAppointments = appointments
    ? appointments.filter((item) => getAppointmentStatus(item) === "confirmed").length
    : null
  const successfulPayments = appointments
    ? appointments.filter(isSuccessfulPayment).length
    : null

  const hasDataError =
    customers === null ||
    activeServices === null ||
    totalAppointments === null ||
    pendingAppointments === null ||
    confirmedAppointments === null ||
    successfulPayments === null

  const stats = [
    {
      label: "Total Registered Customers",
      value: customers,
      description: "All registered customer accounts",
      icon: UsersRound,
      iconClass: "bg-[#693c4b]/10 text-[#693c4b]",
      valueClass: "text-[#392c2c]",
    },
    {
      label: "Total Active Services",
      value: activeServices,
      description: "Services currently available to book",
      icon: Scissors,
      iconClass: "bg-emerald-100 text-emerald-700",
      valueClass: "text-emerald-600",
    },
    {
      label: "Total Appointment Requests",
      value: totalAppointments,
      description: "All appointment requests submitted",
      icon: ClipboardList,
      iconClass: "bg-[#693c4b]/10 text-[#693c4b]",
      valueClass: "text-[#392c2c]",
    },
    {
      label: "Pending Appointments",
      value: pendingAppointments,
      description: "Waiting for admin confirmation",
      icon: CalendarClock,
      iconClass: "bg-amber-100 text-amber-700",
      valueClass: "text-amber-600",
    },
    {
      label: "Confirmed Appointments",
      value: confirmedAppointments,
      description: "Approved and ready to attend",
      icon: CheckCircle2,
      iconClass: "bg-emerald-100 text-emerald-700",
      valueClass: "text-emerald-600",
    },
    {
      label: "Total Successful Payments",
      value: successfulPayments,
      description: "Appointment payments marked as paid",
      icon: CreditCard,
      iconClass: "bg-sky-100 text-sky-700",
      valueClass: "text-sky-600",
    },
  ]

  return (
    <div className="mx-auto w-full max-w-7xl">
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-amber-800 uppercase">
            Admin Dashboard
          </p>

          <h1 className="mt-2 font-serif text-3xl text-[#392c2c]">Overview</h1>

          <p className="mt-2 text-sm text-gray-500">
            A quick summary of salon activity and bookings.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 rounded-full border border-[#eadfd3] bg-white px-4 py-2 text-sm text-gray-600">
          <CalendarCheck2 size={16} className="text-[#693c4b]" />
          Live dashboard
        </div>
      </div>

      {hasDataError && (
        <Alert variant="destructive" className="mb-5">
          <CircleAlertIcon />
          <AlertTitle>Some data could not be loaded</AlertTitle>
          <AlertDescription>
            Values marked with &ldquo;&mdash;&rdquo; are unavailable right now. Please try
            again later.
          </AlertDescription>
        </Alert>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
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
                    {stat.value ?? "—"}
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

export default AdminOverviewPage
