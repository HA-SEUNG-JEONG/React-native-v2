# Day 16 점검 질문 정답

채점 후에만 연다.

1. 괄호는 URL에 들어가지 않는 라우트 그룹이다. 그래서 `(tabs)/write.tsx`의 URL은 `/write`이고, 그룹 이름이 URL에 없으므로 기존 `Link href="/write"`가 그대로 동작한다. `(tabs)` 폴더 안의 `_layout.tsx`에서 `Tabs`를 쓰면 이 그룹이 탭 구조가 된다.
2. 탭 화면들이 이미 자기 헤더를 갖고 있는데 루트 Stack도 `(tabs)`를 하나의 화면으로 보고 헤더를 그리면 헤더가 두 겹이 되기 때문이다. 바깥 Stack 헤더를 숨겨 안쪽 Tabs의 헤더만 쓴다.
3. 헤더를 끄면 상태바·노치 영역을 헤더가 피해 주지 않으므로 직접 안전 영역을 비워야 하고, `SafeAreaView`가 그 크기를 기기에 맞게 padding으로 넣어 준다. RN 기본 `SafeAreaView`는 deprecated다. 하단은 탭바가 이미 안전 영역을 처리하므로 위쪽만 필요해서 `edges={['top']}`로 한정한다.
