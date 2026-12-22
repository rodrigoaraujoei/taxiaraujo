/**
 * The brand signature ("Compromisso em movimento · 100% elétrico") with the separator drawn as a
 * brand-blue dot. The dot is decorative; screen readers read the two phrases with a pause.
 */
export function Signature({ text }: { text: string }) {
  const [first, ...rest] = text.split(' · ')
  if (rest.length === 0) return <>{text}</>
  return (
    <>
      {first}
      <span
        aria-hidden="true"
        className="mx-2 inline-block size-[0.32em] rounded-full bg-brand align-middle"
      />
      <span className="sr-only">, </span>
      <span className="whitespace-nowrap">{rest.join(' · ')}</span>
    </>
  )
}
