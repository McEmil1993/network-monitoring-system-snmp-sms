import { useState } from 'react'

export function useToggle(initialValue = false) {
  const [value, setValue] = useState(initialValue)

  return {
    value,
    open: () => setValue(true),
    close: () => setValue(false),
    toggle: () => setValue((currentValue) => !currentValue),
  }
}
