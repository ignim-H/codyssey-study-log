import { ALL, CATEGORIES, STATUSES } from '../../lib/constants';

// 필터 값은 부모(NotesPage)가 갖고, 이 컴포넌트는 보여 주고 바뀐 값을 알려 주기만 한다 (상태 끌어올리기)
export default function NoteFilters({ filters, onChange, resultCount, totalCount }) {
  const { query, category, status } = filters;
  const update = (key) => (event) => onChange({ ...filters, [key]: event.target.value });

  return (
    <div className="filters" role="search">
      <label className="filters__search">
        <span className="visually-hidden">제목·내용 검색</span>
        <input type="search" value={query} onChange={update('query')} placeholder="제목·내용 검색" className="field__control" />
      </label>
      <label>
        <span className="visually-hidden">카테고리</span>
        <select value={category} onChange={update('category')} className="field__control">
          <option value={ALL}>모든 카테고리</option>
          {CATEGORIES.map(({ value, label }) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </label>
      <label>
        <span className="visually-hidden">진행 상태</span>
        <select value={status} onChange={update('status')} className="field__control">
          <option value={ALL}>모든 상태</option>
          {STATUSES.map(({ value, label }) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </label>
      <p className="filters__count" aria-live="polite">
        {totalCount}개 중 <strong>{resultCount}개</strong> 표시
      </p>
    </div>
  );
}
