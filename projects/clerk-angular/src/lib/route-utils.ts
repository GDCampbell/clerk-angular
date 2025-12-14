export const isInternalRoute = (url: string): boolean => {
  return url.startsWith('/') || url.startsWith(window.location.origin);
};
