import { useCallback, useEffect, useState } from 'react';
import { fetchNotes } from '../lib/notesApi';
import { toMessage } from '../lib/format';

// 목록 데이터 + 로딩/에러 상태를 한 묶음으로 관리하는 커스텀 훅
// status: 'loading' | 'success' | 'error'
export function useNotes() {
  const [notes, setNotes] = useState([]);
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  // reloadKey 가 바뀔 때마다(=처음 마운트 + 다시 시도) 다시 요청한다
  useEffect(() => {
    let ignore = false; // 응답이 오기 전에 화면을 떠나면 결과를 버린다 (언마운트 후 setState 방지)

    setStatus('loading');
    setError('');
    fetchNotes()
      .then((data) => {
        if (ignore) return;
        setNotes(data);
        setStatus('success');
      })
      .catch((err) => {
        if (ignore) return;
        setError(toMessage(err));
        setStatus('error');
      });

    return () => {
      ignore = true;
    };
  }, [reloadKey]);

  // useCallback: 자식(ErrorState)에 넘기는 함수가 렌더링마다 새로 만들어지지 않게
  const reload = useCallback(() => setReloadKey((key) => key + 1), []);

  return { notes, status, error, reload };
}
