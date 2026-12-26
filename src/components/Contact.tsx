import { profile } from '../content/profile'

export function Contact() {
  const { email, github, linkedin, phone } = profile.links
  return (
    <footer id="contact" className="contact">
      {email && <a className="email" href={`mailto:${email}`}>{email}</a>}
      <p className="links">
        <a href={github} target="_blank" rel="noreferrer">GitHub</a>
        <a href={linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        {phone && <a href={`tel:${phone.replaceAll(' ', '')}`}>{phone}</a>}
      </p>
    </footer>
  )
}
