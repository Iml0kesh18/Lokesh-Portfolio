const BASE_PATH = import.meta.env.BASE_URL.replace(/\/$/, '');

export const navItems = [
  { id: 'home', label: 'Home', path: '/' },
  { id: 'about', label: 'About', path: '/about' },
  { id: 'projects', label: 'Projects', path: '/projects' },
  { id: 'skills', label: 'Skills', path: '/skills' },
  { id: 'education', label: 'Education', path: '/education' },
  { id: 'certifications', label: 'Certifications', path: '/certifications' },
  { id: 'contact', label: 'Contact', path: '/contact' },
];

export const normalizePath = (path = '/') => {
  let cleanPath = path.split('?')[0].replace(/\/+$/, '') || '/';

  if (BASE_PATH && (cleanPath === BASE_PATH || cleanPath.startsWith(`${BASE_PATH}/`))) {
    cleanPath = cleanPath.slice(BASE_PATH.length) || '/';
  }

  if (!cleanPath.startsWith('/')) {
    cleanPath = `/${cleanPath}`;
  }

  return cleanPath || '/';
};

export const getRoutePath = (path = '/') => {
  const normalized = normalizePath(path);
  return normalized === '/' ? `${BASE_PATH}/` : `${BASE_PATH}${normalized}`;
};

export function getRouteId(path = window.location.pathname) {
  const normalized = normalizePath(path);
  return navItems.find((item) => item.path === normalized)?.id || 'not-found';
}

export function navigateTo(path) {
  const normalized = normalizePath(path);
  const target = getRoutePath(normalized);

  if (window.location.pathname !== target) {
    window.history.pushState({}, '', target);
  }

  window.dispatchEvent(new PopStateEvent('popstate'));
  window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
}
