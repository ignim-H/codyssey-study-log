import Spinner from './Spinner';

export default function Loading({ message = '불러오는 중...' }) {
  return (
    <div className="state state--loading" role="status">
      <Spinner />
      <p className="state__title">{message}</p>
    </div>
  );
}
