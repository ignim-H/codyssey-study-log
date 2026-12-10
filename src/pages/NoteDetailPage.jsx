import { Link, useParams } from 'react-router-dom';
import PageHeader from '../components/layout/PageHeader';
import AsyncContent from '../components/ui/AsyncContent';
import { LinkButton } from '../components/ui/Button';
import EmptyState from '../components/ui/EmptyState';
import NoteBadges from '../components/notes/NoteBadges';
import { useNote } from '../hooks/useNote';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { formatDate } from '../lib/format';

export default function NoteDetailPage() {
  const { id } = useParams(); // 라우트 /notes/:id 의 :id
  const { note, status, error, reload } = useNote(id);
  useDocumentTitle(note?.title ?? '기록 상세');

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
              </div>
            }
          />
          <p className="detail__meta">
            작성 {formatDate(note.created_at)}
            {note.updated_at !== note.created_at && ` · 수정 ${formatDate(note.updated_at)}`}
          </p>
          <div className="detail__content">{note.content}</div>

        </article>
      )}
    </AsyncContent>
  );
}
