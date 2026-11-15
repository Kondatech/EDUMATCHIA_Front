export const ROUTES = {
  HOME: '/',
  ORIENTATION: '/orientation',
  GUIDE: '/guide',
  ABOUT: '/a-propos',
  ADMIN: '/admin',
  ADMIN_TESTS: '/admin/tests',
  ADMIN_TEST_DETAIL: '/admin/tests/:id',
  NOT_FOUND: '*',
} as const;

export function adminTestDetailPath(id: string) {
  return `/admin/tests/${id}`;
}
