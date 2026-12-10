-- 코디세이 학습 기록장: Supabase SQL Editor 에 붙여 넣고 Run
-- 테이블 1개(notes) + 공개 CRUD 정책 + 예시 데이터

create table if not exists public.notes (
  id          uuid primary key default gen_random_uuid(),
  title       text not null check (char_length(trim(title)) between 1 and 80),
  category    text not null check (category in ('mission', 'concept', 'trouble')),
  status      text not null default 'doing' check (status in ('todo', 'doing', 'done')),
  content     text not null check (char_length(trim(content)) between 10 and 2000),
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- Data API(anon 키)로 이 테이블을 쓸 수 있게 권한을 준다
-- (새 프로젝트에서 "Grant API access to new tables automatically" 가 꺼져 있으면 꼭 필요)
grant select, insert, update, delete on public.notes to anon, authenticated;

-- RLS(행 수준 보안)를 켜고, 이 과제에서는 로그인 없이 누구나 읽고 쓸 수 있도록 허용한다.
-- (미션 범위: 권한/RLS 설계는 필수가 아님. 실제 서비스라면 로그인 사용자만 쓰도록 바꿔야 한다)
alter table public.notes enable row level security;

drop policy if exists "notes are readable by everyone" on public.notes;
drop policy if exists "anyone can insert notes" on public.notes;
drop policy if exists "anyone can update notes" on public.notes;
drop policy if exists "anyone can delete notes" on public.notes;

create policy "notes are readable by everyone" on public.notes for select to anon, authenticated using (true);
create policy "anyone can insert notes" on public.notes for insert to anon, authenticated with check (true);
create policy "anyone can update notes" on public.notes for update to anon, authenticated using (true) with check (true);
create policy "anyone can delete notes" on public.notes for delete to anon, authenticated using (true);

-- 예시 데이터 (테이블이 비어 있을 때만)
insert into public.notes (title, category, status, content, created_at, updated_at)
select * from (values
  ('미션 1: Docker 볼륨 vs 바인드 마운트', 'concept', 'done',
   '볼륨은 Docker 가 관리하는 저장소라 컨테이너를 지워도 데이터가 남는다.
바인드 마운트는 내 PC 폴더를 그대로 연결해서, 파일을 고치면 재빌드 없이 바로 반영된다. 개발 중엔 바인드, DB 데이터엔 볼륨.',
   now() - interval '20 days', now() - interval '20 days'),
  ('NTFS 에서 chmod 가 안 먹힌 문제', 'trouble', 'done',
   'Windows(NTFS) 폴더는 리눅스 권한 비트를 저장하지 않아서 chmod 결과가 그대로였다.
ubuntu 컨테이너 안에서 일반 사용자(--user 1000:1000)로 실습해서 해결. root 는 권한 검사를 무시한다는 것도 배움.',
   now() - interval '19 days', now() - interval '19 days'),
  ('미션 2: 퀴즈 게임 상태 저장 (state.json)', 'mission', 'done',
   'Quiz / QuizGame 클래스로 나누고, 상태는 json.dump(ensure_ascii=False) 로 저장.
임시 파일에 쓴 뒤 os.replace 로 바꿔치기해서 저장 중 꺼져도 원본이 깨지지 않게 했다.',
   now() - interval '14 days', now() - interval '14 days'),
  ('WinError 5 파일 잠김', 'trouble', 'done',
   'os.replace 직후 Windows 가 파일을 잠깐 잠가서 PermissionError(WinError 5) 가 났다. 짧게 쉬었다가 몇 번 재시도하는 방식으로 해결.',
   now() - interval '13 days', now() - interval '13 days'),
  ('미션 3: 부동소수점 비교와 epsilon', 'concept', 'done',
   '0.1 + 0.2 는 0.30000000000000004. 그래서 == 대신 abs(a - b) < 1e-9 이면 동점(UNDECIDED)으로 판정했다.
오차는 1e-16 수준, 의미 있는 점수 차이는 0.1 이상이라 1e-9 를 골랐다.',
   now() - interval '9 days', now() - interval '9 days'),
  ('웹 1-1: 이벤트 → 상태 → 렌더링', 'mission', 'done',
   '순수 JS 로 포트폴리오를 만들며 상태 객체와 render 함수를 손으로 나눴다. 다크 모드, API 로딩/에러/빈 상태, 폼 검증이 모두 같은 흐름.',
   now() - interval '3 days', now() - interval '3 days'),
  ('React useEffect 의존성 배열', 'concept', 'doing',
   '의존성 배열의 값이 바뀔 때만 effect 가 다시 실행된다. [] 이면 처음 한 번, [id] 이면 id 가 바뀔 때마다. 정리 함수로 늦게 온 응답을 무시한다.',
   now() - interval '1 days', now() - interval '1 days')
) as seed(title, category, status, content, created_at, updated_at)
where not exists (select 1 from public.notes);
