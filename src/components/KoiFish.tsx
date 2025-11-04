'use client'

import { useEffect, useState } from 'react'

interface KoiFishProps {
  id: number
  color: string
  size: number
  speed: number
  path: number
  delay: number
}

export default function KoiFish({ id, color, size, speed, path, delay }: KoiFishProps) {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [rotation, setRotation] = useState(0)

  useEffect(() => {
    const animateFish = () => {
      const startTime = Date.now() + delay * 1000
      
      const updatePosition = () => {
        const elapsed = (Date.now() - startTime) / 1000
        const progress = (elapsed * speed) % 360
        
        // Different swimming patterns with wider spread
        let x = 0, y = 0, angle = 0
        
        switch (path % 4) {
          case 0: // Wide circular path
            x = Math.cos(progress * Math.PI / 180) * 45 + 50
            y = Math.sin(progress * Math.PI / 180) * 35 + 50
            angle = progress + 90
            break
          case 1: // Large figure 8
            x = Math.sin(progress * Math.PI / 180) * 45 + 50
            y = Math.sin(progress * 2 * Math.PI / 180) * 30 + 50
            angle = Math.atan2(
              Math.cos(progress * 2 * Math.PI / 180) * 60,
              Math.cos(progress * Math.PI / 180) * 45
            ) * 180 / Math.PI
            break
          case 2: // Wide horizontal S-curve
            x = (progress % 360) / 3.6
            y = Math.sin(progress * Math.PI / 90) * 25 + 50
            angle = Math.cos(progress * Math.PI / 90) * 35
            break
          case 3: // Wide diagonal path
            x = (progress % 360) / 3.6
            y = ((progress % 360) / 3.6 + Math.sin(progress * Math.PI / 60) * 15) % 100
            angle = 45 + Math.sin(progress * Math.PI / 60) * 25
            break
        }
        
        setPosition({ x, y })
        setRotation(angle)
        
        requestAnimationFrame(updatePosition)
      }
      
      updatePosition()
    }
    
    const timeoutId = setTimeout(animateFish, delay * 1000)
    
    return () => clearTimeout(timeoutId)
  }, [speed, path, delay])

  return (
    <div
      className="absolute pointer-events-none z-20"
      style={{
        left: `${position.x}%`,
        top: `${position.y}%`,
        transform: `translate(-50%, -50%) rotate(${rotation}deg)`,
        transition: 'none',
      }}
    >
      <div
        className="relative"
        style={{
          width: `${size}px`,
          height: `${size * 0.5}px`,
        }}
      >
        {/* Main Body */}
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background: `linear-gradient(90deg, 
              ${color} 0%, 
              ${color}ee 20%, 
              ${color}dd 40%, 
              ${color}cc 60%, 
              ${color}bb 80%, 
              ${color}99 100%)`,
            boxShadow: `0 0 15px ${color}44, inset 0 0 10px ${color}22`,
          }}
        />
        
        {/* Koi Pattern - Orange/Red Spots */}
        <div
          className="absolute rounded-full"
          style={{
            width: `${size * 0.15}px`,
            height: `${size * 0.15}px`,
            background: '#FF6B35',
            left: '20%',
            top: '30%',
            opacity: 0.7,
            boxShadow: `0 0 5px #FF6B3555`,
          }}
        />
        <div
          className="absolute rounded-full"
          style={{
            width: `${size * 0.12}px`,
            height: `${size * 0.12}px`,
            background: '#FF4444',
            left: '35%',
            top: '60%',
            opacity: 0.6,
            boxShadow: `0 0 4px #FF444455`,
          }}
        />
        <div
          className="absolute rounded-full"
          style={{
            width: `${size * 0.1}px`,
            height: `${size * 0.1}px`,
            background: '#FF8C00',
            left: '60%',
            top: '25%',
            opacity: 0.5,
            boxShadow: `0 0 3px #FF8C0055`,
          }}
        />
        
        {/* Black Scale Pattern */}
        <div
          className="absolute rounded-full"
          style={{
            width: `${size * 0.08}px`,
            height: `${size * 0.08}px`,
            background: '#000000',
            left: '45%',
            top: '40%',
            opacity: 0.4,
          }}
        />
        <div
          className="absolute rounded-full"
          style={{
            width: `${size * 0.06}px`,
            height: `${size * 0.06}px`,
            background: '#000000',
            left: '70%',
            top: '55%',
            opacity: 0.3,
          }}
        />
        
        {/* Large Tail */}
        <div
          className="absolute -right-3 top-1/2 -translate-y-1/2"
          style={{
            width: 0,
            height: 0,
            borderTop: `${size * 0.25}px solid transparent`,
            borderBottom: `${size * 0.25}px solid transparent`,
            borderLeft: `${size * 0.3}px solid ${color}`,
            transform: 'translateY(-50%)',
            filter: `drop-shadow(0 0 5px ${color}66)`,
          }}
        />
        
        {/* Tail Details */}
        <div
          className="absolute -right-2 top-1/2 -translate-y-1/2"
          style={{
            width: 0,
            height: 0,
            borderTop: `${size * 0.15}px solid transparent`,
            borderBottom: `${size * 0.15}px solid transparent`,
            borderLeft: `${size * 0.2}px solid ${color}dd`,
            transform: 'translateY(-50%) rotate(15deg)',
          }}
        />
        <div
          className="absolute -right-2 top-1/2 -translate-y-1/2"
          style={{
            width: 0,
            height: 0,
            borderTop: `${size * 0.15}px solid transparent`,
            borderBottom: `${size * 0.15}px solid transparent`,
            borderLeft: `${size * 0.2}px solid ${color}dd`,
            transform: 'translateY(-50%) rotate(-15deg)',
          }}
        />
        
        {/* Dorsal Fin */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2"
          style={{
            width: `${size * 0.4}px`,
            height: `${size * 0.2}px`,
            background: `linear-gradient(135deg, ${color} 0%, ${color}cc 100%)`,
            borderRadius: '50% 50% 0 0',
            transform: 'translateX(-50%) translateY(-40%)',
            boxShadow: `0 0 8px ${color}44`,
          }}
        />
        
        {/* Pectoral Fins */}
        <div
          className="absolute top-1/2 left-1/4 -translate-y-1/2"
          style={{
            width: `${size * 0.25}px`,
            height: `${size * 0.12}px`,
            background: `linear-gradient(45deg, ${color}ee 0%, ${color}99 100%)`,
            borderRadius: '50%',
            transform: 'translate(-50%, -50%) rotate(-25deg)',
            boxShadow: `0 0 5px ${color}33`,
          }}
        />
        <div
          className="absolute top-1/2 left-1/4 -translate-y-1/2"
          style={{
            width: `${size * 0.25}px`,
            height: `${size * 0.12}px`,
            background: `linear-gradient(-45deg, ${color}ee 0%, ${color}99 100%)`,
            borderRadius: '50%',
            transform: 'translate(-50%, -50%) rotate(25deg)',
            boxShadow: `0 0 5px ${color}33`,
          }}
        />
        
        {/* Ventral Fins */}
        <div
          className="absolute bottom-0 left-1/3"
          style={{
            width: `${size * 0.2}px`,
            height: `${size * 0.1}px`,
            background: `${color}cc`,
            borderRadius: '50%',
            transform: 'translateX(-50%) translateY(20%) rotate(-15deg)',
            boxShadow: `0 0 3px ${color}44`,
          }}
        />
        <div
          className="absolute bottom-0 left-2/3"
          style={{
            width: `${size * 0.2}px`,
            height: `${size * 0.1}px`,
            background: `${color}cc`,
            borderRadius: '50%',
            transform: 'translateX(-50%) translateY(20%) rotate(15deg)',
            boxShadow: `0 0 3px ${color}44`,
          }}
        />
        
        {/* Eye */}
        <div
          className="absolute left-3 top-1/2 -translate-y-1/2 w-2 h-2 bg-white rounded-full"
          style={{
            width: `${size * 0.1}px`,
            height: `${size * 0.1}px`,
            left: '15%',
            boxShadow: `0 0 3px rgba(0,0,0,0.3), inset 0 0 2px rgba(0,0,0,0.2)`,
          }}
        />
        <div
          className="absolute left-3 top-1/2 -translate-y-1/2 w-1 h-1 bg-black rounded-full"
          style={{
            width: `${size * 0.05}px`,
            height: `${size * 0.05}px`,
            left: '17%',
          }}
        />
        
        {/* Mouth */}
        <div
          className="absolute left-0 top-1/2 -translate-y-1/2"
          style={{
            width: `${size * 0.08}px`,
            height: `${size * 0.04}px`,
            background: '#333333',
            borderRadius: '0 50% 50% 0',
            left: '5%',
          }}
        />
      </div>
    </div>
  )
}