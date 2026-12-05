import { makeStore } from 'app/store'
import { userClickedLogOut } from 'features/old/auth/authSlice'
import { clearDraft, saveDraft } from './composeSlice'

const image = { secure_url: 'https://res.cloudinary.com/demo/image/upload/photo.png', original_filename: 'photo' }

describe('compose slice (the Create post draft)', () => {
  test('starts empty', () => {
    expect(makeStore().getState().compose).toEqual({ text: '', image: null })
  })

  test('saveDraft keeps the text and image, clearDraft empties them', () => {
    const store = makeStore()

    store.dispatch(saveDraft({ text: 'Half a thought', image }))
    expect(store.getState().compose).toEqual({ text: 'Half a thought', image })

    store.dispatch(clearDraft())
    expect(store.getState().compose).toEqual({ text: '', image: null })
  })

  test('logging out discards the draft', () => {
    const store = makeStore()
    store.dispatch(saveDraft({ text: 'Half a thought', image }))

    store.dispatch(userClickedLogOut())

    expect(store.getState().compose).toEqual({ text: '', image: null })
  })
})
