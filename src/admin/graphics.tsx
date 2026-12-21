/* eslint-disable @next/next/no-img-element -- tiny static SVGs in the Payload admin */

/** Brand logo on the admin login screen. */
export function Logo() {
  return (
    <img
      src="/brand/logos/svg/logo-horizontal-fundo-claro.svg"
      alt="Táxi Araújo"
      width={240}
      height={66}
      style={{ width: 240, height: 'auto' }}
    />
  )
}

/** Brand symbol in the admin top bar. */
export function Icon() {
  return (
    <img
      src="/brand/logos/svg/simbolo-fundo-claro.svg"
      alt="Táxi Araújo"
      width={28}
      height={28}
      style={{ width: 28, height: 28 }}
    />
  )
}
