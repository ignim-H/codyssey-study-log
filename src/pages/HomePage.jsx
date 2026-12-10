import { useMemo } from 'react';
import { LinkButton } from '../components/ui/Button';
import AsyncContent from '../components/ui/AsyncContent';
import NoteList from '../components/notes/NoteList';
import { useNotes } from '../hooks/useNotes';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { CATEGORIES, STATUSES } from '../lib/constants';

const RECENT_COUNT = 3;

export default function HomePage() {
  useDocumentTitle('홈');
  const { notes, status, error, reload } = useNotes();

  // notes 가 바뀔 때만 다시 센다
  const stats = useMemo(
    () => ({
      total: notes.length,
      byCategory: CATEGORIES.map(({ value, label }) => ({ label, count: notes.filter((n) => n.category === value).length })),
      done: notes.filter((n) => n.status === 'done').length,
    }),
    [notes],
  );

  return (
    <>
      <section className="hero">
        <p className="hero__eyebrow">Codyssey · React SPA</p>
        <h1 className="hero__title">
          미션에서 배운 것을
          <br />
          잊기 전에 기록해요
        </h1>
        <p className="hero__desc">
          개념, 미션 진행, 트러블슈팅을 카드로 남기고 진행 상태({STATUSES.map((s) => s.label).join(' → ')})를 관리하는
          학습 기록장입니다.
        </p>
        <div className="hero__actions">
          <LinkButton to="/notes/new">새 기록 쓰기</LinkButton>
          <LinkButton to="/notes" variant="secondary">
            기록 목록 보기
          </LinkButton>
        </div>
      </section>

      <section className="home-section" aria-labelledby="stats-title">
        <h2 id="stats-title" className="section-title">
          한눈에 보기
        </h2>
        <AsyncContent status={status} error={error} onRetry={reload} loadingMessage="기록을 세는 중...">
          <ul className="stats">
            <li className="stat">
              <span className="stat__value">{stats.total}</span>
              <span className="stat__label">전체 기록</span>
            </li>
            {stats.byCategory.map(({ label, count }) => (
              <li className="stat" key={label}>
                <span className="stat__value">{count}</span>
                <span className="stat__label">{label}</span>
              </li>
            ))}
            <li className="stat stat--accent">
              <span className="stat__value">{stats.done}</span>
              <span className="stat__label">완료</span>
            </li>
          </ul>
        </AsyncContent>
      </section>

      <section className="home-section" aria-labelledby="recent-title">
        <h2 id="recent-title" className="section-title">
          최근 기록
        </h2>
        <AsyncContent
          status={status}
          error={error}
          onRetry={reload}
          isEmpty={notes.length === 0}
          emptyTitle="표시할 데이터가 없습니다."
          emptyDescription="첫 번째 학습 기록을 남겨 보세요."
          emptyAction={<LinkButton to="/notes/new">첫 기록 쓰기</LinkButton>}
        >
          <NoteList notes={notes.slice(0, RECENT_COUNT)} />
        </AsyncContent>
      </section>
    </>
  );
}
