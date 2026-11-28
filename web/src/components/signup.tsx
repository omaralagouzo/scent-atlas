// Sign-up building blocks shared by the welcome page and the sign-in dialog: the Google button and the newsletter line
// (ticked by default outside the EU/EEA/UK; "What you'll get" opens the details).
import { useId, useState } from 'react'
import { Check, Mail } from 'lucide-react'
import { cn } from '@/lib/utils'
import { NEWSLETTER_DEFAULT, continueWithGoogle, useNewsletterPref } from '@/lib/signup'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'

/** Google's "G" in its own colours (it always sits on white). */
export function GoogleG({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  )
}

/** "Continue with Google" in the plain style (dialogs, forms). The welcome page has its own brand-coloured version. */
export function GoogleButton({ label = 'Continue with Google', className }: { label?: string; className?: string }) {
  return (
    <Button type="button" variant="outline" size="lg" onClick={continueWithGoogle} className={cn('h-11 gap-2.5 bg-card text-[15px] font-medium', className)}>
      <GoogleG className="size-[18px]" />
      {label}
    </Button>
  )
}

export function OrDivider({ children = 'or' }: { children?: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 text-xs text-muted-foreground" role="separator">
      <span className="h-px flex-1 bg-border" />
      {children}
      <span className="h-px flex-1 bg-border" />
    </div>
  )
}

/** The newsletter line: a tick that is on by default and a link to the details. */
export function NewsletterConsent({ className, align = 'start' }: { className?: string; align?: 'start' | 'center' }) {
  const [on, setOn] = useNewsletterPref()
  const [open, setOpen] = useState(false)
  const id = useId()
  return (
    <div className={cn('flex items-start gap-2 text-[12.5px] leading-snug text-muted-foreground', align === 'center' && 'justify-center', className)}>
      <button
        id={id}
        type="button"
        role="checkbox"
        aria-checked={on}
        onClick={() => setOn(!on)}
        className={cn(
          'mt-px grid size-4 shrink-0 place-items-center rounded-[5px] border transition-colors outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50',
          on ? 'border-foreground bg-foreground text-background' : 'border-foreground/30 bg-transparent',
        )}
      >
        {on && <Check className="size-3" strokeWidth={3.2} />}
      </button>
      <span>
        <label htmlFor={id} className="cursor-pointer">
          Send me the Scent Atlas newsletter.
        </label>{' '}
        <button type="button" onClick={() => setOpen(true)} className="font-medium text-foreground underline decoration-foreground/30 underline-offset-[3px] outline-none hover:decoration-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50">
          What you'll get
        </button>
      </span>
      <NewsletterDetails open={open} onOpenChange={setOpen} />
    </div>
  )
}

export function NewsletterDetails({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const [on, setOn] = useNewsletterPref()
  const rows: [string, string][] = [
    ['What is in it', 'New releases as they land in the atlas, the layering combos the community rates highest, and the bottles members loved most that month.'],
    ['How often', 'A couple of emails a month at most. No daily mail.'],
    ['Your email', 'Used for your account and this newsletter only. We never sell it or share it with brands or advertisers.'],
    ['Changing your mind', 'Unsubscribe with the link in any email, or switch it off any time from your account menu.'],
  ]
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[420px]">
        <DialogHeader>
          <span className="mx-auto mb-1 grid size-10 place-items-center rounded-xl bg-brand-soft text-brand-ink sm:mx-0">
            <Mail className="size-5" />
          </span>
          <DialogTitle className="text-lg tracking-tight">The Scent Atlas newsletter</DialogTitle>
          <DialogDescription>{NEWSLETTER_DEFAULT ? 'Signing up includes it, unless you untick it.' : 'Tick the box when you sign up and we will send it to you.'}</DialogDescription>
        </DialogHeader>
        <dl className="flex flex-col gap-3.5 text-sm">
          {rows.map(([k, v]) => (
            <div key={k}>
              <dt className="font-medium">{k}</dt>
              <dd className="mt-0.5 leading-relaxed text-muted-foreground">{v}</dd>
            </div>
          ))}
        </dl>
        <a href="#/privacy" onClick={() => onOpenChange(false)} className="text-sm font-medium underline decoration-border underline-offset-[3px] hover:decoration-foreground">
          Read the privacy policy
        </a>
        <DialogFooter className="mt-2 flex-row items-center justify-between gap-3 sm:justify-between">
          <label className="flex cursor-pointer items-center gap-2 text-sm">
            <input type="checkbox" checked={on} onChange={(e) => setOn(e.target.checked)} className="size-4 accent-[var(--foreground)]" />
            Send it to me
          </label>
          <Button onClick={() => onOpenChange(false)}>Done</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
