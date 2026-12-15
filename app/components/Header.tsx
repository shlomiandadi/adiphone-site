import { Suspense } from 'react';
import type { NavigationItem } from './navigation-data';
import SiteHeader from './showcase/SiteHeader';

export default function Header({ items }: { items?: NavigationItem[] | null }) {
  return (
    <Suspense fallback={
      <div className="site-header sc-hd is-solid pointer-events-none" aria-hidden="true" />
    }>
      <SiteHeader items={items} />
    </Suspense>
  );
}
