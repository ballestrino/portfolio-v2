import Image from 'next/image'
import Arrow from '@/components/arrow'
import Section from '@/components/section'
import { links } from '@/data/site'

export default function Hero() {
  return (
    <Section>
      <div className="hero">
        <div className="intro">
          <h1>Soy Nacho. Programo webs y sistemas a medida.</h1>
          <p>
            Trabajo con pymes de Uruguay desde InnovaWave, la empresa que fundé. Hablás
            directamente conmigo, que soy quien diseña y programa tu proyecto.
          </p>
          <a className="btn" href={links.projects}>
            Ver proyectos en InnovaWave <Arrow />
          </a>
        </div>
        <div className="photo">
          <Image
            src="/nacho.webp"
            alt="Retrato de Ignacio Ballestrino"
            width={1016}
            height={983}
            sizes="(max-width: 820px) 300px, 440px"
            loading="eager"
            fetchPriority="high"
          />
        </div>
      </div>
    </Section>
  )
}
