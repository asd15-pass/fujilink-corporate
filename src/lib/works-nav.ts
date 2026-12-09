export type WorksNav = (href: string, scrollToTop: boolean) => void;

export function navProps(href: string, nav?: WorksNav, scrollToTop = false) {
  return {
    href,
    scroll: scrollToTop,
    ...(nav && { onNavigate: (e: { preventDefault: () => void }) => { e.preventDefault(); nav(href, scrollToTop); } }),
  };
}
