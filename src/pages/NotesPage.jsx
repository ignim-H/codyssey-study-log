import { useMemo, useState } from 'react';
import PageHeader from '../components/layout/PageHeader';
import { LinkButton } from '../components/ui/Button';
import AsyncContent from '../components/ui/AsyncContent';
import EmptyState from '../components/ui/EmptyState';
import Button from '../components/ui/Button';
import NoteFilters from '../components/notes/NoteFilters';
import NoteList from '../components/notes/NoteList';
import { useNotes } from '../hooks/useNotes';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { ALL } from '../lib/constants';

const INITIAL_FILTERS = { query: '', category: ALL, status: ALL };

export default function NotesPage() {
  useDocumentTitle('기록 목록');
  const { notes, status, error, reload } = useNotes(); // 서버 데이터 (커스텀 훅)
  const [filters, setFilters] = useState(INITIAL_FILTERS); // 화면 상태 (이 페이지만 필요)

  // 필터 변경 → filters state 변경 → 다시 렌더링 → 아래 계산 결과가 바뀌어 목록이 바뀐다
  // useMemo: notes 나 filters 가 그대로면 다시 거르지 않는다
  const visibleNotes = useMemo(() => {
    const keyword = filters.query.trim().toLowerCase();
    return notes.filter(
      ({ title, content, category, status: noteStatus }) =>
        (filters.category === ALL || category === filters.category) &&
        (filters.status === ALL || noteStatus === filters.status) &&
        (!keyword || `${title} ${content}`.toLowerCase().includes(keyword)),
    );
  }, [notes, filters]);

  return (
    <>
      <PageHeader
        title="기록 목록"
        description="카테고리·진행 상태로 거르거나 검색해 보세요."
        action={<LinkButton to="/notes/new">+ 새 기록</LinkButton>}
      />
      <AsyncContent
        status={status}
        error={error}
        onRetry={reload}
        loadingMessage="기록을 불러오는 중..."
        isEmpty={notes.length === 0}
        emptyTitle="표시할 데이터가 없습니다."
        emptyDescription="아직 기록이 없어요. 오늘 배운 것을 첫 기록으로 남겨 보세요."
        emptyAction={<LinkButton to="/notes/new">첫 기록 쓰기</LinkButton>}
      >
        <NoteFilters filters={filters} onChange={setFilters} resultCount={visibleNotes.length} totalCount={notes.length} />
        {visibleNotes.length > 0 ? (
          <NoteList notes={visibleNotes} />
        ) : (
          <EmptyState
            title="조건에 맞는 기록이 없습니다."
            description="검색어나 필터를 바꿔 보세요."
            action={
              <Button variant="secondary" onClick={() => setFilters(INITIAL_FILTERS)}>
                필터 초기화
              </Button>
            }
          />
        )}
      </AsyncContent>
    </>
  );
}
