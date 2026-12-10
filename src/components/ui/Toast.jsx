// tone: 'success' | 'error'
export default function Toast({ message, tone = 'success', onClose }) {
  return (
    <div className={`toast toast--${tone}`} role={tone === 'error' ? 'alert' : 'status'}>
      <span>{message}</span>
      <button type="button" className="toast__close" onClick={onClose} aria-label="알림 닫기">
        ×
      </button>
    </div>
  );
}
