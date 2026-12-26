import { techIcon, type Tech } from '../content/tech'
import { asset } from '../lib'

export const TechList = ({ items }: { items: Tech[] }) => (
  <ul className="tech">{items.map((t) => <li key={t}><img src={asset(techIcon(t))} width={32} height={32} alt="" loading="lazy" />{t}</li>)}</ul>
)
