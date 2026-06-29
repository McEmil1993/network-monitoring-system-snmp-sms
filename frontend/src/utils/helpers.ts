import clsx, { type ClassValue } from 'clsx'

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs)
}

export function getInitials(firstName: string, lastName: string) {
  return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase()
}

export function matchesSearch(value: string, query: string) {
  return value.toLowerCase().includes(query.trim().toLowerCase())
}

export function toPercentage(value: number) {
  return `${value > 0 ? '+' : ''}${value.toFixed(1)}%`
}
