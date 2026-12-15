'use client'

import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from 'react'

interface RegistrationContextValue {
  password: string | null
  setPassword: (password: string) => void
  clearPassword: () => void
}

const RegistrationContext =
  createContext<RegistrationContextValue | null>(null)

export function RegistrationProvider({
  children,
}: {
  children: ReactNode
}) {
  const [password, setPassword] = useState<string | null>(null)

  function clearPassword() {
    setPassword(null)
  }

  return (
    <RegistrationContext.Provider
      value={{
        password,
        setPassword,
        clearPassword,
      }}
    >
      {children}
    </RegistrationContext.Provider>
  )
}

export function useRegistration() {
  const context = useContext(RegistrationContext)

  if (!context) {
    throw new Error(
      'useRegistration must be used within RegistrationProvider'
    )
  }

  return context
}