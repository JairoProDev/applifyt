import React from 'react'
import { cn } from '@/lib/utils'

interface ProgressBarProps extends React.HTMLAttributes<HTMLDivElement> {
  progress: number
  showLabel?: boolean
  size?: 'sm' | 'md' | 'lg'
  variant?: 'default' | 'success' | 'warning' | 'danger'
  animated?: boolean
}

export function ProgressBar({ 
  progress, 
  showLabel = false,
  size = 'md',
  variant = 'default',
  animated = false,
  className,
  ...props 
}: ProgressBarProps) {
  const sizeClasses = {
    sm: 'h-1',
    md: 'h-2',
    lg: 'h-4'
  }

  const variantClasses = {
    default: 'bg-primary-500',
    success: 'bg-green-500',
    warning: 'bg-yellow-500',
    danger: 'bg-red-500'
  }

  const clampedProgress = Math.min(Math.max(progress, 0), 100)

  return (
    <div className={cn('w-full bg-gray-200 rounded-full overflow-hidden', sizeClasses[size], className)} {...props}>
      <div 
        className={cn(
          'h-full rounded-full transition-all duration-300 ease-out',
          variantClasses[variant],
          animated && 'animate-pulse'
        )}
        style={{ width: `${clampedProgress}%` }}
      />
      {showLabel && (
        <div className="text-xs text-gray-600 mt-1 text-center">
          {Math.round(clampedProgress)}%
        </div>
      )}
    </div>
  )
}