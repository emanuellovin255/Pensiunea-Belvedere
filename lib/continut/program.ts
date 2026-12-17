/* ============================================================
   program.ts — rândurile din „Include:" ca titluri și puncte.

   Regula pentru gazdă: un rând care se termină cu două puncte e un titlu,
   rândurile de sub el sunt punctele lui. „Ziua 2 : mic dejun" merge și el,
   fiindcă așa se scrie natural un program: „Ziua 2" e titlul, restul e
   primul punct.
   ============================================================ */

export interface Punct {
  /** Partea de dinainte de două puncte, dacă e scurtă: „Prânz, 13:00–15:00". */
  eticheta?: string
  text: string
}

export interface Grup {
  titlu?: string
  puncte: Punct[]
}

const ZI = /^((?:ziua|day)\s+\d+)\s*(?:[:—–-]\s*(.*))?$/i
// Două puncte urmate de cifră sunt o oră („13:00"), nu sfârșitul etichetei.
const ETICHETA = /^((?:[^:()+;]|:(?=\d)){1,40}):\s+(\S.*)$/

function punct(rand: string): Punct {
  const m = rand.match(ETICHETA)
  return m ? { eticheta: m[1].trim(), text: m[2] } : { text: rand }
}

export function grupeaza(randuri: readonly string[]): Grup[] {
  const grupuri: Grup[] = []
  const curent = () => grupuri[grupuri.length - 1] ?? grupuri[grupuri.push({ puncte: [] }) - 1]

  for (const rand of randuri) {
    const zi = rand.match(ZI)
    if (zi) {
      grupuri.push({ titlu: zi[1], puncte: zi[2] ? [punct(zi[2])] : [] })
    } else if (/\S\s*:$/.test(rand)) {
      grupuri.push({ titlu: rand.replace(/\s*:$/, ''), puncte: [] })
    } else {
      curent().puncte.push(punct(rand))
    }
  }
  return grupuri
}

/** Același conținut pe un rând, pentru meta description, JSON-LD și llms.txt. */
export function peUnRand(randuri: readonly string[]): string {
  return randuri
    .map((r, i) => (i === randuri.length - 1 ? r : /[:;.!?]$/.test(r) ? `${r} ` : `${r}; `))
    .join('')
}
