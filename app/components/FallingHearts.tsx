"use client"

import { useState } from "react"

type Heart = {
  id: number
  size: number
  left: number
  duration: number
  delay: number
  opacity: number
}

export default function FallingHearts() {
  const [hearts] = useState<Heart[]>(() =>
    Array.from({ length: 15 }, (_, i) => ({
      id: i,
      size: 10 + Math.random() * 20,
      left: Math.random() * 100,
      duration: 10 + Math.random() * 10,
      delay: Math.random() * 20,
      opacity: 0.25 + Math.random() * 0.08,
    }))
  )

  return (
    <div className="hearts-container">
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="falling-heart"
          style={{
            left: `${heart.left}%`,
            "--heart-size": `${heart.size}px`,
            "--heart-duration": `${heart.duration}s`,
            "--heart-delay": `${heart.delay}s`,
            "--heart-opacity": heart.opacity,
            color: "var(--heart)",
          } as React.CSSProperties}
        >
          <svg viewBox="0 0 24 24" fill="none">
            <path
              d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
              fill="currentColor"
            />
          </svg>
        </div>
      ))}
    </div>
  )
}