import { useToggle } from '@/hooks/useToggle'

export function useModal() {
  return useToggle(false)
}
