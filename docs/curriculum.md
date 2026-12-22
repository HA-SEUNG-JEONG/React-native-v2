# Daily Log로 배우는 React Native — 학습 커리큘럼

## 목표

빈 Expo 앱에서 시작해 **Daily Log**(일상 기록 앱)를 직접 쌓아 올리며 React Native를 처음부터 다시 익힌다. 목표는 웹 개발 경험을 보완하는 **이해**다. 기존 코드는 보지 않는다. 옛 문서와 코드는 git 태그 `archive/pre-reset`에 남아 있다.

- 기술 기준: Expo SDK 54, React Native 0.81, React 19.1, TypeScript, expo-router 6.
- 공식 문서 기준: `https://docs.expo.dev/versions/latest/`, `https://reactnative.dev/docs/getting-started`.
- 일정: **주 2회 × 90분**. 달력 날짜는 쓰지 않고 Day 번호와 마일스톤(M1·M2·M3)으로 진행한다. 운영 방식은 `docs/rules.md`를 따른다.
- 진행 상황: Day 15까지 완료(Day 12 미수행). 남은 학습 Day 35개(Day 12 보충 포함) + 마일스톤 3회 = 38회, 주 2회 기준 약 19주.
- Day 번호는 기존 카드 파일 이름(`docs/study/day-NN.md`)과 같다. 빠진 번호는 제거·병합·마일스톤으로 흡수된 Day다.

## 만들 앱: Daily Log

3탭 구조다.

| 탭 | 내용 |
|---|---|
| 피드 | 외부 공개 API(JSONPlaceholder 등)에서 글 목록을 읽고 상세로 이동한다 |
| 기록 | 글을 쓰고 사진·위치를 붙인다 |
| 설정 | 모의 로그인·로그아웃, 다크 모드, 알림 |

- 인증은 모의 로그인이다. 서버 없이 토큰 문자열을 저장·검증하는 흐름만 연습한다.
- 한 번에 완성하지 않는다. 매 학습일 Daily Log에 기능 하나를 얹고 커밋한다.

## 일정

**새 개념**: Claude는 코드를 쓰지 않고 힌트·리뷰·출제만 한다(`docs/rules.md`). 웹 경험이 거의 없는 TanStack Query·react-hook-form·zod·Jest 구간이다.

| 구간 | Day | 주제 | 비고 |
|---|---|---|---|
| 완료 | 1~3, 5~8, 10~11 | 환경, 코어 컴포넌트, StyleSheet·Flexbox, useState·TextInput, 키보드, FlatList·SectionList, TypeScript props, 컴포넌트 분리 | |
| 완료 | 14, 15 | expo-router 파일 기반 라우팅, Stack·동적 라우트 | |
| 버퍼 소화 | 4, 9, 13 | 주간 버퍼 | Day 13 퀴즈 5문항은 직접 풀기(미완) |
| **M1** | 12 보충 | 커스텀 훅과 useEffect 기초, cleanup | Day 16 앞으로 이동 |
| | 16 | Tabs, SafeArea | |
| | 17 | Modal, 헤더 설정, 딥링크 scheme 기본 | |
| | 19 | router API(push·replace·back), 중첩 라우트, not-found, useFocusEffect | |
| | **M1 세션** | 시뮬레이터 데모 + 구술 1회 | |
| **M2** | 20 | Context로 전역 상태 공유 | |
| | 21 | useReducer + Context 상태 관리 | |
| | 22 | 인증 흐름과 보호된 라우트(모의 로그인) | |
| | 24 | fetch + useEffect, 로딩·에러 상태, AbortController와 경쟁 상태 | 구 Day 24+25 병합 |
| | 26 | API 클라이언트 모듈과 에러 모델 | |
| | 27 | TanStack Query: useQuery | 새 개념 |
| | 29 | useMutation과 캐시 무효화 | 새 개념 |
| | 30 | 낙관적 업데이트와 롤백 | 새 개념 |
| | 31 | useInfiniteQuery + FlatList 무한 스크롤 | 새 개념 |
| | 32 | 쿼리 키 설계, staleTime·gcTime, focusManager·onlineManager의 RN 연동 | 새 개념 |
| | 34 | AsyncStorage | |
| | 35 | SecureStore와 토큰 저장 | |
| | 36 | react-hook-form + zod 폼 검증 | 새 개념 |
| | 37 | 폼 UX: 포커스 이동, 에러 표시, 제출 중 상태 | 새 개념 |
| | **M2 세션** | 시뮬레이터 데모 + 구술 1회 | |
| **M3** | 39 | 권한 모델, expo-image-picker, expo-image(캐시·placeholder·contentFit) | 구 Day 39+40 병합 |
| | 41 | 파일 시스템(expo-file-system) | |
| | 42 | 공유(expo-sharing)와 파일 내보내기 | |
| | 44 | expo-location: 현재 위치와 권한 상태 | |
| | 46 | expo-notifications: 로컬 알림 | |
| | 49 | Gesture Handler 기초 | |
| | 50 | Reanimated 기초: shared value, animated style | |
| | 52 | 다크 모드와 테마 토큰 | |
| | 54 | 접근성: accessibilityLabel·role, 스크린 리더 확인 | |
| | 55 | 반응형: useWindowDimensions, 키보드·SafeArea 다듬기 | |
| | 56 | Error Boundary | |
| | 57 | NetInfo와 오프라인 처리 | |
| | 59 | jest-expo + Testing Library 기초 | 새 개념 |
| | 60 | 컴포넌트·훅 테스트: mock, 비동기 | 새 개념 |
| | 61 | 리렌더 측정과 React Compiler | |
| | 64 | 디버깅 도구: DevTools, 네이티브 로그, 시뮬레이터 | |
| | 65 | 출시 개요 읽기: EAS Build·app config·OTA | 읽기만, 만들기 없음. 구 Day 65~67 통합 |
| | **M3 세션** | 시뮬레이터 데모 + 최종 구술·회고 | |

### 집계

| 구간 | 학습 Day | 마일스톤 | 합계 |
|---|---|---|---|
| M1 | 4 (12 보충, 16, 17, 19) | 1 | 5 |
| M2 | 14 (20, 21, 22, 24, 26, 27, 29, 30, 31, 32, 34, 35, 36, 37) | 1 | 15 |
| M3 | 17 (39, 41, 42, 44, 46, 49, 50, 52, 54, 55, 56, 57, 59, 60, 61, 64, 65) | 1 | 18 |
| 합계 | 35 | 3 | 38 |

### 제거·병합한 Day

목표가 웹 보완이므로 아래는 하지 않는다. 카드 파일은 남겨 두되 학습 대상이 아니다.

| 기존 Day | 처리 | 사유 |
|---|---|---|
| 45 (react-native-maps) | 제거 | 지도는 웹 경험으로 대체 불가한 핵심이 아니다 |
| 47 (푸시 토큰) | 제거 | 실기기 필요, 서버 없음 |
| 51 (제스처 + Reanimated 스와이프 삭제) | 제거 | 49·50에서 개념을 배운다 |
| 62 (FlatList 튜닝) | 제거 | 8에서 기본을 다뤘고 61에서 측정한다 |
| 25 | 24에 병합 | fetch + AbortController |
| 40 | 39에 병합 | image-picker + expo-image |
| 66, 67 | 65에 통합 | 출시 개요 읽기 1회 |
| 금요일 버퍼 11개(18, 23, 28, 33, 38, 43, 48, 53, 58, 63, 68) | 마일스톤 3회로 통합 | |

## 의존성 도입 시점

라이브러리는 해당 Day에 처음 설치한다. 미리 깔아 두지 않는다. 단, "템플릿 기본 포함" 패키지는 Day 1에서 앱을 만들 때 이미 들어 있다. 해당 Day는 그 패키지를 **처음 쓰는 날**이다.

| 패키지 | 처음 쓰는 Day | 비고 |
|---|---|---|
| prettier, eslint-config-prettier, eslint-plugin-prettier | 12 | 설치 필요. `npx expo install ... --dev` |
| expo-router, react-native-screens, react-native-safe-area-context | 14 | 템플릿 기본 포함 |
| expo-linking, expo-constants, @expo/vector-icons, @react-navigation/native, expo-status-bar, expo-system-ui | 카드에서 쓰는 Day | 템플릿 기본 포함. 설치하지 않고 `package.json`에서 확인만 한다 |
| @tanstack/react-query | 27 | 설치 필요. Expo 패키지가 아니므로 `npm install`. v5 문법(`useQuery({ queryKey, queryFn })`, `gcTime`) |
| @react-native-async-storage/async-storage | 34 | 설치 필요. `npx expo install`이 SDK 54 고정 버전 2.2.0을 깐다 |
| expo-secure-store | 35 | 설치 필요 |
| react-hook-form, zod, @hookform/resolvers | 36 | 설치 필요. `npm install react-hook-form zod @hookform/resolvers@5`. zod는 4 계열(`{ error: '...' }`, `z.email()` 문법). resolvers는 5 계열로 고정한다(6.0.0은 2026-10-19 출시라 카드가 5 기준이다. 5·6 모두 zod 4 지원, 2026-10-27 npm 확인) |
| expo-image-picker | 39 | 설치 필요 |
| expo-image | 39 | 템플릿 기본 포함 |
| expo-file-system | 41 | 설치 필요 |
| expo-sharing | 42 | 설치 필요 |
| expo-location | 44 | 설치 필요 |
| expo-notifications, expo-device | 46 | 설치 필요 |
| react-native-gesture-handler, react-native-reanimated, react-native-worklets | 49 | 템플릿 기본 포함 |
| @react-native-community/netinfo | 57 | 설치 필요. `npx expo install`이 11.4.1을 고정한다. Day 32은 NetInfo 없이 `onlineManager.setOnline`만 쓴다 |
| jest-expo, @testing-library/react-native | 59 | 설치 필요. `npx expo install jest-expo jest @types/jest --dev`, 이어서 `npm install --save-dev @testing-library/react-native test-renderer@1.1`. RNTL 14는 Node 22.13 이상이 필요하고, `test-renderer` 1.1 라인이 React 19.1용(`react-reconciler` 0.32)이다(2026-10-27 npm 확인) |
| React Compiler (`experiments.reactCompiler`) | 61 | 템플릿 기본 켜짐. 켜고 끈 차이를 측정한다 |

Expo 패키지는 `npx expo install <패키지>`로 설치한다. SDK 54에 맞는 버전이 자동으로 고정된다. 제거한 Day의 패키지(react-native-maps, eas-cli)는 설치하지 않는다.

## 환경상 주의

- `create-expo-app@latest`의 기본 템플릿은 최신 SDK(58)를 만든다. SDK 54로 고정하려면 `--template default@sdk-54`를 붙인다. 이 템플릿은 expo 54, react-native 0.81.5, react 19.1.0, expo-router 6을 설치한다(2026-10-27 확인).
- iOS 실기기의 App Store판 Expo Go는 최신 SDK만 지원한다. SDK 54 앱은 시뮬레이터(Expo Go 자동 설치) 또는 dev build로 실행한다.
- 템플릿 예제 화면은 `npm run reset-project`로 비운 뒤 직접 쌓았다.

## 앱 구조 규약

카드가 쓰는 파일 경로·이름의 기준이다. 카드와 이 절이 다르면 이 절이 맞고, 카드는 해당 시점 직전에 이 절에 맞춰 갱신한다. 이름은 가장 많은 카드가 이미 쓰는 것을 골랐고, 서로 어긋나는 곳은 앞 Day의 설계에 뒤 Day를 맞췄다.

### 핵심 결정

1. 라우트는 루트 `app/`에 둔다. 라우트가 아닌 코드는 Day 12부터 `src/` 아래에 두고 `@/*` 별칭은 `./src/*`를 가리킨다(Day 12 전에는 루트 `components/`·`types/`·`data/`와 상대 경로를 쓴다).
2. 파일 이름: 컴포넌트는 PascalCase(`LogItem.tsx`), 훅은 `use`로 시작하는 camelCase(`useNow.ts`), 그 밖의 모듈은 camelCase(`formatRelative.ts`, `queryKeys.ts`)다. 템플릿식 kebab-case(`like-heart.tsx`)는 쓰지 않는다.
3. 데이터 모델은 둘이다. 피드는 JSONPlaceholder 글 `Post`(`userId`, `id: number`, `title`, `body`), 기록 탭은 내 기록 `LogEntry`(`id: string`, `title`, `body`, `createdAt`, 이후 필드 추가)다. 피드에는 `LogEntry`가 섞이지 않는다. `Log` 타입, `text` 필드, `src/data/entries.ts`는 없다.
4. 피드 카드는 `PostCard`, 기록 행은 `LogItem`이다. `PostCard`는 Day 8에 화면 안에서 만들고 Day 11에 `components/PostCard.tsx`로 뺀다. 둘 다 라우터를 직접 쓰지 않고 `onPress` 같은 콜백 props만 받는다.
5. 탭 파일은 `app/(tabs)/index.tsx`(피드), `app/(tabs)/write.tsx`(기록), 설정은 Day 19부터 `app/(tabs)/settings/index.tsx`다. `record.tsx`, `log.tsx`, `compose.tsx`(Day 14의 일부러 깨뜨리기 실험 제외)는 없다.
6. 상세는 글 `app/post/[id].tsx`(Day 15, Day 15~24은 `MOCK_POSTS`, Day 26부터 서버), 기록 상세 화면은 만들지 않는다(Day 45 제거). 모달은 `app/about.tsx`(Day 17) 하나이고, Day 19의 설정 중첩 Stack 두 번째 화면은 `settings/licenses.tsx`로 해서 겹치지 않게 한다.
7. 전역 상태는 `src/contexts/`(`ProfileContext`, `LogsContext`, `AuthContext`)와 `src/state/logsReducer.ts`다. 훅 이름은 `useProfile()`, `useLogs()`, `useLogsDispatch()`, `useAuth()`, 테마는 `useTheme()`(`src/hooks/useTheme.ts`)다. `useTasks()`, `useSession()`은 공식 문서 예제의 이름일 뿐 앱에는 없다.
8. 저장소는 서로 충돌하지 않는다. Day 34 임시 저장은 `src/storage/draft.ts`(키 `'daily-log:draft'`), Day 41 기록 영속화는 `src/storage/logs.ts`(키 `'daily-log:logs'`), Day 35 토큰은 `src/storage/token.ts`(SecureStore 키 `'auth.token'`)다.
9. Day 32은 NetInfo를 쓰지 않는다(`onlineManager.setOnline` 임시 스위치만). NetInfo 설치와 `onlineManager.setEventListener` 연결은 Day 57이 처음이다.
10. 앱 스킴은 `dailylog`다(Day 17·19가 쓰는 값). `expo.name`·`expo.slug`·`package.json`의 `name`은 `daily-log`다.

### 파일 트리 스냅샷

각 줄의 괄호는 그 파일을 처음 만드는 Day, 화살표 뒤는 이동·개명 Day다. 템플릿이 만든 설정 파일(`app.json`, `package.json`, `tsconfig.json`, `eslint.config.js`, `assets/`)은 Day 1부터 계속 있으므로 이후 스냅샷에서는 바뀔 때만 적는다.

Day 1 직후(템플릿 그대로):

```
app/_layout.tsx  app/modal.tsx  app/(tabs)/_layout.tsx  app/(tabs)/index.tsx  app/(tabs)/explore.tsx
components/  constants/  hooks/  scripts/reset-project.js     템플릿 예제(Day 2에 삭제)
assets/images/  app.json  package.json  tsconfig.json  eslint.config.js
AGENTS.md  CLAUDE.md  .claude/  docs/                          기존 파일(건드리지 않음)
```

Day 2 직후(`npm run reset-project`, `n` 선택):

```
app/_layout.tsx        reset-project가 만든 Stack
app/index.tsx          기록 화면. Day 13까지 유일한 화면 (Day 7부터 기록|피드 임시 전환)
```

Day 3~11에 추가되는 파일(아직 루트에 둔다):

```
data/mock-posts.ts     (7)  Post 타입, MOCK_POSTS 30개      → src/data/mock-posts.ts (12)
types/log.ts           (10) LogEntry                       → src/types/log.ts (12)
components/LogItem.tsx (10)                                 → src/components/ (12)
components/Card.tsx, AppButton.tsx, EmptyState.tsx (11)     → src/components/ (12)
components/PostCard.tsx (11) Day 8의 화면 안 PostCard를 뺀다  → src/components/ (12)
```

Day 12 보충(Day 16 앞)에 `src/hooks/useNow.ts`, `src/hooks/useKeyboardVisible.ts`, `src/utils/formatRelative.ts`가 추가된다.

Day 14 직후:

```
app/_layout.tsx        Stack
app/index.tsx          FeedScreen: MOCK_POSTS를 FlatList + PostCard로 (Day 7의 기록|피드 전환 제거)
app/write.tsx          WriteScreen: 기존 app/index.tsx의 입력 폼 + 기록 FlatList(LogItem)
```

Day 15에 `app/post/[id].tsx`가 추가된다.

Day 16 직후:

```
app/_layout.tsx            루트 Stack: (tabs) 헤더 숨김, post/[id]
app/(tabs)/_layout.tsx     Tabs: index(피드), write(기록), settings(설정)
app/(tabs)/index.tsx       ← app/index.tsx (17)
app/(tabs)/write.tsx       ← app/write.tsx (17)
app/(tabs)/settings.tsx    (17)                         → settings/index.tsx (20)
app/post/[id].tsx          (16)
```

이후 추가 시점:

| Day | 추가·변경 파일 |
|---|---|
| 17 | `app/about.tsx`(모달) |
| 19 | `app/(tabs)/settings.tsx` → `app/(tabs)/settings/_layout.tsx`·`index.tsx`·`licenses.tsx`, `app/+not-found.tsx` |
| 20 | `src/contexts/ProfileContext.tsx` |
| 21 | `src/state/logsReducer.ts`, `src/contexts/LogsContext.tsx`, `src/types/log.ts`에 `pinned` 추가 |
| 22 | `src/contexts/AuthContext.tsx`, `app/sign-in.tsx` |
| 24 | `src/types/post.ts`(`Post`를 `src/data/mock-posts.ts`에서 옮긴다) |
| 26 | `src/api/client.ts`, `src/api/posts.ts`, `src/api/messages.ts`. 이후 `src/data/mock-posts.ts`는 쓰지 않는다(지워도 된다) |
| 27 | `src/hooks/usePosts.ts`, `src/hooks/usePost.ts` |
| 29 | `src/hooks/useCreatePost.ts` |
| 30 | `src/hooks/useDeletePost.ts` |
| 32 | `src/api/queryKeys.ts` |
| 34 | `src/storage/draft.ts` |
| 35 | `src/storage/token.ts` |
| 36 | `src/schemas/post.ts` |
| 37 | `src/schemas/auth.ts` |
| 39 | `src/hooks/usePhotoPicker.ts` (expo-image 사용 포함) |
| 41 | `src/lib/photoStorage.ts`, `src/storage/logs.ts` |
| 42 | `src/lib/exportLogs.ts` |
| 44 | `src/hooks/useAttachLocation.ts` |
| 46 | `src/lib/notifications.ts` |
| 50 | `src/components/LikeHeart.tsx` |
| 52 | `src/constants/theme.ts`, `src/hooks/useTheme.ts` |
| 56 | `src/components/AppErrorBoundary.tsx` |
| 57 | `src/hooks/useIsOnline.ts`, `src/components/OfflineBanner.tsx` |
| 59 | `__tests__/logsReducer.test.ts`, `__tests__/PostCard.test.tsx` |
| 60 | `test-utils/queryWrapper.tsx`, `__tests__/posts.test.ts`, `__tests__/usePosts.test.tsx`, `__tests__/FeedScreen.test.tsx` |

최종 트리(M3):

```
app/
  _layout.tsx                 RootLayout + RootNavigator (아래 Provider 순서)
  +not-found.tsx
  about.tsx                   모달
  sign-in.tsx
  (tabs)/_layout.tsx
  (tabs)/index.tsx            피드
  (tabs)/write.tsx            기록
  (tabs)/settings/_layout.tsx
  (tabs)/settings/index.tsx   설정
  (tabs)/settings/licenses.tsx
  post/[id].tsx               글 상세
src/
  api/client.ts  posts.ts  messages.ts  queryKeys.ts
  components/AppButton.tsx  AppErrorBoundary.tsx  Card.tsx  EmptyState.tsx  LikeHeart.tsx
             LogItem.tsx  OfflineBanner.tsx  PostCard.tsx
  constants/theme.ts
  contexts/AuthContext.tsx  LogsContext.tsx  ProfileContext.tsx
  data/mock-posts.ts          Day 26 이후 미사용
  hooks/useAttachLocation.ts  useCreatePost.ts  useDeletePost.ts  useIsOnline.ts  useKeyboardVisible.ts
        useNow.ts  usePhotoPicker.ts  usePost.ts  usePosts.ts  useTheme.ts
  lib/exportLogs.ts  notifications.ts  photoStorage.ts
  schemas/auth.ts  post.ts
  state/logsReducer.ts
  storage/draft.ts  logs.ts  token.ts
  types/log.ts  post.ts
  utils/formatRelative.ts
__tests__/                    app/ 밖, 루트
test-utils/queryWrapper.tsx   __tests__/ 밖 (Jest가 테스트로 읽지 않게)
app.json  .prettierrc  eslint.config.js  tsconfig.json  package.json
```

`src/utils/`는 순수 함수, `src/lib/`는 Expo 네이티브 모듈을 감싼 함수, `src/storage/`는 AsyncStorage·SecureStore를 감싼 함수다.

`app/_layout.tsx`의 `RootLayout` Provider 순서(바깥부터): `GestureHandlerRootView`(49) → `ThemeProvider`(`@react-navigation/native`, 52) → `QueryClientProvider`(27) → `AuthProvider`(22) → `ProfileProvider`(20) → `LogsProvider`(21) → `RootNavigator`(22). 같은 파일 모듈 최상단에는 `queryClient`(27, 32에서 `staleTime`), `Notifications.setNotificationHandler`(46), `onlineManager.setEventListener`(57)가 있다. `RootNavigator`의 `Stack.Protected guard={!!token}` 안에 `(tabs)`, `post/[id]`, `about`을, `guard={!token}` 안에 `sign-in`을 둔다.

### 표준 이름 표

모델·타입:

| 이름 | 정의 파일 | 처음 만드는 Day | 바뀌는 Day | 쓰는 Day |
|---|---|---|---|---|
| `Post` (`userId`, `id: number`, `title`, `body`) | `data/mock-posts.ts` → `src/types/post.ts` | 7 | 12 이동(파일째), 24 `src/types/post.ts`로 옮김 | 8, 11, 14, 15, 24~32, 39, 54, 56, 59~61 |
| `MOCK_POSTS` | `src/data/mock-posts.ts` | 7 | 12 이동 | 7, 8, 14, 15, 24(상세만) |
| `LogEntry` | `types/log.ts` → `src/types/log.ts` | 10 (`id: string`, `title`, `body`, `createdAt: number`) | 21 `pinned: boolean`, 39 `photoUri?: string`, 41 `photoUri` → `photoName?: string`, 44 `place?: { latitude; longitude; label }` | 10~12, 14, 21, 39~44, 59 |
| `LogsAction` | `src/state/logsReducer.ts` | 21 (`added` + `log: LogEntry`, `removed` + `id`, `pinToggled` + `id`) | 41 `loaded` + `logs: LogEntry[]` | 21, 41, 59 |
| `PostForm`, `postSchema` | `src/schemas/post.ts` | 36 | | 36 |
| `LoginForm`, `loginSchema` | `src/schemas/auth.ts` | 37 | | 37 |
| `ApiError` (`kind: 'network' \| 'http'`, `status?`) | `src/api/client.ts` | 26 | | 27, 28, 30, 61 |

Day 5의 화면 안 `type Entry`와 Day 2의 `ENTRIES` 배열은 Day 10에서 `LogEntry`와 빈 배열 초기값으로 대체되고 사라진다.

컴포넌트:

| 이름 | 파일 | 처음 만드는 Day | 쓰는 Day |
|---|---|---|---|
| `LogItem` (props `entry`, `now`, `onPress(id: string)`, Day 21부터 고정·삭제 콜백) | `src/components/LogItem.tsx` | 10 | 11, 12, 14, 21, 41, 42 |
| `Card`, `AppButton`, `EmptyState` | `src/components/` | 11 | 14~17 |
| `PostCard` (`memo`, props `post`, `onPress(id: number)`, Day 30부터 `onDelete(id: number)`) | `src/components/PostCard.tsx` | 8(화면 안), 11(파일) | 14, 15, 30, 39, 54, 56, 59, 61 |
| `LikeHeart` | `src/components/LikeHeart.tsx` | 50 | 54 |
| `AppErrorBoundary` | `src/components/AppErrorBoundary.tsx` | 56 | 56 |
| `OfflineBanner` | `src/components/OfflineBanner.tsx` | 57 | 57 |
| `FeedScreen`, `WriteScreen` | `app/(tabs)/index.tsx`, `app/(tabs)/write.tsx` | 14 | 60(`FeedScreen`) |
| `AboutScreen` | `app/about.tsx` | 17 | |
| `RootLayout`, `RootNavigator` | `app/_layout.tsx` | 14, 22 | 20~22, 27, 32, 35, 46, 49, 52, 57 |

훅:

| 이름 | 파일 | 처음 만드는 Day | 바뀌는 Day | 쓰는 Day |
|---|---|---|---|---|
| `useNow(intervalMs)` | `src/hooks/useNow.ts` | 12 | | 12, 14 |
| `useKeyboardVisible()` | `src/hooks/useKeyboardVisible.ts` | 12 | | 12 |
| `usePosts(userId: number \| null)` | `src/hooks/usePosts.ts` | 27 (`useQuery`) | 31 `useInfiniteQuery`, 32 `postKeys` | 28~33, 61 |
| `usePost(id: number)` | `src/hooks/usePost.ts` | 27 | 32 `postKeys.detail` | 27, 32 |
| `useCreatePost()` | `src/hooks/useCreatePost.ts` | 29 | | 29, 34, 36 |
| `useDeletePost()` | `src/hooks/useDeletePost.ts` | 30 | 31 페이지 구조, 32 `postKeys.lists` | 30~32 |
| `usePhotoPicker()` | `src/hooks/usePhotoPicker.ts` | 39 | | 39~41 |
| `useAttachLocation()` | `src/hooks/useAttachLocation.ts` | 44 | | 44 |
| `useTheme()` (색 객체 반환) | `src/hooks/useTheme.ts` | 52 | | 52, 56, 57 |
| `useIsOnline()` | `src/hooks/useIsOnline.ts` | 57 | | 57 |

`useTheme`는 `@react-navigation/native`에도 같은 이름이 있으므로 항상 `@/hooks/useTheme`에서 import한다.

컨텍스트·상태:

| 이름 | 파일 | 처음 만드는 Day | 값 | 쓰는 Day |
|---|---|---|---|---|
| `ProfileProvider`, `useProfile()` | `src/contexts/ProfileContext.tsx` | 20 | `{ nickname, setNickname }` | 20, 21, 27 |
| `logsReducer` | `src/state/logsReducer.ts` | 21 | `(state: LogEntry[], action: LogsAction) => LogEntry[]` | 21, 41, 59 |
| `LogsProvider`, `useLogs()`, `useLogsDispatch()` | `src/contexts/LogsContext.tsx` | 21 | 42부터 `loadLogs`·`saveLogs` 연결 | 21, 39~44, 60 |
| `AuthProvider`, `useAuth()` | `src/contexts/AuthContext.tsx` | 22 | `{ token, signIn, signOut }`, 36부터 `isRestoring` | 22, 35, 37 |

api 함수·쿼리 키:

| 이름 | 파일 | 처음 만드는 Day | 쓰는 Day |
|---|---|---|---|
| `BASE_URL`, `request<T>(path, options?)` | `src/api/client.ts` | 26 (30에서 `method`·`body` 옵션 추가) | 26~31, 60, 64 |
| `getPosts({ userId, signal })`, `getPost(id, { signal })` | `src/api/posts.ts` | 26 | 26, 27, 60 |
| `createPost({ title, body })` | `src/api/posts.ts` | 29 | 29, 36 |
| `deletePost(id)` | `src/api/posts.ts` | 30 | 30 |
| `getPostsPage({ userId, page, signal })` | `src/api/posts.ts` | 31 | 31 |
| `getErrorMessage(error: unknown): string` | `src/api/messages.ts` | 26 | 26, 27, 29, 57 |
| `['posts', { userId }]`, `['post', id]` | 훅 안 리터럴 | 27 | 27~30 |
| `['posts', 'infinite', { userId }]` | 훅 안 리터럴 | 31 | 31 |
| `postKeys.all` `['posts']`, `.lists` `['posts', 'infinite']`, `.list(userId)`, `.detail(id)` `['posts', 'detail', id]` | `src/api/queryKeys.ts` | 32 (이후 리터럴 금지) | 32 이후 전부 |

저장소·lib·유틸:

| 이름 | 파일 | 처음 만드는 Day | 쓰는 Day |
|---|---|---|---|
| `formatRelative(createdAt, now)` | `src/utils/formatRelative.ts` | 12 | 12, 14 |
| `loadDraft`, `saveDraft`, `clearDraft` (키 `'daily-log:draft'`) | `src/storage/draft.ts` | 34 | 34, 36 |
| `saveToken`, `loadToken`, `clearToken` (키 `'auth.token'`) | `src/storage/token.ts` | 35 | 35 |
| `loadLogs`, `saveLogs` (키 `'daily-log:logs'`) | `src/storage/logs.ts` | 41 | 41, 44 |
| `savePhoto`, `getPhotoUri`, `deletePhoto` | `src/lib/photoStorage.ts` | 41 | 41, 42 |
| `exportLogsAsJson(entries)` | `src/lib/exportLogs.ts` | 42 | 42 |
| `ensureNotificationPermission`, `enableDailyReminder`, `disableDailyReminder`, `isDailyReminderScheduled` | `src/lib/notifications.ts` | 46 | 46 |
| `Colors` (`light`, `dark`) | `src/constants/theme.ts` | 52 | 52 이후 |
| `queryClient` | `app/_layout.tsx` 모듈 최상단 | 27 | 27, 32, 57 |

## 카드 정책

- 카드는 **다음 3 Day만** 미리 써 둔다. 현재 유지·점검 대상은 Day 12 보충, 16, 17이다. 이후 카드는 해당 시점 직전에 이 문서의 이름 표와 맞춰 갱신한다. 선작성 카드는 이름·경로가 이 문서와 어긋날 수 있으며, 어긋나면 이 문서가 맞다.
- 카드는 `## 오늘의 목표`, `## 읽기`, `## 예측`, `## 만들기`, `## 검증`, `## 이해 점검 질문`, `## 커밋 단위 제안`, `## 웹과 다른 점`(차이가 있는 Day만) 순서를 따른다. `## 기록` 절은 두지 않는다(PR 본문이 기록을 대신한다).
- 카드의 `<details>` 정답은 `docs/study/answers/day-NN.md`에 둔다. 후속 카드부터 적용하고, 기존 카드의 정답은 해당 카드를 갱신할 때 옮긴다.
- 건너뛰기로 정한 Day(45, 47, 51, 62, 66, 67)의 카드 파일은 지우지 않고 둔다.
