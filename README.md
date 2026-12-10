# 코디세이 학습 기록장 — React SPA + Supabase

코디세이 미션을 하며 배운 **개념 · 미션 진행 · 트러블슈팅**을 카드로 기록하는 React 단일 페이지 앱(SPA)입니다.
기록(`notes`) 하나를 **등록 · 조회 · 수정 · 삭제(CRUD)** 할 수 있고, 데이터는 Supabase(PostgreSQL)에 저장됩니다.

- **배포 URL**: https://codyssey-study-log.vercel.app
- **저장소**: https://github.com/ignim-H/codyssey-study-log
- 코디세이 AI/SW 기초 · 웹 기초와 프론트엔드 미션 1-2

![기록 목록](docs/screenshots/list.png)

---

## 1. 기술 스택

| 구분 | 사용 |
| --- | --- |
| UI | **React 18** (함수 컴포넌트 + Hooks), JavaScript(JSX) |
| 라우팅 | **React Router 6** (`BrowserRouter`, 중첩 라우트 + `Outlet`) |
| 빌드 도구 | **Vite 6** |
| 백엔드 | **Supabase** (`@supabase/supabase-js` 2) — 테이블 1개 `notes` |
| 전역 상태 | React Context (테마, 알림) |
| 스타일 | 순수 CSS (CSS 변수 + 다크 모드) |
| 배포 | **Vercel** (환경변수는 Vercel 대시보드/CLI 로 등록) |

## 2. 실행 방법

### 2-1. 로컬에서 실행

```bash
git clone https://github.com/ignim-H/codyssey-study-log.git
cd codyssey-study-log
npm install
cp .env.example .env     # Windows: copy .env.example .env
# .env 에 Supabase URL 과 anon key 를 채운다 (아래 2-2)
npm run dev              # http://localhost:5173
```

| 명령 | 하는 일 |
| --- | --- |
| `npm run dev` | 개발 서버 (저장하면 바로 반영) |
| `npm run build` | 배포용 빌드 → `dist/` |
| `npm run preview` | 빌드 결과를 로컬에서 확인 |

### 2-2. 환경변수 설정

| 이름 | 값 (Supabase 대시보드 → Project Settings → API) |
| --- | --- |
| `VITE_SUPABASE_URL` | Project URL (`https://xxxx.supabase.co`) |
| `VITE_SUPABASE_ANON_KEY` | `anon` `public` 키 |

- `.env` 는 `.gitignore` 에 들어 있어 **GitHub 에 올라가지 않습니다.** 저장소에는 형식만 적은 `.env.example` 만 있습니다.
- Vercel 에는 같은 두 값을 **Project → Settings → Environment Variables** 에 따로 등록했습니다 (Production · Development). 배포 스크립트가 Vercel CLI(`vercel env add`)로 등록합니다.
- 값이 빠진 채로 빌드되면 앱이 하얗게 죽지 않고, 화면 위쪽 노란 배너와 각 화면의 에러 상태로 "환경변수가 없다" 고 알려 줍니다.

### 2-3. 데이터베이스 준비

Supabase 대시보드 → **SQL Editor** 에 [`supabase/schema.sql`](supabase/schema.sql) 을 붙여 넣고 Run.
`notes` 테이블, RLS 정책(누구나 읽기/쓰기 — 과제용 공개 데모), 예시 기록 7개가 만들어집니다.

```
notes
├── id          uuid  (기본키, 자동 생성)
├── title       text  1~80자
├── category    text  mission | concept | trouble
├── status      text  todo | doing | done
├── content     text  10~2000자
├── created_at  timestamptz
└── updated_at  timestamptz
```

## 3. 라우트 (7개)

| 경로 | 페이지 컴포넌트 | 내용 |
| --- | --- | --- |
| `/` | `HomePage` | 소개, 카테고리별 개수, 최근 기록 3개 |
| `/notes` | `NotesPage` | **목록** + 카테고리·상태 필터 + 검색 |
| `/notes/new` | `NoteCreatePage` | **등록** 폼 |
| `/notes/:id` | `NoteDetailPage` | **상세** (라우트 파라미터 `id` 로 조회) + 삭제 |
| `/notes/:id/edit` | `NoteEditPage` | **수정** 폼 (기존 값 불러와 채움) |
| `/about` | `AboutPage` | 서비스 설명, 데이터 흐름 |
| `*` | `NotFoundPage` | 잘못된 주소 → 404 |

모든 라우트는 `<Route element={<Layout />}>` 안에 있어서 **헤더(네비게이션) · 푸터가 공통으로** 적용됩니다.
네비게이션은 `NavLink` 라 현재 페이지 메뉴가 강조됩니다.
Vercel 에서 `/notes/123` 을 새로고침해도 404 가 나지 않도록 `vercel.json` 에서 모든 경로를 `index.html` 로 보냅니다.

## 4. 폴더 구조

```
src/
├── main.jsx                  # 진입점: BrowserRouter + ThemeProvider + ToastProvider
├── App.jsx                   # 라우트 지도
├── pages/                    # ① 라우트 단위 화면 (데이터를 가져와 UI 컴포넌트에 내려 줌)
│   ├── HomePage.jsx  NotesPage.jsx  NoteDetailPage.jsx
│   ├── NoteCreatePage.jsx  NoteEditPage.jsx  AboutPage.jsx  NotFoundPage.jsx
├── components/
│   ├── ui/                   # ② 어디서나 쓰는 재사용 UI (데이터 종류를 모름)
│   │   ├── Button  Input  Textarea  Select  Field  Badge
│   │   ├── Spinner  Loading  ErrorState  EmptyState  AsyncContent
│   │   └── ConfirmDialog  Toast
│   ├── notes/                # ③ "기록" 전용 재사용 컴포넌트
│   │   ├── NoteCard  NoteList  NoteBadges  NoteFilters
│   │   └── NoteForm  NotePreview
│   └── layout/               # ④ 공통 레이아웃
│       └── Layout  Header  PageHeader
├── hooks/                    # ⑤ 커스텀 훅 (데이터 조회/갱신 흐름)
│   ├── useNotes.js           # 목록 + 로딩/에러 + 다시 불러오기
│   ├── useNote.js            # 상세(id) + 로딩/에러/없음
│   ├── useAsyncAction.js     # 저장·삭제의 진행 중/실패 상태
│   └── useDocumentTitle.js
├── contexts/                 # ⑥ 전역 상태 (보너스)
│   ├── ThemeContext.jsx      # 다크 모드
│   └── ToastContext.jsx      # 알림
├── lib/                      # ⑦ React 와 무관한 순수 함수
│   ├── supabase.js           # 클라이언트 생성 + 환경변수 누락 감지
│   ├── notesApi.js           # CRUD 함수 (Supabase 와 대화하는 유일한 파일)
│   ├── validation.js  constants.js  format.js
└── styles/global.css
```

## 5. 컴포넌트 설계

### 5-1. 왜 쪼갰나, 어떤 기준으로
같은 모양이 두 번 이상 나오거나, 한 파일이 **두 가지 일**을 하기 시작하면 나눴습니다.

1. **페이지 vs UI**: `pages/` 는 "어떤 데이터를 가져와 어디로 이동할지" 만 알고, `components/` 는 받은 props 를 그리기만 합니다.
   그래서 `NoteForm` 하나를 등록·수정 두 페이지가 같이 씁니다 (다른 점은 `initialValues`, `onSubmit`, `submitLabel` props 뿐).
2. **데이터를 아는가**: `ui/` 는 "기록" 을 모르는 범용 부품, `notes/` 는 기록 모양을 아는 부품입니다.
3. **같은 UI 패턴은 하나로**: 로딩/에러/빈 상태를 페이지마다 만들지 않고 `AsyncContent` 하나가 `status` 를 보고 정합니다.

### 5-2. 재사용 컴포넌트 (prop 으로 동작·표시가 달라짐) — 21개

| 컴포넌트 | 주요 props | 달라지는 것 |
| --- | --- | --- |
| `Button` | `variant`, `loading`, `disabled` | 색(primary/secondary/danger/ghost), 스피너 + 비활성화 |
| `LinkButton` | `to`, `variant` | 이동할 주소, 색 |
| `Input` / `Textarea` / `Select` | `label`, `error`, `hint`, `options` | 라벨, 빨간 테두리 + 에러 문구, 도움말 |
| `Field` | `label`, `error`, `hint` | 위 세 입력칸이 공유하는 틀 |
| `Badge` | `tone` | 색 (카테고리·상태별) |
| `Spinner` | `size` | 버튼 안(small) / 화면 가운데(large) |
| `Loading` | `message` | 로딩 문구 |
| `ErrorState` | `title`, `message`, `onRetry` | 실패 사유, [다시 시도] 버튼 유무 |
| `EmptyState` | `title`, `description`, `action` | 빈 화면 문구, 아래 버튼 |
| `AsyncContent` | `status`, `isEmpty`, `error`, `onRetry`, `children` | 로딩 → 에러 → 빈 상태 → 내용 중 무엇을 그릴지 |
| `ConfirmDialog` | `open`, `pending`, `error`, `onConfirm`, `onCancel` | 열림/닫힘, 삭제 중 표시, 실패 문구 |
| `Toast` | `message`, `tone` | 알림 문구, 성공/실패 색 |
| `NoteCard` | `note` | 카드 내용 |
| `NoteList` | `notes` | 카드 목록 |
| `NoteBadges` | `category`, `status` | 꼬리표 2개 |
| `NoteFilters` | `filters`, `onChange`, `resultCount` | 선택값, 결과 개수 |
| `NoteForm` | `initialValues`, `onSubmit`, `pending`, `serverError`, `submitLabel` | 등록/수정, 저장 중, 서버 오류 |
| `NotePreview` | `values` | 입력 중인 내용 미리보기 |
| `PageHeader` | `title`, `description`, `action` | 페이지 제목 줄 |

## 6. 상태는 어디에 두었나 (props 와 state)

- **state**: 컴포넌트가 직접 들고 바꾸는 값. 바뀌면 그 컴포넌트가 다시 렌더링됩니다.
- **props**: 부모가 내려 주는 값. 자식은 읽기만 하고, 바꾸고 싶으면 부모가 준 함수(`onChange`, `onSubmit`)를 호출합니다.

| 상태 | 위치 | 이유 |
| --- | --- | --- |
| 목록 데이터 · 로딩 · 에러 | `useNotes()` (페이지에서 호출) | 서버에서 온 데이터. 이를 쓰는 페이지가 소유 |
| 상세 데이터 · 로딩 · 에러 · 없음 | `useNote(id)` | `id` 가 바뀌면 다시 요청 |
| 필터 · 검색어 | `NotesPage` 의 `useState` | 목록 페이지에서만 필요. `NoteFilters` 는 props 로 받고 `onChange` 로 **위로 알림 (상태 끌어올리기)** |
| 폼 입력값 · 건드린 칸 | `NoteForm` 의 `useState` (controlled input) | 폼 안에서만 필요. 에러는 저장하지 않고 `values` 에서 매번 계산 |
| 저장 중 · 저장 실패 | 페이지의 `useAsyncAction` → `NoteForm` 에 `pending`, `serverError` props 로 **아래로** | 저장 방법은 페이지(등록/수정)마다 다르므로 |
| 삭제 확인 창 열림 | `NoteDetailPage` 의 `useState` | 그 페이지에서만 |
| 테마 · 알림 | **Context** (전역) | 헤더와 모든 페이지가 함께 쓰고, 페이지가 바뀌어도 알림이 남아야 해서 |

## 7. useEffect 와 데이터 요청

```js
// hooks/useNote.js
useEffect(() => {
  let ignore = false;                 // 이 effect 가 "낡았는지" 표시
  setStatus('loading');
  fetchNote(id)
    .then((data) => { if (!ignore) { setNote(data); setStatus('success'); } })
    .catch((err) => { if (!ignore) { setError(toMessage(err)); setStatus(/* notFound | error */); } });
  return () => { ignore = true; };    // 정리 함수: 다음 실행 전 / 화면을 떠날 때 호출
}, [id, reloadKey]);
```

- **언제 실행되나**: 컴포넌트가 화면에 그려진 **뒤**. 렌더링 중에는 요청하지 않습니다.
- **의존성 배열 `[id, reloadKey]`**: 처음 한 번 + `id` 가 바뀔 때(다른 기록으로 이동) + [다시 시도] 를 눌러 `reloadKey` 가 바뀔 때만 다시 실행됩니다. 빈 배열이었다면 다른 기록으로 가도 옛 데이터가 남습니다.
- **정리 함수**: 응답이 오기 전에 다른 기록으로 이동하면 앞 요청의 결과를 버립니다 (늦게 온 응답이 새 화면을 덮어쓰는 문제 방지).
- 다른 useEffect: `ThemeContext` 는 `[theme]` 이 바뀔 때 `<html data-theme>` 와 localStorage 를 갱신, `useDocumentTitle` 은 `[title]` 이 바뀔 때 탭 제목 갱신, `ConfirmDialog` 는 열릴 때 포커스·Esc 키 등록.

## 8. 비동기 상태 UI (로딩 / 성공 / 실패 / 빈 상태)

모든 핵심 화면(홈 · 목록 · 상세 · 수정)이 **`AsyncContent` 하나**로 같은 순서·같은 모양을 씁니다.

| 상태 | 화면 | 컴포넌트 |
| --- | --- | --- |
| 로딩 | 스피너 + "기록을 불러오는 중..." | `Loading` |
| 실패 | "요청에 실패했습니다. 다시 시도하세요." + 원인 + [다시 시도] | `ErrorState` |
| 빈 데이터 | "표시할 데이터가 없습니다." + [첫 기록 쓰기] | `EmptyState` |
| 성공 | 카드 목록 / 상세 / 폼 | `children` |
| 없는 기록 | "기록을 찾을 수 없습니다." + [목록으로] | `EmptyState` (`status: 'notFound'`) |

저장·삭제 같은 **버튼 동작**은 `useAsyncAction` 이 담당합니다.
- 제출 중: 버튼이 비활성화되고 스피너 + "저장 중..." / "삭제 중..."
- 실패: 폼 위(또는 삭제 확인 창 안)에 빨간 문구 "저장하지 못했습니다: 네트워크 연결을 확인해 주세요." — 네트워크 / 권한(RLS) / 기타 오류를 구분해서 안내 (`lib/format.js` 의 `toMessage`)
- 성공: 알림(Toast) + 페이지 이동

## 9. 이벤트 → 상태 → 렌더링 (한 기능이 연결되는 방식)

### "새 기록 저장" 하나에 일어나는 일
1. **라우팅**: `/notes/new` → `App.jsx` 의 `<Route>` 가 `NoteCreatePage` 를 고름
2. **컴포넌트**: `NoteCreatePage` 가 `NoteForm` 에 `onSubmit`, `pending`, `serverError` 를 props 로 내려 줌
3. **상태**: `NoteForm` 이 입력값을 `useState` 로 관리 (키를 누를 때마다 `setValues`)
4. **이벤트**: [저장] `submit` → `preventDefault` → 검증 → 통과하면 부모의 `handleSubmit(values)` → `useAsyncAction` 이 `pending = true`
5. **렌더링**: 버튼이 "저장 중..." 으로 잠김 → Supabase `insert` 성공 → `showToast()` 로 알림 state 추가 → `navigate('/notes/:id')` 로 상세 화면

### 상태 변경이 렌더링 변화로 이어지는 지점
| # | 이벤트 | 바뀌는 상태 | 바뀌는 화면 |
| --- | --- | --- | --- |
| 1 | 필터 select 변경 / 검색어 입력 | `filters` | 목록 카드 + "7개 중 N개 표시" |
| 2 | 폼 입력 | `values` | 오른쪽 **미리보기**, 글자 수, 에러 문구 |
| 3 | 저장 클릭 | `pending` → `toasts` | 버튼 "저장 중...", 성공 **알림** 표시 |
| 4 | [다시 시도] 클릭 | `reloadKey` → `status` | 에러 화면 → 스피너 → 목록 |
| 5 | [삭제] 클릭 | `confirmOpen` | 확인 창 열림 → 삭제 후 목록으로 이동·갱신 |
| 6 | 테마 버튼 | `theme` (Context) | 전체 색상 (새로고침 후에도 유지) |

## 10. 보너스

| 보너스 | 구현 |
| --- | --- |
| 전역 상태 | `ThemeContext`(다크 모드, localStorage 저장, 시스템 설정 감지), `ToastContext`(저장·수정·삭제 알림) |
| 성능 최적화 | `useMemo` — 필터 결과·홈 통계 계산, Context value / `useCallback` — `reload`, `showToast`, `closeConfirm` / `React.memo` — `NoteCard` (필터를 바꿔도 그대로인 카드는 다시 그리지 않음) |
| 인증 | 하지 않음 (과제용 공개 데모라 누구나 읽고 쓸 수 있도록 RLS 정책을 열어 둠) |

## 11. 스크린샷

> 아래 화면은 로컬 테스트 환경(같은 코드 + 테스트용 데이터)에서 찍었습니다. 실제 동작은 배포 URL 에서 확인할 수 있습니다.

| 홈 | 목록 + 필터 |
| --- | --- |
| ![홈](docs/screenshots/home.png) | ![목록](docs/screenshots/list.png) |

| 상세 | 삭제 확인 |
| --- | --- |
| ![상세](docs/screenshots/detail.png) | ![삭제 확인](docs/screenshots/delete-confirm.png) |

| 폼 검증 + 미리보기 | 저장 중 | 저장 실패 |
| --- | --- | --- |
| ![검증](docs/screenshots/form-validation.png) | ![저장 중](docs/screenshots/form-submitting.png) | ![실패](docs/screenshots/form-server-error.png) |

| 로딩 | 에러 | 빈 상태 | 404 |
| --- | --- | --- | --- |
| ![로딩](docs/screenshots/loading.png) | ![에러](docs/screenshots/error.png) | ![빈 상태](docs/screenshots/empty.png) | ![404](docs/screenshots/not-found.png) |

| 저장 성공 알림 | 다크 모드 | 모바일 |
| --- | --- | --- |
| ![알림](docs/screenshots/created-toast.png) | ![다크](docs/screenshots/dark-list.png) | ![모바일](docs/screenshots/mobile-list.png) |

## 12. Git 작업 흐름

기능 단위로 커밋했고, 보너스 성격의 기능은 브랜치에서 만든 뒤 `--no-ff` 로 병합했습니다.

```
main: 프로젝트 생성 → UI 컴포넌트 → 라우팅·레이아웃 → 목록·상세 조회 → 등록·수정 폼 → 삭제
        ├─ feature/note-filters    : 필터·검색 (useMemo, React.memo)        → merge
        ├─ feature/global-context  : 테마·알림 Context                     → merge
      → README · 스크린샷 → 배포 URL 반영
```

실제 명령 기록: [docs/git_workflow.log](docs/git_workflow.log)
