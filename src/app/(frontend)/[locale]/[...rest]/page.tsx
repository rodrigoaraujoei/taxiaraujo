import { notFound } from 'next/navigation'

// Any unknown path inside a language goes to the translated 404 page.
export default function CatchAll() {
  notFound()
}
