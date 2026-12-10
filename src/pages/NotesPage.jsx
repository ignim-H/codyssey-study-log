import PageHeader from '../components/layout/PageHeader';
import { LinkButton } from '../components/ui/Button';
import AsyncContent from '../components/ui/AsyncContent';
import NoteList from '../components/notes/NoteList';
import { useNotes } from '../hooks/useNotes';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function NotesPage() {
  useDocumentTitle('기록 목록');
  const { notes, status, error, reload } = useNotes(); // 서버 데이터 (커스텀 훅)

  return (
    <>
      <PageHeader
        title="기록 목록"
        description="지금까지 남긴 학습 기록입니다."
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
        <NoteList notes={notes} />
      </AsyncContent>
    </>
  );
}
