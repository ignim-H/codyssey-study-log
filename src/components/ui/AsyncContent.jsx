import EmptyState from './EmptyState';
import ErrorState from './ErrorState';
import Loading from './Loading';

// 모든 화면이 "로딩 → 에러 → 빈 상태 → 내용" 을 같은 순서·같은 모양으로 보여 주게 하는 상자.
// 페이지는 status 만 넘기면 되고, 각 상태의 UI 를 따로 만들 필요가 없다.
export default function AsyncContent({
  status,
  error,
  onRetry,
  isEmpty = false,
  loadingMessage,
  emptyTitle,
  emptyDescription,
  emptyAction,
  children,
}) {
  if (status === 'loading') return <Loading message={loadingMessage} />;
  if (status === 'error') return <ErrorState message={error} onRetry={onRetry} />;
  if (isEmpty) return <EmptyState title={emptyTitle} description={emptyDescription} action={emptyAction} />;
  return children;
}
