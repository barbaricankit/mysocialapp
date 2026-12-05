import axios from 'axios'
import { authHeader, http } from 'lib/http'
import type { Attachment, Post } from 'types/post'

// `success: false` comes back with HTTP 200, so callers must check it.
export type CreatePostResponse = { success: boolean; post?: Post }

export const createPost = (description: string, attachment: Attachment | null, token?: string | null) =>
  http.post<CreatePostResponse>(
    '/posts',
    attachment ? { description, attachment } : { description },
    { headers: authHeader(token) },
  )

type CloudinaryUpload = { secure_url?: string; original_filename?: string }

// Straight to Cloudinary with the unsigned preset (Phase 5 Q2; signed uploads come in B12).
// Plain axios, not `http`: Cloudinary must never receive our JWT.
// Keeps only the two fields every post reader uses, not Cloudinary's whole answer.
export const uploadImage = async (file: File): Promise<Attachment> => {
  // CRA inlines REACT_APP_* when the dev server starts or the app is built (restart after editing .env).
  // Without an absolute https URL axios would resolve it against our own origin and post the image to
  // localhost, so refuse instead.
  const uploadUrl = process.env.REACT_APP_IMAGE_UPLOAD ?? ''
  if (!uploadUrl.startsWith('https://')) {
    throw new Error('REACT_APP_IMAGE_UPLOAD must be an absolute https:// URL (set it in client/.env, then restart)')
  }
  const preset = process.env.REACT_APP_UPLOAD_PRESET ?? ''
  if (!preset) throw new Error('REACT_APP_UPLOAD_PRESET is not set (set it in client/.env, then restart)')
  const form = new FormData()
  form.append('file', file)
  form.append('upload_preset', preset)
  const { data } = await axios.post<CloudinaryUpload>(uploadUrl, form)
  if (!data.secure_url) throw new Error('Upload answered without an image URL')
  return { secure_url: data.secure_url, original_filename: data.original_filename }
}
