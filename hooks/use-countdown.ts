'use client'

import { useEffect, useState } from 'react'

export function useCountdown(
  startedAt: number,
  duration: number
) {
  const deadline = startedAt + duration * 1000

  const [now, setNow] = useState(startedAt)

  useEffect(() => {
    function tick() {
      setNow(Date.now())
    }

    tick()

    const intervalId = window.setInterval(tick, 1000)

    return () => {
      window.clearInterval(intervalId)
    }
  }, [deadline])

  return Math.max(
    0,
    Math.min(
      duration,
      Math.ceil((deadline - now) / 1000)
    )
  )
}