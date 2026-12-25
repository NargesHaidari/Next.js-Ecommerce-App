import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"
import bcrypt from "bcryptjs"

import { connectDB } from "@/lib/mongodb"
import { clientIp, tooMany } from "@/lib/limit"
import { loginSchema } from "@/lib/schemas"
import User from "@/models/User"

export const { handlers, auth, signIn, signOut } = NextAuth({
  session: { strategy: "jwt" },
  pages: { signIn: "/login" },
  providers: [
    Credentials({
      async authorize(credentials, req) {
        const parsed = loginSchema.safeParse(credentials)
        if (!parsed.success) return null

        const { email, password } = parsed.data

        if (await tooMany(`login:${clientIp(req)}:${email}`, 10, 600)) return null

        await connectDB()
        const user = await User.findOne({ email })
        if (!user) return null

        const match = await bcrypt.compare(password, user.password)
        if (!match) return null

        return { id: user.id, name: user.name, email: user.email }
      },
    }),
  ],
  callbacks: {
    session({ session, token }) {
      session.user.id = token.sub
      return session
    },
  },
})