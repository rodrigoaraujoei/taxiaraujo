import type { Servico } from '@/payload-types'

import { Icon, type IconName } from './Icon'

const map: Record<Servico['icone'], IconName> = {
  mochila: 'backpack',
  encomenda: 'package',
  aviao: 'plane',
  coracao: 'heart',
  mapa: 'map',
  escola: 'school',
  pasta: 'briefcase',
  tomada: 'plug',
  carro: 'car',
}

export function ServiceIcon({ icone, className }: { icone: Servico['icone']; className?: string }) {
  return <Icon name={map[icone] ?? 'car'} className={className} />
}
