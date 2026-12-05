import {
  Button,
  Flex,
  Heading,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Stack,
} from '@chakra-ui/react'
import { FormEvent } from 'react'
import { useCurrentUser } from 'app/hooks'
import { UserAvatar } from 'components/UserAvatar/UserAvatar'
import { useEditProfile } from 'features/profile/hooks/useEditProfile'
import { useBreakpoint } from 'lib/useBreakpoint'
import { BioField } from './BioField'
import { NameField } from './NameField'

type EditProfileModalProps = { isOpen: boolean; onClose: () => void }

// Edit Profile dialog at every width (Phase 6 CR1, replacing D3's full page). Email is not editable
// (Q5); first and last name stay separate until B11 adds a single name.
// Mobile: Cancel · title · Save in the header, where the on-screen keyboard can't cover Save.
// Desktop: ✕ in the corner, Cancel and Save at the bottom.
export const EditProfileModal = ({ isOpen, onClose }: EditProfileModalProps) => (
  <Modal isOpen={isOpen} onClose={onClose} size="md" scrollBehavior="inside">
    <ModalOverlay />
    {/* The form mounts with the dialog, so reopening starts from the saved values. */}
    <ModalContent mx={3} borderRadius="card">
      <EditProfileForm onClose={onClose} />
    </ModalContent>
  </Modal>
)

const EditProfileForm = ({ onClose }: { onClose: () => void }) => {
  const me = useCurrentUser()
  const { isMobile } = useBreakpoint()
  const { fields, setFirstname, setLastname, setBio, errors, canSave, save } = useEditProfile(onClose)

  const submit = (event: FormEvent) => {
    event.preventDefault()
    save()
  }
  const title = (
    <Heading as="h2" size="md" flex={1} textAlign={isMobile ? 'center' : 'left'}>
      Edit Profile
    </Heading>
  )
  const cancelButton = (
    <Button variant="plain" onClick={onClose}>
      Cancel
    </Button>
  )
  const saveButton = (
    <Button variant="primary" onClick={save} isDisabled={!canSave} px={6}>
      Save
    </Button>
  )

  return (
    <>
      {isMobile ? (
        <ModalHeader display="flex" alignItems="center" gap={2} px={3}>
          {cancelButton}
          {title}
          {saveButton}
        </ModalHeader>
      ) : (
        <>
          <ModalHeader>{title}</ModalHeader>
          <ModalCloseButton />
        </>
      )}
      <ModalBody>
        <Stack as="form" onSubmit={submit} noValidate spacing={5} pb={isMobile ? 4 : 0}>
          <Flex justify="center">
            <UserAvatar name={me.fullname} size="xl" />
          </Flex>
          <NameField label="First name" value={fields.firstname} onChange={setFirstname} error={errors.firstname} />
          <NameField label="Last name" value={fields.lastname} onChange={setLastname} error={errors.lastname} />
          <BioField value={fields.bio} onChange={setBio} isTooLong={errors.bio} />
          {/* Lets Enter in a name field submit the form. */}
          <button type="submit" hidden />
        </Stack>
      </ModalBody>
      {!isMobile && (
        <ModalFooter gap={2}>
          {cancelButton}
          {saveButton}
        </ModalFooter>
      )}
    </>
  )
}
