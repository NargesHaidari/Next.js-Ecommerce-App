import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"
import bcrypt from "bcryptjs"

import { connectDB } from "@/lib/mongodb"
import User from "@/models/User"

export const { handlers, auth, signIn, signOut } = NextAuth({
  session: { strategy: "jwt" },
  pages: { signIn: "/login" },
  providers: [
    Credentials({
      async authorize(credentials) {
        await connectDB()
        const user = await User.findOne({ email: String(credentials.email).toLowerCase() })
        if (!user) return null

        const match = await bcrypt.compare(String(credentials.password), user.password)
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
