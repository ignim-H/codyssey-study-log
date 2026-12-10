import NoteBadges from './NoteBadges';

// 폼에 입력하는 값이 바뀔 때마다 그대로 다시 그려지는 미리보기
export default function NotePreview({ values }) {
  const { title, category, status, content } = values;
  return (
    <aside className="preview" aria-label="미리보기">
      <p className="preview__label">미리보기</p>
      <NoteBadges category={category} status={status} />
      <h3 className="preview__title">{title.trim() || '제목을 입력하면 여기에 보여요'}</h3>
      <p className="preview__content">{content.trim() || '내용을 입력하면 여기에 보여요'}</p>
    </aside>
  );
}
