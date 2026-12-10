import { useNavigate, useParams } from 'react-router-dom';
import PageHeader from '../components/layout/PageHeader';
import AsyncContent from '../components/ui/AsyncContent';
import EmptyState from '../components/ui/EmptyState';
import { LinkButton } from '../components/ui/Button';
import NoteForm from '../components/notes/NoteForm';
import { useNote } from '../hooks/useNote';
import { useAsyncAction } from '../hooks/useAsyncAction';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useToast } from '../contexts/ToastContext';
import { updateNote } from '../lib/notesApi';

export default function NoteEditPage() {
  useDocumentTitle('기록 수정');
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const { note, status, error, reload } = useNote(id); // 기존 값을 먼저 불러온다
  const { run, pending, error: saveError } = useAsyncAction(updateNote);

  const handleSubmit = async (values) => {
    const { ok } = await run(id, values);
    if (ok) {
      showToast('수정한 내용을 저장했어요.');
      navigate(`/notes/${id}`);
    }
  };

  if (status === 'notFound') {
    return (
      <EmptyState title="수정할 기록을 찾을 수 없습니다." description={error} action={<LinkButton to="/notes">목록으로</LinkButton>} />
    );
  }

  return (
    <>
      <PageHeader title="기록 수정" description="고친 내용은 저장을 눌러야 반영됩니다." />
      <AsyncContent status={status} error={error} onRetry={reload} loadingMessage="기존 내용을 불러오는 중...">
        {note && (
          <NoteForm
            key={note.id} // 다른 기록으로 바뀌면 폼 state 를 새로 시작
            initialValues={{ title: note.title, category: note.category, status: note.status, content: note.content }}
            submitLabel="수정 저장"
            onSubmit={handleSubmit}
            onCancel={() => navigate(`/notes/${id}`)}
            pending={pending}
            serverError={saveError}
          />
        )}
      </AsyncContent>
    </>
  );
}
