'use client'

import React from 'react'
import StarBorder from './StarBorder'

type Variant = 'primary' | 'secondary' | 'whatsapp'
type Size = 'md' | 'lg'

const variants = {
  primary: {
    theme: 'dark' as const,
    color: '#FFFFFF',
    trailColor: '#C9D8FC',
    backgroundColor: '#1E4FD6',
    textColor: '#FFFFFF',
    borderColor: 'rgba(255, 255, 255, 0.22)',
    glow: 0.55,
    className: 'shadow-button transition-colors hover:bg-brand-700',
  },
  secondary: {
    theme: 'light' as const,
    color: '#0E1726',
    trailColor: '#364152',
    backgroundColor: '#FFFFFF',
    textColor: '#0E1726',
    borderColor: '#CDD4DE',
    glow: 0.5,
    className: 'shadow-card transition-colors hover:bg-ink-50',
  },
  whatsapp: {
    theme: 'dark' as const,
    color: '#FFFFFF',
    trailColor: '#D6F5E1',
    backgroundColor: '#1FAF55',
    textColor: '#FFFFFF',
    borderColor: 'rgba(255, 255, 255, 0.25)',
    glow: 0.5,
    className: 'transition-colors hover:bg-[#1A9849]',
  },
}

const sizes: Record<Size, string> = {
  md: 'h-12 px-6! text-[15px]',
  lg: 'h-13 px-7! text-base',
}

type StarButtonProps = {
  variant?: Variant
  size?: Size
  href?: string
  radius?: number
  className?: string
  children: React.ReactNode
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'className' | 'children' | 'href'> &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'>

export default function StarButton({
  variant = 'primary',
  size = 'lg',
  href,
  radius = 12,
  className = '',
  children,
  ...rest
}: StarButtonProps) {
  const { className: tone, ...look } = variants[variant]
  const shared = {
    ...look,
    duration: 4,
    direction: 'clockwise' as const,
    stars: 1,
    trailLength: 0.3,
    thickness: 1,
    radius,
    hover: 'lap' as const,
    sparkle: false,
    clickPulse: true,
    className: `group ${sizes[size]} ${tone} ${className}`.trim(),
  }
  const content = <span className="inline-flex items-center gap-2 font-semibold">{children}</span>

  if (href) {
    return (
      <StarBorder as="a" href={href} {...shared} {...(rest as React.AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {content}
      </StarBorder>
    )
  }

  return (
    <StarBorder {...shared} {...(rest as React.ButtonHTMLAttributes<HTMLButtonElement>)}>
      {content}
    </StarBorder>
  )
}
