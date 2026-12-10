import { useEffect } from 'react';

// 페이지마다 브라우저 탭 제목을 바꾼다 (title 이 바뀔 때만 실행)
export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | 코디세이 학습 기록장` : '코디세이 학습 기록장';
  }, [title]);
}
