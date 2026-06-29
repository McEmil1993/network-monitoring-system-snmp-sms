import { XMarkIcon } from '@heroicons/react/24/outline'
import { createPortal } from 'react-dom'
import type { PropsWithChildren, ReactNode } from 'react'

import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'

type ModalProps = PropsWithChildren<{
  open: boolean
  onClose: () => void
  title: string
  description?: string
  footer?: ReactNode
}>

export function Modal({ open, onClose, title, description, footer, children }: ModalProps) {
  if (!open) {
    return null
  }

  return createPortal(
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#0f1c2e]/30 px-4 py-6 backdrop-blur-sm">
      <div className="flex min-h-full items-center justify-center">
        <Card className="flex max-h-[calc(100vh-3rem)] w-full max-w-2xl flex-col overflow-hidden p-5 sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1">
              <h3 className="font-display text-xl font-semibold text-[color:var(--color-text-strong)]">
                {title}
              </h3>
              {description ? <p className="text-sm text-[color:var(--color-muted)]">{description}</p> : null}
            </div>
            <Button variant="ghost" size="sm" onClick={onClose} aria-label="Close modal">
              <XMarkIcon className="size-5" />
            </Button>
          </div>
          <div className="mt-5 flex-1 overflow-y-auto pr-1">{children}</div>
          {footer ? <div className="mt-6 flex flex-wrap justify-end gap-3 border-t border-[color:var(--color-line)] pt-4">{footer}</div> : null}
        </Card>
      </div>
    </div>,
    document.body,
  )
}
