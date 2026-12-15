import { Suspense } from 'react';
import type { NavigationItem } from './navigation-data';
import T8Header, { type MegaProject } from '../t8/chrome/Header';

export default function Header({ items, featured }: { items?: NavigationItem[] | null; featured?: MegaProject | null }) {
  return (
    <Suspense fallback={<header className="t8-hd site-header" aria-hidden="true" />}>
      <T8Header items={items} featured={featured} />
    </Suspense>
  );
}
