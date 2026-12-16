// Privacy policy: what Scent Atlas keeps, why, who sees it and how to change or remove it. Every statement here
// describes what the code does (accounts: app/user_api.py, Google: app/google_auth.py, visits: app/analytics.py,
// visibility: app/social_api.py, marketplace: app/market_api.py). Change the page when the behaviour changes.
import type { ViewProps } from '@/App'
import { Page, PageHeader } from '@/components/page'

const UPDATED = '16 December 2026'

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-2 border-t py-7 md:grid-cols-[200px_minmax(0,1fr)] md:gap-10">
      <h2 className="text-base font-semibold tracking-[-0.01em]">{title}</h2>
      <div className="flex flex-col gap-3 text-[15px] leading-relaxed text-muted-foreground [&_b]:font-medium [&_b]:text-foreground [&_li]:pl-1 [&_ul]:list-disc [&_ul]:pl-5">
        {children}
      </div>
    </section>
  )
}

export default function PrivacyView(_: ViewProps) {
  return (
    <Page className="max-w-4xl">
      <PageHeader title="Privacy policy" description={`What we keep, why, who sees it, and how to change or remove it. Last updated ${UPDATED}.`} className="mb-8" />

      <Section title="In short">
        <ul>
          <li>Browsing and searching need no account and no personal details.</li>
          <li>We never sell or rent your data, show no advertising and use no third-party trackers.</li>
          <li>Your collection is visible only to you and your friends.</li>
          <li>You can unsubscribe from the newsletter and delete your account at any time from the account menu.</li>
        </ul>
      </Section>

      <Section title="Your account">
        <p>When you create an account we keep:</p>
        <ul>
          <li>
            <b>Your name, username and email address</b>, and a profile photo if you add one.
          </li>
          <li>
            <b>Your password</b>, stored only as a salted, one-way hash (argon2id) that cannot be turned back into the password.
          </li>
          <li>
            <b>What you add</b>: your collection, wishlist and ratings, rankings, the log of what you wore (private to you), favourites, reviews, private notes, saved searches, the recent history of
            what you looked at, your friends, and, if you use them, your delivery address, marketplace listings and messages.
          </li>
        </ul>
        <p>
          <b>Signing in with Google:</b> Google tells us your name, your email address and an ID for your Google account, and nothing else: no contacts,
          calendar or other data. We use them to create your account and to recognise you the next time.
        </p>
      </Section>

      <Section title="Email and the newsletter">
        <p>Your email address is used to identify your account and, if you agreed to it, to send you the Scent Atlas newsletter.</p>
        <p>
          It carries new releases, layering ideas and community favourites, a couple of times a month at most. In the EU, the EEA and the UK the newsletter
          box on the sign-up form starts unticked, and you get the newsletter only if you tick it. Elsewhere it starts ticked and you can untick it. We go by
          your device's time zone to tell which applies. We keep the date you agreed. You can unsubscribe with the link in any newsletter or with <b>Newsletter</b> in
          the account menu, and we stop sending it.
        </p>
      </Section>

      <Section title="Who sees what">
        <ul>
          <li>
            <b>Anyone</b> can read the reviews you write, shown with your name.
          </li>
          <li>
            <b>Every signed-in member</b> can see your name, username, photo, when you joined and simple counts.
          </li>
          <li>
            <b>Your friends</b> (people whose friend request you accepted) can also see your shelf, rankings, favourites and scent profile.
          </li>
          <li>
            <b>Only you</b> see your private notes, history, saved searches, email address and delivery address.
          </li>
          <li>
            <b>Marketplace:</b> listings are visible to members, with the pickup area shown to about a kilometre; the exact point stays with you. Messages
            are seen only by the two members in the conversation.
          </li>
        </ul>
      </Section>

      <Section title="Visit statistics">
        <p>
          To learn which parts of the site people use, Scent Atlas counts its own page visits. For each page we record the page, the time, a random visitor
          ID your browser keeps, your account if you are signed in, the site that sent you (first page only), whether you use a phone, tablet or computer,
          the browser family and your device's time zone.
        </p>
        <p>
          We do not store IP addresses (they are used only briefly, in memory, to stop abuse), we use no Google Analytics or similar service, and visit
          records are deleted after about 13 months.
        </p>
      </Section>

      <Section title="Cookies and storage">
        <ul>
          <li>
            <b>A sign-in cookie</b> keeps you signed in (up to 30 days of inactivity). A second, short-lived cookie protects the Google sign-in step and is
            removed when it finishes.
          </li>
          <li>
            <b>Your browser's local storage</b> keeps your theme choice, your marketplace currency, the random visitor ID used for visit statistics and, if you set one, the location the home page uses for the weather (it never leaves your browser except as described under Other services).
          </li>
        </ul>
        <p>There are no advertising or cross-site tracking cookies.</p>
      </Section>

      <Section title="Other services">
        <p>We share personal data only with the services needed to run the site, and only for that purpose:</p>
        <ul>
          <li>
            <b>Hosting</b>: the site and its database run on Render, in the EU (Frankfurt).
          </li>
          <li>
            <b>Google</b>, only when you choose to sign in with Google, and Google Maps when an address search uses it.
          </li>
          <li>
            <b>Weather</b>: when you give the home page a location, our server asks Open-Meteo for the weather there, sending only the position rounded to
            about 10 km (never your account or IP address), and may look up the town's name on OpenStreetMap's Photon service the same way.
          </li>
          <li>
            <b>Image servers</b>: some bottle and note images load from third-party image servers, which, like any website, receive your browser's standard
            request details such as your IP address.
          </li>
        </ul>
        <p>We disclose data to others only if the law requires it.</p>
      </Section>

      <Section title="Your choices">
        <ul>
          <li>
            <b>See and correct</b> your details from your profile and the account menu.
          </li>
          <li>
            <b>Stop the newsletter</b> any time, as above.
          </li>
          <li>
            <b>Delete your account</b> from the account menu. This removes your account and everything you added straight away. Past visit records stay in
            the statistics without your account attached until they expire.
          </li>
        </ul>
        <p>
          If you are in the EU or UK you also have the right to ask for a copy of your data, to object to how it is used, and to complain to your data
          protection authority.
        </p>
      </Section>

      <Section title="Contact">
        <p>
          Questions about your data or this policy, or a request to see or remove what we hold about you: write to{' '}
          <a href="mailto:omaragouz@gmail.com" className="font-medium text-foreground underline decoration-border underline-offset-[3px] hover:decoration-foreground">
            omaragouz@gmail.com
          </a>
          .
        </p>
      </Section>

      <Section title="Changes">
        <p>If we change how we use your data, we will update this page and its date, and tell members about important changes on the site.</p>
      </Section>

      <p className="border-t pt-6 text-sm text-muted-foreground">
        Perfume names, brands and bottle images belong to their respective owners. Scent Atlas is not affiliated with any brand. Catalogue data is adapted
        from open datasets by Decant and olgagmiufana1, licensed under{' '}
        <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-foreground">
          CC BY-NC-SA 4.0
        </a>
        .
      </p>
    </Page>
  )
}
