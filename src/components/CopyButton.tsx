import { useEffect, useRef, useState } from 'react'
import { useStore } from '../state/context'

interface CopyButtonProps {
  getText: () => string
  label?: string
  className?: string
}

export function CopyButton({ getText, label, className }: CopyButtonProps) {
  const { ui } = useStore()
  const [copied, setCopied] = useState(false)
  const timer = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current)
    }
  }, [])

  const onClick = async () => {
    const text = getText()
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      const area = document.createElement('textarea')
      area.value = text
      area.style.position = 'fixed'
      area.style.opacity = '0'
      document.body.appendChild(area)
      area.select()
      try {
        document.execCommand('copy')
      } catch {
        // Clipboard is unavailable in this browser; the textarea remains harmless.
      }
      document.body.removeChild(area)
    }
    setCopied(true)
    if (timer.current) window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setCopied(false), 1600)
  }

  return (
    <button type="button" className={className ?? 'btn btn--ghost btn--small'} onClick={onClick}>
      <span aria-live="polite">{copied ? ui.pack.copied : (label ?? ui.pack.copyBlock)}</span>
    </button>
  )
}
