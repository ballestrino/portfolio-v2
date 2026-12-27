import Image from 'next/image'
import Section from '@/components/section'
import { technologies } from '@/data/site'

export default function Technologies() {
  return (
    <Section aria-label="Tecnologías con las que trabajo">
      <ul className="tech">
        {technologies.map(({ name, logo }) => (
          <li key={name}>
            <Image src={logo} alt="" width={22} height={22} />
            {name}
          </li>
        ))}
      </ul>
    </Section>
  )
}
