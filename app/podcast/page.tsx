'use client'


import { useState } from 'react'
import './podcast.css'


const guests = [
  {
    number: '01',
    name: 'Firuz Alimov',
    company: 'Aether Builders',
    episode: 'He Optimizes 60+ Businesses as a Side Hobby with AI Automation',
    image: '/images/podcast/firuz-alimov.png',
    position: 'right bottom',
    href: 'https://x.com/pukerrainbrow/status/2100948456454111738?s=20',
  },
  {
    number: '02',
    name: 'Kiko Zang',
    href: 'https://x.com/pukerrainbrow/status/2102427199743959359?s=20',
    company: 'Chomp.fyi',
    episode: 'She Raised $3.6M to Find Out What You Really Think',
    image: '/images/podcast/kiko-zang.png',
    position: 'right bottom',
  },
  {
    number: '03',
    name: 'Christine',
    href: 'https://x.com/pukerrainbrow/status/2103876752305017095?s=20',
    company: 'Axis Robotics',
    episode: 'This $12M Robotics Startup Pays You to Train Robots',
    image: '/images/podcast/christine.png',
    position: 'right bottom',
  },
  {
    number: '04',
    name: 'Filip Panoski',
    href: 'https://x.com/pukerrainbrow/status/2107120626037387565?s=20',
    company: 'Bazzly.ai',
    episode: 'He Failed 5 Startups then Built a $15K/Month Reddit Machine',
    image: '/images/podcast/ChatGPT Image Sep 23, 2026, 03_00_01 PM.png',
    position: 'right bottom',
  },
  {
    number: '05',
    name: 'Romàn Czerny',
    href: 'https://x.com/pukerrainbrow/status/2108950433024622779?s=20',
    company: 'Gojiberry',
    episode: 'How Gojiberry Went From $0 to $4M ARR in One Year',
    image: '/images/podcast/ChatGPT Image Sep 23, 2026, 02_59_49 PM.png',
    position: 'right bottom',
  },
  {
    number: '06',
    name: 'Annie Liao',
    href: 'https://x.com/pukerrainbrow/status/2112574060752167280?s=20',
    company: 'Build Club / Solaris',
    episode: 'How She Built a 70,000-Person AI Community at 25',
    image: '/images/podcast/annie-liao-portrait.png',
    position: 'right bottom',
  },
  {
    number: '07',
    name: 'Joseph Zhang',
    company: 'CatchBack',
    episode: 'Pokémon Cards Will Outperform Bitcoin',
    href: 'https://x.com/pukerrainbrow/status/2113661223606567086?a=LbzJtHIC0Kmdhe-SM0c&s=20',
    image: '/images/podcast/joseph-zhang.png',
    position: 'right bottom',
  },
  {
    number: '08',
    name: 'William Lindholm',
    company: 'Daymaker',
    episode: "How Sending Cakes to VC's Built a $130K/Month Business",
    href: 'https://x.com/pukerrainbrow/status/2114023611719725519?a=uJ2dRY9zO-mymTS-dzg&s=20',
    image: '/images/podcast/william-lindholm.png',
    position: 'right bottom',
  },
  {
    number: '09',
    name: 'Oliver Brocato',
    company: 'Bustem.com',
    episode: 'This 24-Year-Old Makes Millions Taking Down Copycats',
    href: 'https://x.com/pukerrainbrow/status/2119097041720684746?a=ayFW5GVWD1-UE-ts3t0&s=20',
    image: '/images/podcast/oliver-brocato-cutout.png',
    position: 'right bottom',
  },
  {
    number: '10',
    name: 'Emrah Bayraktar',
    company: 'convrt.media',
    episode: 'The Clipping Strategy Behind 3 Billion Views',
    href: 'https://x.com/pukerrainbrow/status/2122358280764760541?a=wWH5wryfiju5QBdsaIw&s=20',
    image: '/images/podcast/emrah-bayraktar.png',
    position: 'right bottom',
  },
  {
    number: '11',
    name: 'Ming Wu',
    company: 'Meet Eden',
    episode: 'He Built an AI That Could Kill Your Apps',
    href: 'https://x.com/pukerrainbrow/status/2124895247276839129?a=SnTc4hQ6lHEtJgsq-Kk&s=20',
    image: '/images/podcast/ming-wu.png',
    position: 'right bottom',
  },
]


export default function PodcastPage() {
  const [activeGuest, setActiveGuest] = useState(0)
  const active = guests[activeGuest]

  return (
    <main className="podcast-page">
      <div className="podcast-backdrops" aria-hidden="true">
        {guests.map((guest, index) => guest.image && (
          <img key={guest.number} className={index === activeGuest ? 'podcast-backdrop is-active' : 'podcast-backdrop'} src={guest.image} alt="" style={{ objectPosition: guest.position }} />
        ))}
      </div>
      <div className="podcast-shade" aria-hidden="true" />
      <h1 className="podcast-show-title">THE AINSTEIN SHOW</h1>
      <section className="podcast-content" aria-label="Podcast guests">
        <p className="podcast-kicker">Conversations on ideas, strategy, and scale with the founders building tomorrow&apos;s biggest companies.</p>
        <div className="podcast-list">
          {guests.map((guest, index) => {
            const content = <><span className="podcast-number">{guest.number}</span><span className="podcast-name">{guest.name}</span><span className="podcast-episode">{guest.episode}</span></>
            const className = index === activeGuest ? 'podcast-guest is-active' : 'podcast-guest'
            return guest.href ? (
              <a key={guest.number} className={className} href={guest.href} target="_blank" rel="noreferrer" onMouseEnter={() => setActiveGuest(index)} onFocus={() => setActiveGuest(index)}>{content}</a>
            ) : (
              <button key={guest.number} type="button" className={className} onMouseEnter={() => setActiveGuest(index)} onFocus={() => setActiveGuest(index)} onClick={() => setActiveGuest(index)} aria-pressed={index === activeGuest}>{content}</button>
            )
          })}
        </div>
      </section>
      <span className="podcast-company-overlay">{active.company}</span>
      <footer className="podcast-footer">
        <span>NOW SHOWING / {active.name.toUpperCase()}</span>
        <span className="podcast-scroll">SCROLL ↓</span>
      </footer>
    </main>
  )
}
