import { profile } from '../content/profile'
import { asset } from '../lib'

export function Header() {
  return (
    <header className="top">
      <nav className="nav" aria-label="Main">
        <span className="nav-links"><a href="#work">Work</a><a href="#about">About</a><a href="#contact">Contact</a></span>
      </nav>
      <h1>{profile.name}</h1>
      <div className="intro">
        <div className="intro-text">
          <p className="headline">{profile.headline}</p>
          <p className="summary">{profile.summary}</p>
        </div>
        <img className="portrait" src={asset(profile.photo.src)} width={profile.photo.width} height={profile.photo.height} alt={profile.photo.alt} />
      </div>
    </header>
  )
}
