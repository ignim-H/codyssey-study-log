import { useCallback, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import PageHeader from '../components/layout/PageHeader';
import AsyncContent from '../components/ui/AsyncContent';
import Button, { LinkButton } from '../components/ui/Button';
import ConfirmDialog from '../components/ui/ConfirmDialog';
import EmptyState from '../components/ui/EmptyState';
import NoteBadges from '../components/notes/NoteBadges';
import { useNote } from '../hooks/useNote';
import { useAsyncAction } from '../hooks/useAsyncAction';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useToast } from '../contexts/ToastContext';
import { deleteNote } from '../lib/notesApi';
import { formatDate } from '../lib/format';

export default function NoteDetailPage() {
  const { id } = useParams(); // 라우트 /notes/:id 의 :id
  const navigate = useNavigate();
  const { showToast } = useToast();
  const { note, status, error, reload } = useNote(id);
  const { run: runDelete, pending: deleting, error: deleteError, clearError } = useAsyncAction(deleteNote);
  const [confirmOpen, setConfirmOpen] = useState(false);
  useDocumentTitle(note?.title ?? '기록 상세');

  // useCallback: ConfirmDialog 의 useEffect 의존성으로 쓰이므로 렌더링마다 새 함수가 되지 않게
  const closeConfirm = useCallback(() => {
    setConfirmOpen(false);
    clearError();
  }, [clearError]);

  const handleDelete = async () => {
    const { ok } = await runDelete(id);
    if (ok) {
      showToast('기록을 삭제했어요.');
      navigate('/notes', { replace: true }); // 삭제 후 목록으로 → 목록이 새로 불러와져 갱신된다
    }
  };

  if (status === 'notFound') {
    return (
      <EmptyState
        title="기록을 찾을 수 없습니다."
        description={error}
        action={<LinkButton to="/notes">목록으로</LinkButton>}
      />
    );
  }

  return (
    <AsyncContent status={status} error={error} onRetry={reload} loadingMessage="기록을 불러오는 중...">
      {note && (
        <article className="detail">
          <p className="detail__back">
            <Link to="/notes">← 목록으로</Link>
          </p>
          <NoteBadges category={note.category} status={note.status} />
          <PageHeader
            title={note.title}
            action={
              <div className="detail__actions">
                <LinkButton to={`/notes/${note.id}/edit`} variant="secondary">
                  수정
                </LinkButton>
                <Button variant="danger" onClick={() => setConfirmOpen(true)}>
                  삭제
                </Button>
              </div>
            }
          />
          <p className="detail__meta">
            작성 {formatDate(note.created_at)}
            {note.updated_at !== note.created_at && ` · 수정 ${formatDate(note.updated_at)}`}
          </p>
          <div className="detail__content">{note.content}</div>

          <ConfirmDialog
            open={confirmOpen}
            title="이 기록을 삭제할까요?"
            message={`"${note.title}" 기록이 영구히 삭제되며 되돌릴 수 없습니다.`}
            confirmLabel="삭제"
            pending={deleting}
            error={deleteError && `삭제하지 못했습니다: ${deleteError}`}
            onConfirm={handleDelete}
            onCancel={closeConfirm}
          />
        </article>
      )}
    </AsyncContent>
  );
}
