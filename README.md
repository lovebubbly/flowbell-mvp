# FlowBell (MVP)

`FlowBell`은 하루 OS형 마인드풀니스 앱입니다.
브라우저 로컬 저장소(IndexedDB/Dexie) 기반으로 동작하며, 홈에서 바로 30초 루틴 실행 / 벨·앵커 알림 / 체크인 / 주간 인사이트까지 연결됩니다.

## 실행 전 준비

- Node.js 18+
- npm 또는 pnpm

> 실행 중 포트 충돌이 나면 Next가 다음 포트(예: 3001)로 자동 이동합니다.

## 설치

```bash
cd /Users/choiyunseong/Desktop/AI/Mytoys/PBT/Mindfulness
npm install
```

## 개발 서버 실행

```bash
npm run dev
```

브라우저에서 `http://localhost:3000` 을 열면 됩니다.
`3000`이 사용 중이면 `3001` 등으로 자동 이동됩니다. 터미널에 표시되는 URL을 그대로 사용하세요.

### 첫 실행 점검

```bash
npm run build
npm run test
```
- `build`가 통과되면 앱이 정상 타입체크/번들까지 끝난 상태
- `test`로 스케줄러 로직 회귀 확인 가능

## 사용 방법(빠른 흐름)

1. **Home**
   - `지금 30초` 버튼 → 즉시 `/practice`
   - 벨 사용 시 알림 허용 필요
   - 오늘 이벤트 수/다음 알림/앵커 토글 확인

2. **Practice**
   - 카드 수행 후 타이머가 0이 되면 자동 이동
   - 수동 `완료` 버튼으로도 종료 가능
   - `다른 카드로 바꾸기` → 같은 세션에서 카드 변경

3. **Check-in**
   - 상태/감정/생각/몸신호 선택 후 저장
   - 저장 시 Home/Insights 루트로 이어짐

4. **Anchors**
   - 앵커(정해진 시간 + 요일 + 카드 묶음) 추가/편집/삭제
   - 홈에서 활성화/비활성화 가능

5. **Insights**
   - 최근 7일 기준 히트맵 유사 도식(시간대), 요일 분포, 자주 쓰는 카드 Top 3

6. **Settings**
   - 벨 횟수/시간대/랜덤 강도 조정
   - 알림 권한 처리
   - CSV 내보내기

## 오늘 바로 확인할 수 있는 핵심 흐름

1. Home에서 `지금 30초` 클릭 → 랜덤 카드 실행
2. 타이머 끝나면 `완료` → 체크인 저장(선택 스킵 가능)
3. 홈/insights로 되돌아와 1일/주간 통계 숫자 변화를 확인

## 알림 테스트

- 브라우저 알림 권한이 `허용`이어야 실행 시나리오가 동작합니다.
- 알림에서 앱으로 바로 이동 버튼(`Practice`)이 동작하려면 브라우저 포커스/권한이 허용된 상태여야 합니다.
- 브라우저 탭이 닫히면 스케줄은 브라우저 실행 상태에 따라 달라질 수 있습니다.

## 주요 스크립트

- `npm run dev` : 개발 서버 실행
- `npm run build` : 프로덕션 빌드
- `npm run start` : 프로덕션 실행
- `npm run test` : 최소 유닛 테스트 실행

## 자주 묻는 실행 오류

- `Cannot find module` 에러가 뜨면 `npm install` 다시 실행
- 알림이 안 뜨면 브라우저 알림 권한 확인
- 아이콘 경고가 보여도 PWA 동작 자체는 정상입니다
- 기존에 `3000` 포트를 쓰는 앱이 있으면 다른 포트로 자동 기동

## 데이터 저장 위치

- 브라우저 IndexedDB (`flowbell-mvp-v2`) 사용
- 로컬에서만 저장되며 로그인은 기본 불필요

## 파일 구조(요약)

- `app/page.tsx` : Home
- `app/practice/page.tsx` : Practice 실행
- `app/checkin/page.tsx` : 1탭 체크인
- `app/anchors/page.tsx` : 앵커 설정
- `app/insights/page.tsx` : 주간 인사이트
- `app/settings/page.tsx` : 설정/내보내기
- `app/lib/db.ts` : Dexie(Local DB) 레이어
- `app/lib/scheduler.ts` : 벨 스케줄러
- `app/lib/anchorScheduler.ts` : 앵커 스케줄러
- `app/lib/notifications.ts` : 알림 모듈
- `tests/scheduler.test.ts` : 최소 테스트

## 설치/실행 시 자주 묻는 것

- `npm run dev`가 안 되면: `npm install`이 끝났는지 먼저 확인
- 페이지가 안 보이면: 브라우저 새로고침 + 캐시 클리어
- 알림이 안 뜨면: 브라우저 설정에서 알림 허용
- 아이콘(192/512)이 없다면 경고가 날 수 있음: 일단 PWA 없이도 동작은 정상

## 다음 단계(원하면 추가)

- Service Worker/Push로 백그라운드 알림 강화
- 홈/Settings에서 `벨 수동 리마인드` UX 추가
- 이벤트 보존 정책(자동 삭제 주기) 추가
