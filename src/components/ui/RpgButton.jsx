import React from 'react'
import { cn } from '../../lib/utils'

function RpgButton({ 
  children, 
  variant = 'default',
  size = 'default',
  className,
  ...props 
}) {
  const variants = {
    default: 'bg-rpg-panel border-rpg-border hover:bg-rpg-light',
    primary: 'bg-slate-700 border-slate-950 hover:bg-slate-600',
    gold: 'bg-gradient-to-b from-yellow-400 to-yellow-600 border-yellow-800 text-yellow-950 hover:from-yellow-300 hover:to-yellow-500',
    danger: 'bg-red-700 border-red-950 hover:bg-red-600',
    magic: 'bg-purple-700 border-purple-950 hover:bg-purple-600 shadow-glow-purple',
    outline: 'bg-transparent border-rpg-border hover:bg-rpg-panel',
  }
  
  const sizes = {
    default: 'px-4 py-2 text-sm',
    sm: 'px-3 py-1.5 text-xs',
    lg: 'px-8 py-3 text-base',
    rpg: 'px-8 py-4 text-base h-14',
  }

  return (
    <button
      className={cn(
        // Base styles
        'inline-flex items-center justify-center',
        'font-pixel uppercase tracking-wider',
        'border-4 rounded-rpg',
        'shadow-rpg',
        'transition-all duration-100',
        'active:shadow-rpg-sm active:translate-x-[2px] active:translate-y-[2px]',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        'disabled:active:translate-x-0 disabled:active:translate-y-0',
        // Variant & Size
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
}

export default RpgButton