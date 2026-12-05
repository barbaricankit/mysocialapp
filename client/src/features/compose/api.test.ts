import axios from 'axios'
import { uploadImage } from './api'

const UPLOAD_URL = 'https://api.cloudinary.com/v1_1/demo/image/upload'
const env = { ...process.env }
const file = new File(['png'], 'photo.png', { type: 'image/png' })
// What Cloudinary answers: much more than the post needs.
const cloudinaryReply = {
  secure_url: 'https://res.cloudinary.com/demo/image/upload/photo.png',
  original_filename: 'photo',
  public_id: 'abc',
  signature: 'sig',
  version: 1,
}

let axiosPost: jest.SpyInstance

beforeEach(() => {
  process.env.REACT_APP_IMAGE_UPLOAD = UPLOAD_URL
  process.env.REACT_APP_UPLOAD_PRESET = 'posts_preset'
  axiosPost = jest.spyOn(axios, 'post')
})

afterEach(() => {
  process.env = { ...env }
  axiosPost.mockRestore()
})

describe('uploadImage (Cloudinary)', () => {
  test('posts the file and the preset to the upload URL, without the app token', async () => {
    axiosPost.mockResolvedValue({ data: cloudinaryReply })

    await uploadImage(file)

    const [url, body, config] = axiosPost.mock.calls[0]
    expect(url).toBe(UPLOAD_URL)
    expect((body as FormData).get('file')).toBe(file)
    expect((body as FormData).get('upload_preset')).toBe('posts_preset')
    expect(config?.headers?.Authorization).toBeUndefined()
  })

  test('returns only secure_url and original_filename', async () => {
    axiosPost.mockResolvedValue({ data: cloudinaryReply })

    await expect(uploadImage(file)).resolves.toEqual({
      secure_url: cloudinaryReply.secure_url,
      original_filename: 'photo',
    })
  })

  test('fails when the answer has no secure_url', async () => {
    axiosPost.mockResolvedValue({ data: { error: { message: 'bad preset' } } })

    await expect(uploadImage(file)).rejects.toThrow()
  })
})
