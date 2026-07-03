export function formatDateTime(value: string) {
  return new Intl.DateTimeFormat('en-PH', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(value))
}

export function formatCompactNumber(value: number) {
  return new Intl.NumberFormat('en', {
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(value)
}

export function formatBandwidth(value: number | null | undefined) {
  const normalized = Number(value ?? 0)

  if (normalized >= 1_000_000_000) {
    return `${(normalized / 1_000_000_000).toFixed(2)} Gbps`
  }

  if (normalized >= 1_000_000) {
    return `${(normalized / 1_000_000).toFixed(2)} Mbps`
  }

  if (normalized >= 1_000) {
    return `${(normalized / 1_000).toFixed(2)} Kbps`
  }

  return `${normalized.toFixed(0)} bps`
}

export function formatPercent(value: number | null | undefined) {
  if (value === null || value === undefined) {
    return 'Unavailable'
  }

  return `${Number(value).toFixed(1)}%`
}

export function formatUptime(seconds: number | null | undefined) {
  const totalSeconds = Number(seconds ?? 0)
  const days = Math.floor(totalSeconds / 86400)
  const hours = Math.floor((totalSeconds % 86400) / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)

  if (days > 0) {
    return `${days}d ${hours}h ${minutes}m`
  }

  if (hours > 0) {
    return `${hours}h ${minutes}m`
  }

  return `${minutes}m`
}
