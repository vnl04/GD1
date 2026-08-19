'use client'
import { useState, useEffect } from 'react'
import { Clock } from 'lucide-react'

interface CountdownTimerProps {
  targetDate: string
  className?: string
}

export default function CountdownTimer({ targetDate, className = '' }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })
  const [isExpired, setIsExpired] = useState(false)

  useEffect(() => {
    if (!targetDate) return

    const calculateTimeLeft = () => {
      const target = new Date(targetDate)
      const now = new Date()
      const difference = target.getTime() - now.getTime()

      if (difference <= 0) {
        setIsExpired(true)
        return { days: 0, hours: 0, minutes: 0, seconds: 0 }
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24))
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60))
      const seconds = Math.floor((difference % (1000 * 60)) / 1000)

      return { days, hours, minutes, seconds }
    }

    setTimeLeft(calculateTimeLeft())

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft())
    }, 1000)

    return () => clearInterval(timer)
  }, [targetDate])

  if (!targetDate) {
    return null
  }

  if (isExpired) {
    return (
      <div className={`text-center ${className}`}>
        <Clock className="w-6 h-6 mx-auto mb-2 text-primary" />
        <p className="text-lg font-semibold">Đã đến ngày cưới!</p>
      </div>
    )
  }

  const TimeBlock = ({ value, label }: { value: number; label: string }) => (
    <div className="flex flex-col items-center">
      <div className="bg-primary text-primary-foreground rounded-lg p-3 min-w-[60px]">
        <span className="text-2xl font-bold">{value.toString().padStart(2, '0')}</span>
      </div>
      <span className="text-xs text-muted-foreground mt-1">{label}</span>
    </div>
  )

  return (
    <div className={`flex items-center justify-center gap-4 ${className}`}>
      <TimeBlock value={timeLeft.days} label="Ngày" />
      <TimeBlock value={timeLeft.hours} label="Giờ" />
      <TimeBlock value={timeLeft.minutes} label="Phút" />
      <TimeBlock value={timeLeft.seconds} label="Giây" />
    </div>
  )
}
