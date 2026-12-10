import { createClient } from '@supabase/supabase-js';

// .env (로컬) 또는 Vercel 대시보드의 Environment Variables 에서 읽는다.
// Vite 는 VITE_ 로 시작하는 변수만 브라우저 코드에 넣어 준다.
const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// 설정이 빠졌을 때 앱 전체가 하얗게 죽지 않도록, 화면에 보여 줄 오류 문구를 따로 둔다
export const configError =
  !url || !anonKey
    ? '환경변수 VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY 가 설정되지 않았습니다. README 의 "환경변수 설정" 을 확인하세요.'
    : '';

export const supabase = configError ? null : createClient(url, anonKey);
