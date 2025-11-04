'use client'

import { useEffect, useRef } from 'react'

interface AudioGeneratorProps {
  isPlaying: boolean
  isMuted: boolean
}

export default function AudioGenerator({ isPlaying, isMuted }: AudioGeneratorProps) {
  const audioContextRef = useRef<AudioContext | null>(null)
  const oscillatorsRef = useRef<OscillatorNode[]>([])
  const gainNodesRef = useRef<GainNode[]>([])

  useEffect(() => {
    if (typeof window === 'undefined') return

    const initAudio = () => {
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)()
      }

      const audioContext = audioContextRef.current

      if (isPlaying && oscillatorsRef.current.length === 0) {
        // Create ambient music with multiple oscillators
        const frequencies = [220, 330, 440, 550] // A3, E4, A4, C#5
        
        frequencies.forEach((freq, index) => {
          const oscillator = audioContext.createOscillator()
          const gainNode = audioContext.createGain()
          
          oscillator.type = index % 2 === 0 ? 'sine' : 'triangle'
          oscillator.frequency.setValueAtTime(freq, audioContext.currentTime)
          
          // Create volume envelope
          gainNode.gain.setValueAtTime(0, audioContext.currentTime)
          gainNode.gain.linearRampToValueAtTime(0.05, audioContext.currentTime + 1)
          
          // Add some modulation
          const lfo = audioContext.createOscillator()
          const lfoGain = audioContext.createGain()
          lfo.frequency.setValueAtTime(0.2 + index * 0.1, audioContext.currentTime)
          lfoGain.gain.setValueAtTime(5, audioContext.currentTime)
          
          lfo.connect(lfoGain)
          lfoGain.connect(oscillator.frequency)
          
          oscillator.connect(gainNode)
          gainNode.connect(audioContext.destination)
          
          oscillator.start()
          lfo.start()
          
          oscillatorsRef.current.push(oscillator)
          gainNodesRef.current.push(gainNode)
        })
      } else if (!isPlaying && oscillatorsRef.current.length > 0) {
        // Stop all oscillators
        oscillatorsRef.current.forEach(oscillator => {
          try {
            oscillator.stop()
          } catch (e) {
            // Already stopped
          }
        })
        oscillatorsRef.current = []
        gainNodesRef.current = []
      }
    }

    initAudio()

    return () => {
      if (oscillatorsRef.current.length > 0) {
        oscillatorsRef.current.forEach(oscillator => {
          try {
            oscillator.stop()
          } catch (e) {
            // Already stopped
          }
        })
        oscillatorsRef.current = []
        gainNodesRef.current = []
      }
    }
  }, [isPlaying])

  useEffect(() => {
    // Handle mute/unmute
    if (gainNodesRef.current.length > 0) {
      gainNodesRef.current.forEach(gainNode => {
        if (audioContextRef.current) {
          gainNode.gain.setValueAtTime(
            isMuted ? 0 : 0.05,
            audioContextRef.current.currentTime
          )
        }
      })
    }
  }, [isMuted])

  return null
}