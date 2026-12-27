import Arrow from '@/components/arrow'
import Section from '@/components/section'
import { services } from '@/data/site'

export default function Services() {
  return (
    <Section>
      <div className="head">
        <h2>Qué puedo hacer por tu empresa</h2>
        <p>Entrá a cada servicio para ver el detalle en InnovaWave.</p>
      </div>
      <div className="cells">
        {services.map(({ title, description, action, href, Drawing }) => (
          <a key={title} className="cell" href={href}>
            <Drawing />
            <h3>{title}</h3>
            <p>{description}</p>
            <span className="go">
              {action} <Arrow />
            </span>
          </a>
        ))}
      </div>
    </Section>
  )
}
