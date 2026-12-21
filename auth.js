import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"
import bcrypt from "bcryptjs"

import { prisma } from "@/lib/prisma"

export const { handlers, auth, signIn, signOut } = NextAuth({
  session: { strategy: "jwt" },
  pages: { signIn: "/login" },
  providers: [
    Credentials({
      async authorize(credentials) {
        const user = await prisma.user.findUnique({
          where: { email: String(credentials.email).toLowerCase() },
        })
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
