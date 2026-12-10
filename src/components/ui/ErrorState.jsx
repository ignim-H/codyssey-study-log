import Button from './Button';

// onRetry 를 넘기면 [다시 시도] 버튼이 생긴다
export default function ErrorState({ title = '요청에 실패했습니다. 다시 시도하세요.', message, onRetry }) {
  return (
    <div className="state state--error" role="alert">
      <p className="state__icon" aria-hidden="true">!</p>
      <p className="state__title">{title}</p>
      {message && <p className="state__desc">{message}</p>}
      {onRetry && (
        <Button variant="secondary" onClick={onRetry}>
          다시 시도
        </Button>
      )}
    </div>
  );
}
