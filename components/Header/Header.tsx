import css from './Header.module.css';
import Link from 'next/link';

const Header = () => {
  return (
    <header className={css.header}>
      <Link href="/" aria-label="Home">
        NoteHub
      </Link>
      <nav aria-label="Main Navigation">
        <ul className={css.navigation}>
          <Link href="/" aria-label="Home">
            Home
          </Link>
          <Link href="/notes" aria-label="Notes">
            Notes
          </Link>
          <Link href="/profile" aria-label="Profile">
            Profile
          </Link>
          <Link href="/about" aria-label="About">
            About
          </Link>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
