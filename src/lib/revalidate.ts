import { revalidatePath } from 'next/cache'

/**
 * After the Editora saves something in the admin, rebuild the public pages so the change
 * shows up straight away. Outside a Next.js request (seed script, CLI) there is nothing to
 * revalidate, so the error is ignored.
 */
export const revalidateSite = (): void => {
  try {
    revalidatePath('/', 'layout')
  } catch {
    // Not running inside Next.js (e.g. `npm run seed`).
  }
}
