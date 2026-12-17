import type { Punct } from '@/lib/continut/program'

/** Puncte cu eticheta îngroșată. Folosită pe cardul și pe pagina ofertei. */
export function ListaPuncte({ puncte, className = '' }: { puncte: Punct[]; className?: string }) {
  return (
    <ul className={`puncte ${className}`.trim()}>
      {puncte.map((p, i) => (
        <li key={i}>
          {p.eticheta && <strong>{p.eticheta}: </strong>}
          {p.text}
        </li>
      ))}
    </ul>
  )
}
