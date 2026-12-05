import { useToast } from '@chakra-ui/react'
import { useState } from 'react'
import { useAppDispatch, useAppSelector, useCurrentUser } from 'app/hooks'
import { userUpdated } from 'features/old/auth/authSlice'
import { saveUserDetails } from 'features/profile/api'
import { countChars } from 'lib/countChars'

export const MAX_NAME_LENGTH = 50
export const MAX_BIO_LENGTH = 160

// A UX guard only: the server checks nothing until B11 (Phase 6 Q5).
const nameError = (name: string) => {
  if (!name) return 'Required'
  if (countChars(name) > MAX_NAME_LENGTH) return `At most ${MAX_NAME_LENGTH} characters`
  return ''
}

// The Edit Profile form. Not optimistic (Phase 6 Q6): the app shows the new details only once the
// server has saved them, and a failure keeps everything that was typed. `onSaved` closes the dialog.
export const useEditProfile = (onSaved: () => void) => {
  const dispatch = useAppDispatch()
  const toast = useToast()
  const me = useCurrentUser()
  const token = useAppSelector((state) => state.auth.token)
  const [firstname, setFirstname] = useState(me.firstname ?? '')
  const [lastname, setLastname] = useState(me.lastname ?? '')
  const [bio, setBio] = useState(me.bio ?? '')
  const [isSaving, setIsSaving] = useState(false)

  const values = { firstname: firstname.trim(), lastname: lastname.trim(), bio: bio.trim() }
  const errors = {
    firstname: nameError(values.firstname),
    lastname: nameError(values.lastname),
    bio: countChars(bio) > MAX_BIO_LENGTH,
  }
  const isValid = !errors.firstname && !errors.lastname && !errors.bio
  const isChanged =
    values.firstname !== me.firstname || values.lastname !== me.lastname || values.bio !== (me.bio ?? '')
  const canSave = isValid && isChanged && !isSaving

  const save = async () => {
    if (!canSave) return
    setIsSaving(true)
    try {
      // The server overwrites all four fields, so the email goes back unchanged.
      const { data } = await saveUserDetails({ ...values, email: me.email }, token)
      if (!data.success || !data.user) throw new Error('Profile not saved')
      dispatch(userUpdated({ user: data.user }))
      onSaved()
    } catch {
      toast({ status: 'error', title: "Couldn't save your profile" })
      setIsSaving(false)
    }
  }

  return {
    fields: { firstname, lastname, bio },
    setFirstname,
    setLastname,
    setBio,
    errors,
    canSave,
    save,
  }
}
