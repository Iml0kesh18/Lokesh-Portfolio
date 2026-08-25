import { getRoutePath, navigateTo } from './routeConfig';

export default function RouteLink({ to, children, className = '', onClick, ...props }) {
  const handleClick = (event) => {
    onClick?.(event);

    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    event.preventDefault();
    navigateTo(to);
  };

  return (
    <a href={getRoutePath(to)} className={className} onClick={handleClick} {...props}>
      {children}
    </a>
  );
}
