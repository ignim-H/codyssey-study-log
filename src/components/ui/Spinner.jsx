// size: 'small'(버튼 안) | 'large'(화면 가운데)
export default function Spinner({ size = 'large' }) {
  return <span className={`spinner spinner--${size}`} aria-hidden="true" />;
}
