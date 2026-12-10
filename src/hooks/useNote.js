import { useCallback, useEffect, useState } from 'react';
import { fetchNote, NotFoundError } from '../lib/notesApi';
import { toMessage } from '../lib/format';

// 상세 데이터: 라우트 파라미터 id 가 바뀌면 다시 불러온다
// status: 'loading' | 'success' | 'error' | 'notFound'
export function useNote(id) {
  const [note, setNote] = useState(null);
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let ignore = false;

    setStatus('loading');
    setError('');
    fetchNote(id)
      .then((data) => {
        if (ignore) return;
        setNote(data);
        setStatus('success');
      })
      .catch((err) => {
        if (ignore) return;
        setError(toMessage(err));
        setStatus(err instanceof NotFoundError ? 'notFound' : 'error');
      });

    return () => {
      ignore = true;
    };
  }, [id, reloadKey]); // id 가 바뀌어도(다른 기록으로 이동) 다시 요청

  const reload = useCallback(() => setReloadKey((key) => key + 1), []);

  return { note, status, error, reload };
}
