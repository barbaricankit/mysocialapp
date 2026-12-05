import { Box, Flex, Text, VisuallyHiddenInput } from '@chakra-ui/react'
import { ChangeEvent } from 'react'
import { FiImage } from 'react-icons/fi'
import { MIN_TAP_TARGET } from 'theme/foundations'
import { ACCEPTED_IMAGE_TYPES } from 'features/compose/hooks/useImageUpload'

type ImagePickerProps = {
  isDisabled: boolean
  onPick: (file: File) => void
}

const INPUT_ID = 'create-post-image'

// A real file input (keyboard and screen readers use it), shown as the "🖼 Image" action.
export const ImagePicker = ({ isDisabled, onPick }: ImagePickerProps) => {
  const onChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    event.target.value = '' // so choosing the same file again still fires a change
    if (file) onPick(file)
  }

  return (
    <Box
      sx={{
        'input:focus-visible + label': { boxShadow: 'outline' },
        'input:disabled + label': { opacity: 0.4, cursor: 'not-allowed' },
      }}
    >
      <VisuallyHiddenInput
        id={INPUT_ID}
        type="file"
        accept={ACCEPTED_IMAGE_TYPES.join(',')}
        aria-label="Add image"
        disabled={isDisabled}
        onChange={onChange}
      />
      {/* Hidden from screen readers: the input above is the control they reach. */}
      <Flex
        as="label"
        htmlFor={INPUT_ID}
        aria-hidden
        align="center"
        gap={2}
        h={MIN_TAP_TARGET}
        px={2}
        borderRadius="md"
        color="accent"
        fontWeight="medium"
        cursor="pointer"
      >
        <FiImage size={20} />
        <Text as="span">Image</Text>
      </Flex>
    </Box>
  )
}
