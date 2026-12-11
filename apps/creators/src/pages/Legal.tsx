import { Link } from '../router';

function Page({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-3xl py-10">
      <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
      <div className="prose-sm mt-6 grid gap-4 text-ink/90 [&_h2]:mt-4 [&_h2]:text-lg [&_h2]:font-semibold [&_li]:ml-5 [&_li]:list-disc">{children}</div>
    </div>
  );
}

const EFFECTIVE = '11 December 2026';
const X = (href: string, text: string) => <a href={href} className="underline" target="_blank" rel="noreferrer">{text}</a>;

export function Privacy() {
  return (
    <Page title="Privacy Policy">
      <p className="text-sm text-muted">Effective {EFFECTIVE}</p>
      <p>CreatorTrack (creatortrack.online, “we”, “us”) is based in Colombo, Sri Lanka. This policy explains what personal information we collect, how we use it, who can see it, and the choices you have.</p>

      <h2>What we collect</h2>
      <ul>
        <li><b>Account details you give us:</b> your name, email address and password (stored only as a secure hash), your role (creator or brand), a company name for brands, and for creators your profile: display name, bio, city, country, categories and public link name.</li>
        <li><b>Google sign-in:</b> if you sign in with Google, we receive your name, email address and Google account ID. We never see your Google password.</li>
        <li><b>Connected platforms (creators only):</b> when you connect Instagram, TikTok or YouTube, we receive your public profile details (name, username, profile picture, profile link) and statistics through each platform’s official API: follower or subscriber counts, recent posts or videos with their likes, comments, views and shares, and audience breakdowns (age, gender, country, city) where the platform provides them.</li>
        <li><b>Activity on CreatorTrack:</b> how often a creator’s profile is viewed or appears in searches, and which brand accounts have opened a creator’s full report.</li>
        <li><b>Invitations:</b> if we invite you to join, the name, email address or phone number we used to send the invitation. If a creator invites you with their referral link, we record that you joined through it.</li>
        <li><b>Technical information:</b> your IP address is used briefly to block abuse, such as repeated failed sign-ins. We do not store it.</li>
      </ul>

      <h2>How we use it</h2>
      <ul>
        <li>To run your account and sign you in.</li>
        <li>To show creators’ verified statistics on their profile and in reports to brands, and to give creators their own dashboard and media kit.</li>
        <li>To refresh connected accounts once a day, so statistics stay current.</li>
        <li>To email you about your account: email confirmation, password resets, reminders to reconnect a platform, and for creators an optional weekly summary you can switch off.</li>
        <li>To keep CreatorTrack safe, prevent abuse and fix problems.</li>
      </ul>

      <h2>Who can see your information</h2>
      <ul>
        <li><b>Anyone, without an account:</b> a creator’s profile and headline statistics (followers, engagement rate, average views, categories, city and country).</li>
        <li><b>Brands with a verified email:</b> a creator’s full report (audience breakdown, recent posts, growth history), including a downloadable PDF stamped with the brand’s name.</li>
        <li><b>Only you and CreatorTrack:</b> your email address, password, invitation details and account settings.</li>
        <li><b>Creators never see which brands viewed them:</b> only a count.</li>
      </ul>

      <h2>Service providers</h2>
      <p>We use a small number of providers to run CreatorTrack. They process data only on our behalf:</p>
      <ul>
        <li><b>Google Cloud</b> hosts the website and database, in Singapore.</li>
        <li><b>Resend</b> sends our emails.</li>
        <li><b>Instagram (Meta), TikTok and Google/YouTube</b> provide sign-in and the statistics you choose to connect, under their own privacy policies.</li>
      </ul>
      <p>We do not sell personal information or share it with advertisers. We may disclose information if required by law or to protect the safety of our users.</p>

      <h2>Cookies</h2>
      <p>We use one essential cookie to keep you signed in, for up to 30 days. We do not use advertising or tracking cookies.</p>

      <h2>Google and YouTube data</h2>
      <ul>
        <li>CreatorTrack uses YouTube API Services. When a creator connects YouTube, we read their channel details, recent videos with their view, like and comment counts, and aggregated audience reports (age, gender, country, watch time) for that channel only. Access is read-only.</li>
        <li>We use this data only to show the creator their own dashboard and media kit, and to show their verified statistics on their CreatorTrack profile and in reports to brands with a verified email. We do not use it for advertising, and we do not sell it.</li>
        <li>Access tokens are stored encrypted. Statistics are refreshed daily while the account stays connected, and deleted when the creator disconnects YouTube or deletes their account.</li>
        <li>CreatorTrack’s use and transfer of information received from Google APIs to any other app will adhere to the {X('https://developers.google.com/terms/api-services-user-data-policy', 'Google API Services User Data Policy')}, including the Limited Use requirements.</li>
        <li>By connecting YouTube you agree to the {X('https://www.youtube.com/t/terms', 'YouTube Terms of Service')}. Google’s handling of your data is described in the {X('https://policies.google.com/privacy', 'Google Privacy Policy')}.</li>
        <li>You can revoke CreatorTrack’s access at any time from your {X('https://myaccount.google.com/connections', 'Google Account security settings')}, as well as by disconnecting YouTube on your dashboard.</li>
      </ul>

      <h2>How long we keep it</h2>
      <ul>
        <li>Account and profile information is kept while your account is open.</li>
        <li>Disconnecting a platform deletes its statistics and access tokens straight away.</li>
        <li>Deleting your account removes your account, profile, connected platforms and statistics straight away. See {<Link href="/data-deletion" className="underline">deleting your data</Link>}.</li>
        <li>Expired sign-in sessions and email links are removed automatically every day.</li>
      </ul>

      <h2>Security</h2>
      <p>Connections to CreatorTrack are encrypted (HTTPS), passwords are stored only as secure hashes, and platform access tokens are encrypted at rest. No system is perfectly secure, so please use a strong password that you don’t use elsewhere.</p>

      <h2>Your rights</h2>
      <p>You can see and correct most of your information in your profile and Settings, and delete it at any time. You can also ask us for a copy of the information we hold about you, ask us to correct or delete it, or object to how we use it, by emailing privacy@creatortrack.online. We reply within 30 days. These rights include those under Sri Lanka’s Personal Data Protection Act, No. 9 of 2022.</p>

      <h2>Age</h2>
      <p>CreatorTrack is for people aged 18 and over. If we learn that an account belongs to someone younger, we will delete it.</p>

      <h2>Changes to this policy</h2>
      <p>If we change this policy we will update the date at the top, and for significant changes we will email registered users before they take effect.</p>

      <h2>Contact</h2>
      <p>Questions or requests: privacy@creatortrack.online</p>
    </Page>
  );
}

export function Terms() {
  return (
    <Page title="Terms of Service">
      <p className="text-sm text-muted">Effective {EFFECTIVE}</p>
      <p>These terms apply to your use of CreatorTrack (creatortrack.online, “we”, “us”), based in Colombo, Sri Lanka. By creating an account or using the site, you agree to them and to our {<Link href="/privacy" className="underline">Privacy Policy</Link>}.</p>

      <h2>1. Who can use CreatorTrack</h2>
      <ul>
        <li>You must be 18 or over.</li>
        <li>If you sign up as a brand, you confirm you are allowed to act for the company you name.</li>
      </ul>

      <h2>2. Your account</h2>
      <ul>
        <li>Give accurate information and keep it up to date.</li>
        <li>Keep your password safe. You are responsible for activity on your account.</li>
        <li>One person or company per account.</li>
      </ul>

      <h2>3. Creators</h2>
      <ul>
        <li>CreatorTrack is free for creators, always.</li>
        <li>Only connect accounts you own or manage. By connecting an account, you allow us to collect its statistics through the platform’s official API and show them as described in our Privacy Policy.</li>
        <li>You can disconnect a platform or delete your account at any time.</li>
        <li>Creators who connect YouTube agree to be bound by the {X('https://www.youtube.com/t/terms', 'YouTube Terms of Service')}.</li>
      </ul>

      <h2>4. Brands</h2>
      <ul>
        <li>Reports and PDFs are for your own evaluation of creators. Do not resell, publish or redistribute them.</li>
        <li>Contact creators respectfully and only about genuine work opportunities.</li>
        <li>Full reports are currently free with a verified email. We may charge for reports in future; we will announce any pricing in advance and it will not apply to anything already provided.</li>
      </ul>

      <h2>5. Things you must not do</h2>
      <ul>
        <li>Use fake, bought or automated followers or engagement, or otherwise mislead brands about your reach.</li>
        <li>Impersonate another person or business.</li>
        <li>Copy, scrape or collect data from CreatorTrack by automated means.</li>
        <li>Harass, spam or abuse other users.</li>
        <li>Interfere with the site’s security or try to get around its limits.</li>
        <li>Use CreatorTrack for anything unlawful.</li>
      </ul>

      <h2>6. Statistics and no guarantees</h2>
      <ul>
        <li>Statistics come from each platform’s official API and are shown as provided. They can be delayed, incomplete or changed by the platform.</li>
        <li>CreatorTrack is provided “as is”. We do not guarantee that the site will always be available or error-free, or that any creator or campaign will achieve particular results.</li>
      </ul>

      <h2>7. Responsibility</h2>
      <ul>
        <li>Any agreement between a brand and a creator is between them. CreatorTrack is not a party to it.</li>
        <li>To the extent the law allows, CreatorTrack is not liable for indirect or consequential losses, such as lost profits or lost opportunities, arising from use of the site. Nothing in these terms limits liability that cannot be limited by law.</li>
      </ul>

      <h2>8. Your content</h2>
      <p>You keep ownership of your profile content. You give us permission to display it, and your connected statistics, on CreatorTrack and in reports for as long as your account is open.</p>

      <h2>9. Suspension and closing accounts</h2>
      <p>We may hide profiles or suspend accounts that break these terms or are fake, misleading or abusive. You can close your account at any time from Settings.</p>

      <h2>10. Changes</h2>
      <p>We may update these terms. We will change the date at the top, and email registered users before significant changes take effect. Continuing to use CreatorTrack after that means you accept the new terms.</p>

      <h2>11. Governing law</h2>
      <p>These terms are governed by the laws of Sri Lanka, and the courts of Colombo have jurisdiction.</p>

      <h2>12. Contact</h2>
      <p>hello@creatortrack.online</p>
    </Page>
  );
}

export function DataDeletion() {
  return (
    <Page title="Deleting your data">
      <p>You can remove your data from CreatorTrack at any time:</p>
      <ul>
        <li><b>One platform:</b> sign in, open your dashboard, and press disconnect next to the platform. Its data is deleted straight away.</li>
        <li><b>Everything:</b> sign in, go to <Link href="/settings" className="underline">Settings</Link> and use “Delete my account”. Your account, profile, connected platforms and statistics are permanently deleted.</li>
        <li>You can also remove CreatorTrack’s access from inside Instagram, TikTok or your Google account settings. We stop receiving data immediately, and your profile shows its last verified date.</li>
        <li>Can’t sign in? Email privacy@creatortrack.online from your account’s address and we’ll delete it within 30 days.</li>
      </ul>
    </Page>
  );
}

export function NotFound() {
  return (
    <div className="py-20 text-center">
      <h1 className="text-2xl font-bold">Page not found</h1>
      <Link href="/" className="btn-primary mt-6">Go home</Link>
    </div>
  );
}
