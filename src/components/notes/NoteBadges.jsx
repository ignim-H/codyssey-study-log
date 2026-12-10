import Badge from '../ui/Badge';
import { CATEGORIES, STATUSES, labelOf } from '../../lib/constants';

const CATEGORY_TONE = { mission: 'blue', concept: 'green', trouble: 'red' };
const STATUS_TONE = { todo: 'neutral', doing: 'yellow', done: 'green' };

export default function NoteBadges({ category, status }) {
  return (
    <span className="badges">
      <Badge tone={CATEGORY_TONE[category]}>{labelOf(CATEGORIES, category)}</Badge>
      <Badge tone={STATUS_TONE[status]}>{labelOf(STATUSES, status)}</Badge>
    </span>
  );
}
