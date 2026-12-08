import Link from 'next/link';
import SectionLink from './SectionLink';
import styles from './Button.module.css';

/**
 * variant: gold | navy | outlineLight | outlineDark
 * Pass "section" to scroll to a landing-page section, "href" to open a page,
 * or neither to render a <button>.
 */
export default function Button({ variant = 'gold', section, href, className = '', children, ...rest }) {
  const classes = `${styles.button} ${styles[variant]} ${className}`;

  if (section) {
    return (
      <SectionLink id={section} className={classes} {...rest}>
        {children}
      </SectionLink>
    );
  }
  if (href) {
    return (
      <Link href={href} className={classes} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <button type="button" className={classes} {...rest}>
      {children}
    </button>
  );
}
