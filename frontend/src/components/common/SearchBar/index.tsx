import { MagnifyingGlassIcon } from '@heroicons/react/24/outline'

import { Input } from '@/components/ui/Input'

type SearchBarProps = {
  value: string
  onChange: (value: string) => void
  placeholder?: string
}

export function SearchBar({ value, onChange, placeholder = 'Search...' }: SearchBarProps) {
  return (
    <Input
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder={placeholder}
      icon={<MagnifyingGlassIcon className="size-5" />}
    />
  )
}
