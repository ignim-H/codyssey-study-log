import { configError, supabase } from './supabase';

// Supabase 와 직접 이야기하는 코드는 이 파일에만 둔다.
// 컴포넌트·훅은 "어떻게" 저장되는지 몰라도 된다 (나중에 Firebase 로 바꿔도 이 파일만 수정).
const TABLE = 'notes';
const COLUMNS = 'id, title, category, status, content, created_at, updated_at';

export class NotFoundError extends Error {
  constructor() {
    super('해당 기록을 찾을 수 없습니다. 삭제되었거나 주소가 잘못되었을 수 있어요.');
    this.name = 'NotFoundError';
  }
}

function client() {
  if (configError) throw new Error(configError);
  return supabase;
}

// { data, error } 형태의 Supabase 응답을 "성공하면 data, 실패하면 throw" 로 바꿔 쓰기 편하게
function unwrap({ data, error }) {
  if (error) {
    // id 가 uuid 형식이 아니면(예: /notes/abc) Postgres 가 22P02 를 돌려준다 → "없는 기록" 으로 취급
    if (error.code === '22P02') throw new NotFoundError();
    throw error;
  }
  return data;
}

export async function fetchNotes() {
  return unwrap(await client().from(TABLE).select(COLUMNS).order('created_at', { ascending: false }));
}

export async function fetchNote(id) {
  const data = unwrap(await client().from(TABLE).select(COLUMNS).eq('id', id).maybeSingle());
  if (!data) throw new NotFoundError();
  return data;
}

export async function createNote(values) {
  return unwrap(await client().from(TABLE).insert(values).select(COLUMNS).single());
}

export async function updateNote(id, values) {
  const data = unwrap(
    await client()
      .from(TABLE)
      .update({ ...values, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select(COLUMNS)
      .maybeSingle(),
  );
  if (!data) throw new NotFoundError();
  return data;
}

export async function deleteNote(id) {
  unwrap(await client().from(TABLE).delete().eq('id', id));
}
