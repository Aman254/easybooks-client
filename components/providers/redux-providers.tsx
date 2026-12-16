'use client'

import { useState, type ReactNode } from 'react'
import { Provider } from 'react-redux'

import { makeStore } from '@/store/store'

interface ReduxProviderProps {
  children: ReactNode
}

export function ReduxProvider({
  children,
}: ReduxProviderProps) {
  const [{ store, serverState }] = useState(() => {
    const store = makeStore()

    return {
      store,
      serverState: store.getState(),
    }
  })

  return (
    <Provider store={store} serverState={serverState}>
      {children}
    </Provider>
  )
}