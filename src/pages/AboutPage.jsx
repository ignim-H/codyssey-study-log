import PageHeader from '../components/layout/PageHeader';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const FLOW = [
  ['라우팅', '/notes/new 주소 → App.jsx 의 <Route> 가 NoteCreatePage 를 고른다'],
  ['컴포넌트', 'NoteCreatePage 가 NoteForm(재사용 컴포넌트)에 onSubmit·pending 을 props 로 내려 준다'],
  ['상태', 'NoteForm 이 입력값(values)을 useState 로 들고, 키를 누를 때마다 갱신한다'],
  ['이벤트', '저장 버튼 submit → 검증 통과 → 부모의 handleSubmit → useAsyncAction 이 pending=true'],
  ['렌더링', 'pending 동안 버튼이 "저장 중..." 으로 잠기고, 성공하면 알림 + 상세 페이지로 이동'],
];

export default function AboutPage() {
  useDocumentTitle('소개');
  return (
    <>
      <PageHeader title="이 서비스는" description="코디세이 웹 기초 1-2: React SPA + Supabase CRUD" />
      <section className="about">
        <p>
          코디세이 미션을 하면서 배운 개념과 막혔던 문제를 기록하는 서비스입니다. 기록(notes) 하나를 등록·조회·수정·삭제할 수
          있고, 데이터는 Supabase(PostgreSQL)에 저장됩니다.
        </p>
        <h2 className="section-title">"새 기록 저장" 한 번에 일어나는 일</h2>
        <ol className="flow">
          {FLOW.map(([step, text]) => (
            <li key={step}>
              <strong>{step}</strong>
              <span>{text}</span>
            </li>
          ))}
        </ol>
        <h2 className="section-title">사용 기술</h2>
        <p>React 18 · React Router 6 · Vite · Supabase (supabase-js) · 순수 CSS · Vercel</p>
      </section>
    </>
  );
}
