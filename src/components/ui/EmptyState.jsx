// action: 버튼 같은 요소를 그대로 받아 아래에 붙인다 (예: "첫 기록 쓰기")
export default function EmptyState({ title = '표시할 데이터가 없습니다.', description, action }) {
  return (
    <div className="state state--empty">
      <p className="state__icon" aria-hidden="true">∅</p>
      <p className="state__title">{title}</p>
      {description && <p className="state__desc">{description}</p>}
      {action}
    </div>
  );
}
