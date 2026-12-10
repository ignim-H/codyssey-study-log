import { NavLink, Link } from 'react-router-dom';
import { useTheme } from '../../contexts/ThemeContext';

const NAV_ITEMS = [
  { to: '/', label: '홈', end: true },
  { to: '/notes', label: '기록 목록', end: true },
  { to: '/notes/new', label: '새 기록' },
  { to: '/about', label: '소개' },
];

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <header className="header">
      <div className="container header__inner">
        <Link to="/" className="header__logo">
          <span aria-hidden="true">📒</span> 학습 기록장
        </Link>
        <nav aria-label="주요 메뉴">
          <ul className="nav">
            {NAV_ITEMS.map(({ to, label, end }) => (
              <li key={to}>
                {/* NavLink: 지금 주소와 같으면 active 클래스가 붙는다 */}
                <NavLink to={to} end={end} className="nav__link">
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <button
          type="button"
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={isDark ? '라이트 모드로 바꾸기' : '다크 모드로 바꾸기'}
          aria-pressed={isDark}
        >
          {isDark ? '☀️' : '🌙'}
        </button>
      </div>
    </header>
  );
}
