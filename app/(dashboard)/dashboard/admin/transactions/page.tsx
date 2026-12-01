import {
  CircleAlertIcon,
  CreditCard,
  ReceiptText,
  ShieldCheck,
  UsersRound,
} from "lucide-react"

import { CopyButton } from "@/components/copy-button"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { getTransactions, type Transaction } from "@/lib/transactions"
import { requireAdminPage } from "@/lib/require-admin"

const SUCCESSFUL_STATUSES = ["paid", "succeeded", "success", "successful"]

function formatAmount(amount: number | null) {
  if (amount === null) return "—"

  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount)
}

function formatDateOnly(value: string | null) {
  if (!value) return "—"

  const dateOnly = /^(\d{4})-(\d{2})-(\d{2})/.exec(value)
  const date = dateOnly
    ? new Date(Number(dateOnly[1]), Number(dateOnly[2]) - 1, Number(dateOnly[3]))
    : new Date(value)

  if (Number.isNaN(date.getTime())) return value

  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
  }).format(date)
}

function formatDateTime(value: string | null) {
  if (!value) return "—"

  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value

  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date)
}

function shortenSessionId(sessionId: string | null) {
  if (!sessionId) return "—"
  if (sessionId.length <= 22) return sessionId

  return `${sessionId.slice(0, 12)}…${sessionId.slice(-6)}`
}

function getStatusClasses(status: string) {
  if (SUCCESSFUL_STATUSES.includes(status)) {
    return "bg-emerald-100 text-emerald-700"
  }

  if (["unpaid", "open", "pending", "processing"].includes(status)) {
    return "bg-amber-100 text-amber-700"
  }

  if (["failed", "canceled", "cancelled", "expired"].includes(status)) {
    return "bg-red-100 text-red-700"
  }

  return "bg-gray-100 text-gray-600"
}

function getRevenueSummary(transactions: Transaction[]) {
  const totals = new Map<string, number>()

  for (const transaction of transactions) {
    if (
      !SUCCESSFUL_STATUSES.includes(transaction.paymentStatus) ||
      transaction.amount === null ||
      !transaction.currency
    ) {
      continue
    }

    totals.set(
      transaction.currency,
      (totals.get(transaction.currency) ?? 0) + transaction.amount
    )
  }

  if (totals.size === 0) return "—"
  if (totals.size > 1) return "Multiple currencies"

  const [currency, total] = [...totals.entries()][0]
  return `${formatAmount(total)} ${currency}`
}

const TransactionsPage = async () => {
  await requireAdminPage()

  let transactions: Transaction[] = []
  let stripeAvailable = false
  let hasError = false

  try {
    const result = await getTransactions()
    transactions = result.transactions
    stripeAvailable = result.stripeAvailable
  } catch (error) {
    console.error("Failed to load transactions:", error)
    hasError = true
  }

  const successfulPayments = transactions.filter((transaction) =>
    SUCCESSFUL_STATUSES.includes(transaction.paymentStatus)
  ).length
  const hasEstimatedAmounts = transactions.some(
    (transaction) => transaction.amountSource === "appointment"
  )

  const stats = [
    {
      label: "Total Transactions",
      value: transactions.length.toString(),
      icon: ReceiptText,
      iconClass: "bg-[#693c4b]/10 text-[#693c4b]",
    },
    {
      label: "Successful Payments",
      value: successfulPayments.toString(),
      icon: ShieldCheck,
      iconClass: "bg-emerald-100 text-emerald-700",
    },
    {
      label: "Total Revenue",
      value: getRevenueSummary(transactions),
      icon: CreditCard,
      iconClass: "bg-sky-100 text-sky-700",
    },
  ]

  return (
    <div className="mx-auto w-full max-w-7xl">
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-amber-800 uppercase">
            Admin Dashboard
          </p>

          <h1 className="mt-2 font-serif text-3xl text-[#392c2c]">
            Transactions
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Monitor customer payments and Stripe checkout records.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 rounded-full border border-[#eadfd3] bg-white px-4 py-2 text-sm text-gray-600">
          <UsersRound size={16} className="text-[#693c4b]" />
          {transactions.length} payment record
          {transactions.length === 1 ? "" : "s"}
        </div>
      </div>

      {hasError && (
        <Alert variant="destructive" className="mb-5">
          <CircleAlertIcon />
          <AlertTitle>Transactions could not be loaded</AlertTitle>
          <AlertDescription>
            Payment records are unavailable right now. Please try again later.
          </AlertDescription>
        </Alert>
      )}

      {!hasError && (!stripeAvailable || hasEstimatedAmounts) && (
        <Alert className="mb-5 border-amber-200 bg-amber-50 text-amber-800">
          <CircleAlertIcon />
          <AlertTitle>Some Stripe details are unavailable</AlertTitle>
          <AlertDescription className="text-amber-700">
            Payments marked with &ldquo;est.&rdquo; use the linked appointment
            price because the Stripe checkout session could not be loaded.
          </AlertDescription>
        </Alert>
      )}

      <div className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon

          return (
            <div
              key={stat.label}
              className="rounded-2xl border border-[#eadfd3] bg-white p-5 shadow-sm"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-gray-500">
                    {stat.label}
                  </p>

                  <h2 className="mt-3 text-2xl font-semibold text-[#392c2c]">
                    {stat.value}
                  </h2>
                </div>

                <div className={`rounded-xl p-3 ${stat.iconClass}`}>
                  <Icon size={22} aria-hidden="true" />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Payment Transactions</CardTitle>

          <CardDescription>
            Every verified Stripe checkout linked to a customer appointment.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <div className="w-full overflow-x-auto rounded-md border">
            <Table className="min-w-262">
              <TableHeader>
                <TableRow>
                  <TableHead>Customer Information</TableHead>
                  <TableHead>Related Service</TableHead>
                  <TableHead>Appointment Date</TableHead>
                  <TableHead>Payment Amount</TableHead>
                  <TableHead>Currency</TableHead>
                  <TableHead>Checkout Session</TableHead>
                  <TableHead>Payment Status</TableHead>
                  <TableHead>Transaction Date</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {transactions.length > 0 ? (
                  transactions.map((transaction) => (
                    <TableRow key={transaction.id}>
                      <TableCell>
                        <div className="min-w-45">
                          <p className="font-medium">
                            {transaction.customerName}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {transaction.customerEmail}
                          </p>
                        </div>
                      </TableCell>

                      <TableCell>
                        {transaction.serviceName ? (
                          <div>
                            <p className="font-medium">
                              {transaction.serviceName}
                            </p>
                            {transaction.serviceCategory && (
                              <p className="text-xs text-muted-foreground">
                                {transaction.serviceCategory}
                              </p>
                            )}
                          </div>
                        ) : (
                          <span className="text-muted-foreground">—</span>
                        )}
                      </TableCell>

                      <TableCell className="whitespace-nowrap">
                        {formatDateOnly(transaction.appointmentDate)}
                      </TableCell>

                      <TableCell className="whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <span className="font-medium">
                            {formatAmount(transaction.amount)}
                          </span>

                          {transaction.amountSource === "appointment" && (
                            <span
                              className="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-medium text-amber-700"
                              title="Estimated from the linked appointment price"
                            >
                              est.
                            </span>
                          )}
                        </div>
                      </TableCell>

                      <TableCell className="font-medium">
                        {transaction.currency ?? "—"}
                      </TableCell>

                      <TableCell>
                        {transaction.sessionId ? (
                          <div className="flex items-center gap-2">
                            <code
                              className="rounded bg-gray-100 px-2 py-1 font-mono text-xs text-gray-700"
                              title={transaction.sessionId}
                            >
                              {shortenSessionId(transaction.sessionId)}
                            </code>

                            <CopyButton
                              value={transaction.sessionId}
                              label="Copy checkout session ID"
                            />
                          </div>
                        ) : (
                          <span className="text-muted-foreground">—</span>
                        )}
                      </TableCell>

                      <TableCell>
                        <span
                          className={`inline-flex rounded-full px-3 py-1 text-xs font-medium capitalize ${getStatusClasses(
                            transaction.paymentStatus
                          )}`}
                        >
                          {transaction.paymentStatus.replaceAll("_", " ")}
                        </span>
                      </TableCell>

                      <TableCell className="whitespace-nowrap">
                        {formatDateTime(transaction.transactionDate)}
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell
                      colSpan={8}
                      className="py-12 text-center text-muted-foreground"
                    >
                      {hasError
                        ? "Payment records could not be loaded."
                        : "No transactions found. Completed payments will appear here."}
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default TransactionsPage
