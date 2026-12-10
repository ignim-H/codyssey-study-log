import { useNavigate } from 'react-router-dom';
import PageHeader from '../components/layout/PageHeader';
import NoteForm from '../components/notes/NoteForm';
import { useAsyncAction } from '../hooks/useAsyncAction';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useToast } from '../contexts/ToastContext';
import { createNote } from '../lib/notesApi';

export default function NoteCreatePage() {
  useDocumentTitle('새 기록');
  const navigate = useNavigate();
  const { showToast } = useToast();
  const { run, pending, error } = useAsyncAction(createNote);

  // 제출 → 진행 중(pending) → 성공하면 알림 + 상세 페이지로 이동 / 실패하면 폼 위에 오류 표시
  const handleSubmit = async (values) => {
    const { ok, data } = await run(values);
    if (ok) {
      showToast('새 기록을 저장했어요.');
      navigate(`/notes/${data.id}`);
    }
  };

  return (
    <>
      <PageHeader title="새 기록" description="오늘 배운 것을 남겨 보세요. 오른쪽 미리보기가 입력과 함께 바뀝니다." />
      <NoteForm submitLabel="저장" onSubmit={handleSubmit} onCancel={() => navigate(-1)} pending={pending} serverError={error} />
    </>
  );
}
