import type { Access, FieldAccess } from 'payload'

/**
 * Two roles:
 * - admin: everything, including the user accounts.
 * - editora: all the site content (photos, services, texts, prices, testimonials, contact
 *   requests, settings), but never the user accounts.
 *
 * The 2FA plugin (payload-totp) wraps these functions: a user who has not entered their
 * authenticator code is refused before any of them run.
 */
export type Role = 'admin' | 'editora'

type MaybeUser = object | null | undefined

export const hasRole = (user: MaybeUser, role: Role): boolean =>
  Boolean(user && 'role' in user && (user as { role?: unknown }).role === role)

export const isAdminUser = (user: MaybeUser): boolean => hasRole(user, 'admin')

export const isAdmin: Access = ({ req: { user } }) => isAdminUser(user)

export const isLoggedIn: Access = ({ req: { user } }) => Boolean(user)

export const isAdminField: FieldAccess = ({ req: { user } }) => isAdminUser(user)

/** Admin sees every account; anyone else only their own. */
export const isAdminOrSelf: Access = ({ req: { user } }) => {
  if (!user) return false
  if (isAdminUser(user)) return true
  return { id: { equals: user.id } }
}

export const publicRead: Access = () => true
