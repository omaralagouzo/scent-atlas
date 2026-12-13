// Sign in / create account dialog (opened through authDialog.open / requireAuth), plus the account dialogs.
import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import { api, errorText } from '@/lib/api'
import { authDialog, session, useAuthRequest, useSession } from '@/lib/store'
import { go, parseHash, useLocation } from '@/lib/router'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Logo } from '@/components/brand'
import { GoogleButton, NewsletterConsent, OrDivider } from '@/components/signup'
import { newsletterPref, suggestUsername } from '@/lib/signup'

export function Field({ id, label, hint, children }: { id: string; label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={id}>{label}</Label>
      {children}
      {hint && <small className="text-xs text-muted-foreground">{hint}</small>}
    </div>
  )
}

export function FormError({ children }: { children?: React.ReactNode }) {
  if (!children) return null
  return (
    <p role="alert" className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">
      {children}
    </p>
  )
}

export function AuthDialog() {
  const req = useAuthRequest()
  const [mode, setMode] = useState<'login' | 'signup'>('login')
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  // the username follows the email until the person edits it (or the server says it is taken)
  const [username, setUsername] = useState('')
  const [ownUsername, setOwnUsername] = useState(false)
  const [showUsername, setShowUsername] = useState(false)
  const [forgot, setForgot] = useState(false)
  const { google, passwordReset } = useSession()
  useEffect(() => {
    if (req) {
      setMode(req.mode)
      setForgot(false)
      setErr('')
      setBusy(false)
      setUsername('')
      setOwnUsername(false)
      setShowUsername(false)
    }
  }, [req])
  const login = mode === 'login'

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    if (!form.checkValidity()) {
      form.reportValidity()
      return
    }
    const f = new FormData(form)
    setErr('')
    setBusy(true)
    try {
      if (login) await api.post('/api/auth/login', { identifier: String(f.get('identifier')).trim(), password: f.get('password') })
      else {
        const [first, ...rest] = String(f.get('name')).trim().split(/\s+/)
        const email = String(f.get('email')).trim()
        const uname = (username || suggestUsername(email)).trim()
        if (!uname) {
          setShowUsername(true)
          throw new Error('Pick a username (3-32 letters, digits, dot, dash or underscore).')
        }
        await api.post('/api/auth/signup', {
          first_name: first,
          last_name: rest.join(' '),
          username: uname,
          email,
          password: f.get('password'),
          newsletter: newsletterPref.get(),
        })
      }
      await session.refresh()
      const who = session.user && !session.user.needs_name ? session.user.first_name : session.user?.username
      toast(login ? `Welcome back, ${who}.` : `Welcome to Scent Atlas, ${who}.`)
      authDialog.close(true)
    } catch (ex) {
      const msg = errorText(ex)
      if (/username/i.test(msg)) setShowUsername(true)
      setErr(msg)
      setBusy(false)
      const pw = form.elements.namedItem('password') as HTMLInputElement | null
      if (pw) {
        pw.value = ''
        pw.focus()
      }
    }
  }

  return (
    <Dialog open={!!req} onOpenChange={(o) => !o && authDialog.close(false)}>
      <DialogContent className="max-h-[calc(100svh-24px)] overflow-y-auto sm:max-w-[400px]">
        <DialogHeader className="items-center text-center">
          <Logo size={44} />
          <DialogTitle className="mt-2 text-xl tracking-tight">{forgot ? 'Reset your password' : login ? 'Welcome back' : 'Create your account'}</DialogTitle>
          <DialogDescription>
            {forgot
              ? "Enter your username or email and we'll email you a link to choose a new password."
              : req?.reason || (login ? 'Sign in to your collection, combos and saved searches.' : 'Rank your collection, share layering combos and vote.')}
          </DialogDescription>
        </DialogHeader>
        {forgot ? (
          <ForgotPasswordForm back={() => (setForgot(false), setErr(''))} />
        ) : (
        <>
        {google !== 'off' && (
          <div className="flex flex-col gap-4">
            <GoogleButton className="w-full" label={login ? 'Continue with Google' : 'Sign up with Google'} />
            <OrDivider>{login ? 'or with your password' : 'or with your email'}</OrDivider>
          </div>
        )}
        <form key={mode} noValidate onSubmit={submit} className="flex flex-col gap-4">
          {login ? (
            <Field id="au-id" label="Username or email">
              <Input id="au-id" name="identifier" autoComplete="username" required maxLength={254} autoCapitalize="none" spellCheck={false} autoFocus />
            </Field>
          ) : (
            <>
              <Field id="au-name" label="Your name">
                <Input id="au-name" name="name" autoComplete="name" required maxLength={81} placeholder="First and last name" autoFocus />
              </Field>
              <Field id="au-mail" label="Email">
                <Input
                  id="au-mail"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={254}
                  onChange={(e) => !ownUsername && setUsername(suggestUsername(e.target.value))}
                />
              </Field>
              {showUsername ? (
                <Field id="au-user" label="Username" hint="3-32 letters, digits, dot, dash or underscore. Friends find you by it.">
                  <Input
                    id="au-user"
                    name="username"
                    autoComplete="username"
                    required
                    minLength={3}
                    maxLength={32}
                    pattern="[A-Za-z0-9][A-Za-z0-9_.\-]{2,31}"
                    autoCapitalize="none"
                    spellCheck={false}
                    value={username}
                    onChange={(e) => (setUsername(e.target.value), setOwnUsername(true))}
                  />
                </Field>
              ) : null}
            </>
          )}
          <Field id="au-pw" label="Password" hint={login ? undefined : 'At least 8 characters.'}>
            <Input id="au-pw" name="password" type="password" autoComplete={login ? 'current-password' : 'new-password'} required minLength={login ? undefined : 8} maxLength={128} />
          </Field>
          {login && passwordReset && (
            <button
              type="button"
              className="-mt-2 self-end text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
              onClick={() => (setForgot(true), setErr(''))}
            >
              Forgot password?
            </button>
          )}
          {!login && !showUsername && username && (
            <p className="-mt-1 text-xs text-muted-foreground">
              Your username will be <span className="font-medium text-foreground">@{username}</span>.{' '}
              <button type="button" className="font-medium text-foreground underline underline-offset-2" onClick={() => setShowUsername(true)}>
                Change
              </button>
            </p>
          )}
          {!login && <NewsletterConsent />}
          <FormError>{err}</FormError>
          <Button type="submit" size="lg" disabled={busy}>
            {busy ? (login ? 'Signing in…' : 'Creating…') : login ? 'Sign in' : 'Create account'}
          </Button>
          <p className="text-center text-sm text-muted-foreground">
            {login ? 'New here? ' : 'Already have an account? '}
            <button type="button" className="font-medium text-foreground underline underline-offset-4" onClick={() => (setMode(login ? 'signup' : 'login'), setErr(''))}>
              {login ? 'Create an account' : 'Sign in'}
            </button>
          </p>
          <p className="text-center text-xs text-muted-foreground">
            Browsing and searching never need an account.{' '}
            <a href="#/privacy" onClick={() => authDialog.close(false)} className="underline underline-offset-2 hover:text-foreground">
              Privacy
            </a>
          </p>
        </form>
        </>
        )}
      </DialogContent>
    </Dialog>
  )
}

/** "Forgot password?": asks for the username or email; the server answers the same whether or not it matches. */
function ForgotPasswordForm({ back }: { back: () => void }) {
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  const [sent, setSent] = useState('')
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    if (!form.checkValidity()) return form.reportValidity()
    const f = new FormData(form)
    setErr('')
    setBusy(true)
    try {
      const r = await api.post<{ message: string }>('/api/auth/forgot', { identifier: String(f.get('identifier')).trim() })
      setSent(r.message)
    } catch (ex) {
      setErr(errorText(ex, 'Could not send the reset link.'))
    }
    setBusy(false)
  }
  if (sent)
    return (
      <div className="flex flex-col gap-4">
        <p role="status" className="rounded-md bg-muted px-3 py-2 text-sm">
          {sent}
        </p>
        <Button type="button" variant="outline" onClick={back}>
          Back to sign in
        </Button>
      </div>
    )
  return (
    <form noValidate onSubmit={submit} className="flex flex-col gap-4">
      <Field id="fp-id" label="Username or email">
        <Input id="fp-id" name="identifier" autoComplete="username" required maxLength={254} autoCapitalize="none" spellCheck={false} autoFocus />
      </Field>
      <FormError>{err}</FormError>
      <Button type="submit" size="lg" disabled={busy}>
        {busy ? 'Sending…' : 'Email me a link'}
      </Button>
      <p className="text-center text-sm text-muted-foreground">
        Remembered it?{' '}
        <button type="button" className="font-medium text-foreground underline underline-offset-4" onClick={back}>
          Sign in
        </button>
      </p>
    </form>
  )
}

/** Opened by the emailed link (#/<page>?reset=<token>): choose a new password, then you are signed in. */
export function ResetPasswordDialog() {
  const { path, params } = useLocation()
  const token = params.get('reset')
  const [done, setDone] = useState<string | null>(null)
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  const open = !!token && token !== done
  function close() {
    setDone(token)
    setErr('')
    const p = new URLSearchParams(params)
    p.delete('reset')
    const q = p.toString()
    history.replaceState(null, '', `#${path}${q ? '?' + q : ''}`) // the token leaves the address bar and history
  }
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    if (!form.checkValidity()) return form.reportValidity()
    const f = new FormData(form)
    if (f.get('new') !== f.get('new2')) return setErr('The new passwords do not match.')
    setBusy(true)
    setErr('')
    try {
      await api.post('/api/auth/reset', { token, new_password: f.get('new') })
      await session.refresh()
      close()
      toast(`Password changed. You're signed in${session.user ? `, ${session.user.needs_name ? session.user.username : session.user.first_name}` : ''}.`)
    } catch (ex) {
      setErr(errorText(ex, 'Could not reset the password.'))
    }
    setBusy(false)
  }
  return (
    <Dialog open={open} onOpenChange={(o) => !o && close()}>
      {/* A stray tap outside, or focus leaving for a password manager, must not throw the one-time link away. */}
      <DialogContent className="sm:max-w-[400px]" onInteractOutside={(e) => e.preventDefault()}>
        <DialogHeader>
          <DialogTitle>Choose a new password</DialogTitle>
          <DialogDescription>This signs you out on your other devices.</DialogDescription>
        </DialogHeader>
        <form noValidate onSubmit={submit} className="flex flex-col gap-4">
          <Field id="rp-new" label="New password" hint="At least 8 characters; not a common password.">
            <Input id="rp-new" name="new" type="password" autoComplete="new-password" required minLength={8} maxLength={128} autoFocus />
          </Field>
          <Field id="rp-new2" label="Repeat new password">
            <Input id="rp-new2" name="new2" type="password" autoComplete="new-password" required minLength={8} maxLength={128} />
          </Field>
          <FormError>{err}</FormError>
          <Button type="submit" disabled={busy}>
            {busy ? 'Saving…' : 'Set new password'}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export function PasswordDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  const first = useSession().user?.has_password === false
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    if (!form.checkValidity()) return form.reportValidity()
    const f = new FormData(form)
    if (f.get('new') !== f.get('new2')) return setErr('The new passwords do not match.')
    setBusy(true)
    setErr('')
    try {
      await api.post('/api/auth/password', { current_password: f.get('cur') || '', new_password: f.get('new') })
      toast(first ? 'Password set. You can now also sign in with it.' : 'Password changed.')
      if (first) await session.refresh()
      onOpenChange(false)
    } catch (ex) {
      setErr(errorText(ex, 'Could not change the password.'))
    }
    setBusy(false)
  }
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[400px]">
        <DialogHeader>
          <DialogTitle>{first ? 'Set a password' : 'Change password'}</DialogTitle>
          <DialogDescription>
            {first ? 'You sign in with Google. A password lets you sign in with your email too.' : 'Other devices are signed out when you change your password.'}
          </DialogDescription>
        </DialogHeader>
        <form noValidate onSubmit={submit} className="flex flex-col gap-4">
          {!first && (
            <Field id="pw-cur" label="Current password">
              <Input id="pw-cur" name="cur" type="password" autoComplete="current-password" required maxLength={128} autoFocus />
            </Field>
          )}
          <Field id="pw-new" label="New password" hint="At least 8 characters; not a common password.">
            <Input id="pw-new" name="new" type="password" autoComplete="new-password" required minLength={8} maxLength={128} />
          </Field>
          <Field id="pw-new2" label="Repeat new password">
            <Input id="pw-new2" name="new2" type="password" autoComplete="new-password" required minLength={8} maxLength={128} />
          </Field>
          <FormError>{err}</FormError>
          <Button type="submit" disabled={busy}>
            {first ? 'Set password' : 'Change password'}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export function DeleteAccountDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  const noPassword = useSession().user?.has_password === false
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    if (!form.checkValidity()) return form.reportValidity()
    const f = new FormData(form)
    if (noPassword && String(f.get('confirm')).trim().toUpperCase() !== 'DELETE') return setErr('Type DELETE to confirm.')
    setBusy(true)
    setErr('')
    try {
      await api.post('/api/auth/delete', { password: f.get('password') || '' })
      await session.refresh()
      onOpenChange(false)
      toast('Your account has been deleted.')
      if (['/atlas', '/collection'].includes(parseHash().path)) go('/notes')
    } catch (ex) {
      setErr(errorText(ex, 'Could not delete the account.'))
    }
    setBusy(false)
  }
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[420px]">
        <DialogHeader>
          <DialogTitle>Delete account</DialogTitle>
          <DialogDescription>This permanently deletes your account, favorites, collection, ratings, notes, saved searches and history. It cannot be undone.</DialogDescription>
        </DialogHeader>
        <form noValidate onSubmit={submit} className="flex flex-col gap-4">
          {noPassword ? (
            <Field id="del-confirm" label="Type DELETE to confirm">
              <Input id="del-confirm" name="confirm" required maxLength={10} autoCapitalize="characters" autoComplete="off" spellCheck={false} autoFocus />
            </Field>
          ) : (
            <Field id="del-pw" label="Confirm with your password">
              <Input id="del-pw" name="password" type="password" autoComplete="current-password" required maxLength={128} autoFocus />
            </Field>
          )}
          <FormError>{err}</FormError>
          <Button type="submit" variant="destructive" disabled={busy}>
            Delete my account
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
