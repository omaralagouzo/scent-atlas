// "Share my collection": sends the link to my profile (which names me), never the address of #/collection, which
// is the same for everyone and opens the viewer's own collection.
import { Share2 } from 'lucide-react'
import { toast } from 'sonner'
import { collectionShareUrl } from '@/lib/social'
import { Button } from '@/components/ui/button'

export function ShareCollectionButton({ username, size = 'default' }: { username: string; size?: 'sm' | 'default' }) {
  const share = async () => {
    const url = collectionShareUrl(username)
    // phones: the system share sheet (WhatsApp, Messages...); elsewhere copy the link
    if (typeof navigator.share === 'function' && window.matchMedia('(pointer: coarse)').matches) {
      try {
        await navigator.share({ title: 'My perfume collection on Scent Atlas', url })
        return
      } catch (e) {
        if (e instanceof DOMException && e.name === 'AbortError') return
      }
    }
    try {
      await navigator.clipboard.writeText(url)
      toast('Link copied. Friends who open it see your collection.')
    } catch {
      toast(`Copy this link: ${url}`, { duration: 15000 })
    }
  }
  return (
    <Button variant="outline" size={size} onClick={() => void share()}>
      <Share2 />
      Share my collection
    </Button>
  )
}
