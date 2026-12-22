# Day 17 점검 질문 정답

채점 후에만 연다.

1. 루트 `_layout.tsx`의 `Stack.Screen`에서 해당 화면의 `options`에 `presentation: 'modal'`을 준다. 파일 자체는 일반 라우트와 같은 `app/about.tsx`이고, 열고 닫는 방식만 모달로 바뀐다.
2. 개발 빌드나 스토어 빌드는 `app.json`의 `scheme`을 자기 앱의 스킴으로 등록하므로 `dailylog://post/3`으로 열린다. Expo Go는 여러 앱을 실행하는 하나의 앱이라 자체 스킴 `exp://`를 쓰고, `scheme`은 빌드 시점 설정이라 Expo Go에서는 효과가 없다. Expo Go에서 경로를 지정하면 `/--/`가 붙는다.
3. 파일 경로가 곧 URL이고, 그 URL이 딥링크 경로로도 그대로 쓰이기 때문이다. `app/post/[id].tsx`가 있으면 `/post/3`이 딥링크 경로가 된다. 따로 매핑 표를 만들 필요가 없다.
