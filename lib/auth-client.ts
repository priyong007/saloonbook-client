import { createAuthClient } from "better-auth/react"
// import { inferAdditionalFields } from "better-auth/client/plugins"
import { adminClient } from "better-auth/client/plugins"
export const authClient = createAuthClient({
  baseURL: process.env.BETTER_AUTH_URL,
  plugins: [
    // inferAdditionalFields({
    //   user: {
    //     role: {
    //       type: ["customer", "admin"],
    //       required: false,
    //       input: true,
    //     },
    //   },
    // }),
    adminClient() 
  ],
})

export const { signIn, signUp, useSession } = authClient;








// alternavtive

// import { createAuthClient } from "better-auth/react"
// import { adminClient } from "better-auth/client/plugins"

// export const authClient = createAuthClient({
//   baseURL: process.env.BETTER_AUTH_URL,
//   plugins: [adminClient()],
// })

// export const { signIn, signUp, useSession } = authClient