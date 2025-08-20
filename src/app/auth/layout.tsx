import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Account - Recipe App',
  description: 'Login or create a new account for Recipe App',
}

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}