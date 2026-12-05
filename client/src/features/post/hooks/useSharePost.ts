import { useToast } from '@chakra-ui/react'

// Shares a post link: the device share sheet where there is one (mostly mobile), otherwise copy to clipboard.
export const useSharePost = (path: string) => {
  const toast = useToast()

  const sharePost = async () => {
    const url = new URL(path, window.location.origin).href
    try {
      if (navigator.share) {
        await navigator.share({ url })
        return
      }
      await navigator.clipboard.writeText(url)
      toast({ status: 'success', title: 'Link copied' })
    } catch (error) {
      // Closing the share sheet rejects with AbortError: that's the user's choice, not a failure.
      if ((error as Error | undefined)?.name === 'AbortError') return
      toast({ status: 'error', title: "Couldn't share this post" })
    }
  }

  return { sharePost }
}
