'use server'

import { headers } from "next/headers";
import { auth } from "../auth";


const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000"

export const getUsers = async () => {
    const users = await auth.api.listUsers({
    query: {
        
        sortBy: "name", // The field to sort by.
        sortDirection: "desc", // The direction to sort by.
    },
    // This endpoint requires session cookies.
    headers: await headers(),
});
return users;
// const res = await fetch(`${BASE_URL}/users`)
// const users = await res.json()
// return users
}

export const getCustomerCount = async () => {
    const result = await auth.api.listUsers({
        query: {
            filterField: "role",
            filterValue: "customer",
        },
        headers: await headers(),
    })

    return result.total
}

export const getUserPremiumById = async (userId: string) => {
    const response = await fetch(`${BASE_URL}/users/${userId}/premium`)
    return response.json()
}