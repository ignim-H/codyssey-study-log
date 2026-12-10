import { forwardRef } from 'react';
import { Link } from 'react-router-dom';
import Spinner from './Spinner';

// variant: 'primary' | 'secondary' | 'danger' | 'ghost'
// loading: true 면 스피너를 보여 주고 비활성화 → 두 번 제출되는 것을 막는다
// forwardRef: 부모가 이 버튼에 포커스를 줄 수 있게 ref 를 안쪽 <button> 까지 전달
const Button = forwardRef(function Button(
  { variant = 'primary', loading = false, disabled, children, type = 'button', ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      className={`button button--${variant}`}
      disabled={disabled || loading}
      aria-busy={loading}
      {...rest}
    >
      {loading && <Spinner size="small" />}
      <span>{children}</span>
    </button>
  );
});

export default Button;

// 모양은 버튼, 동작은 페이지 이동(<a>)
export function LinkButton({ to, variant = 'primary', children }) {
  return (
    <Link to={to} className={`button button--${variant}`}>
      <span>{children}</span>
    </Link>
  );
}
