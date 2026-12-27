import Image from 'next/image'
import Arrow from '@/components/arrow'
import Section from '@/components/section'
import { companies } from '@/data/site'

export default function Companies() {
  return (
    <Section>
      <div className="head">
        <h2>Dónde trabajo hoy</h2>
      </div>
      <div className="cells two">
        {companies.map(({ name, role, description, href, domain, logo }) => (
          <a key={name} className="cell" href={href}>
            <div className="logo">
              <Image {...logo} alt="" />
              {role}
            </div>
            <h3>{name}</h3>
            <p>{description}</p>
            <span className="go">
              {domain} <Arrow />
            </span>
          </a>
        ))}
      </div>
    </Section>
  )
}
