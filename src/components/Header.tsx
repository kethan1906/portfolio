import { profile } from '../content/profile'

export function Header() {
  return (
    <header className="top">
      <nav className="nav" aria-label="Main">
        <span>{profile.role}, {profile.location}</span>
        <span className="nav-links"><a href="#work">Work</a><a href="#about">About</a><a href="#contact">Contact</a></span>
      </nav>
      <h1>{profile.name}</h1>
      <div className="intro">
        <p className="headline">{profile.headline}</p>
        <p className="summary">{profile.summary}</p>
      </div>
    </header>
  )
}
