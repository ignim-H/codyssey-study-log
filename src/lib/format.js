export const formatDate = (iso) =>
  new Date(iso).toLocaleString('ko-KR', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

// Supabase/네트워크 오류 → 사람이 읽을 수 있는 한 문장
export function toMessage(error) {
  if (!error) return '';
  if (typeof error === 'string') return error;
  if (error.name === 'TypeError' || /fetch|network/i.test(error.message ?? '')) {
    return '네트워크 연결을 확인해 주세요.';
  }
  if (error.code === '42501' || /permission|row-level security/i.test(error.message ?? '')) {
    return '권한이 없어 요청이 거부되었습니다.';
  }
  return error.message || '알 수 없는 오류가 발생했습니다.';
}
