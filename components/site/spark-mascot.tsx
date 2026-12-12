'use client'

import { useEffect, useRef } from 'react'

const MASCOT_SIZE = 44
const FOLLOW_SPEED = 0.07
const CURSOR_GAP = 26
const IDLE_THRESHOLD = 4
const STEP_MS = 320
const LEG_SWING: Keyframe[] = [{ transform: 'rotate(-24deg)' }, { transform: 'rotate(24deg)' }]

type Point = { x: number; y: number }

export function SparkMascot() {
  const rootRef = useRef<HTMLDivElement>(null)
  const facingRef = useRef<HTMLDivElement>(null)
  const frontLegRef = useRef<SVGGElement>(null)
  const backLegRef = useRef<SVGGElement>(null)

  useEffect(() => {
    const root = rootRef.current
    const facing = facingRef.current
    const frontLeg = frontLegRef.current
    const backLeg = backLegRef.current
    if (!root || !facing || !frontLeg || !backLeg) return

    const keepInViewport = (point: Point): Point => ({
      x: Math.min(Math.max(point.x, 0), window.innerWidth - MASCOT_SIZE),
      y: Math.min(Math.max(point.y, 0), window.innerHeight - MASCOT_SIZE),
    })

    let position = keepInViewport({
      x: window.innerWidth - MASCOT_SIZE - 32,
      y: window.innerHeight - MASCOT_SIZE - 32,
    })
    root.style.transform = `translate3d(${position.x}px, ${position.y}px, 0)`

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let pointer: Point = { ...position }
    let frame = 0
    let walking = false
    let facingLeft = false

    const stepOptions: KeyframeAnimationOptions = {
      duration: STEP_MS,
      iterations: Infinity,
      easing: 'ease-in-out',
    }
    const frontStep = frontLeg.animate(LEG_SWING, { ...stepOptions, direction: 'alternate' })
    const backStep = backLeg.animate(LEG_SWING, { ...stepOptions, direction: 'alternate-reverse' })
    const restLegs = () => {
      frontStep.pause()
      backStep.pause()
      frontStep.currentTime = STEP_MS / 2
      backStep.currentTime = STEP_MS / 2
    }
    restLegs()

    const setWalking = (isWalking: boolean) => {
      if (isWalking === walking) return
      walking = isWalking
      if (isWalking) {
        frontStep.play()
        backStep.play()
      } else {
        restLegs()
      }
    }

    const handlePointerMove = (event: PointerEvent) => {
      pointer = { x: event.clientX, y: event.clientY }
    }

    const tick = () => {
      const target = keepInViewport({ x: pointer.x + CURSOR_GAP, y: pointer.y + CURSOR_GAP })
      const dx = target.x - position.x
      const dy = target.y - position.y
      position = {
        x: position.x + dx * FOLLOW_SPEED,
        y: position.y + dy * FOLLOW_SPEED,
      }
      root.style.transform = `translate3d(${position.x}px, ${position.y}px, 0)`

      setWalking(Math.hypot(dx, dy) > IDLE_THRESHOLD)

      const isMovingLeft = dx < 0
      if (Math.abs(dx) > IDLE_THRESHOLD && isMovingLeft !== facingLeft) {
        facingLeft = isMovingLeft
        facing.style.transform = facingLeft ? 'scaleX(-1)' : 'scaleX(1)'
      }

      frame = requestAnimationFrame(tick)
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    frame = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', handlePointerMove)
      frontStep.cancel()
      backStep.cancel()
    }
  }, [])

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-40 will-change-transform"
    >
      <div
        ref={facingRef}
        className="will-change-transform"
        style={{ width: MASCOT_SIZE, height: MASCOT_SIZE }}
      >
        <svg viewBox="0 0 48 48" width={MASCOT_SIZE} height={MASCOT_SIZE} className="drop-shadow-sm">
          <g ref={backLegRef} style={{ transformOrigin: '18px 36px' }}>
            <rect x="16" y="34" width="4" height="10" rx="2" fill="#111111" />
            <ellipse cx="18" cy="45" rx="3.5" ry="2" fill="#111111" />
          </g>
          <g ref={frontLegRef} style={{ transformOrigin: '30px 36px' }}>
            <rect x="28" y="34" width="4" height="10" rx="2" fill="#111111" />
            <ellipse cx="30" cy="45" rx="3.5" ry="2" fill="#111111" />
          </g>
          <path
            d="M33 30 Q45 29 44 17 Q41 25 36 26 Z"
            fill="#FFD43B"
            stroke="#111111"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M15 15 L12 4 L20 10 L24 2 L28 10 L36 4 L33 15 Z"
            fill="#FFD43B"
            stroke="#111111"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <ellipse cx="24" cy="26" rx="16" ry="13" fill="#FFD43B" stroke="#111111" strokeWidth="2.5" />
          <circle cx="19" cy="24" r="2.4" fill="#111111" />
          <circle cx="29" cy="24" r="2.4" fill="#111111" />
          <circle cx="19.8" cy="23.2" r="0.8" fill="#FFFFFF" />
          <circle cx="29.8" cy="23.2" r="0.8" fill="#FFFFFF" />
          <path
            d="M21 30 Q24 32.5 27 30"
            fill="none"
            stroke="#111111"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  )
}
