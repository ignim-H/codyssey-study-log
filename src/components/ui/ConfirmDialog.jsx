import { useEffect, useRef } from 'react';
import Button from './Button';

// 삭제처럼 되돌릴 수 없는 동작 전에 한 번 더 묻는 창 (브라우저 기본 confirm 대신 직접 만든 컴포넌트)
export default function ConfirmDialog({ open, title, message, confirmLabel = '확인', pending = false, error, onConfirm, onCancel }) {
  const cancelRef = useRef(null);

  // 열릴 때 '취소' 버튼에 포커스, Esc 로 닫기
  useEffect(() => {
    if (!open) return undefined;
    cancelRef.current?.focus();
    const handleKey = (event) => {
      if (event.key === 'Escape' && !pending) onCancel();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [open, pending, onCancel]);

  if (!open) return null;

  return (
    <div className="dialog-backdrop">
      <div className="dialog" role="alertdialog" aria-modal="true" aria-labelledby="dialog-title" aria-describedby="dialog-message">
        <h2 className="dialog__title" id="dialog-title">
          {title}
        </h2>
        <p className="dialog__message" id="dialog-message">
          {message}
        </p>
        {error && (
          <p className="form-alert" role="alert">
            {error}
          </p>
        )}
        <div className="dialog__actions">
          <Button variant="secondary" onClick={onCancel} disabled={pending} ref={cancelRef}>
            취소
          </Button>
          <Button variant="danger" onClick={onConfirm} loading={pending}>
            {pending ? '삭제 중...' : confirmLabel}
          </Button>
        </div>
      </div>
    </div>
  );
}
