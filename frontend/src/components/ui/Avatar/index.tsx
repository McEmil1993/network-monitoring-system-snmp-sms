import type { AuthUser, User } from '@/types/global'
import { getInitials } from '@/utils/helpers'

type AvatarProps = {
  user: Pick<User | AuthUser, 'first_name' | 'last_name' | 'avatar_color'>
  size?: 'sm' | 'md' | 'lg'
}

const sizes = {
  sm: 'size-9 text-xs',
  md: 'size-11 text-sm',
  lg: 'size-14 text-base',
}

export function Avatar({ user, size = 'md' }: AvatarProps) {
  return (
    <span
      className={`${sizes[size]} inline-flex items-center justify-center rounded-full font-semibold text-white shadow-sm`}
      style={{ backgroundColor: user.avatar_color }}
    >
      {getInitials(user.first_name, user.last_name)}
    </span>
  )
}
