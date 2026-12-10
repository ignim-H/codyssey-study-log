import { Outlet } from 'react-router-dom';
import Header from './Header';
import { configError } from '../../lib/supabase';

// 모든 페이지가 공유하는 틀: 헤더 + (페이지 자리 = Outlet) + 푸터
export default function Layout() {
  return (
    <div className="app">
      <a className="skip-link" href="#main">
        본문으로 건너뛰기
      </a>
      <Header />
      {configError && (
        <p className="config-banner" role="alert">
          ⚠️ {configError}
        </p>
      )}
      <main id="main" className="container main">
        <Outlet />
      </main>
      <footer className="footer">
        <div className="container footer__inner">
          <span>© 2026 ignim · 코디세이 웹 기초 1-2</span>
          <a href="https://github.com/ignim-H/codyssey-study-log" target="_blank" rel="noreferrer">
            GitHub 저장소
          </a>
        </div>
      </footer>
    </div>
  );
}
