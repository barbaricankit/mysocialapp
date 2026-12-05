import { Avatar, AvatarProps } from '@chakra-ui/react'

type UserAvatarProps = {
  name?: string
  src?: string
  size?: AvatarProps['size']
}

// Photo when it loads, otherwise initials, otherwise a generic icon labelled for screen readers.
export const UserAvatar = ({ name, src, size = 'md' }: UserAvatarProps) => (
  <Avatar name={name} src={src} size={size} iconLabel="User avatar" />
)
