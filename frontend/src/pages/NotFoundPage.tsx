import { ArrowLeftIcon } from '@heroicons/react/24/outline'
import { Link } from 'react-router-dom'

import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { ROUTES } from '@/utils/constants'

export function NotFoundPage() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-8">
      <Card className="w-full max-w-xl p-8 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[color:var(--color-brand-500)]">404</p>
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-[-0.04em] text-[color:var(--color-text-strong)]">
          Page not found
        </h1>
        <p className="mt-3 text-sm leading-6 text-[color:var(--color-muted)]">
          The route does not exist in the current static frontend setup.
        </p>
        <div className="mt-6 flex justify-center">
          <Link to={ROUTES.dashboard}>
            <Button>
              <ArrowLeftIcon className="size-5" />
              Back to dashboard
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  )
}
