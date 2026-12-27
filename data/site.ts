import type { ComponentType } from 'react'
import { StoreDrawing, SystemDrawing, WebDrawing } from '@/components/drawings'

const innovawave = 'https://www.innovawaveuruguay.com'

export const links = {
  projects: `${innovawave}/proyectos`,
  contact: `${innovawave}/contacto`
}

export const contact = {
  email: 'contacto@innovawaveuruguay.com',
  phone: '+598 91 758 607',
  whatsapp: 'https://wa.me/59891758607'
}

export const technologies = [
  { name: 'TypeScript', logo: '/logos/typescript.svg' },
  { name: 'React', logo: '/logos/react.svg' },
  { name: 'Next.js', logo: '/logos/nextjs.svg' },
  { name: 'Tailwind', logo: '/logos/tailwind.svg' },
  { name: 'Node.js', logo: '/logos/node.svg' },
  { name: 'Python', logo: '/logos/python.svg' },
  { name: 'PostgreSQL', logo: '/logos/postgresql.svg' }
]

interface Service {
  title: string
  description: string
  action: string
  href: string
  Drawing: ComponentType
}

export const services: Service[] = [
  {
    title: 'Webs',
    description:
      'Desde una landing hasta un sitio completo, con reservas o catálogo si tu negocio los necesita.',
    action: 'Ver diseño web',
    href: `${innovawave}/diseno-web`,
    Drawing: WebDrawing
  },
  {
    title: 'Tiendas online',
    description:
      'Catálogo, carrito y medios de pago, con un panel para administrar productos y pedidos.',
    action: 'Ver tiendas online',
    href: `${innovawave}/ecommerce`,
    Drawing: StoreDrawing
  },
  {
    title: 'Sistemas de gestión',
    description:
      'Turnos, clientes, presupuestos y cobros en un solo lugar, desde la computadora o el celular.',
    action: 'Ver sistemas a medida',
    href: `${innovawave}/desarrollo-de-software`,
    Drawing: SystemDrawing
  }
]

export const companies = [
  {
    name: 'InnovaWave',
    role: 'Fundador',
    description:
      'Webs, tiendas online y sistemas de gestión para pymes de todo Uruguay, con mantenimiento y soporte después de publicar.',
    href: innovawave,
    domain: 'innovawaveuruguay.com',
    logo: { src: '/logos/innovawave.png', width: 185, height: 17 }
  },
  {
    name: 'Bambú Servicios Integrales',
    role: 'Socio',
    description:
      'Empresa de limpieza en Montevideo y Maldonado. Trabajamos en hogares, oficinas, edificios y finales de obra.',
    href: 'https://www.bambu-servicios.com',
    domain: 'bambu-servicios.com',
    logo: { src: '/logos/bambu.png', width: 40, height: 48 }
  }
]
