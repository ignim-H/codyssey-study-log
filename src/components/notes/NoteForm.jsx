import { useState } from 'react';
import Button from '../ui/Button';
import Input from '../ui/Input';
import Select from '../ui/Select';
import Textarea from '../ui/Textarea';
import NotePreview from './NotePreview';
import { CATEGORIES, CONTENT_MAX, STATUSES, TITLE_MAX } from '../../lib/constants';
import { hasErrors, validateNote } from '../../lib/validation';

export const EMPTY_NOTE = { title: '', category: 'concept', status: 'doing', content: '' };

// 등록·수정 화면이 함께 쓰는 폼.
// - 입력값(values)과 '건드린 칸'(touched)은 폼 안의 state (controlled input)
// - 저장 방법(onSubmit)·진행 중(pending)·서버 오류(serverError)는 부모 페이지가 props 로 내려 준다
export default function NoteForm({ initialValues = EMPTY_NOTE, submitLabel, onSubmit, onCancel, pending = false, serverError }) {
  const [values, setValues] = useState(initialValues);
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // 에러는 따로 저장하지 않고 values 에서 매번 계산한다 (상태를 하나 줄이면 어긋날 일도 줄어든다)
  const errors = validateNote(values);
  const visibleError = (field) => ((touched[field] || submitted) && errors[field]) || '';

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  };

  const handleBlur = (event) => {
    const { name } = event.target;
    setTouched((current) => ({ ...current, [name]: true }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    if (hasErrors(errors)) {
      const firstInvalid = ['title', 'category', 'status', 'content'].find((field) => errors[field]);
      document.getElementById(`note-${firstInvalid}`)?.focus();
      return;
    }
    onSubmit({
      title: values.title.trim(),
      category: values.category,
      status: values.status,
      content: values.content.trim(),
    });
  };

  return (
    <div className="form-layout">
      <form className="note-form" onSubmit={handleSubmit} noValidate>
        {serverError && (
          <p className="form-alert" role="alert">
            저장하지 못했습니다: {serverError}
          </p>
        )}
        {submitted && hasErrors(errors) && (
          <p className="form-alert form-alert--warning" role="alert">
            입력값을 확인해 주세요. 빨간 칸을 고치면 저장할 수 있어요.
          </p>
        )}

        <Input
          id="note-title"
          name="title"
          label="제목"
          value={values.title}
          onChange={handleChange}
          onBlur={handleBlur}
          error={visibleError('title')}
          hint={`${values.title.trim().length} / ${TITLE_MAX}자`}
          placeholder="예: Docker 볼륨과 바인드 마운트의 차이"
          maxLength={TITLE_MAX + 20}
        />
        <div className="form-row">
          <Select
            id="note-category"
            name="category"
            label="카테고리"
            options={CATEGORIES}
            value={values.category}
            onChange={handleChange}
            onBlur={handleBlur}
            error={visibleError('category')}
          />
          <Select
            id="note-status"
            name="status"
            label="진행 상태"
            options={STATUSES}
            value={values.status}
            onChange={handleChange}
            onBlur={handleBlur}
            error={visibleError('status')}
          />
        </div>
        <Textarea
          id="note-content"
          name="content"
          label="내용"
          value={values.content}
          onChange={handleChange}
          onBlur={handleBlur}
          error={visibleError('content')}
          hint={`${values.content.trim().length} / ${CONTENT_MAX}자 (10자 이상)`}
          placeholder="무엇을 배웠는지, 어디서 막혔고 어떻게 해결했는지 적어 보세요."
        />

        <div className="form-actions">
          {onCancel && (
            <Button variant="secondary" onClick={onCancel} disabled={pending}>
              취소
            </Button>
          )}
          <Button type="submit" loading={pending}>
            {pending ? '저장 중...' : submitLabel}
          </Button>
        </div>
      </form>

      <NotePreview values={values} />
    </div>
  );
}
