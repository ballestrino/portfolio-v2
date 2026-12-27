import { contact } from '@/data/site'

export default function Footer() {
  return (
    <footer>
      <span>Montevideo, Uruguay</span>
      <nav aria-label="Contacto directo">
        <a href={`mailto:${contact.email}`}>{contact.email}</a>
        <a href={contact.whatsapp}>{contact.phone}</a>
      </nav>
    </footer>
  )
}
