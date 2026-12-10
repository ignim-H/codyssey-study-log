import { CATEGORIES, CONTENT_MAX, CONTENT_MIN, STATUSES, TITLE_MAX } from './constants';

// 값 → { 필드명: 에러 문구 }. 에러가 없으면 빈 객체
export function validateNote({ title, category, status, content }) {
  const errors = {};
  const trimmedTitle = title.trim();
  const trimmedContent = content.trim();

  if (!trimmedTitle) {
    errors.title = '제목을 입력해 주세요.';
  } else if (trimmedTitle.length > TITLE_MAX) {
    errors.title = `제목은 ${TITLE_MAX}자 이하로 적어 주세요. (지금 ${trimmedTitle.length}자)`;
  }

  if (!CATEGORIES.some((option) => option.value === category)) {
    errors.category = '카테고리를 골라 주세요.';
  }
  if (!STATUSES.some((option) => option.value === status)) {
    errors.status = '진행 상태를 골라 주세요.';
  }

  if (!trimmedContent) {
    errors.content = '내용을 입력해 주세요.';
  } else if (trimmedContent.length < CONTENT_MIN) {
    errors.content = `내용은 ${CONTENT_MIN}자 이상 적어 주세요. (지금 ${trimmedContent.length}자)`;
  } else if (trimmedContent.length > CONTENT_MAX) {
    errors.content = `내용은 ${CONTENT_MAX}자 이하로 적어 주세요. (지금 ${trimmedContent.length}자)`;
  }

  return errors;
}

export const hasErrors = (errors) => Object.keys(errors).length > 0;
