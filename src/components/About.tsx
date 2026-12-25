import { profile } from '../content/profile'
import { asset } from '../lib'

export function About() {
  return (
    <section id="about" className="bg-grass">
      <div className="wrap grid items-end gap-x-14 gap-y-8 pt-14 sm:pt-20 md:grid-cols-[minmax(0,1fr)_minmax(0,300px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,360px)]">
        <div className="pb-4 md:pb-20">
          <h2>Hello, I’m Srinikethan</h2>
          <div className="mt-7 max-w-[64ch] space-y-4">
            {profile.about.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
          </div>
          <dl className="mt-9 grid gap-x-10 gap-y-5 sm:grid-cols-2">
            {[['Full name', profile.fullName], ['Studying', profile.degree], ['College', profile.college], ['Interested in', profile.interests.join(', ')]].map(([k, v]) => (
              <div key={k}><dt className="font-pixel text-2xl leading-tight text-gold">{k}</dt><dd className="leading-snug">{v}</dd></div>
            ))}
          </dl>
        </div>
        <img src={asset('images/builds/explorer.webp')} width={720} height={960} loading="lazy" alt="Block character in an orange top and headphones, waving" className="mx-auto w-[min(230px,60vw)] md:w-full" />
      </div>
    </section>
  )
}
