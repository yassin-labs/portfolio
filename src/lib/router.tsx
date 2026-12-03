import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type AnchorHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { parseRoute, type Route } from './routes';

interface RouterValue {
  route: Route;
  hash: string;
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterValue | null>(null);

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function scrollToHash(hash: string) {
  const id = decodeURIComponent(hash.replace(/^#/, ''));
  const target = id ? document.getElementById(id) : null;
  if (target) {
    target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
  } else {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }
}

/** Small History-API router: three page types don't justify a routing library. */
export function RouterProvider({ children }: { children: ReactNode }) {
  const [location, setLocation] = useState(() => ({
    pathname: window.location.pathname,
    hash: window.location.hash,
  }));

  const pendingScroll = useRef<string | null>(null);

  useEffect(() => {
    const onPop = () =>
      setLocation({ pathname: window.location.pathname, hash: window.location.hash });
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const navigate = useCallback((to: string) => {
    const url = new URL(to, window.location.origin);
    if (url.pathname !== window.location.pathname || url.hash !== window.location.hash) {
      window.history.pushState(null, '', url.pathname + url.hash);
    }
    pendingScroll.current = url.hash;
    setLocation({ pathname: url.pathname, hash: url.hash });
  }, []);

  // Runs after the new page has rendered, so the target element exists.
  useEffect(() => {
    if (pendingScroll.current === null) return;
    scrollToHash(pendingScroll.current);
    pendingScroll.current = null;
  }, [location]);

  const value = useMemo<RouterValue>(
    () => ({ route: parseRoute(location.pathname), hash: location.hash, navigate }),
    [location, navigate],
  );

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useRouter(): RouterValue {
  const value = useContext(RouterContext);
  if (!value) throw new Error('useRouter must be used inside RouterProvider');
  return value;
}

type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & { to: string };

/** Internal link: client-side navigation, but still a real <a href> (works in new tabs, crawlers). */
export function Link({ to, onClick, children, ...rest }: LinkProps) {
  const { navigate } = useRouter();
  const handle = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      rest.target === '_blank'
    ) {
      return;
    }
    event.preventDefault();
    navigate(to);
  };
  return (
    <a href={to} onClick={handle} {...rest}>
      {children}
    </a>
  );
}
