// tone 에 따라 색이 달라지는 작은 꼬리표 (카테고리·진행 상태 표시)
export default function Badge({ tone = 'neutral', children }) {
  return <span className={`badge badge--${tone}`}>{children}</span>;
}
