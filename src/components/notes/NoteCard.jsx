import { memo } from 'react';
import { Link } from 'react-router-dom';
import NoteBadges from './NoteBadges';
import { formatDate } from '../../lib/format';

const PREVIEW_LENGTH = 90;

// React.memo: 필터·검색어를 바꿀 때 note 가 그대로인 카드는 다시 그리지 않는다
function NoteCard({ note }) {
  const { id, title, category, status, content, created_at: createdAt } = note;
  const preview = content.length > PREVIEW_LENGTH ? `${content.slice(0, PREVIEW_LENGTH)}…` : content;

  return (
    <article className="note-card">
      <NoteBadges category={category} status={status} />
      <h3 className="note-card__title">
        {/* 카드 전체가 눌리도록 링크를 넓게 펼친다 (CSS ::after) */}
        <Link to={`/notes/${id}`} className="note-card__link">
          {title}
        </Link>
      </h3>
      <p className="note-card__preview">{preview}</p>
      <p className="note-card__date">{formatDate(createdAt)}</p>
    </article>
  );
}

export default memo(NoteCard);
