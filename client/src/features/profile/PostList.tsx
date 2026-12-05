import { Text } from '@chakra-ui/react'
import { PostCard } from 'features/post/PostCard'
import type { Post } from 'types/post'

type PostListProps = { posts: Post[]; emptyText: string }

// A profile tab's posts, or a short note when there are none.
export const PostList = ({ posts, emptyText }: PostListProps) =>
  posts.length === 0 ? (
    <Text p={8} textAlign="center" color="text.secondary">
      {emptyText}
    </Text>
  ) : (
    <>
      {posts.map((post) => (
        <PostCard key={post._id} post={post} />
      ))}
    </>
  )
