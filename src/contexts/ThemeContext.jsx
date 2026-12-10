import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

// 전역 상태 ① 테마: 헤더의 버튼과 <html data-theme> 가 같은 값을 보아야 하므로 Context 로 올렸다
const ThemeContext = createContext(null);
const STORAGE_KEY = 'study-log-theme';

function readInitialTheme() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // localStorage 를 못 쓰는 환경이면 시스템 설정을 따른다
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(readInitialTheme); // 함수를 넘기면 첫 렌더링에서만 실행된다

  // 상태가 바뀐 "뒤에" DOM 과 저장소에 반영 (렌더링 중에는 바깥 세상을 건드리지 않는다)
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // 저장 실패는 무시
    }
  }, [theme]);

  const toggleTheme = useCallback(() => setTheme((current) => (current === 'dark' ? 'light' : 'dark')), []);

  // useMemo: theme 이 그대로면 같은 객체를 넘겨서, 이 Context 를 쓰는 컴포넌트가 괜히 다시 그려지지 않게
  const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme 은 ThemeProvider 안에서만 쓸 수 있습니다.');
  return context;
}
