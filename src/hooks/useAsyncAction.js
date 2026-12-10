import { useCallback, useState } from 'react';
import { toMessage } from '../lib/format';

// 저장·삭제처럼 "버튼을 눌러 실행하는" 비동기 작업의 진행 중/실패 상태를 관리한다
// const { run, pending, error } = useAsyncAction(createNote);
// const { ok, data } = await run(values);  // 실패하면 ok: false, error 에 화면용 문구가 담긴다
export function useAsyncAction(action) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');

  const run = useCallback(
    async (...args) => {
      setPending(true);
      setError('');
      try {
        const data = await action(...args);
        return { ok: true, data };
      } catch (err) {
        setError(toMessage(err));
        return { ok: false, data: null };
      } finally {
        setPending(false);
      }
    },
    [action],
  );

  const clearError = useCallback(() => setError(''), []);

  return { run, pending, error, clearError };
}
