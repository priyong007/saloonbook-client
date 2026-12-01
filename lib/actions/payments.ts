const BASE_URL=process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000"

export const checkoutVerify = async (sessionId: string) => {
    const response = await fetch(`${BASE_URL}/payments/checkout-varify`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ sessionId }),
    })

    return response.json()
}


// checkout session

export const createCheckoutSession = async (
  appointmentId: string,
  token: string
) => {
  const response = await fetch(
    `${BASE_URL}/payments/create-checkout-session`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ appointmentId }),
    }
  )

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || "Payment failed")
  }

  return data
}
