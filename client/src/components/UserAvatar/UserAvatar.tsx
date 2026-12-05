import { Avatar, AvatarProps } from '@chakra-ui/react'

type UserAvatarProps = {
  name?: string
  src?: string
  size?: AvatarProps['size']
  // An exact size between Chakra's steps (sm 32px, md 48px). `size` still sets the initials' font.
  boxSize?: string
}

// Photo when it loads, otherwise initials, otherwise a generic icon labelled for screen readers.
export const UserAvatar = ({ name, src, size = 'md', boxSize }: UserAvatarProps) => (
  <Avatar name={name} src={src} size={size} boxSize={boxSize} iconLabel="User avatar" />
)
