import type { ComponentPropsWithoutRef } from 'react'

// Bloque entre las líneas verticales. Cierra con una línea horizontal de lado a
// lado y una marca (<i>) en cada cruce; los estilos están en globals.css.
export default function Section({ children, ...props }: ComponentPropsWithoutRef<'section'>) {
  return (
    <section className="sec" {...props}>
      {children}
      <i />
      <i />
    </section>
  )
}

export function Hatch() {
  return (
    <div className="sec" aria-hidden>
      <div className="hatch" />
      <i />
      <i />
    </div>
  )
}
