import { useEffect, useState, type ReactNode } from 'react';
import {
  ArrowRight, BadgeCheck, BarChart3, Camera, ChevronDown, Download, Eye, Gift, HeartHandshake,
  Link2, Lock, Search, Share2, ShieldCheck, Sparkles, TrendingUp, Users, X,
} from 'lucide-react';
import { api } from '../api';
import { useAuth } from '../auth';
import { CreatorCardView } from '../components/CreatorCard';
import { PlatformIcon } from '../components/PlatformIcon';
import { Photo } from '../components/People';
import { Link } from '../router';
import { CATEGORIES } from '../../shared/categories';
import { PLATFORM_LABELS, PLATFORMS, type CreatorCard } from '../../shared/types';

/** Public landing page shown at "/" to signed-out visitors. */
export function Landing() {
  const { config } = useAuth();
  const [featured, setFeatured] = useState<CreatorCard[]>([]);

  useEffect(() => {
    api<{ items: CreatorCard[] }>('/api/creators?sort=engagement').then((r) => setFeatured(r.items.slice(0, 6)), () => {});
  }, []);

  return (
    <div className="space-y-20 pb-4 sm:space-y-28">
      {/* Hero */}
      <section className="grid items-center gap-10 pt-10 sm:pt-16 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
        <div>
          <span className="chip"><ShieldCheck size={14} /> Stats verified directly from each platform</span>
          <h1 className="mt-5 text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
            Creators with <span className="text-brand-700">real numbers.</span> Brands who can trust them.
          </h1>
          <p className="mt-5 max-w-xl text-lg text-muted">
            CreatorTrack pulls Instagram, TikTok and YouTube stats straight from the platforms themselves. No screenshots, no guesswork.
            Free for creators, always.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/signup?role=creator" className="btn-primary px-6 py-3 text-base"><Sparkles size={18} /> I'm a creator: join free</Link>
            <Link href="/creators" className="btn-secondary px-6 py-3 text-base"><Search size={18} /> Find creators</Link>
          </div>
          <p className="mt-4 text-sm text-muted">Brands: browse headline stats without an account. <Link href="/signup?role=brand" className="font-semibold text-brand-700 hover:underline">Sign up free</Link> for full reports and PDFs.</p>
        </div>
        <HeroVisual />
      </section>

      {/* Platforms */}
      <section className="card flex flex-col items-center gap-5 px-6 py-6 sm:flex-row sm:justify-between">
        <p className="text-center text-sm font-medium text-muted sm:text-left">Connected through each platform's official sign-in.<br className="hidden sm:block" /> We never ask for passwords.</p>
        <div className="flex flex-wrap justify-center gap-3">
          {PLATFORMS.map((p) => {
            const off = config?.platforms[p] === 'off';
            return (
              <span key={p} className={`flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-semibold ${off ? 'opacity-60' : ''}`}>
                <PlatformIcon platform={p} size={18} /> {PLATFORM_LABELS[p]}
                {off && <span className="rounded-full bg-canvas px-2 py-0.5 text-xs font-medium text-muted">Coming soon</span>}
              </span>
            );
          })}
        </div>
      </section>

      {/* People */}
      <section>
        <SectionHeading eyebrow="Made for local creators" title="Whatever you create, show it with real numbers" sub="Food, fashion, travel, tech, comedy and more. Every creator gets the same verified profile, whether you have 2,000 followers or 2 million." />
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {([
            ['food', 'Food creator holding a bowl of food', 'Food & Drink', 'Recipes, reviews and street food'],
            ['fashion', 'Fashion creator filming on a phone', 'Fashion & Beauty', 'Looks, hauls and tutorials'],
            ['travel', 'Travel creator with a backpack in the hills', 'Travel', 'Hidden spots and weekend trips'],
          ] as const).map(([name, alt, title, text]) => (
            <figure key={name} className="card overflow-hidden">
              <Photo name={name} alt={alt} className="aspect-[4/3]" />
              <figcaption className="p-5">
                <div className="font-semibold">{title}</div>
                <p className="mt-1 text-sm text-muted">{text}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works">
        <SectionHeading eyebrow="How it works" title="Two minutes to a verified profile" />
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <Steps
            who="For creators"
            image={<Photo name="studio" alt="A creator at a desk checking their stats" className="-mx-6 -mt-6 mb-6 aspect-[16/7] sm:-mx-8 sm:-mt-8" />}
            icon={<Sparkles size={18} />}
            steps={[
              { title: 'Sign up free', text: 'Email or Google. Pick up to 5 categories so brands can find you.' },
              { title: 'Connect your accounts', text: 'Approve read-only access on Instagram, TikTok or YouTube. Your stats load straight away.' },
              { title: 'Share your verified link', text: 'One link for your bio and pitches, kept up to date every day.' },
            ]}
            cta={<Link href="/signup?role=creator" className="btn-primary">Create my profile <ArrowRight size={16} /></Link>}
          />
          <Steps
            who="For brands"
            image={<Photo name="brand" alt="A marketing team reviewing a creator report" className="-mx-6 -mt-6 mb-6 aspect-[16/7] sm:-mx-8 sm:-mt-8" />}
            icon={<Users size={18} />}
            steps={[
              { title: 'Search and filter', text: 'By category, platform, follower size, engagement and location.' },
              { title: 'Compare real numbers', text: 'Headline stats are public. Verify your email for audience, growth and top posts.' },
              { title: 'Download the report', text: 'A PDF with every platform in one place, ready to share with your team.' },
            ]}
            cta={<Link href="/creators" className="btn-secondary">Browse creators <ArrowRight size={16} /></Link>}
          />
        </div>
      </section>

      {/* Why verified */}
      <section>
        <SectionHeading eyebrow="Why verified matters" title="Screenshots can be edited. Platform data can't." />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="card p-6 sm:p-8">
            <div className="flex items-center gap-2 font-semibold text-muted"><Camera size={18} /> The usual way</div>
            <ul className="mt-5 space-y-3 text-sm">
              {['Screenshots sent over WhatsApp', 'Numbers weeks or months old', 'No way to spot bought followers', 'Every creator in a different format'].map((t) => (
                <li key={t} className="flex gap-3"><X size={18} className="shrink-0 text-red-500" /> {t}</li>
              ))}
            </ul>
          </div>
          <div className="card border-brand-300 bg-brand-50/60 p-6 sm:p-8">
            <div className="flex items-center gap-2 font-semibold text-brand-800"><BadgeCheck size={18} /> With CreatorTrack</div>
            <ul className="mt-5 space-y-3 text-sm">
              {['Pulled directly from the platform', 'Refreshed automatically every day', 'Engagement rate and growth history', 'One consistent report for every creator'].map((t) => (
                <li key={t} className="flex gap-3"><BadgeCheck size={18} className="shrink-0 text-brand-700" /> {t}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Creator features */}
      <section>
        <SectionHeading eyebrow="Free for creators, always" title="Your own analytics dashboard" sub="Everything you need to understand your audience and pitch to brands, at no cost." />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Feature icon={<TrendingUp size={20} />} title="Growth tracking" text="Followers and engagement over time, across every platform you connect." />
          <Feature icon={<BarChart3 size={20} />} title="Content insights" text="Your top posts, best day to post, and which formats perform best." />
          <Feature icon={<Users size={20} />} title="Audience breakdown" text="Age, gender and top countries, where the platform provides them." />
          <Feature icon={<Eye size={20} />} title="Brand interest" text="See how many brands viewed your profile and full report each week." />
          <Feature icon={<Download size={20} />} title="Free media kit" text="Download a clean PDF of your verified stats to send with any pitch." />
          <Feature icon={<Gift size={20} />} title="Invite friends" text="Share your link on WhatsApp. Bring 5 creators to earn the Community Builder badge." />
        </div>
      </section>

      {/* Featured creators */}
      {featured.length > 0 && (
        <section>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading eyebrow="On CreatorTrack" title="Featured creators" left />
            <Link href="/creators" className="btn-ghost self-start sm:self-auto">See all creators <ArrowRight size={16} /></Link>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((c) => <CreatorCardView key={c.id} card={c} />)}
          </div>
        </section>
      )}

      {/* Categories */}
      <section>
        <SectionHeading eyebrow="Browse by category" title="Find the right voice for your brand" />
        <div className="mx-auto mt-8 flex max-w-4xl flex-wrap justify-center gap-2">
          {CATEGORIES.map((c) => (
            <Link key={c.id} href={`/creators?category=${c.id}`} className="rounded-full border border-line bg-white px-4 py-2 text-sm font-medium transition hover:border-brand-300 hover:bg-brand-50 hover:text-brand-800">
              {c.label}
            </Link>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section>
        <SectionHeading eyebrow="Questions" title="Frequently asked" />
        <div className="mx-auto mt-8 max-w-3xl divide-y divide-line rounded-2xl border border-line bg-white">
          {FAQ.map(([q, a]) => (
            <details key={q} className="group px-5 py-4 sm:px-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">
                {q}
                <ChevronDown size={18} className="shrink-0 text-muted transition group-open:rotate-180" />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted">{a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="overflow-hidden rounded-3xl bg-brand-800 text-center text-white">
        <Photo name="community" alt="A group of creators laughing together at a café" className="h-44 sm:h-72" />
        <div className="px-6 pb-12 pt-8 sm:px-12 sm:pb-16">
        <HeartHandshake size={36} className="mx-auto text-brand-200" />
        <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">Let your numbers speak for you.</h2>
        <p className="mx-auto mt-3 max-w-xl text-brand-100">Join creators across Sri Lanka showing brands their real reach. It's free, and it always will be.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/signup?role=creator" className="btn bg-white px-6 py-3 text-base text-brand-800 hover:bg-brand-50"><Sparkles size={18} /> Join as a creator</Link>
          <Link href="/signup?role=brand" className="btn border border-brand-500 px-6 py-3 text-base text-white hover:bg-brand-700"><Users size={18} /> Join as a brand</Link>
        </div>
        </div>
      </section>
    </div>
  );
}

const FAQ: [string, string][] = [
  ['Is it really free for creators?', 'Yes. Creating a profile, connecting accounts, your dashboard and your media kit are free, and always will be. Brands are the only side that may pay, for detailed reports in future.'],
  ['Do you need my password?', "No. You connect through Instagram's, TikTok's or Google's own sign-in screen and approve read-only access. We never see or store your password, and we can't post on your behalf."],
  ['What data do brands see?', 'Anyone can see your headline stats: followers, engagement rate, average views and categories. Brands with a verified email can also see your audience breakdown, growth and recent posts, and download a PDF report.'],
  ['Which accounts can I connect?', 'YouTube channels, TikTok accounts, and Instagram Creator or Business accounts (switching from a personal account is free and takes a minute in the Instagram app).'],
  ['How often are stats updated?', 'Every connected account is refreshed automatically once a day. Each profile shows when it was last verified.'],
  ['Can I remove my data?', 'Any time. Disconnect a platform to delete its data, or delete your account from Settings to remove everything.'],
];

function SectionHeading({ eyebrow, title, sub, left }: { eyebrow: string; title: string; sub?: string; left?: boolean }) {
  return (
    <div className={left ? '' : 'mx-auto max-w-2xl text-center'}>
      <div className="text-sm font-semibold text-brand-700">{eyebrow}</div>
      <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
      {sub && <p className="mt-3 text-lg text-muted">{sub}</p>}
    </div>
  );
}

function Steps({ who, icon, steps, cta, image }: { who: string; icon: ReactNode; steps: { title: string; text: string }[]; cta: ReactNode; image?: ReactNode }) {
  return (
    <div className="card flex flex-col overflow-hidden p-6 sm:p-8">
      {image}
      <div className="flex items-center gap-2 font-semibold text-brand-800">{icon} {who}</div>
      <ol className="mt-6 flex-1 space-y-6">
        {steps.map((s, i) => (
          <li key={s.title} className="flex gap-4">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-100 text-sm font-bold text-brand-800">{i + 1}</span>
            <div>
              <div className="font-semibold">{s.title}</div>
              <p className="mt-1 text-sm text-muted">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="mt-8">{cta}</div>
    </div>
  );
}

function Feature({ icon, title, text }: { icon: ReactNode; title: string; text: string }) {
  return (
    <div className="card p-6">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-100 text-brand-700">{icon}</div>
      <h3 className="mt-4 font-semibold">{title}</h3>
      <p className="mt-1.5 text-sm text-muted">{text}</p>
    </div>
  );
}

/** Illustrative profile card for the hero. Clearly labelled as an example, not a real creator. */
function HeroVisual() {
  const bars = [38, 44, 41, 52, 58, 55, 66, 72, 70, 81, 88, 94];
  return (
    <div className="relative mx-auto w-full max-w-md pb-24 sm:pb-10 lg:max-w-none lg:pl-10">
      <Photo name="hero" alt="A creator filming a video on her phone" className="aspect-[5/6] rounded-3xl" />
      <div className="absolute right-3 top-4 flex items-center gap-2 rounded-xl border border-line bg-white px-3 py-2 text-xs font-semibold shadow-lg">
        <Link2 size={14} className="text-brand-700" /> creatortrack.online/c/you <Share2 size={12} className="text-muted" />
      </div>
      <div className="card absolute bottom-0 left-0 w-[min(300px,85%)] p-4 shadow-xl shadow-brand-900/10">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700"><BadgeCheck size={14} /> Verified today</div>
          <span className="rounded-full bg-canvas px-2 py-0.5 text-[11px] font-medium text-muted">Example</span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          <MiniStat label="Followers" value="48.2K" />
          <MiniStat label="Engage." value="5.6%" />
          <MiniStat label="Avg views" value="21K" />
        </div>
        <div className="mt-3 flex h-10 items-end gap-1" aria-hidden="true">
          {bars.map((h, i) => <div key={i} className="flex-1 rounded-t bg-brand-500/80" style={{ height: `${h}%` }} />)}
        </div>
        <div className="mt-3 flex items-center justify-between border-t border-line pt-3">
          <div className="flex gap-2.5">{PLATFORMS.map((p) => <PlatformIcon key={p} platform={p} size={16} />)}</div>
          <span className="flex items-center gap-1 text-xs font-semibold text-brand-700"><Lock size={12} /> Full report</span>
        </div>
      </div>
    </div>
  );
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="eyebrow">{label}</div>
      <div className="mt-0.5 text-lg font-bold tabular-nums">{value}</div>
    </div>
  );
}
