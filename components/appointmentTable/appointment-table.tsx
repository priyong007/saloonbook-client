"use client"

import { useState } from "react"
import { toast } from "sonner"
interface Appointment {
  _id: string;
  userId?: string;
  userName?: string;
  userEmail?: string;
  serviceId?: string;
  serviceName: string;
  serviceImage?: string;
  image?: string;
  category?: string;
  price: number;
  duration?: number;
  appointmentDate: string;
  appointmentTime: string;
  appointmentStatus?: string;
  status?: string;
  paymentStatus?: string;
  createdAt: string;
}

interface Props {
  appointments: Appointment[];
}

export default function AppointmentTable({
  appointments,
}: Props) {

  const [approvingId, setApprovingId] = useState<string | null>(null)

  const handleApprove = async (appointmentId: string) => {
  try {
    setApprovingId(appointmentId)

    const response = await fetch(
      `http://localhost:5000/appointments/${appointmentId}/approve`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
      }
    )

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || "Failed to approve appointment")
    }

    toast.success("Appointment approved successfully!")

    window.location.reload()

  } catch (error) {
    toast.error(
      error instanceof Error
        ? error.message
        : "Something went wrong"
    )
  } finally {
    setApprovingId(null)
  }
}

  return  (
    <div className="overflow-x-auto rounded-lg border">
      <table className="w-full min-w-900px text-sm">
        <thead className="bg-muted">
          <tr>
            <th className="p-4 text-left">Customer</th>
            <th className="p-4 text-left">Service</th>
            <th className="p-4 text-left">Date</th>
            <th className="p-4 text-left">Time</th>
            <th className="p-4 text-left">Price</th>
            <th className="p-4 text-left">Payment</th>
            <th className="p-4 text-left">Status</th>
            <th className="p-4 text-left">Action</th>
          </tr>
        </thead>

        <tbody>
          {appointments.map((appointment) => (
            <tr
              key={appointment._id}
              className="border-t hover:bg-muted/30"
            >
              {/* Customer */}
              <td className="p-4">
                <p className="font-medium">
                  {appointment.userName || "N/A"}
                </p>
                <p className="text-muted-foreground">
                  {appointment.userEmail || "N/A"}
                </p>
              </td>

              {/* Service */}
              <td className="p-4">
                {appointment.serviceName}
              </td>

              {/* Date */}
              <td className="p-4 whitespace-nowrap">
                {appointment.appointmentDate}
              </td>

              {/* Time */}
              <td className="p-4 whitespace-nowrap">
                {appointment.appointmentTime}
              </td>

              {/* Price */}
              <td className="p-4 font-medium whitespace-nowrap">
                ৳{appointment.price}
              </td>

              {/* Payment */}
              <td className="p-4">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium ${
                    appointment.paymentStatus === "paid"
                      ? "bg-green-100 text-green-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {appointment.paymentStatus || "unpaid"}
                </span>
              </td>

              {/* Appointment Status */}
              <td className="p-4">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium ${
                    appointment.status === "confirmed"
                      ? "bg-green-100 text-green-700"
                      : appointment.status === "cancelled"
                      ? "bg-red-100 text-red-700"
                      : appointment.status === "completed"
                      ? "bg-blue-100 text-blue-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {appointment.status || "pending"}
                </span>
              </td>

              {/* Action */}
<td className="p-4">
  {(appointment.appointmentStatus ?? appointment.status ?? "pending") === "pending" && (
    <button
      type="button"
      onClick={() => handleApprove(appointment._id)}
      disabled={approvingId === appointment._id}
      className="rounded-lg bg-green-600 px-3 py-2 text-xs font-medium text-white hover:bg-green-700 disabled:opacity-50"
    >
      {approvingId === appointment._id
        ? "Approving..."
        : "Approve"}
    </button>
  )}

  {(appointment.appointmentStatus ?? appointment.status) === "confirmed" && (
    <span className="text-xs font-medium text-green-600">
      Approved
    </span>
  )}
</td>
            </tr>
          ))}

          {/* Empty State */}
          {appointments.length === 0 && (
            <tr>
              <td
                colSpan={7}
                className="p-8 text-center text-muted-foreground"
              >
                No appointments found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
