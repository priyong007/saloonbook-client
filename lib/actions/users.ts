
const BASE_URL=process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000"

export const updateUserRole = async (userId: string, role: "admin" | "customer") => {
    const response = await fetch (`${BASE_URL}/users/${userId}/role`, {
        method: "PATCH",
        headers: {
            'content-type': 'application/json'
        },
        body: JSON.stringify({role}),
    });
    return response.json()
}