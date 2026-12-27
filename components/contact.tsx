import Arrow from '@/components/arrow'
import Section from '@/components/section'
import { links } from '@/data/site'

export default function Contact() {
  return (
    <Section id="contacto">
      <div className="end">
        <h2>Contame qué necesita tu empresa.</h2>
        <p>
          Escribime por InnovaWave y te propongo un punto de partida claro. Todo el proceso
          puede hacerse online, estés donde estés en Uruguay.
        </p>
        <a className="btn" href={links.contact}>
          Escribime por InnovaWave <Arrow />
        </a>
      </div>
    </Section>
  )
}
