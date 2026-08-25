import { useEffect, useState } from 'react';
import { normalizePath } from './routeConfig';

export default function usePathname() {
  const [pathname, setPathname] = useState(() => normalizePath(window.location.pathname));

  useEffect(() => {
    const handleLocationChange = () => setPathname(normalizePath(window.location.pathname));
    window.addEventListener('popstate', handleLocationChange);
    return () => window.removeEventListener('popstate', handleLocationChange);
  }, []);

  return pathname;
}
