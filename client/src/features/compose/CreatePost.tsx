import { Box, Button, Flex, Spinner, Text } from '@chakra-ui/react'
import { useCurrentUser } from 'app/hooks'
import { ScreenHeader } from 'components/ScreenHeader/ScreenHeader'
import { UserAvatar } from 'components/UserAvatar/UserAvatar'
import { useBreakpoint } from 'lib/useBreakpoint'
import { MIN_TAP_TARGET } from 'theme/foundations'
import { useCreatePostLogic } from 'features/compose/hooks/useCreatePostLogic'
import { ImagePicker } from './ImagePicker'
import { ImagePreview } from './ImagePreview'
import { PostTextField } from './PostTextField'

// Create post page (`/compose/tweet`): text, one image, emoji. Full-screen on mobile.
// Post sits in the top bar on mobile (the keyboard can't cover it), bottom-right on desktop (Phase 5 Q4).
export const CreatePost = () => {
  const user = useCurrentUser()
  const { isMobile } = useBreakpoint()
  const { text, setText, image, removeImage, isUploading, upload, canPost, isTooLong, submit } =
    useCreatePostLogic()

  const postButton = (
    <Button variant="primary" onClick={submit} isDisabled={!canPost} h="40px" minW="80px" px={6}>
      Post
    </Button>
  )

  return (
    <Flex direction="column" flex={1}>
      <ScreenHeader title="Create a Post" action={isMobile && <Box pr={2}>{postButton}</Box>} />
      <Flex gap={3} p={4} align="flex-start">
        <UserAvatar name={user.fullname} />
        <Box flex={1} minW={0}>
          <PostTextField text={text} onChange={setText} isTooLong={isTooLong} />
          {isUploading && (
            <Flex role="status" aria-label="Uploading image" align="center" gap={2} mt={3} color="text.secondary">
              <Spinner size="sm" />
              <Text fontSize="sm">Uploading image…</Text>
            </Flex>
          )}
          {image && <ImagePreview image={image} onRemove={removeImage} />}
          <Flex
            justify="space-between"
            align="center"
            mt={3}
            pt={2}
            minH={MIN_TAP_TARGET}
            borderTop="1px solid"
            borderColor="border.subtle"
          >
            <ImagePicker isDisabled={image !== null || isUploading} onPick={upload} />
            {!isMobile && postButton}
          </Flex>
        </Box>
      </Flex>
    </Flex>
  )
}
