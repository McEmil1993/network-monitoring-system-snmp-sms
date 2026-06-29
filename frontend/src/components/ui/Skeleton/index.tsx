import { cn } from '@/utils/helpers'

type SkeletonProps = {
  className?: string
}

export function Skeleton({ className }: SkeletonProps) {
  return <div className={cn('animate-pulse rounded-2xl bg-[color:var(--color-shell)]', className)} />
}
