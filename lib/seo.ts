export const SITE_URL = 'https://devenir-traducteur.fr'

// Le site est servi avec trailingSlash: true — les canonicals doivent le refléter,
// sinon elles pointent vers des URLs qui répondent en 308.
export function canonical(path: string) {
  const clean = path === '/' ? '/' : `/${path.replace(/^\/+|\/+$/g, '')}/`
  return { canonical: `${SITE_URL}${clean}` }
}
