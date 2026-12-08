'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** Links to a landing-page section from any page; native smooth scroll when already there. */
export default function SectionLink({ id, query = '', children, ...rest }) {
  const pathname = usePathname();

  if (pathname === '/' && !query) {
    return (
      <a href={`#${id}`} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={`/${query}#${id}`} {...rest}>
      {children}
    </Link>
  );
}
