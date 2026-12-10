import { useLocation } from 'react-router-dom';
import EmptyState from '../components/ui/EmptyState';
import { LinkButton } from '../components/ui/Button';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function NotFoundPage() {
  useDocumentTitle('페이지 없음');
  const { pathname } = useLocation();
  return (
    <div className="not-found">
      <h1 className="not-found__code">404</h1>
      <EmptyState
        title="페이지를 찾을 수 없습니다."
        description={`"${pathname}" 은(는) 없는 주소예요.`}
        action={<LinkButton to="/">홈으로</LinkButton>}
      />
    </div>
  );
}
