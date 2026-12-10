// 선택지(카테고리·진행 상태)는 한 곳에서 정의하고 폼·필터·배지가 같이 쓴다
export const CATEGORIES = [
  { value: 'mission', label: '미션' },
  { value: 'concept', label: '개념' },
  { value: 'trouble', label: '트러블슈팅' },
];

export const STATUSES = [
  { value: 'todo', label: '할 예정' },
  { value: 'doing', label: '공부 중' },
  { value: 'done', label: '완료' },
];

export const ALL = 'all';

export const labelOf = (options, value) => options.find((option) => option.value === value)?.label ?? value;

export const TITLE_MAX = 80;
export const CONTENT_MIN = 10;
export const CONTENT_MAX = 2000;
