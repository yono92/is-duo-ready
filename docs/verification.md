# 001 검증 결과

## 2026-11-03 12:36 — KR API notFound 국내 부재 기준 적용

- 사용자 결정에 따라 정상 KR Lookup notFound는 국내 부재·공개 보관 제외 기준으로 문서화했다. 웹 404를 요구하지 않으며 timeout/403/429/5xx/파싱 오류와 구분한다. 상시 수집/자동화는 활성화하지 않았다.
- FilmN Kankokuma: Ramune(`6587551050`)·FilmN foto_ycy: Travel(`6736601069`)의 현재 notFound를 재확인해 백업·dry-run 후 보관했다. 기존 지원 판정·근거·원본/이력·다른 앱은 보존했다.
- 공개 1,280개·지원 206·예정 1·미확인 1,073, 초안 5·보관 5. 재실행 보관 0·건너뜀 2·16개 콘텐츠 테이블 해시 변경 0. 익명 대상 행/아이콘/지원 이력 각각 0.
- 정합성 25규칙 오류 0·기존 경고 유지. 운영 ko/en 집계 2개·대상 상세 not-found 응답 4개·아이콘 404 2개와 배치 ESLint·diff 검사 통과. 제품 소스 변경이 없어 기존 단위/DB/E2E/빌드 결과를 재사용했고 새 실행으로 기록하지 않는다. [정책·처리 기록](kr-store-availability-2026-11-03.md).

## 2026-11-03 12:15 — 듀오 지원 전수 재검사

- 보관 제외 등록 앱 1,287개(공개 1,282·초안 5)를 새 기준으로 검사했다. 최초 KR Lookup 1,287개 성공, 제품 본문 1,285개 성공·2개 404, 포함된 버전 24,345건. 실패 2개는 후속 개별 KR Lookup도 notFound였으며 기존 미확인 상태를 보존했다.
- 기존 지원 205개·예정 1개 근거 모두 재관측. 미확인 키워드 후보 21개를 검토하고 공식 개발사 지원 문서·App Store ID 연결이 확인된 Hinge Harp를 지원으로 반영했다. 지원 버전은 문서에 없어 null로 보존했다. 나머지 20개는 근거 불충분/준비/버그 수정/동음어를 구분했다.
- 공개 집계 1,282개·지원 206·예정 1·미확인 1,075. 기존 근거·지원 버전·관련 없는 공개 앱 보존, 같은 배치 재실행 변경 0·16개 테이블 해시 불변.
- 25개 정합성 규칙 오류 0·기존 경고 유지. 익명 초안/보관 행·아이콘 차단. 운영 ko/en 홈·상세 HTML 4개와 기존 아이콘 해시 확인. 배치 ESLint·diff 검사 통과.
- 제품 소스·배포·스키마 변경 없음. 직전 98 단위·18 DB·36 E2E·Webpack 빌드 결과를 재사용했으며 새 실행으로 기록하지 않는다. [전수 범위·예외·반영 기록](duo-support-fullscan-2026-11-03.md).

## 2026-11-03 — 한국 조회 불가 3개 제거 및 전체 국가 가용성 점검

- 사용자 지정 홀리바이블·QR Reader Premium·Game Booster VIP를 현재 KR notFound/404로 재확인, 백업·dry-run 후 기존 보관 함수로 공개 목록에서 제거했다. 물리 삭제 없이 비공개 원본·이력은 보존했다.
- 나머지 1,287개 전체의 KR Lookup 정상. 한국 제품 페이지 HTTP 200 1,286개, DramaWave 1개의 HTTP 403은 개별 GET/Lookup 재확인 후 접근 제한으로 기록했다. 해당 앱의 한국 API 조회는 정상이며 추가 미등록 확인 앱은 0개다.
- 공개 1,282개(지원 205·예정 1·미확인 1,076), 의료 초안 5·보관 3. 반복 보관 0·16개 콘텐츠 테이블 해시 변경 0. 익명 보관 앱 행·아이콘·이력 각각 0.
- 운영 ko/en 홈 집계 2개 일치, 보관 앱 상세 6개의 not-found 신호/noindex/본문 미반환 및 아이콘 3개 HTTP 404 확인. 최초 HTTP-only 검증 실패는 Next.js 스트리밍 notFound의 200 응답에 맞춰 바로잡았으며, 아이콘·캐시 노출 문제가 아니었다.
- 정합성 25규칙 오류 0·기존 경고 유지. 배치 ESLint·diff check 통과. 제품 소스·스키마·배포 변경 없음. 직전 앱 단위·DB·E2E·빌드 결과를 재사용했으며 새 실행으로 보고하지 않는다. [범위·증빙](kr-store-availability-2026-11-03.md).

## 2026-11-03 09:41 후속 재확인

- 등록된 전체 1,290개를 새 Lookup과 비교: 1,287 성공·동일 3개 notFound. 후보 19개의 공식 제품 페이지 대조에서 실제 버전 변경 5개·홍보 문구의 API/웹 표시 차이 14개를 구분했다.
- 더라운지 2.2.5의 명시적 Duo 대응, Wide Web 1.2의 내부 화면 Safari 분할 화면 지원을 save/publish로 반영했다. 신한 SOL페이·영풍문고·총잡이 고양이의 일반 버전·노트와 총 5개 아이콘 출처도 갱신했다. 기존 근거·지원 확인 버전·단순 버전 갱신의 검토 시각/이력은 보존했다.
- 공개 1,285개·지원 205·예정 1·미확인 1,079. 등록 1,290·초안 5 유지. 동일 배치 재실행의 지원·메타데이터·아이콘 변경 0, 16개 테이블 해시 불변.
- 정합성 25규칙 오류 0, 기존 경고(의료 초안 5·과거 근거 62) 유지. 익명 초안 행/아이콘 0. 운영 ko/en HTML 12개 및 변경 앱 5개 아이콘 HTTP·저장 해시 일치. 배치 코드 ESLint 통과.
- 앱 소스 변경 없음. 직전 전체 최신화에서 실행한 98 단위·18 DB·36 E2E·Webpack 빌드 결과를 재사용하며, 이번 추가 배치에서는 데이터·운영 응답·재실행을 새로 검증했다. [상세 기록](data-refresh-2026-11-03.md), 증빙 `.data/recheck-2026-11-03-0941/` 참조.

## 2026-11-03 — 사용자 승인 전체 데이터 최신화

- 신규 104개를 반영해 등록 1,290개·공개 1,285개·지원 204개·예정 1개·공개 미확인 1,080개다. 의료 초안 5개는 유지했다.
- 공식 KR 피드 46개와 전체 1,290개 앱의 Lookup·제품 페이지를 조회했다. 각각 1,287개 성공, 같은 3개의 notFound/404는 재조회 후 보존했다. 포함된 버전 기록 24,338건과 기존 Apple 공식 출처를 확인했다.
- 기존 지원 188/188개 근거 재관측. 신규 지원 등록 12개·기존 미확인 정정 4개·기존 지원 기능 보완 3개. 기존 공개 앱 현재 버전 205개(지원 정정 단계 7개 + 일반 메타데이터 단계 198개)를 갱신했다. 일반 갱신의 지원 필드·검토일·이력·근거 불변을 검증했다.
- 고정 배치의 import/support/metadata apply 재실행에서 신규 0·지원 변경 0·메타데이터 변경 0, 콘텐츠 16개 테이블 해시 변경 0. 임시 관리자 등록은 각 트랜잭션 안에서 제거했다.
- `npm run data:check -- --target=production --project-ref=ixinxqxbwrkywulzlipt`: 25개 규칙, 오류 0개. 미매핑 초안 5개·최신 노트 밖의 공식/과거 근거 62개 경고. 익명 초안 행/아이콘 조회 각각 0개.
- 운영 ko/en 홈·대표 상세 HTML 22개에서 DB 집계·요약·버전 일치. 신규 아이콘 104개 모두 HTTP 200·이미지 형식·저장 SHA-256 일치.
- `npm run lint` 오류 0·기존 로컬 파일 경고 3개, `npm run typecheck` 통과, `npm test` 98개·`npm run test:db` 격리 DB 18개·`npm run test:e2e` Chromium 36개 통과. 최종 배치 실행 코드의 별도 ESLint도 오류·경고 없이 통과했다.
- `npm run build`: 기존 Turbopack process/port EPERM 실패. 설치 Next.js CLI 문서를 확인한 `npm run build -- --webpack` 통과. 기본 빌드 성공으로 기록하지 않는다.
- 앱 소스·스키마·배포·상시 수집·기존 계정·로컬 앱 DB·커밋/푸시 변경 없음. 공개 순위용 운영 테이블이 없어 새 순위는 비공개 발견 기록에 보존했다. [전체 기록](data-refresh-2026-11-03.md), 비공개 실행 증빙 `.data/refresh-2026-11-03/` 참조.

## 2026-10-29 — Apple 시각 기준 복원 + Meta Astryx + 모션 (T045–T046)

사용자가 재확인한 기준은 **Apple 참고 디자인 + 실제 Meta Astryx 컴포넌트**다. 이전 Neutral-only 지침을 철회하고 DESIGN.md/AGENTS.md/PRD/001 명세를 정렬했다. `apple-theme.css` 한 곳에서 Astryx 공개 토큰에 제품 색·시스템 글꼴·모서리를 연결하며 라이브러리 소스는 변경하지 않았다.

- 데스크톱 한 줄 헤더, 얇은 반투명 고정 헤더, 제목/설명/탐색 동작의 위계, 흰 hero와 연회색 목록, 구분되는 앱 카드와 검토일을 적용했다.
- hero 요소의 650–800ms 등장과 60ms 간격, 카드의 3px/250ms hover 반응을 추가했다. 새 모션 의존성이나 스크롤 이벤트 리스너는 없다. `prefers-reduced-motion`에서는 등장·이동·smooth scroll을 끈다.
- 탐색 버튼은 실제 Astryx Button을 native anchor로 렌더해 검색·필터 쿼리를 유지한 채 같은 문서의 목록으로 이동한다. 일반 앱 링크는 기존 Next/next-intl 경로를 유지한다.
- 기존 3D 기기 작업은 별도 작업으로 유지하며 이번 변경의 신규 기능으로 주장하지 않는다. 테스트 서버의 가상 카드만으로 카드 배치를 검증했으며 실제 DB에 앱/근거를 추가하지 않았다.

| 검사 | 실제 결과 |
| --- | --- |
| `npm run lint` | 통과 |
| `npm run typecheck` | 통과 |
| `npm test` | 16개 파일 / 61개 통과 |
| `npm run format:check` | 통과 |
| `DUO_TEST_PORT=3363 npm run test:e2e -- --workers=1` | 19개 통과. 실행 도중 별도 카피 작업에서 영어 버튼이 변경되어 1개는 이전 이름 대기 실패; 최신 messages로 해당 테마/reduced-motion 검사를 재실행해 1개 통과. 합계 20개 시나리오 확인 |
| `NODE_OPTIONS='--experimental-strip-types' DUO_TEST_PORT=3364 npm run test:admin -- admin.spec.ts` | 7개 통과. 로그인/권한/저장 및 ko/en × light/dark 폼 접근성 |
| `npm run build` | 최종 앵커/레이아웃/카피 반영 후 통과. 기존 아이콘 동적 파일 추적 경고 4개 |
| 시각 확인 | 실제 localhost:3000의 ko 라이트/다크와 390px 모바일, 테스트 서버의 ko 라이트/en 다크 1440px 화면 확인 |

검증 중 발견 및 보완:
- 다크 모드 info 배지가 밝은 파란 배경에 흰 글자를 상속하여 대비 2.67:1로 실패했다. 제품 동작 버튼의 흰 글자와 의미 배지의 어두운 글자 토큰을 분리했으며 ko/en dark axe를 다시 통과했다.
- Next.js 16 설치 문서를 확인하고 `data-scroll-behavior="smooth"`를 지정해 경로 이동과 문서 내 스크롤 동작을 분리했다.
- 최초 테스트에서 Next가 보관하는 이전 페이지 DOM이 앵커 선택자와 중복됐다. 실제 사용자 접근 가능한 heading/main을 검사하고 문서 내 링크는 라우터 전환 없이 이동하게 했다.
- 별도 카피 작업의 최신 메시지와 헤더/푸터 문구 정리는 보존했다. 실행 중 변경된 영어 CTA 때문에 테스트 프로세스가 이전 `Browse the directory` 이름을 기다린 1건은 최신 메시지로 재실행해 통과했다.
- 언어 전환 2개가 한 병렬 실행에서 5초 URL 대기 초과로 실패했다. 시간 제한과 기능 검사는 완화하지 않았고, 관련 4개(검색/앵커/언어/테마·reduced motion)는 1워커 재실행에서 통과했다. 전체 최종 실행 결과는 위 표에 기록한다.

Chromium 자동 검증과 로컬 화면 확인이며 Safari/Firefox·실기기는 별도 미검증이다. 기존 React의 언어 전환 script 경고 및 Three.Clock 폐기 경고가 개발 로그에 남는다. 외부 배포는 하지 않았다.


## 2026-10-29 — Astryx Neutral 전체 UI 전환 (T039–T041)

사용자의 “입력필드까지 전부 Astryx 기반” 후속 지시를 반영했다. 공개/관리자 검색·로그인·앱 편집·번역·근거·제보·검토·수집·CSV 가져오기의 보이는 입력은 실제 TextInput/TextArea/Selector/CheckboxInput/DateInput/FileInput이다. 기존 Field 안의 raw input, native select/textarea/checkbox, 커스텀 테마 스위치와 컨트롤 CSS를 제거했다. 숨겨진 서버 액션 데이터와 봇 방지 input만 네이티브로 남긴다.

TopNav/SideNavItem/Switch/Pagination, Card/ClickableCard/Collapsible, Banner/EmptyState/ProgressBar와 기존 Button/Badge/Dialog/DropdownMenu/Skeleton을 사용한다. Neutral의 색·모서리·상태를 기본으로 쓰고 Tailwind는 제품 배치에 사용한다. 내부 문구는 공식 ko-KR 카탈로그로 번역하며 라이트/다크/시스템 저장 동작을 유지한다.

| 검사 | 관찰 결과 |
| --- | --- |
| `npm run lint` / `npm run format:check` | 통과 |
| `npm run typecheck` | 통과 |
| `npm test` | 15개 파일 / 53개 통과 |
| `DUO_TEST_PORT=3353 npm run test:e2e` | 공개 탐색 15개 통과; ko/en·라이트/다크·360/768/1440px·axe·키보드·모달·URL 상태 |
| 격리 DB 관리자 E2E | 분할 실행 합계 39개 통과: 기본 관리자 7개, 아이콘 1개, 중지/재개 1개, CSV/접근성 17개, 수집/검토/공개 데이터 13개. 마지막 13개는 1.2분, 실패 0개이며 병행 수집 상태 갱신 작업에서 추가한 2개도 포함 |
| CSV/날짜 계약 | 파일 선택 버튼을 Enter로 열어 업로드, 12개 locale/theme/width 조합에서 가져오기→날짜 입력→저장된 ISO payload→승인→공개 확인 |
| `npm run build` | 통과. 기존 아이콘 저장 파일의 동적 경로 추적 경고 4개 유지 |
| `npm run test:production` | fixture 차단 / 로컬 QA 허용 / Vercel override 차단 3개 통과 |
| 화면 검토 | `ko-light-desktop.png`, `ko-dark-mobile.png`, `admin-en-light.png`를 확인. 실제 3000 포트의 검색창과 선택창도 Astryx 적용 확인 |

검증 과정에서 수정한 사항:
- Astryx 라벨의 `∙ Required` / `∙ 필수`를 반영해 정확한 필드 이름을 찾는다. Selector는 실제 팝오버 옵션을 선택하고 FileInput은 파일 선택 버튼의 키보드 동작을 검증한다.
- 메뉴의 요청 프레임 이후 초점을 기다려 Home/Enter 키를 보낸다. ClickableCard는 접근 가능한 내부 링크를 Enter로 활성화한다. 테스트가 컨트롤 값을 강제로 바꾸지 않는다.
- Collapsible은 기본 열림이므로 기존 details 동작에 맞춰 `defaultIsOpen={false}`를 명시했다. 검토 완료 검사는 기본 선택 문구가 아닌 서버가 반환한 전체 상태 문구를 기다린다.
- 제보 연결 후 권한 거부 검증도 서버의 보류 상태가 표시된 뒤 revision 기준값을 읽도록 수정했다. 입력 중인 사유 문구만 기다리면 저장 전에 기준값을 읽는 경쟁 조건이 있었다. 권한 거부 응답 및 revision 불변 검사는 유지했다.
- 병행 파일 수정 중 Next 개발 서버의 HMR 초기화 오류가 발생한 실행은 실패로 처리했다. 오류 검사를 제거하지 않고 재실행했다.
- Selector의 옵션 비활성 속성은 `disabled`로 적용하고 DateInput은 현재 `presentation` API를 사용한다. 폼 어댑터는 native required/pattern과 reset 이벤트를 유지한다.
- 공유 워크스페이스에서 별도 TypeScript 전환이 함께 반영되어 기존 실행이 삭제된 `.mjs` preload를 참조했다. 새 테스트는 `NODE_OPTIONS='--experimental-strip-types' DUO_TEST_PORT=3355 npm run test:admin -- ...`으로 실행했다. 테스트별 임시 DB만 생성·정리하며 사용자 데이터는 초기화하지 않았다.

Chromium 기준이며 Safari/Firefox 및 실기기는 미검증이다. 개발 모드의 언어 경로 전환에서 기존 React script 경고가 관찰된다. 병행 중인 기기 3D/수집 상태 갱신 작업은 별도 변경이며 이 UI 전환의 성과로 집계하지 않는다. 외부 배포는 하지 않았다.

## 2026-10-29 — 이전 Astryx 부분 교체 (T036–T038, 아래 내용은 이력)

사용자 승인으로 shadcn/ui/Radix를 Astryx로 교체했다. `@astryxdesign/core` / `theme-neutral` 0.7.4, `@stylexjs/stylex` 0.19.1을 고정했다. 기존 Apple 스타일, 언어/URL/테마 동작과 데이터 경계를 유지한다.

| 명령 / 검사 | 실제 결과 |
| --- | --- |
| `npm run lint` | 통과 |
| `npm run typecheck` | 통과 |
| `npm test` | 15개 파일, 52개 테스트 통과 |
| `DUO_TEST_PORT=3353 npm run test:e2e` | 15개 통과: 검색/필터/페이지/언어/테마, 모바일 모달, 메타데이터 |
| 관리자 브라우저 검증 | 개별 실행 합계 30개 통과: admin 7개, import 17개, operations 5개, import-control 1개. `npm run test:admin -- ...`으로 매 실행 임시 DB 생성·정리 |
| axe 접근성 / 반응형 | 공개 ko/en × light/dark, 모바일 모달, 관리자 입력·CSV 가져오기·제보·검토 화면 통과. 360/768/1440px 넘침 검사 통과 |
| `npm run build` | 성공. 변경하지 않은 `src/lib/icons/storage.mjs`의 동적 파일 경로 추적 경고 4개 있음 |
| `npm run test:production` | production 기본 fixture 차단, 명시적 로컬 QA 허용, Vercel 환경 모사에서 override 차단 3개 통과 |
| `npm run format:check` | 통과 |
| 화면 확인 | `test-results/ko-light-desktop.png`, `ko-dark-mobile.png`, `astryx-mobile-filters.png` 확인. 검색 아이콘, 카드 위계, 측면 필터 유지 |

변경한 UI: Astryx Button/Badge/Skeleton, DropdownMenu 라디오 언어 선택, Dialog 기반 모바일 필터. Astryx Field와 네이티브 input을 조합해 URL/date/file 타입, FormData, controlled/uncontrolled 입력, 브라우저 검증을 유지한다. native select/textarea와 기존 커스텀 테마 switch는 유지한다. `radix-ui`, `class-variance-authority`, `components.json`, 기존 Sheet 구현은 제거했다. 미리 빌드된 Neutral CSS를 사용하며 원격 폰트와 StyleX 빌드 플러그인은 추가하지 않았다.

검증 중 발견·수정:

- 저장된 수동 테마를 첫 클라이언트 렌더에서 바로 전달하면 Astryx wrapper의 SSR 속성이 달라졌다. 서버와 초기 hydration은 system으로 맞추고 `useSyncExternalStore`의 hydration 이후 값으로 수동 모드를 전달했다. 색상은 기존 html 클래스와 CSS 상속으로 유지하며, 테마 E2E의 console error/pageerror 검사를 통과했다.
- 모달 열림 애니메이션 중간의 반투명 색상을 axe가 측정했다. `getAnimations().finished`로 완료를 기다린 뒤 동일한 대비 검사를 실행해 통과했다.
- Astryx 버튼의 내장 `role=status`가 기존 제품 결과 메시지 선택자와 겹쳤다. 테스트는 기대한 결과 문구로 상태 영역을 구분한다. Next 스트리밍/탐색 중 숨겨진 이전 DOM을 잡는 폼/링크 선택자는 현재 접근 가능한 main 영역으로 한정했다. 검증 항목을 삭제하거나 건너뛰지 않았다.
- 테스트 서버 동시 실행 시 공용 `.next-test` 잠금 충돌이 있어 공개 테스트를 별도 포트/출력 디렉터리로 실행했다. 로컬 DB/포트 접근은 필요한 실행 권한으로 재시도했다. Turbopack의 실패 캐시는 `/tmp/duoready-astryx-turbopack-cache-20261029`에 보존한 뒤 새 캐시로 빌드했다.

한계: Chromium 기준이며 Safari/Firefox·실기기 검증은 하지 않았다. 개발 모드의 언어 경로 전환에서 React의 script 태그 경고가 관찰되며 해당 언어 전환 검사는 통과한다. 빌드의 아이콘 저장 경고는 이번 UI 교체 범위 밖이며 남겨 둔다. 실제 외부 배포는 수행하지 않았다. 아래 기록은 이전 작업의 이력이다.

검증일: 2026-10-29 (Asia/Seoul). macOS arm64, Node.js 22.14.0, npm 10.9.2.
검증 대상: Next.js 16.4.3 / React 19.3.1 / TypeScript 6.0.3. 외부 계정 없이 로컬 실행.

## 초기 001 실행 결과

| 명령 / 검사 | 결과 |
| --- | --- |
| `npm run lint` | 통과, 오류·경고 없음 |
| `npm run typecheck` | Next route type 생성 및 tsc 통과 |
| `npm test` | 3개 파일, 9개 테스트 통과 |
| `npm run test:e2e` | Chromium 14개 테스트 통과 (재시도 없음) |
| axe WCAG 2 A/AA, 2.1 AA | ko/en × light/dark 및 모바일 Sheet에서 위반 0건 |
| 반응형 | 360/768/1440px 가로 넘침 없음, 카드 1/2/3열 |
| `npm run build` | production 빌드 통과; 홈/상세/안내 SSR, robots/sitemap 정적 |
| `npm run test:production` | 기본 production 차단 / 로컬 QA 허용 / Vercel 환경 모사 차단 3개 통과 |
| `npm run format:check` | 통과; Next가 재생성하는 next-env.d.ts는 포맷 대상에서 제외 |
| 자산 및 화면 확인 | 직접 작성한 SVG 도식, 공식 자산 없음. 한국어 라이트/다크 데스크톱과 모바일 캡처 확인 |
| Spec Kit prerequisites | spec/plan/tasks 및 research/data-model/contracts/quickstart 탐색 성공 |

## 확인한 사용자 동작

- 한국어·영어·별칭 검색, 교집합 필터, 정렬, 24개/6개 페이지 분할, 페이지 범위 보정.
- URL 새로고침, 뒤로 가기, 초기화 후 이전 상태 복원, 검색·필터 변경 시 page 초기화.
- 루트 언어 협상, 1년 언어 쿠키, 직접 언어 경로 우선, 미지원 브라우저 언어의 영어 fallback.
- 검색 결과 → 상세 → 언어 전환 → 목록에서 slug/query 유지, 두 언어 모두 KR 표시.
- 누락 및 needs-review 번역의 원문 표시와 lang 속성.
- 테마 새로고침 저장, 시스템 모드에서 OS 변경 반영, 수동 모드는 OS 변경 무시.
- 테마 흐름 중 pageerror/console error 0건; hydration 오류 없음.
- 모바일 Sheet 필터 개수·초기화, Escape 닫기, 트리거로 초점 복귀.
- 빈 결과, 준비 중 데이터, 존재하지 않는 앱/페이지/언어 구분.
- canonical/hreflang, noindex, robots 차단 및 fixture URL 없는 sitemap.
- 가상 앱 30개가 모두 KR이며 근거 배열은 비어 있고 검토·변경일은 null.
- production 차단은 목록 HTML뿐 아니라 가상 앱 상세에서도 확인. Vercel은 실제 배포가 아닌 환경 변수 모사다.

## 검증 중 수정

1. 라이트 배지의 예시 문구에 적용한 opacity가 대비를 낮춰 제거했다.
2. 화면 검사에서 스트리밍 중 임시 DOM 대신 표시 중인 그리드를 검사하고 카드 렌더링을 기다리도록 수정했다.
3. 테마의 mounted 상태는 useSyncExternalStore로 구분해 effect의 동기 setState 경고를 없앴다.
4. shadcn CLI가 생성한 `cn` 외부 import를 프로젝트 `@/lib/utils`로 연결하고 불필요한 의존성을 제거했다.
5. 데스크톱 768px 높이에서도 첫 카드 일부가 보이도록 hero 높이를 조정했다.

## 한계와 후속 검증

- 브라우저 자동 검증은 Chromium이다. Safari/Firefox, 실제 모바일 기기, 스크린리더 수동 검증은 출시 단계에 남아 있다.
- 자동 접근성 위반 0건은 모든 접근성 요구사항의 완전한 인증을 의미하지 않는다.
- 실제 Supabase 연결/DB 오류, Auth, RLS, 승인 트랜잭션, 수집 API는 아직 구현하지 않아 검증 대상이 아니다.
  현재 오류 boundary와 데이터 미연결 화면은 준비되어 있으며 실제 DB 연동 실패 시나리오는 003에서 검증한다.
- fixture의 네 가지 상태는 UI 예시다. 실제 데이터의 공식 근거 충족 여부나 앱 지원 여부를 검증한 것이 아니다.
- 최종 기기 자산, 운영 도메인, Supabase/Vercel 프로젝트·계정 설정, 실제 검토 데이터는 후속 작업이다.
- 외부 프로젝트 생성, 원격 Git 푸시, 운영 배포는 수행하지 않았다.

스크린샷과 실패 시 trace는 로컬 `test-results/`에 생성되며 커밋 대상에서 제외한다.
재현 방법은 README.md 및 specs/001-design-app-directory/quickstart.md에 있다.


## 추가 검증 — Apple 참고 디자인 및 compact UI (2026-10-29)

검증 범위는 T022–T024의 디자인 토큰, 헤더 제어, 로고·파비콘, 간결한 hero 및 카드 배치다.
이 기록은 기존 자체 SVG 기기 자리표시자를 표시하는 화면에 대한 것이다. 이후 요청된 3D 기기 렌더의
생성·연결·자산 권리 확인은 이 검증에 포함하지 않으며, 이미지 작업이 완료되었다는 의미가 아니다.

| 검사 | 결과 및 근거 |
| --- | --- |
| `npm run lint` | 추가 감사에서 재실행 통과, 오류·경고 없음 |
| `npm run typecheck` | 추가 감사에서 route type 생성·tsc 통과 |
| `npm test` | 추가 감사에서 3개 파일·9개 테스트 통과 |
| `npm run format:check` | 추가 감사에서 통과 |
| `npm run test:e2e` | `/tmp/duo-compact-final-e2e.log` 확인: Chromium 15개 테스트 통과, retries=0 |
| 접근성·반응형 | 위 E2E에서 ko/en × light/dark 및 모바일 Sheet의 axe 위반 0건; 360/768/1440px 가로 넘침 없음과 1/2/3열 통과 |
| `npm run build` | `/tmp/duo-compact-final-build.log` 확인: production 빌드·TypeScript 통과, `/icon.svg` 정적 경로 생성 |
| 첫 화면 탐색 | 1440×768에서 두 언어·두 테마 모두 검색 입력 하단 약 474px, 첫 카드 상단 약 554px. 검색과 카드 일부가 첫 화면에 표시됨 |
| 전체 너비 도구 행 | 같은 브라우저 감사에서 toolbar와 directory grid 너비 모두 1240px |
| 로고·파비콘 | `/brand/duo-mark.svg`, `/icon.svg` 모두 HTTP 200 및 `image/svg+xml`; 실제 헤더 이미지 로드와 favicon link 확인. 두 SVG 도안은 동일함 |

추가 레이아웃/자산 전달 확인 로그는 `/tmp/duo-compact-layout-audit.log`에 남겼다. `/tmp` 로그는
로컬 증거이며 저장소 파일이 아니므로 지속적인 검증 요약은 이 문서를 기준으로 한다.

### 확인한 변경 동작

- Globe 트리거는 표시 텍스트 없이 접근 가능한 언어 라벨을 제공한다. 닫힌 상태에 한국어 문구가
  없고, Enter/ArrowDown으로 열기·선택 항목 표시·Escape 닫기·초점 복귀·키보드 언어 전환이 통과했다.
- 라이트·다크·시스템의 세 버튼에 접근 가능한 이름과 `aria-pressed`를 제공한다. 수동 선택 저장,
  새로고침, 시스템 모드의 OS 연동, 수동 테마가 OS 변화를 따르지 않는 동작을 확인했다.
- 테마 흐름에서 pageerror/console error가 없었다. 검색·필터·정렬·페이지·뒤로 가기·언어 전환의
  기존 회귀 테스트와 번역 fallback·KR 표시·빈 상태·404·메타데이터 검사도 통과했다.
- 코드 확인: 44px 데스크톱/32px 모바일 hero, 전체 너비 검색 도구 행, 가로 아이콘·이름 카드 헤더,
  15px 두 줄 요약, 배지·카테고리 행, 검토일 footer, 18px 카드 모서리와 24px 내부·카드 간격.
- 코드와 전달 확인: 자체 파란 듀얼 패널·체크 SVG 로고 및 같은 도안의 파비콘. 이 로고 검증은
  제품 기기 이미지의 실물 정확성 또는 권리 검증과 별개다.

T023 구현과 T024 UI 검증을 완료로 표시했다. 핵심 탐색 기능·fixture 정책 변경이나 외부 배포는 없다.
최초 기록의 production 환경 노출 정책 3개 결과는 유지되며, 이번 UI 감사에서 그 명령을 재실행한 것은 아니다.

## 2026-10-29 — 실물 참고 3D 렌더 로컬 적용

- 공식 제품 페이지와 두 제품 사진을 임시 폴더에서 확인한 뒤 built-in image_gen으로 새 렌더를 생성했다. 공식 사진 원본은 저장소에 포함하거나 서비스에서 제공하지 않는다.
- `public/device/iphone-duo-render.png`: 1536×1024 PNG, alpha 있음, 약 1.9MB. `src/lib/device-asset.ts`에 원본 크기를 예약하고 Next Image의 140px/300px sizes로 표시한다. 두 언어의 alt 및 `AI 렌더링 · 화면 예시` / `AI render · example screen` 캡션을 적용했다.
- 실제 제품 외형에 대한 시각적 근사이며 치수·버튼 배치의 정확성을 보증하는 CAD 모델이 아니다. Apple의 사진 사용 정책을 확인하고 공개 사용 권리 **미확인**으로 기록했다. AI 생성이나 출처 표기를 권리 허가로 간주하지 않는다. 상세 출처·정책·프롬프트는 `docs/assets.md`, `docs/references/duo-render-prompt.md`에 있다.
- 최종 코드에서 `npm run lint`, `npm run typecheck`, `npm test`(9 tests), `npm run format:check`, `npm run test:e2e`(15 tests, 8.9s), `npm run build` 통과.
- E2E는 ko/en × light/dark에서 360/768/1440px 넘침·1/2/3열, axe 접근성, locale·테마·검색·필터·상세 흐름을 확인했다. 새 `test-results/ko-light-desktop.png`, `ko-dark-desktop.png`, `ko-light-mobile.png`를 시각 검토해 이미지 로드와 두 테마 배경 결합을 확인했다.
- 처음 제한 샌드박스 실행은 서버 포트 바인딩 EPERM으로 E2E 및 Turbopack build가 실패했다. 허용된 실행 환경에서 E2E를 통과했고, 실패가 캐시된 생성용 `.next/cache/turbopack`와 `.next/build`를 비운 뒤 build도 통과했다. 소스 수정으로 오류를 숨기지 않았다.
- 최종 로그: `/tmp/duo-render-e2e.log`, `/tmp/duo-render-build.log`. 운영 배포·외부 프로젝트 생성·권리 허가 요청은 하지 않았다.

## 2026-10-29 — 레이아웃·단일 테마 토글·스토어 분류 정정

- 사용자의 큰 3칸 테마 선택기 피드백에 따라 라이트/다크 단일 `role=switch`로 교체했다. 터치 영역 60×44px, 시각 트랙 48×28px. 기본은 기존 `defaultTheme="system"`을 유지한다. 첫 방문 OS 변경 추종, 수동 선택 후 저장·새로고침 유지·OS 변경 무시, Space 키 조작, hydration 오류 없음 등을 E2E에서 확인했다. 별도 시스템 선택 UI는 제거했다.
- 공통 폭 1120px, desktop hero 양쪽 균형, 검색/결과/카드 왼쪽 정렬, 왼쪽 지원 상태·카테고리, 20px 카드 간격·패딩을 적용했다. 모바일은 중앙으로 쌓은 소개·150px 기기 이미지와 필터 Sheet를 사용한다. 한국어 제목·카드 요약의 단어 중간 줄바꿈을 보완했다.
- 4개 임의 분류를 Apple 공식 명칭 기반의 현재 목록용 9개 분류로 바꿨다. Google Play 분류나 App Store 전체 분류를 구현했다고 주장하지 않는다. 실제 앱의 분류를 임의 판정하지 않으며, 현 가상 앱에는 내용에 맞는 예시 분류만 명시했다. 기존 `creativity` 쿼리 호환과 음악/도서/내비게이션 예시 분리 단위 검증을 추가했다.
- 30개 가상 앱 요약은 서로 다른 짧은 설명으로 바꾸되 각 문장에 가상임을 명시했다. 실제 근거·확인일·실제 지원 주장을 추가하지 않았다.
- 검증: `npm run lint`, `npm run typecheck`, `npm test` **11개**, `npm run format:check`, `npm run test:e2e` **15개(10.3s)**, `npm run build` 통과. 마지막 CSS 단어 줄바꿈 변경 후 responsive/a11y 4개(2.8s)를 다시 통과했다.
- 스크린샷: `test-results/ko-light-desktop.png`, `en-dark-desktop.png` 등을 검토했고 실제 in-app browser의 390×844 홈에서 작은 토글, 중앙 소개, 필터와 카드 표시를 확인했다. 360/768/1440px의 가로 넘침 없음과 1/2/3열, 두 언어·두 테마 axe 위반 없음은 자동 검사로 확인했다.
- React 검토: SSR 목록 유지, 클라이언트 컴포넌트 범위 유지, 테마 값은 resolvedTheme에서 파생, 이벤트에서만 수동 테마 저장, 추가 effect/외부요청 없음. 접근 가능한 switch 이름·checked 상태·언어 메뉴 초점 복귀 유지.
- 로그: `/tmp/duo-layout-v3-e2e.log`, `/tmp/duo-layout-v3-visual.log`, `/tmp/duo-layout-v3-build.log`. 현재 로컬 주소는 `http://127.0.0.1:3000/ko` 및 `/en`; 실행은 `npm run dev`.
- Supabase 실제 데이터/관리자 기능/외부 배포는 여전히 후속 범위다. 기기 이미지는 생성된 로컬 시안이며 공개 사용 권리 미확인 상태를 유지한다. 공식 사진 원본은 서비스에 포함하지 않는다.

## 2026-10-29 — 카피 정리와 로컬 Supabase·운영 설정 준비

검증 범위는 T029–T032의 로컬 도구와 환경 계약이며 PRD 002/006의 준비 단계다. 기존 001 완료
기록을 유지한다. 한국어 상단 카피를 “iPhone Duo 앱 지원 현황” / “앱별 지원 상태와 근거를
확인하세요.”, 영어를 “iPhone Duo app support” / “Check each app’s support status and sources.”로
변경했다. 앱 테이블·RLS·관리자 인증·실제 공개 목록 DB 조회는 구현하거나 검증한 범위가 아니다.

### 로컬 스택과 환경 파일

- Supabase CLI 2.122.0, Node.js 22.14.0, Postgres 17로 확인했다. 최초 Docker 실행은 내부 VM
  디스크 부족으로 DB 초기화 중 `No space left on device`가 발생했다. 당시 호스트 여유 공간은
  약 488GiB로 별개였다. 기존 Docker 볼륨은 삭제하지 않았고 이번에 실패한 컨테이너만 중지했다.
- `[experimental] stack = true`와 공식 Apple Silicon native runtime으로 전환했다.
  `npm run db:start -- --runtime native --eager` 후 database, pgmeta, rest, auth, studio, mail
  모두 healthy였다. API 55321, DB 55322, Studio 55323, mail 55324의 LISTEN 주소는 모두
  `127.0.0.1`로 확인했다. 실험적 CLI의 호환성 제한과 버전 고정 이유는 `docs/environments.md`에 남겼다.
- `npm run db:env`가 필요한 로컬 공개 설정만 `.env.local`에 생성했고 권한은 `0600`이었다.
  기존 파일을 둔 채 재실행하면 exit 1로 거부하며 파일 바이트가 변경되지 않음을 확인했다.
  키·비밀번호 값은 이 기록에 포함하지 않는다.
- `supabase/supabase.lock`은 버전·digest 정보만 포함하며 비밀 값이 없음을 검토했다.
  `npm run db:stop`으로 데이터를 보존한 뒤 `npm run db:start -- --frozen`으로 재시작했고,
  lock 파일 변경 없이 연결 smoke가 다시 통과했다. 기본 재시작은 lazy 서비스 방식이므로
  Studio/pgmeta의 sleeping 표시는 정상이며 요청 시 다시 시작한다. 재시작 뒤
  `http://127.0.0.1:55323` 요청이 HTTP 200으로 응답해 Studio가 요청에 따라 다시 시작함도 확인했다.
- `package.json`과 `package-lock.json`의 dependencies/devDependencies/engines 일치 검사를
  통과했다. `.dockerignore`에 환경 파일과 생성 디렉터리를 제외하도록 추가했다.

### 명령과 회귀 검증

| 명령 / 검사 | 결과 |
| --- | --- |
| `npm run env:check` | `PASS local: supabase-configured`; 네트워크 호출 없는 설정 계약 검사 |
| `npm run db:check` | Auth health와 REST schema 각각 HTTP 200; 재시작 후에도 두 응답 모두 200 |
| `VERCEL=1 VERCEL_ENV=preview npm run env:check` | 로컬 환경 값으로 실행 시 exit 1로 거부; 실제 Vercel 배포 없이 CLI 동작 확인 |
| `npm run lint` / `npm run typecheck` / `npm run format:check` | 모두 통과 |
| `npm test` | 18개 테스트 통과 |
| `npm run test:e2e` | Chromium 15개 통과, 10.5초, 재시도 없음 |
| `npm run build` | production 빌드 및 TypeScript 통과 |
| `npm run test:production` | 기본 production fixture 차단 / 명시적 로컬 QA 허용 / Vercel 환경 모사 차단 3개 통과 |

브라우저 검증은 ko/en × light/dark의 360/768/1440px 반응형·접근성과 기존 검색·필터·URL·언어·
테마·Sheet 흐름을 포함한다. `test-results/`의 두 언어·두 테마 desktop/mobile 캡처 8개와
`/tmp/duo-copy-ko-mobile.png`, `/tmp/duo-copy-en-mobile.png`를 검토했다. 새 제목은 데스크톱과
360/390px 모바일에서 한 줄로 표시됐고 잘림·겹침·가로 넘침이 없었다.

빌드 원본 로그는 `/tmp/duo-infra-build.log`다. `/tmp/duo-ready-ui-regression-20261029.txt`는
명령 결과·화면 검토를 정리한 기록이며 E2E 원본 콘솔 로그가 아니다. 해당 실행은 list reporter로
별도 원본 콘솔 로그나 HTML report를 생성하지 않았다. `.last-run.json`은 passed와 빈 failedTests를
기록했다. `/tmp`와 `test-results/`는 로컬 증거이며 저장소에 보관하는 검증 요약은 본 문서다.

### 완료 범위와 남은 외부 설정

T029–T032를 로컬 검증 완료로 표시했다. 읽기 전용 외부 조회에서 duo-ready 전용 프로젝트가
없음을 확인했으며 기존 yono DB는 사용하지 않았다. 외부 프로젝트 생성·원격 연결·배포는 하지 않았다.
향후 전용 Supabase 프로젝트와 별도 Preview 데이터 환경, Vercel 프로젝트·도메인 연결이 필요하다.
설정 검사나 Auth/REST 응답 성공을 실제 앱 데이터·권한 검증으로 해석하지 않는다. 앱 테이블·RLS·
관리자·공개 DB 조회는 002/003, 운영 설정과 출시 검증은 006에 남는다. 기기 렌더의 공개 사용
권리 미확인 상태도 유지한다.

## 2026-10-29 — 로컬 PostgreSQL 단독 전환

사용자 후속 선택에 따라 로컬 데이터 서비스를 PostgreSQL 하나로 바꾸고 T033–T035를 검증했다.
위 Supabase/native 결과는 당시의 이력으로 보존하며 현재 실행 안내는 `docs/environments.md`와
README의 Compose 흐름을 따른다. 향후 운영 대상은 Vercel + Supabase를 유지한다.

### 전환과 데이터 보존

- 이번에 다운로드한 Supabase Docker 이미지 7개를 제거했다. 이후 `docker image ls`의
  supabase/kong/mailpit 조회 결과가 없음을 확인했다. native 스택은 중지했지만 데이터·cache는
  보존했고 다른 프로젝트의 컨테이너·볼륨은 삭제하지 않았다.
- 공식 PostgreSQL 17.11 이미지와 digest를 `compose.yaml`에 고정했다. 서비스 `db`가 healthy,
  DB가 `duo_ready`, 바인딩이 `127.0.0.1:55322`임을 확인했다. 전용 named volume을 사용한다.
- 이번 작업에서 만든 기존 `.env.local`의 4개 값이 변경되지 않았음을 먼저 확인한 뒤 새
  PostgreSQL용 3개 값으로 교체했다. 권한은 `0600`이다. 반복 `db:env`는 exit 1이며 파일 바이트가
  동일했다. 연결 문자열·비밀번호는 이 기록에 출력하지 않는다.
- `env:check`가 `postgres-configured`로 통과했고 `db:check`가 실제 SQL `SELECT 1`, 현재
  데이터베이스 및 서버 버전 조회에 성공했다. Auth/REST HTTP health를 DB 연결 검증으로 대신하지 않았다.
- 임시 nonce 테이블에 검증 행을 저장한 뒤 Compose stop/start를 수행했다. 같은 행이 유지됨을
  확인하고 임시 테이블을 삭제했다. 실제 데이터 보존 검증이며 앱 테이블이나 seed를 추가한 것은 아니다.
- Supabase CLI 개발 의존성과 로컬 config/lock을 제거하고 SQL 검사에 `pg@8.23.1`을 사용한다.
  로컬 Auth·PostgREST·Studio는 실행하지 않는다. 서버 전용 `DATABASE_URL`, hosted Supabase
  환경 검사, Preview/Production 분리와 fixture 차단을 유지한다.

### 최종 회귀 결과

| 검사 | 결과 |
| --- | --- |
| `npm run lint` / `npm run typecheck` / `npm run format:check` | 모두 통과 |
| `npm test` | 20개 통과 |
| `npm run test:e2e` | Chromium 15개 통과, 9.6초 |
| `npm run build` | production 빌드 통과 |
| `npm run test:production` | 기본 production 차단 / 로컬 QA 허용 / Vercel 모사 차단 3개 통과 |
| 로컬 DB | healthy·loopback 바인딩·실제 SQL 연결·중지 후 행 보존 통과 |
| 환경 파일 | `0600`, 기존 파일 재생성 거부 및 바이트 불변 통과 |

로그는 `/tmp/duo-postgres-e2e.log`, `/tmp/duo-postgres-build.log`다. 기존 001 검증은 유지하고
현재 PostgreSQL 전환까지 T001–T035를 로컬 완료로 표시한다. 외부 프로젝트 생성·연결·배포는
수행하지 않았다. 앱 테이블·권한/RLS·관리자·실제 공개 목록 조회와 기기 자산 공개 권리는 남아 있다.

바로 다음 권장 작업은 **002-A 앱 초안 저장 기반**으로, `apps`, `app_translations`,
`app_store_listings` 마이그레이션과 중복 차단·초안 공개 차단이다. 해당 작업과 전체 002 구현은
이번 PostgreSQL 전환에서 시작하지 않았다.

## 2026-10-29 — 002–004 연속 개발 중간 기록

이하 작업은 진행 중이며 최종 완료 검증이 아니다.

- 기존 개발 채팅의 완료를 확인하고 PostgreSQL 17.11 구성에서 시작했다. 외부 프로젝트 생성·배포는 없다.
- 002/003/004에 독립 spec/plan/research/data-model/contracts/quickstart/tasks를 작성했다. 각 명세 품질 체크리스트 16개를 검토했다. 이는 구현 완료 표시가 아니다.
- 마이그레이션 실행기는 체크섬·advisory lock·트랜잭션을 사용한다. `test:db`는 별도 `duo_test_*` DB를 만들고 종료 후 삭제한다. 현재 새 마이그레이션은 임시 DB에서만 적용했으며 기존 앱 DB는 변경하지 않았다.
- 최근 `npm run test:db`는 7개 통과: 비소유자 anon/authenticated 정책, 비관리자 쓰기·자기 권한 부여 차단, 관리자 회수, 연결 재사용 신원 분리, 마이그레이션 변경 감지·재실행·실패 롤백, 중복·편집 충돌·번역 검토 상태, 공개 마지막 감사 기록 실패 시 전체 롤백, 공개 snapshot 보존·정정·보관, 공개 SQL 검색·페이지·과거 주소·이력 비공개 필드 제외.
- 관리자 로그인·초안/근거/기능 편집·명시적 공개·보관 UI와 ko/en 메시지를 연결했다. 실제 Supabase Auth 계정은 연결하지 않았으므로 제공자 로그인/refresh/logout 실환경 검증은 남아 있다. 로컬 테스트 인증은 명시적 설정·loopback·개발 환경에서만 동작하고 production/VERCEL에서는 차단한다.
- `npm run test:admin`은 별도 포트 3350/.next-test 서버와 임시 DB에서 6/6 통과(9.0초). 익명 차단, 로그아웃 후 쿠키 재사용 거부, 초안 저장→공개→보관, 두 언어·두 테마의 360/768/1440px 넘침 없음과 데스크톱 axe 위반 0을 확인했다. 영어 라이트 전체 화면도 시각 검토했다. 첫 실행의 콤보박스 선택자 실패는 접근성 트리의 role/name 선택자로 수정했다.
- 관리자 UI 추가 시점 lint/typecheck 및 단위 테스트 24개가 통과했다. 이후 003 공개 UI 연결 작업을 시작했다. 최종 전체 회귀/E2E/build/production 검증과 004 가져오기·실제 API 표본 검증은 아직 남아 있다.

## 2026-10-29 — 002–004 통합 구현 검증 진행

- 004 URL/CSV 입력 확인, 512 KiB·200행 제한, 인용·개행·BOM 처리, 오류 행 보존, 중복 식별,
  1행 단위 처리·재개·실패 재시도, 비공개 근거 제안과 관리자 검토 링크를 구현했다.
- 실제 Apple KR Lookup 10개를 2026-10-29T05:29:22.856Z~05:29:50.178Z에 조회하여 모두 정규화했다.
  이름·개발사·버전·장르·필드 존재 여부와 요청 시각은 `docs/import-validation.md`와
  `tests/fixtures/apple-observed.json`에 기록했다. 카카오톡의 장르 6005는 현재 9개 범위 밖이므로 미분류다.
  이 실조회는 DB·공개 지원 판정에 쓰지 않았다. 실제 앱 100개 검토 완료로 보고하지 않는다.
- typecheck, lint, 단위 테스트 31개가 통과했다. DB 통합 테스트 9개는 실제 non-owner RLS,
  재실행/실패 rollback, 역할 회수, 초안·공개 경계, 이력 보존/재공개, 중복 수집,
  공개 스냅샷 보존, 로컬 관리자 환경 파일의 보존/권한/비출력까지 통과했다.
- 관리자·공개·가져오기 브라우저 기본 18개(43.9초)와 권한 회수 직접 POST/주소 변경·보관
  보강 2개(9.7초)가 통과했다. 두 언어·두 테마·360/768/1440px의 접근성/overflow 검사와
  공개 상세·가져오기 화면 캡처를 확인했다. 전체 핵심 흐름의 화면 조합과 5회 반복은 현재 진행 중이다.
- `npm run build`: 제한 환경에서 Turbopack 포트 바인딩 오류가 발생했고 해당 실패가 생성 캐시에
  남았다. `.next/cache/turbopack`만 임시 경로로 보존·분리하고 권한 확장으로 동일 명령을 실행하여
  컴파일·타입·페이지 생성이 모두 통과했다. 앱 코드/빌드 방식을 우회하지 않았다.
- `npm run test:production`: 운영 기본 fixture 차단, 명시적 로컬 QA 허용, Vercel override 차단 3개가
  통과했다. 관리자 로그인 비활성/위조 쿠키 거부 및 fixture 사이트맵 제외도 확인했다.
  Next의 스트리밍 redirect와 메시지 사전 직렬화를 실제 관리자 콘텐츠와 구분해 검사한다.
- `npm run test:production:db`: 실제 production 빌드 + 격리 DB에서 양 언어 목록·상세·이력·사이트맵은
  공개 앱만 포함하고 초안/보관/내부 메모를 숨기며 관리자 robots 규칙을 유지함을 확인했다.
- 현재 로컬 `duo_ready` DB에 마이그레이션 3개를 적용하고 재실행 시 0개 적용을 확인했다.
  `admin:local`로 개발 전용 관리자와 DB 모드를 설정했다. 기존 환경 값과 0600 권한을 보존하고
  비밀번호를 출력하지 않았다. 일반 앱 DB에는 가상 앱·근거·공개 seed를 넣지 않았다.
- Supabase hosted Auth/SQL/TLS, Vercel 배포, 실제 앱 콘텐츠 연구와 자산 권리 검토는 미수행이며 006 항목이다.
  로컬 개발 로그인과 격리 DB 테스트가 외부 실환경 검증을 대신하지 않는다.

## 2026-10-29 — 002·003·004 완료 감사

### 최종 실행 결과

| 검증 | 결과 |
| --- | --- |
| `npm run lint` | 통과 |
| `npm run typecheck` | 통과 |
| `npm test` | 9개 파일, 32개 테스트 통과 |
| `npm run test:db` | 9개 실제 PostgreSQL 통합 테스트 통과 |
| `npm run test:admin -- --repeat-each=5` | 핵심 30개 시나리오 × 5회 = 150회 통과, 9.1분 |
| `npm run test:admin -- --grep 'stopping finishes' --repeat-each=5` | 추가 중단·재개 시나리오 5회 통과, 32.2초 |
| `npm run test:e2e` | 기존 fixture 회귀 15개 통과, 10.8초 |
| `npm run build` | 최종 production 빌드 통과 |
| `npm run test:production` | fixture/로컬 인증/비공개 경계 3개 운영 모드 시나리오 통과 |
| `npm run test:production:db` | production 빌드 + 격리 DB의 공개 목록·상세·이력·사이트맵 경계 통과 |
| `npm run format:check` | 통과 |
| 실제 KR Apple Lookup | 10/10개 관찰 성공; 지원 판정 없음 |
| 현재 개발 서버 | 127.0.0.1:3000에서 실제 개발 계정 로그인·가져오기 접근·로그아웃·빈 공개 목록 확인 |

fixture 회귀의 첫 실행은 14/15였으며, 003에서 실제 업데이트 페이지로 대체한 이전 안내 페이지의
옛 제목을 기대하던 테스트를 수정했다. 현재 제목과 fixture 모드의 이력 미연결 안내를 함께 검증하고
전체 15개를 재실행했다. 로컬 서버 smoke도 스트리밍 렌더 완료를 기다리는 locator assertion으로
확인했다. 실패한 관찰을 제품 성공으로 숨기지 않았다.

최종 점검에서 development 모드/로컬 origin의 색인 허용을 막는 조건과 잘못된 DATABASE_URL의
Node 오류(`ERR_INVALID_URL`)에서 입력값을 제거하는 처리를 보완했다. 해당 회귀 단위 테스트와
최종 production 빌드/운영 모드 검증으로 확인했다.

### 요구사항별 증거

| 요구사항 | 구현 및 직접 검증 |
| --- | --- |
| 002 FR-001/007/010: 인증·권한·비공개·운영 차단 | `admin/auth.ts`, `supabase/auth.ts`, `proxy.ts`, `db/transaction.mjs`; access/transactions 통합 테스트, local-auth 단위 테스트, 익명·로그아웃 쿠키 재사용·권한 회수 후 직접 POST E2E, production 검사. 실제 hosted 인증은 아래 경계 참조 |
| 002 FR-002/003/005/009: 필드·상태 분리·검토 시각·번역·충돌 | 001/002 SQL, admin input/repository/forms; drafts/publication 통합 테스트, admin 단위 테스트, 두 언어 관리자 E2E |
| 002 FR-004/006 및 SC-002/003: 상태별 근거·원자성·불변 이력 | supported/planned/unsupported의 근거 누락과 unknown 조사 사유 누락 거부; 마지막 감사 INSERT 실패 주입 시 공개/이력/검토일 전부 rollback; 정정·metadata-only 검토·보관·재공개 검사. 공유 출처는 검증부터 스냅샷까지 잠금 |
| 002 FR-008 및 SC-004: 언어·테마·뷰포트·키보드 | 가져오기→편집→공개→상세 흐름의 ko/en × light/dark × 360/768/1440 조합 12개를 각 5회 검증. 로그인 Tab/Enter와 검토 Space/Enter 포함. 관리자·공개·가져오기 axe/overflow 및 캡처 검사 |
| 003 FR-001/002/003 및 SC-001/003: 실데이터 탐색·정책·오류 구분 | postgres-query 및 명시적 data source; directory 통합 테스트의 이름/별칭/복합 필터/정렬/24개 페이지·초안 제외, DB 조회 실패 E2E, fixture 회귀 15개, production 데이터 검사 |
| 003 FR-004/005/009: 근거·버전·이력·fallback·HTML 안전 | 실제 데이터 상세의 공식 URL·발췌·기능·현재/지원 버전·검토일·정정 동선, 원문 fallback·null 발표일. public-data E2E의 script 문자열 비실행·내부 메모 부재 및 이력 DTO 검사 |
| 003 FR-006/007 및 SC-002: 공개 반영·과거 주소·보관 | 실제 관리자 공개/주소 수정 후 양 언어 목록·상세·업데이트, 검색 쿼리를 보존한 과거 주소 이동, 보관 후 양 주소/이력 숨김 E2E |
| 003 FR-008: SEO | locale canonical 검사, production DB 사이트맵의 공개 앱만 포함·초안/보관/fixture 제외·admin robots, indexing 조건 단위 검사 |
| 004 FR-001~007 및 SC-001~003: 가져오기·입력·오류·중복·보존 | parseImport/lookupApple, 003 SQL, 보호된 server actions; CSV 인용/개행/BOM/열/행/크기·URL/ID/국가·누락·429/timeout/과대 JSON 검증; 반복 CSV/부분 오류/재시도/중단·재개 E2E; import SQL의 앱/제안 dedup과 공개 판정·이력·검토일 불변 검사 |
| 004 FR-008~010 및 SC-004: 자산·UI·실제 응답 | 외부 이미지를 공개하지 않는 구현과 `docs/assets.md`; 두 언어/테마/뷰포트 접근성; 동일 lookup 모듈의 실제 10개 읽기 전용 probe와 시각·출처·필드 존재 기록 |
| 공통 명명 산출물·실행 환경 | 각 feature의 spec/plan/tasks/research/data-model/contracts/quickstart, 마이그레이션 3개, README·환경·실조회·자산·검증 문서. Spec quality checklist 각 16/16; extension hook 설정 없음 |

### 현재 로컬 상태와 명시적 외부 경계

읽기 전용 확인 결과 로컬 마이그레이션 이력은 3개, 활성 개발 관리자는 1명, 앱과 공개 항목은 각각
0개, `.env.local` 권한은 0600이다. 기능 사용을 위한 개발 계정 외에 실제/가상 콘텐츠를 자동 공개하지 않았다.
마이그레이션 재실행은 0개 적용이었다. 외부 프로젝트·배포·푸시·메시지 전송은 수행하지 않았다.

002~004의 완료 범위는 로컬 운영 가능한 도구·데이터 흐름과 위 검증이다. **실제 Supabase hosted
로그인/로그아웃/세션 갱신·만료/권한, SQL·TLS·프로젝트 분리의 외부 검증, Vercel 배포·도메인,
실제 앱 약 100개 근거 조사, 기기 렌더/아이콘 권리 검토는 미완료이며 006 출시 경계에 남는다.**
005의 자동 변경 감지·검토 대기함·사용자 제보를 구현했다고 보고하지 않는다.

## 2026-10-29 — 실제 초기 데이터 후속 등록

- 사용자 지적에 따라 콘텐츠 작업을 수행했다. Apple 공식 컬렉션 3곳에서 중복 제외 후보 133개를 확보하고 기존 KR Lookup으로 재조회했다. 128개를 일반 로컬 DB에 실제 초안으로 저장했고, 5개는 KR 결과 없음으로 가져오기 행에 남겼다.
- 기존 로컬 관리자와 authenticated 역할/RLS 및 import_app/save_app 함수를 사용했다. 공개 함수는 호출하지 않았다. DB 검증 결과 앱 128, 초안 128, 공개 0, 근거 22, 사람의 검토일 0, 공개 감사 이벤트 0이다. 기존 분류 밖 65개를 임의 분류하지 않았다.
- 22개는 앱별 KR 업데이트 설명에서 직접적인 듀오 지원·최적화 문구를 읽고 짧은 원문 발췌·관찰 버전·ko/en 설명을 준비했다. 수집 시각을 검토일로 사용하지 않았고 발표일을 만들어 넣지 않았다. 공개 승인 대상과 전체 결과는 docs/initial-data.md 및 docs/data/initial-app-{import,reviews}.json에 기록했다. 100개 공개 목표는 미달성이다.
- 128개 동일 자료 재입력은 모두 duplicate였고, 검증 트랜잭션을 rollback하여 수집 시각도 보존했다. 브라우저에서 실제 관리자 목록과 VLLO 편집 화면의 초안·버전·양언어 설명·원문 근거를 확인했다.
- 이번 실행에서 lint/typecheck, 단위 32개, fixture E2E 15개(11.4초)는 통과했다. 이후 공유 작업 폴더에 추가 중인 운영 기능 코드 때문에 build는 실패했다. 첫 실패는 collection.test.ts가 당시 아직 없던 collection/web.mjs를 참조한 것이고, 모듈 생성 후 재시도는 admin/operations-actions.ts:49의 string | null → null | undefined 타입 불일치였다. 해당 코드는 이번 데이터 작업에서 수정하지 않았다. 전체 최신 트리의 빌드가 통과했다고 보고하지 않는다.
- 이번 작업은 로컬 DB 콘텐츠와 문서 변경이다. 제품 코드·스키마 변경, 외부 프로젝트 생성·공개 배포는 수행하지 않았다. 초기 공개는 사람의 명시적 승인 대기다.

## 2026-10-29 — 앱 아이콘 원본의 로컬 저장

- 외부 아이콘 URL만 보관하던 구현을 로컬 원본 파일 + PostgreSQL 메타데이터로 변경했다.
  마이그레이션 `005_app_icon_assets.sql`은 관리자 쓰기 및 공개 상태에 따른 읽기 RLS를 적용한다.
  일반 로컬 DB에는 당시 적용된 001~003에 005만 추가했다. 별도 작업의 004는 이 실행에서 적용하지 않았다.
- Apple 이미지 호스트·HTTPS·리다이렉트 거부·8초·2 MiB·2048px·실제 디코딩 검증을 적용한다.
  파일을 원자적으로 저장한 뒤 DB를 갱신하며, 실패 시 이전 포인터를 보존한다. 오래된 원본 URL의
  수집 결과는 현재 메타데이터를 덮지 않는다. 파일은 Git에서 제외한다.
- 실제 원본 JPEG 128개, 총 4,105,819바이트를 저장했다. 재실행은 해시 검증 후 128개 모두 skip,
  실패 0개였다. 읽기 전용 재확인에서 앱은 초안 128개, 공개 항목 0개다.
- 우리 서버 이미지 API를 관리자 목록·편집과 공개 카드·상세에 연결했다. 공개 아이콘은 해당 앱의
  직접 App Store 배지 링크를 동반한다. 파일 실패는 일반 아이콘으로 대체하며 외부 URL로 우회하지 않는다.
  실제 관리자 화면에서 원본 아이콘을 확인하고 `/tmp/duo-stored-icons.png`에 화면을 저장했다.
- 단위 12개 파일/45개 테스트, 실제 PostgreSQL 통합 14개, lint/typecheck가 통과했다.
  아이콘 단위·통합 검사는 잘못된 출처/형식/크기·파일 손상·경로 탈출·Vercel 차단,
  초안 RLS·게시/보관·갱신 실패 보존·오래된 출처 거부를 포함한다.
- 관리자 E2E 전체 재실행은 36/37 통과였다. 실패 1개는 검사 도중 별도 작업에서 `next.config.ts`가
  변경되어 서버가 재시작되고 로컬 로그인 세션이 사라진 가져오기 중단·재개 시나리오다.
  서버 재시작 로그와 로그인 리다이렉트 trace로 확인했고, 해당 시나리오만 재실행하여 1/1 통과했다.
  아이콘 E2E는 외부 HTTPS 요청을 막은 상태의 표시·원본 바이트 일치·ko 360px/en 1440px·
  카드 이동·초안/보관/로그아웃 접근 차단·파일 누락 fallback을 통과했다.
- 초기 아이콘 E2E의 상대 src 선택자는 hydration 후 절대 URL을 놓쳤다. 경로 suffix 선택자로 고치고,
  로그아웃 후 API 검사는 로그인 페이지 이동 완료를 기다리도록 수정했다. 앞선 전체 실행에서는
  테스트 결과 파일 ENOENT도 발생하여 결과 디렉터리를 `/tmp/duo-icons-*-results`로 분리했다.
  이 실패들을 제품 통과로 집계하지 않았다.
- fixture E2E는 처음 14/15였다. 별도 작업으로 교체된 제보 페이지의 예전 제목을 기대하던 테스트가
  최신 페이지 기준으로 갱신된 뒤 전체를 다시 실행하여 15/15 통과했다(14.5초).
  fixture 설정에서는 DB가 필요한 새 아이콘 시나리오를 제외하고 관리자 테스트 설정에서 실행한다.
- `format:check`는 Next가 갱신한 tsconfig 포맷을 정리한 후 통과했다. 변경한 아이콘 파일의 포맷도 통과했다.
  production 빌드는 통과했다. 최초 제한 환경의 Turbopack 포트 바인딩 실패 캐시는 임시 디렉터리에
  보존·분리한 뒤 권한 확장으로 재실행했다. 빌드 방식을 바꾸거나 검사 오류를 무시하지 않았다.
- Supabase Storage 어댑터·외부 배포는 구현/실행하지 않았다. 현재 로컬 파일 어댑터는 Vercel에서
  차단된다. 로컬 DB와 `.data/app-icons`를 함께 백업해야 한다. 자산 출처·조건은 `docs/assets.md`에 있다.
  앱 지원 판정·사람의 검토일·공개 승인은 이번 아이콘 작업으로 변경하지 않았다.

## 2026-10-29 — 005 변경 수집·검토·제보 완료 감사

이 절은 앞선 진행 기록 이후의 **최종 로컬 구현·검증 결과**다. 실제 hosted 서비스나 운영 Cron을
활성화한 결과로 해석하지 않는다. Spec Kit 명세·설계·작업 14개와 품질 체크리스트 16개를 완료했다.

| 검증 | 실제 최종 결과 |
| --- | --- |
| `npm run lint` / `npm run typecheck` / `npm run format:check` | 모두 통과 |
| `npm test` | 12파일, 45개 통과 (동시 추가된 아이콘 테스트 포함) |
| `npm run test:db` | 임시 PostgreSQL DB 통합 14개 통과, 마이그레이션 재적용 및 자동 정리 포함 |
| `DUO_TEST_PORT=3354 npm run test:admin` | 전체 관리자·가져오기·공개 DB·005·아이콘 E2E 37개 통과, 2.7분 |
| `DUO_TEST_PORT=3354 npm run test:admin -- operations.spec.ts --repeat-each=5` | 005 핵심 시나리오 5개 × 5회 = 25개 통과, 2.9분 |
| `DUO_TEST_PORT=3355 npm run test:e2e` | fixture 공개 UI 15개 통과, 15.2초 |
| `npm run build` | 최신 production 빌드와 타입 검사 통과 |
| `npm run test:production` | 기본 운영 fixture 차단, 명시적 로컬 QA 허용, Vercel의 로컬 override 차단 모두 통과 |
| `npm run test:production:db` | 양 언어의 published-only 목록/상세/이력/사이트맵, 초안·보관·비공개 필드 차단 통과 |
| 실제 개발 서버 3000 smoke | 로컬 관리자 로그인→출처 수집/검토/제보 관리→로그아웃→비회원 제보 폼 확인 통과; 실제 제보 전송·공개 승인 없음 |
| `npm run db:migrate` / `npm run collect` | 새 004 운영 마이그레이션 적용, due 대상 0개로 단발 배치 정상 종료 |

### 요구사항 대조

- FR-001~005: `collection_targets/runs/observations`와 작은 배치 워커를 추가했다. HTTP 전에 실행·시도 기록을 커밋하고
  5분 lease로 중복 실행 및 중단 복구를 처리한다. 해시별 관측/후보는 처리 상태와 관계없이 유일하며 기각 후 같은
  콘텐츠를 재등록하지 않는다. 이전 버전·노트와 마지막 성공 관측을 보존하고 수집으로 초안·공개 상태·검토일을 바꾸지 않는다.
- 웹 수집은 별도 `node:https` 어댑터다. 정확한 공식 승인 호스트, 공인 IPv4 DNS 확인 및 실제 연결 IP 고정,
  TLS 호스트 검증, redirects 거부, robots 정책, 8초 전체 요청 제한, 2MiB 본문 제한, 제한된 재시도를 검증했다.
  DNS 혼합 사설 주소, DNS 지연, 느린 본문, 과대 본문, percent-encoded robots 경로, 리디렉션을 단위 테스트했다.
  HTML 및 wildcard 규칙은 과도한 정규식 backtracking을 피하는 스캔으로 처리한다. 실제 외부 웹사이트 정기 운용 검증은 아니다.
- FR-006~007: 검토 화면은 현재 공개 정보·후보·이전 관측·저장된 수정안을 비교한다. 승인·보류·기각과 사유,
  공식 근거 확인 및 앱/검토 revision 충돌을 처리한다. 마지막 검토 UPDATE에 실패를 주입해 공개 스냅샷·지원 이력·
  감사 기록·검토 상태 전체 rollback을 확인했다. 근거 없는 지원 판정과 오래된 앱 수정안의 승인도 거부한다.
- FR-008~010: 익명 폼은 앱 추가/정정·KR URL·내용·근거 URL만 파싱한다. 연락처/원본 IP를 저장하지 않는다.
  `submission_ingress.accept`의 좁은 SECURITY DEFINER 경계와 운영 테이블 RLS를 검사했다.
  7개 동시 DB 연결에서 visitor 한도 5개만 허용하고, 다른 토큰으로도 전체 60회 상한을 넘지 못했다.
  제보가 공식 근거로 자동 바뀌지 않으며 새 앱은 같은 App Store ID일 때만 연결한다.
  비회원 및 관리자 권한 회수 후 기존 Server Action 재호출이 거부되는 것을 브라우저에서 확인했다.
- FR-011: ko/en × light/dark에서 전 과정을 반복하고 360/768/1440px overflow, axe 접근성, 키보드 Space/Enter를 검사했다.
  검토 데스크톱과 실제 한국어 360px 다크 제보 화면을 캡처하여 확인했다. HTML 문자열은 실행되지 않았고 내부 사유·제보는
  공개 상세에 나타나지 않았다. 기본 fixture 모드에서는 새 제보 폼이 비활성화되어 저장할 수 없다.
- FR-012: 단발 최대 5개 배치와 로컬 `--watch`를 제공하고 Vercel/Preview/production에서 CLI를 거부한다.
  **반복 워커와 운영 Cron은 시작하지 않았다.** 운영 스케줄러의 신원·프로젝트 분리·실행 한도는 006에서 연결·검증한다.

### 진행 중 실패와 해결

기능 구현 전 새 DB/어댑터 테스트는 미구현 상태로 실패했다. 브라우저 검증 중 select의 실제 접근성 이름을 기준으로
선택자를 수정하고, 처리 중 버튼 문구 변경을 완료로 오인하지 않도록 정확한 최종 상태를 기다리게 했다.
외부 요청 실패 시 공유 요청 간격 시각이 rollback되는 경로를 수정하고 실제 DB 회귀를 추가했다.

동시 아이콘 작업의 파일 수정과 테스트 서버 포트 충돌이 있어 중간 전체 실행을 중단·정리했다. `DUO_TEST_PORT`를
지정하면 포트·`.next-test-<port>`·결과 폴더가 분리되도록 검증 설정을 보완했다. 기본 동작과 production 출력은 유지한다.
중간 아이콘 E2E의 로그아웃 직후 응답 검사도 해당 작업에서 완료 대기로 수정되었고, 최종 전체 37개가 통과했다.
fixture 회귀에서 기대하던 005 이전 제보 placeholder는 실제 제보 제목과 fixture 모드 접수 불가 안내·버튼 비활성화로 갱신했다.

Turbopack에는 앞선 제한 환경의 포트 생성 오류가 캐시되어 첫 production 빌드가 실패했다. 생성 캐시만 `/tmp`에 보관한 후
같은 `npm run build`를 로컬 실행 권한으로 다시 실행해 통과했다. 소스·DB를 초기화하거나 빌드 검증을 우회하지 않았다.

### 실제 로컬 데이터와 남은 운영 범위

최종 읽기 전용 감사: 앱 128, 초안 128, 공개 항목 0, 근거 22, 마이그레이션 5개. 005의 감시 대상·수집 실행·검토 항목·
제보는 모두 0개다. 테스트용 가상 내용은 임시 `duo_test_*` DB에만 저장했으며 기존 실제 앱을 공개 승인하지 않았다.
다른 작업의 아이콘 파일 저장 기능을 덮어쓰지 않았다. 005는 운영자가 감시 대상을 등록하여 사용할 수 있는 상태이며,
기존 128개 앱을 임의로 감시 활성화하거나 새로운 공식 확인을 만들어 넣지 않았다.

실행 방법은 [수집·검토 운영 안내](collection-operations.md), 환경 경계는 [환경 안내](environments.md)에 있다.
006의 실제 Supabase Auth/SQL/TLS·Preview/Production 분리·운영 스케줄러·Vercel 배포·도메인·출시 검증,
실제 콘텐츠의 사람 검토와 공개 승인·자산 권리 검토는 별도다. 외부 프로젝트 생성·배포·푸시는 수행하지 않았다.

## 006 — hosted transfer and final environment scope (2026-10-29)

- Final user decision: local development + one Production environment. Existing Supabase/Vercel projects renamed is-duo-ready; no second hosted DB or paid upgrade. Preview variables removed and the same verified server secrets/configuration moved to Production only. Private config is .env.hosted.production.local, outside Next automatic env loading.
- All five remote migration checksums matched. Actual DB authentication passed after user password correction. Official Supabase CA/hostname verification and provider SSL enforcement passed; pg_stat_ssl=true.
- Actual128 app drafts,128 icon metadata,22 sources/evidence/support records and44 translations transferred. All16 allowlisted table hashes matched; repeat apply returned identical. All128 icon originals copied/downloaded with byte/hash equality; no local data removed and no app published.
- Provider verification passed: getUser of exact access token, refresh, logout/replayed-session denial, ordinary/admin/revoked/anon RLS and private bucket public-URL denial. Disposable identity removed; auth/admin counts returned0. These checks are not a deployed browser test.
- Lint/typecheck passed; unit53 passed including hosted storage/session/TLS/env isolation; DB15 passed. Public fixture E2E15 passed. Admin E2E first run30/37 passed with7 timing/worker failures during a prolonged run; those7 passed on a fresh isolated rerun (49.5s). Do not describe the first full run as clean.
- Default npm run build hit a local Turbopack internal-port permission failure both normally and with escalation. Official npm run build -- --webpack passed. Production fixture/local-login/development-image guards and production DB public/private checks passed.
- Explicit first Preview request was classified by Vercel as Production; env:check rejected missing Production configuration before app launch. Static preparation-only first Production registration was separately approved and succeeded. Unexpected generated alias was removed. Actual app deployment was not performed after the user canceled the separate Preview architecture.
- Readiness report deliberately exits1: published0, category gaps65, human-review gaps128, evidence/bilingual-summary gaps106, icon gaps0. Permanent hosted admin, actual application deployment/browser verification and content review remain open.

## Open-source publication preparation (2026-10-29)

User explicitly requested a public GitHub repository. Original code uses MIT; third-party notices and Spec Kit/VoltAgent licenses are preserved. Added contribution/security/issue/PR guidance and read-only CI with pinned official action commits. Local envs, DB/icon exports, working imports, deployment metadata and unapproved device render are excluded from Git. Fresh clones omit the optional render without showing a broken image. Public-repository and CI outcomes are recorded after upload.

### Publication outcome

- Published [yono92/is-duo-ready](https://github.com/yono92/is-duo-ready) as a public repository on `main`; initial commit `b9b1af3a869d4fbd83f177798fab6789a5e052a7`. GitHub recognizes the MIT license. Issues, Discussions and private vulnerability reporting are enabled.
- Audited all 279 staged files before upload, including comparisons against actual configured hosted credentials: no secret matches or excluded operational files were staged. App data, original icons, private environment files and deployment records remain outside Git.
- [First GitHub CI run](https://github.com/yono92/is-duo-ready/actions/runs/40855538941): dependency installation, lint, TypeScript, 53 unit tests, database setup/migrations and 15 DB integration tests passed. Browser suite: 31/37 passed, 6 failed. One import accessibility case reported an empty document title; four public-data locale/theme cases reported horizontal overflow; one review/alias case matched duplicate review text. These failures remain unresolved in the published initial commit.
- Subsequent fixture E2E, build and production checks were skipped after the browser failure. Do not treat this run as a passing release gate. Local UI edits made after the initial commit are outside that CI result and are not included in this publication-record update.
- Repository publication did not connect Vercel Git deployment or deploy the actual application.

## 2026-10-29 — TypeScript consolidation and public tooling cleanup

- User requested TypeScript for authored JavaScript and removal of Spec Kit from the public repository. Converted 45 `.mjs` files to `.ts` (application/server modules, command-line tools, integration tests, preload and ESLint config); replaced the static PostCSS module with JSON. No authored JS or Shell files remain tracked. Added pinned `tsx`/`jiti`, explicit input/output and DB callback/query types, and disabled `allowJs`; strict checking now covers scripts and integration tests too. No `@ts-nocheck`, implicit-any exemption or test exclusion was used.
- Removed `.specify/` and `.agents/` from Git tracking, retaining the local ignored files. Preserved authored feature documents and moved the current engineering principles to `docs/engineering-principles.md`; updated contributor references. Kept upstream license notices for template-derived documents and earlier history.
- SQL migration contents and their checksums are unchanged. `docs/database-architecture.md` distinguishes normal SQL/PLpgSQL usage from this project's custom migration runner/history and database workflow choices. No hosted DB writes, schema changes or application deployment were performed.
- Working tree lint/typecheck and 53 unit tests passed; isolated local DB integration 15/15 passed. A clean copy of the staged public source (excluding concurrent UI work) passed `npm ci`, lint/typecheck, 53 unit tests, default `npm run build` (Turbopack), production fixture/auth/image guards, production public/private DB checks, and public fixture E2E 15/15. Build retains four existing dynamic local-icon filesystem tracing warnings.
- First administrator run timed out before server startup: inheriting the `tsx` loader globally stalled Next dev re-execution. The CLI keeps explicit `node --import tsx`; the test-only Next preload uses Node 22.14's `--experimental-strip-types`. That repaired startup. The subsequent full suite passed35/37; two tests matched hidden prior-route DOM. Scoped those selectors to the visible main landmark, then reran the entire icon/public-data group:7/7 passed (including both failed cases). Do not label the earlier full run a clean37/37.
- Publication is limited to this refactor, tooling removal, associated test adjustments and documentation. Concurrent UI changes are preserved separately in the working tree. GitHub CI results, if still pending, are not inferred from local checks.

## 001 — WebGL interactive device quality revision (2026-10-29, Asia/Seoul)

사용자의 회전·접힘 요청 및 CSS 모형의 품질 개선 피드백에 따라 Three.js 0.186.1 + React Three Fiber 9.8.2 + Drei 10.7.9로 교체했다. 이전 CSS 패널과 벡터 풍경을 제거하고 베벨 처리된 입체 프레임, 금속/유리 재질, 연결된 화면, 힌지, 카메라 렌즈, 커버 화면과 자체 생성한 사막 WebP를 적용했다. UI는 기존 Astryx Slider/Button이다. 모형은 실측/공식 사양으로 주장하지 않는다.

최종 실행 결과:

- `npm run lint`: PASS.
- `npm run typecheck`: PASS.
- `npm test`: 16 files / 61 tests PASS (현재 공유 작업 트리 전체).
- `DUO_TEST_PORT=3379 npm run test:e2e`: 19 tests PASS, 57.0s. 3D 전용 4개 및 기존 탐색/언어/테마/반응형/axe 회귀 포함.
- `npm run build`: PASS. 기존 `src/lib/icons/storage.ts`의 동적 파일 접근 추적 경고 4개가 남는다.
- `npm run test:production`: 3 scenarios PASS. Vercel에서 `device-model` 노출 차단을 추가 검사했다. 기존 이미지 라우트 404 및 fixture/관리자 경계도 통과했다.
- `git diff --check`: PASS.

포인터/키보드 회전, 0–180° 접힘, 초기화, 실제 캔버스의 펼침/접힘 픽셀 차이, 모바일 터치 회전 및 해제, 360/768/1440px 넘침 없음, ko/en × light/dark 접근성을 검증했다. WebGL 컨텍스트 손실을 실제로 발생시켜 기존 이미지 표시와 3D 제어 비활성화를 확인했다. `test-results/device-ko-webgl.png`, `device-ko-folded.png`, `device-ko-back.png`, `device-mobile-webgl.png`를 시각 확인했다. 실제 iPhone/Safari 기기 검증은 하지 않았으며 Chromium 데스크톱/모바일 에뮬레이션이다.

첫 테스트에서 SSR style 문자열 비교와 JSON import 형식을 고쳤다. WebGL 전환 후 실제 픽셀 검사가 demand 렌더링 갱신 누락을 발견해 pose 변경 시 invalidate하도록 수정했다. 환경광을 조작마다 재계산하던 문제는 memo로 해결했다. 최종 테스트에서 관련 실패는 없다. Three.js의 `Clock` deprecated 경고는 현재 R3F 내부에서 발생하며 앱의 직접 사용은 없다. 강제 context-loss 테스트 종료에서는 `WEBGL_lose_context` 경고가 발생한다.

성능/실패 경계: 동적 클라이언트 번들, DPR 최대 2, demand 렌더링, 정지 후 프레임 중단, reduced motion 즉시 반영, 로딩/실패 시 이미지 대체. 외부 모델/HDR CDN 요청이 없고 생성 텍스처는 저장소에서 제공한다. 기존 개발 자산 게이트를 유지했으며 배포·외부 프로젝트 생성·데이터 변경은 수행하지 않았다. 기존 병행 작업은 보존했다.


## 2026-10-29 — 관리자 출처 수집 TanStack Query 도입

범위: `@tanstack/react-query` 5.105.0 고정, 출처 수집 화면 인스턴스별 QueryClient,
인증된 `GET /api/admin/collections`, 초기 서버 조회 및 활성 탭 15초 갱신, 액션 완료 후 캐시 무효화,
수동 재시도·일시 장애 시 마지막 결과 유지·401/403 시 목록 숨김과 자동 조회 중단.
공개 서버 조회, URL 필터, 단일 폼 상태는 기존 방식이다. Zustand는 공유 상태를 쓰는 실제 기능과
함께 도입하도록 보류했다. 기준은 [상태 관리](state-management.md)에 기록했다.

최종 실행 결과:

| 명령 | 결과 |
| --- | --- |
| `npm run lint` | PASS |
| `npm run typecheck` | PASS |
| `npm test` | PASS — 16 files, 61 tests (신규 Query/API 단위 검증 8건 포함) |
| `DUO_TEST_PORT=3364 npm run test:admin` | PASS — 39 tests, 임시 DB 생성·정리, 실제 앱 데이터 변경 없음 |
| `DUO_TEST_PORT=3365 npm run test:e2e` | PASS — 최신 공유 작업 폴더 기준 19 tests |
| `npm run build` | PASS — 새 관리자 API가 동적 라우트로 빌드됨 |
| 변경한 코드·테스트 대상 `prettier --check` / `git diff --check` | PASS |

새 관리자 브라우저 검증은 ko/en 각각에서 서버와 별개로 바뀐 수집 현황의 자동 반영,
일시정지/재개 직후 조회 반영, 503 조회 장애 시 마지막 데이터 유지와 수동 복구,
비회원 401, 렌더 이후 관리자 권한 회수 403, 비공개 목록·조작 숨김 및 이후 60초 동안
주기 요청 없음까지 확인했다. 전체 관리자 회귀에는 기존 수집→검토→승인,
로그아웃·권한 회수·액션 재호출 거부, 언어·테마·화면 폭·접근성 검증이 포함된다.

중간 실패 및 보정:

- SSR 조회 시각의 `Date.now()`가 React 클라이언트 순수성 규칙에 걸려 요청 시점 서버 값이라는
  근거를 해당 줄에 명시했다. 테스트 seed의 반환 타입은 실제 id/slug 계약에 맞춰 사용했다.
- 기존 검토 테스트가 선택창의 '보류' 값 또는 입력 문구를 저장 완료로 오인할 수 있었다.
  최신 테스트는 결과 문구와 서버 액션 응답을 기다린 뒤 DB 상태를 검사한다.
- 신규 테스트 ID가 기존 제보 ID와 겹친 문제를 수정하고, 실제 proxy가 덧붙이는 `max-age=0`을
  허용하면서 private/no-store를 검증했다. 오류 안내 선택자는 Next route announcer를 제외하도록
  main 영역으로 제한했다. 수정 후 신규 테스트 2건과 전체 관리자 39건이 통과했다.
- 첫 공개 E2E는 15 통과/3 실패였다. 동시 진행 중인 기기 미리보기가 CSS에서 WebGL 구현으로
  변경된 시점의 구 테스트와 메시지 누락이 관측됐다. 그 작업의 갱신된 파일로 다시 실행하여
  19건 모두 통과했다. 이 작업에서 기기 미리보기 코드는 수정하지 않았다.

기존 작업 폴더의 변경 사항을 유지했다. DB 스키마·실제 출처·공개 승인·외부 프로젝트·배포는
이 작업에서 변경하지 않았다. Node type-stripping/색상 환경 및 Three.js Clock 관련 경고는
검증 과정에 표시됐으며 최종 명령의 실패는 아니었다.

## 2026-10-29 — 공식 듀오 배지 확인 앱 공개 기준

- 사용자가 App Store 공식 듀오 지원 배지 확인 앱의 즉시 공개를 승인했다. PRD와 006 명세·작업 목록에 앱별 추가 승인·실기기 평가를 요구하지 않는 기준을 기록했다. 기존 공개 검증·출처 기록·이력 보존은 유지한다.
- Apple Developer의 `https://developer.apple.com/news/?id=kkphp5qo`를 읽어 듀오 스크린샷 제출과 최적화 배지 표시의 관계를 확인했다. 특정 앱에 대한 배지 확인 근거로 사용하지 않았다.
- KR VLLO (`952050883`)와 Timepage (`989178902`) 웹 페이지를 조회했다. VLLO는 실제 브라우저에서도 업데이트 설명의 듀오 UI 최적화 문구와 버전 15.1.0을 확인했지만 공식 듀오 배지 자체를 관찰하지 못했다. 웹 검색으로 읽은 버전과 실제 브라우저의 버전이 달라 검색 결과를 최신 관측으로 간주하지 않았다. 배지 미관측을 배지 부재·미지원으로 판정하지 않았다.
- 터미널의 공식 페이지 요청은 DNS 해석 실패였고, 웹 도구와 브라우저로 읽기 전용 확인을 진행했다. 원본 HTML 수집에 성공했다고 기록하지 않는다.
- 이번 작업에서 앱별 배지 확인 완료·DB 공개 처리·운영 배포는 0건이다. 전체 128개를 배지 조사 완료로 간주하지 않는다. 실제 배지 관측 자료 또는 확인 가능한 수집 경로 확보가 남아 있다.
- 문서만 변경했다. 코드·스키마·DB는 수정하지 않았으며 lint/typecheck/unit/E2E/build는 이번 문서 변경에서 실행하지 않았다. 기존 작업의 검증 결과와 별도로 기록한다.

## 001 — Fold screen blur transition (2026-10-29, Asia/Seoul)

접기·펼치기·각도 변경 시 실제 힌지 속도에 따라 내부/커버 화면만 흐려지고 정지 후 선명해지는 전환을 추가했다. 기존 MeshBasicMaterial의 텍스처 샘플만 9-tap Gaussian 및 mip 사전 필터로 확장해 프레임/힌지/유리 반사는 선명하게 유지한다. shared uniform으로 파노라마 이음새와 sRGB 변환을 보존한다. 최초 표시·단순 회전·reduced motion에는 블러가 없고, 블러가 0에 도달하면 demand 렌더링도 정지한다. 새로운 패키지나 자산은 없다.

- `npm run lint`, `npm run typecheck`: PASS. 초기 lint에서 프레임별 uniform 변경이 React memo 불변성 규칙과 충돌해 RefObject로 관리하도록 수정했다.
- `npm test`: 16 files / 61 tests PASS.
- `DUO_TEST_PORT=3379 npm run test:e2e`: 20 tests PASS, 40.9s.
- 새 브라우저 검증은 실제 WebGL `uniform1f` 업로드를 관찰한다. 접기/펼치기 각각 blur > 4, 정지 후 정확히 0, 첫 표시·회전만 조작·reduced motion은 0을 확인했다. 셰이더/브라우저 오류는 없었다.
- `npm run build`: PASS. 기존 icons/storage.ts의 파일 추적 경고 4개는 그대로다. R3F의 THREE.Clock deprecation 경고도 기존과 같다.
- `git diff --check`: PASS.
- `test-results/device-blur-peak.png`에서 흐려진 화면과 선명한 금속 테두리를 직접 확인했다. 캡처용 브라우저에서만 렌더 루프를 중지해 중간 프레임을 촬영했다. 최초 캡처 시도는 프레임 정지와 대기 코드의 충돌로 timeout이 발생했으며, 캡처 코드를 수정한 재실행은 성공했다. 제품 런타임에는 캡처용 제어 코드가 없다.

원하는 모션을 참고한 콘셉트 효과이며 실제 제품 애니메이션 일치 검증은 아니다. 기존 로컬 자산 게이트·배포 범위는 유지했다.

## 001 — 공개 문구 정리 (2026-10-29, Asia/Seoul)

홈·지원 안내·푸터의 ko/en 문구를 수정했다. 반복 소개·서비스명·추상적인 슬로건을 제거하고,
지원 안내에는 기존 네 상태의 정의를 의미 있는 dl/dt/dd 목록으로 제공한다. 공식 듀오 배지,
정보 부족과 미지원 구분, 이전 근거 보존, 한국 스토어 기준은 유지한다. PRD·001 명세·계획과
T047–T048을 함께 갱신했다. 기존 공유 작업 폴더의 변경은 보존했다.

- `npm run lint`, `npm run typecheck`: PASS.
- `npm test`: PASS — 16 files / 61 tests.
- `DUO_TEST_PORT=3387 npm run test:e2e`: PASS — 20 tests, 51.9s. 첫 시도는 sandbox의
  loopback 포트 listen EPERM으로 서버 시작 전에 실패했으며, 실행 권한 확장 후 전체 통과했다.
- `npm run build`: PASS. 기존 `src/lib/icons/storage.ts`의 동적 파일 추적 경고 4개가 남는다.
- 수정한 코드·메시지·기존 테스트의 `prettier --check`, `git diff --check`: PASS.
- 기존 E2E에서 ko/en·라이트/다크·360/768/1440px·키보드·axe·URL·언어 전환을 검증했다.
  생성된 한국어 라이트/영어 다크 홈 캡처를 확인했다. 연결된 브라우저의 실제 로컬
  `/ko/methodology`, `/en/methodology`에서도 내용·푸터·언어 전환·360px 줄바꿈을 확인했다.
  두 모바일 페이지 모두 content width 345px / viewport 360px로 가로 넘침이 없었다.
- Playwright CLI 보조 도구는 npm registry DNS 실패로 시작하지 못해 연결된 브라우저로 화면을
  확인했다. 저장소에 설치된 Playwright를 사용하는 위 E2E 실행은 별도로 통과했다.
- 브라우저/E2E에서 React의 클라이언트 script 태그 경고와 Three.js Clock deprecation 경고가
  관측됐다. 이번 문구 수정에서 해당 스크립트·3D 구현을 변경하거나 경고를 해결하지 않았다.

실제 앱의 지원 상태·확인일·DB·외부 프로젝트·운영 배포는 변경하지 않았다.

## 2026-10-29 — Vercel 실제 앱 연결·배포

사용자의 “버셀 연결까지해줘” 요청으로 기존 `is-duo-ready` 프로젝트에 실제 Next.js 앱을 배포했다.
운영 주소는 https://is-duo-ready.vercel.app 이다. 초기 준비 페이지와 달리 실제 DB 기반 공개
목록·다국어·관리자 인증 경계가 실행된다. 공개 승인 앱은 0개이며 콘텐츠 공개는 수행하지 않았다.

- Vercel 연결 플러그인은 프로젝트 404/빈 목록을 반환했다. 기존 인증된 CLI 59.25.4에서 정확한
  팀·프로젝트 ID를 확인하여 같은 프로젝트로 진행했다. 별도 프로젝트나 Preview DB는 만들지 않았다.
- GitHub `yono92/is-duo-ready`, production branch `main` 연결을 API로 확인했다. Git 연결 명령은
  이미 연결되었다고 응답했으며 이후 실제 프로젝트의 link를 확인했다. 이 배포는 Git push가 아니라
  `075d931` 기반의 미커밋 작업을 포함한 고정 파일 스냅샷이다. 동시 진행 중인 다른 채팅의 후속
  소스 변경을 자동으로 포함하지 않았다. 스냅샷 SHA-256은 docs/release.md에 있다.
- 배포 파일 목록에서 `.env*`, `.data`, `.git`, 로컬 도구·개발 전용 이미지를 제외한 것을 확인했다.
  첫 배포 `dpl_CCbg2kDGfoYdY1GXdbmuZmv6uHj5`는 제외된 tests를 참조하는
  `scripts/verify-db-production.ts` 때문에 타입 검사에서 실패했다. `.vercelignore`에 해당 테스트
  전용 스크립트를 추가하여 수정했다. 타입 검사 자체를 끄거나 오류를 무시하지 않았다.
- 수정 배포 `dpl_ub94R3y1S5CHNp5eizDDzW3VZPgs`가 READY가 되었고 운영 기능을 확인했다.
  검증 도중 프로젝트의 운영 도메인이 `duo-ready-three.vercel.app`에서
  `is-duo-ready.vercel.app`으로 변경된 것을 관측했다. 기존 주소가 404가 되어 새 프로젝트 도메인을
  다시 조회·확인했다. 이 작업에서 도메인을 삭제하거나 새로 등록하지 않았다.
- `NEXT_PUBLIC_SITE_URL`을 새 HTTPS origin에 맞춰 Vercel Production과 기존 비공개 hosted 설정의
  해당 필드만 갱신했다. 최종 배포 `dpl_Gi9VYsGCQsPjVJH59vByf7Zkiq4J`
  (https://is-duo-ready-bcfvrjqv8-yonos-projects-8566d4cb.vercel.app)은 READY이며
  새 canonical을 확인한 뒤 promote했다. 원격 빌드의 build output 완료 시각은 약 34초였고
  캐시는 직전 성공 배포에서 재사용했다. Node 22 / Next.js 16.4.3 / Turbopack이다.

검증:

- `npm run lint`, `npm run typecheck`, `npm test`: PASS; 16개 파일, 61개 단위 테스트.
- `npm run build`: PASS; 원격 Production 환경 계약 검사·빌드도 PASS.
- `DUO_TEST_PORT=3377 npm run test:e2e`: 최종 20/20 PASS (54.7초).
  최초 실행은 19/20으로 언어 메뉴 키보드 테스트가 실패했다. 동시 갱신된 테스트로 분리 실행하여
  통과했으며 이후 전체 실행에서 로컬 3D 컨트롤의 로딩 전환과 겹친 영어 라이트 대비 실패가 나왔다.
  접근성 검사 전에 `data-status`가 ready/unavailable인지 기다리도록 보완한 뒤 전체 통과했다.
  접근성 규칙을 제외하거나 통과 기준을 낮추지 않았다.
- `npm run test:production`: fixture 기본 차단, 명시적 로컬 QA 허용, Vercel override 차단 3/3 PASS.
- 첫 성공 배포에서 HTTP ko/en 200 및 실제 렌더링 텍스트의 공개 앱 0개를 확인했다. 데이터 조회
  오류를 빈 목록으로 오인하지 않도록 HTML script의 메시지 사전과 실제 표시 텍스트를 분리해 읽었다.
- 비로그인 관리자 페이지는 스트리밍 로그인 redirect를 반환하고 비공개 편집 링크를 노출하지 않았다.
  `/api/admin/collections`는 401/authRequired, 개발 기기 렌더 경로는 404였다.
  robots는 전체 Disallow, sitemap은 비어 있으며 fixture 항목은 없었다.
- 실제 브라우저에서 운영 도메인의 한국어 홈과 영어 전환, KR 스토어 유지, 공개 앱 0개를 확인했다.
  인증 우회 없이 일반 HTTP 접속도 200이었다. 최종 배포에서 canonical이 새 운영 origin을 가리키고
  fixture가 없는 것을 확인했다. Vercel 보호 배포의 CLI 확인은 공식 `vercel curl`을 사용했으며
  생성된 보호 우회 자격값을 출력하거나 공개 자료에 넣지 않았다.
- 직전 성공 배포의 오류 수준 로그 조회는 결과 없음이었다. 이는 장기 모니터링이나 장애 부재를
  보장하지 않는다. 별도 알림·로그 drain을 구성하지 않았다.
- 기존 Turbopack 동적 파일 추적 경고 4개와 로컬 브라우저의 Three.js Clock·React script 경고가
  남아 있다. 빌드/테스트는 통과했으며 경고를 해결했다고 보고하지 않는다.

남은 범위: 상시 운영 관리자 설정, 로그인 후 실제 hosted 브라우저 흐름, 앱별 공식 배지 관측과
콘텐츠 공개, 운영 수집 스케줄러. DB·지원 상태·사람의 검토일은 변경하지 않았다. 검증된 스냅샷 이후의
로컬 문구/3D 변경은 별도 배포가 필요하다. 미커밋 상태를 보존했으며 이번 작업은 Git commit/push를 하지 않았다.

## 2026-10-29 — 기기 가장자리 직접 조작

사용자 요청에 따라 별도 접기·펼치기 버튼과 각도 슬라이더를 제거하고, 3D 기기의 양쪽 가장자리를
잡아 안쪽/바깥쪽으로 끌어 접힘을 조절하도록 변경했다. 초기화는 독립 버튼으로 유지한다.
화면 내부 드래그는 회전하며 수직 회전 부호를 바로잡았다. 기존 접힘 속도 기반 화면 블러를 유지한다.

- 가장자리 손잡이는 매 프레임 실제 기기 위치를 투영하여 따라간다. 완전히 접힌 상태에서도
  다시 잡을 수 있도록 두 손잡이 간격을 확보한다. 뒷면에서도 화면상 바깥 방향을 기준으로 동작한다.
- 키보드로 손잡이 각도를 조절하고 Home/End로 접기/펼치기가 가능하다. 화면 회전과 손잡이 조작은
  서로 간섭하지 않으며, 초기화 시 진행 중인 포인터 조작도 취소한다. ko/en 접근성 이름을 제공한다.
- `npm run lint`, `npm run typecheck`: PASS.
- `npm test`: PASS — 16 files / 61 tests.
- `DUO_TEST_PORT=3381 npm run test:e2e`: 최종 PASS — 21 tests, 48.2s.
  첫 실행에서 뷰포트 변경 직후 손잡이 위치 갱신 전 가로 넘침을 발견하여 stage의 overflow를
  clip으로 제한했다. 다음 실행에서 리셋 직후 이동 중인 손잡이의 이전 좌표를 읽는 테스트 문제가
  발생하여 Playwright의 hover 안정화 이후 좌표를 읽도록 수정했다. 최종 전체 실행이 통과했다.
- E2E에서 양쪽 가장자리 드래그, 완전히 접힌 뒤 다시 펼치기, 뒷면 조작, 영역 밖 포인터 해제,
  수직 회전 방향, ko/en·키보드·axe·반응형·WebGL 실패 대체 화면을 검증했다.
  Chromium CDP 터치 입력으로 모바일 회전과 접힘도 확인했다. 실제 iOS 기기 검증은 수행하지 않았다.
- 실제 GPU uniform으로 접힘 중 블러와 정지 후 0 복귀, 회전 단독 및 reduced motion에서 블러 0을
  확인했다. 로컬 3000 브라우저의 펼침/접힘 캡처에서도 손잡이 위치와 초기화 배치를 확인했다.
- `npm run build`: PASS. 기존 `src/lib/icons/storage.ts`의 동적 파일 추적 경고 4개와
  브라우저의 Three.js Clock deprecation·React script 경고는 남아 있다.
- 수정 파일의 Prettier 검사 및 `git diff --check`: PASS.

이번 변경은 로컬 구현과 검증이다. 별도 배포·Git commit/push는 수행하지 않았다.

## 2026-10-29 — 기기 손잡이 장식 제거

사용자 요청으로 양옆 GripVertical 아이콘과 pill 배경을 제거했다. 기존 44×64px 투명 드래그 영역,
가장자리 투영·포인터 캡처·키보드·초점 윤곽·초기화·블러는 유지한다. ko/en 안내도 가장자리를
잡도록 수정했다. 연결된 로컬 3000 화면에서 장식 없이 기기만 표시되는 것을 확인했다.

- `npm run lint`, `npm run typecheck`: PASS.
- `npm test`: PASS — 16 files / 61 tests.
- `npm run build`: PASS. 기존 storage.ts 동적 파일 추적 경고 4개는 유지된다.
- `DUO_TEST_PORT=3381 npm run test:e2e`: 첫 실행 16 PASS / 5 FAIL, 두 번째 19 PASS / 2 FAIL.
  실행 중 다른 작업에서 메시지 사전과 테스트가 갱신되어 worker에 남은 이전 문구와 실제 화면이
  불일치했다. 두 번째 실행의 실패는 영어 가장자리 이름 변경으로 인한 locator 불일치였다.
- `DUO_TEST_PORT=3381 npm run test:e2e -- --last-failed`: 남은 2개 PASS (8.8s).
  전체 실행에서 통과한 19개와 재실행한 2개를 합쳐 모든 시나리오를 확인했다. 단일 전체 실행의
  21/21 통과로 기록하지 않는다. 조작·터치·블러·키보드·접근성 테스트 조건은 완화하지 않았다.
- 수정한 컴포넌트·CSS·메시지의 Prettier 검사와 `git diff --check`: PASS.
- 브라우저의 기존 Three.js Clock deprecation·React script 경고는 유지된다.

별도 배포나 Git commit/push는 수행하지 않았다.

## 001 — 전 화면 문구 검토 (2026-10-29, Asia/Seoul)

공개·관리자 화면의 18개 namespace, ko/en 각 420개(총 840개) 메시지를 실제 사용 화면과
처리 코드에 대조했다. 기존 문구 한국어 247개·영어 234개를 수정하고 언어별 미사용·중복 키
15개를 삭제했다. 가져오기 완료 안내와 제보 주소 예시 키를 언어별 2개 추가하여 최종 407개씩이다.
가상 앱 30개의 양 언어 설명 60개도 수정했다. 전체 범위·수정 수·유지 기준은
[문구 검토 내역](copy-review.md)에 기록했다.

기능 번호가 남은 미사용 Info 화면, 상세의 반복 소개, 수집 화면의 주간 운영 지시를 제거했다.
가져오기 완료 후 시작하라는 안내를 수정하고, 수집 성공만으로 변경 발견을 단정하지 않게 했다.
공통 페이지 오류와 목록 이용 불가를 구분하고 제보·입력·인증·수집 오류를 실제 조건에 맞췄다.
직접 작성된 주소 예시를 messages로 옮겼으며, 공식 분류명·출처 인용·실제 지원 데이터는 보존했다.

검증 결과:

- `npm run lint`: PASS.
- `npm run typecheck`: PASS. 마지막 날짜/건수 구분자 수정 후 재실행도 PASS.
- `npm test`: PASS — 16 files / 61 tests.
- `DUO_TEST_PORT=3391 npm run test:e2e`: PASS — 21 tests, 1.1분. 공유 작업 폴더의 최신 기기 테스트 포함.
- `DUO_TEST_PORT=3392 npm run test:admin`: PASS — 39 tests, 3.3분. 임시 로컬 DB 생성·정리,
  관리자 편집/공개/보관, 가져오기/재시도/중지, 수집/검토/제보, 접근성·양 언어·테마·화면 폭 검증.
- 기존 가져오기 흐름 3곳에 완료 안내 표시·대기 안내 숨김 검증을 추가했다.
- 시각 확인에서 가져오기 날짜와 건수가 붙어 보이는 부분을 발견해 구분자를 추가했다.
  해당 모바일 가져오기 및 접근성 2건을 다시 실행하여 PASS(14.2초), 새 캡처에서 구분도 확인했다.
- `npm run build`: FAIL — Turbopack CSS 처리 중 내부 포트 생성이 `Operation not permitted`로
  막혔다. 권한 확장 후 동일 명령도 실패했다. 코드 컴파일 실패나 통과로 바꿔 기록하지 않는다.
- 설치된 Next.js CLI 문서의 `--webpack` 옵션으로 `npm run build -- --webpack`: PASS.
  마지막 표시 수정이 포함된 최종 소스에서도 재실행 PASS. 기본 빌드 실패와 별도 결과다.
- 수정 파일 `prettier --check`, `git diff --check`: PASS. 두 메시지 사전 키 일치, 빈 문구 없음,
  기존 ICU 변수 보존도 확인했다.

관리자 앱 편집 및 360px 가져오기 캡처를 직접 검토했다. 실제 로컬 제보 화면도 ko/en에서
언어 전환·라벨·문구를 확인했으며 360px에서 content width 345px로 가로 넘침이 없었다.
제보 폼을 실제 데이터로 제출하지 않았다. 기존 E2E는 ko/en·라이트/다크·360/768/1440px,
키보드·URL·번역 fallback·한국 스토어 기준 및 axe 검사를 포함한다.
브라우저 로그에는 React 클라이언트 script 태그와 Three.js Clock 경고, 테스트 런타임의
Node type stripping/색상 환경 경고가 남으며 이 작업에서 해당 구현을 변경하지 않았다.

실제 앱 DB·출처·검토일·권한·공개 상태·외부 프로젝트·배포는 변경하지 않았다. 동시 진행 중인
기기 조작 변경을 보존하고, 문구와 관련한 변경만 별도 검토했다.

## 2026-10-29 — 커밋·푸시 전 통합 확인

사용자가 현재 작업의 커밋·푸시를 요청했다. Astryx 화면·문구·3D 조작·관리자 조회 및 현재
카테고리 확장 변경을 대상으로 자격증명 패턴과 Git 제외 경계를 확인했다. 로컬 환경 파일,
DB·아이콘 데이터, 개발용 원본 PNG는 Git에서 제외한다. 독립 생성한 WebP 배경은 자산 기록에 따라 포함한다.

- `npm run lint`, `npm run typecheck`, `npm test`: 최종 PASS — 16 files / 61 tests.
- `npm run test:db`: PASS — 임시 로컬 DB에서 마이그레이션 006 포함 적용·재적용 및 15개 통합 검사.
- `DUO_TEST_PORT=3381 npm run test:e2e`: 18 PASS / 3 FAIL. 반응형 검사 중 WebGL 지연 로드가
  기존 5초 대기보다 오래 걸려 loading 상태에서 실패했다. 기기 조작 검사와 같은 30초 준비 대기,
  60초 시나리오 제한으로 맞췄다. 접근성·레이아웃·기기 준비 조건은 유지한다.
- `DUO_TEST_PORT=3381 npm run test:e2e -- --last-failed`: 남은 3개 PASS (10.2s).
  앞선 18개와 재실행 3개를 합친 결과이며, 단일 전체 실행 21/21로 기록하지 않는다.
- Git에서 제외된 선택적 로컬 PNG가 없는 새 체크아웃에서는 제품 게이트에 따라 3D가 렌더링되지
  않으므로, 해당 로컬 기기 조작 테스트를 명시적으로 skip하도록 했다. 로컬 PNG가 있는 이번 실행은
  여섯 기기 시나리오를 실제 실행해 통과했다. 운영 배포 차단 검사는 별도로 유지한다.
- `npm run build`: 기본 및 권한 확장 재시도 모두 Turbopack 내부 포트 생성의 EPERM으로 실패.
  `npm run build -- --webpack`: PASS. 기본 빌드 성공으로 보고하지 않는다.
- `npm run test:production`: 최종 3개 시나리오 PASS. 최초 시작 실패 후 준비된 빌드로 다시 실행했고,
  문구 검토 전 고정 문자열에 의존하던 두 기대값은 현재 메시지 키로 갱신했다. fixture 기본 차단,
  로컬 QA 허용, Vercel override·3D·PNG 차단, 관리자·상세·사이트맵 경계는 유지한다.
- 변경한 테스트·운영 검사 스크립트 Prettier, `git diff --check`: PASS.

이 확인에서 운영 DB나 공개 상태를 변경하거나 별도 배포 명령을 실행하지 않았다.

## 2026-10-29 — initial complete-directory publication

Latest owner instruction supersedes the badge-only initial gate: publish the 22 stored official support-wording entries and expose the remaining 106 with the qualified label `미지원 · 근거 미확인` / `Unsupported · unverified`. Internal `unknown` remains distinct from officially evidenced `unsupported`. Update dates describe publication, not device testing or an invented human review.

- Migration 006 extends categories using stored KR Lookup primary genres; no grants/RLS changes. Created with Supabase CLI then moved to the repository's numbered migration runner convention. Local migration + 15 DB integration checks passed. Hosted migration applied through the connector (the hosted runtime URL is a transaction pool; setup correctly refused session advisory-lock migrations on port 6543). The repository checksum history was recorded in the same migration transaction.
- `publish-initial-directory.ts` verifies the exact original 128 IDs, 22 unchanged official quotes and draft state; creates a private backup on apply; fills 65 missing categories and 106 bilingual summaries/reasons; calls the existing authenticated-role `publish_app` function. The random batch actor is explicitly an automation operation, not a human/Auth identity. Its allow-list row is removed before commit; no persistent admin credentials are created.
- Production dry-run completed and rolled back: anonymous results supported=22, unknown=106. Post-rollback DB confirmed public entries=0, drafts=128, evidence=22, admins=0.
- `npm run lint`, `npm run typecheck`, `npm test` (61/61), `npm run test:db` (15/15), `DUO_TEST_PORT=3395 npm run test:e2e` (21/21) passed. Two local `npm run build` attempts hit a Turbopack PostCSS process/port EPERM; `npm run build -- --webpack` passed. Remote default Turbopack build is separately checked at deployment.
- Supabase security advisor: no new warning/error; existing INFO for deliberately private RLS-enabled `app_private.submission_limits` with no direct-access policy remains ([reference](https://supabase.com/docs/guides/database/database-linter?lint=0008_rls_enabled_no_policy)).

- Final apply succeeded: published128, supported22, unknown106, categories missing0, evidence remains22, admin allow-list remains0, audit/history128 each. `release:check` passed with all missing counters0 and all128 icon files valid.
- Vercel default Turbopack build and promotion succeeded: `dpl_3tofw434PXJHr5pQxXc8aFMMqafQ`. Fixed snapshot digest `b0fc24cd34b4e762f31cf251a8cccbfa7848c4fb46bfcfc0f74819c1a3b1898b` (231 files). Existing dynamic filesystem tracing warnings remain nonfatal.
- Live browser confirmed128 apps and status filter106. Nine live HTTP assertions passed: supported22, unknown106, en128, social-networking5, VLLO official quote/detail, KakaoTalk qualified unknown/detail, real icon200 image/jpeg, anonymous admin API401, development-only image404. Local fixture browser suite remains distinct from these actual production content checks.


## 2026-10-29 — 공유 미리보기·SEO 설정

사용자는 공개 링크 미리보기와 SEO 관리를 요청하고 코드 한 파일 관리 방식을 선택했다.
`src/messages/seo.ts`에 양 언어 제목·설명·공유 이미지 문구·소유권 확인 설정을 모았다.
공개 페이지별 OG/Twitter/canonical/hreflang, 앱 설명 원문 fallback, 홈 WebSite JSON-LD,
사이트맵의 언어 대체 URL, 운영 소셜 봇 robots 예외와 최초 HTML head 메타데이터를 연결했다.
검색 색인 opt-in, fixture/Preview 차단, 관리자 인증·noindex 경계는 유지했다.

- 실제 공개 `/ko` HTML 읽기: 기존 description/canonical/hreflang 및 noindex 확인.
  OG/Twitter 이미지 태그가 없음을 확인했다. web 도구 접근은 실패했고 공개 curl 읽기로 확인했다.
- `npm run lint`: 최종 PASS.
- `npm run typecheck`: 최종 PASS. 첫 Webpack 시도에서 새 robots 테스트의 override 타입 오류를
  발견하여 수정했고 최종 build의 TypeScript 검사도 PASS.
- `npm test`: 최종 16 files / 78 tests PASS (SEO 단위 18건 포함).
- `npm run test:e2e`: 최초 26 PASS / 2 FAIL. 디자인 수정 중 이미지 버전을 1→2로 바꿨으나
  이미 실행 중인 두 메타데이터 테스트가 이전 URL을 기대했다. 기대값을 설정에서 읽도록 수정 후
  해당 두 건 PASS. 최종 이미지·잘못된 언어 404 수정까지 포함해 SEO 7건 + 기존 404 1건,
  합계 8건을 다시 실행하여 모두 PASS(4.4s). 최초 실행과 재실행을 합친 결과이며 단일 28/28
  전체 실행으로 기록하지 않는다. 기존 ko/en·라이트/다크·반응형·접근성·기기·URL 흐름은 최초 실행 통과.
- `npm run build`: 기본 및 권한 확장 재시도 FAIL. 기존 CSS를 처리하는 Turbopack 내부 포트
  생성이 EPERM으로 차단됐다. `npm run build -- --webpack`: 최종 PASS.
- 완성된 production build를 로컬 127.0.0.1:3369에서 실행해 ko/en 초기 HTML head와 PNG 응답을
  확인했다. PNG는 각각 42,727 / 47,465 bytes, 실제 디코딩 1200×630. 잘못된 페이지/이미지 locale은
  404. 테스트 서버는 확인 후 종료했다. 기본 샌드박스의 listen EPERM 때문에 로컬 서버는 권한 확장 실행했다.
- production route NFT trace에 Regular/ExtraBold 두 폰트 파일이 포함됨을 확인했다.
  이미지는 외부 요청/DB 없이 렌더링하며 로컬 OFL 원본 출처·해시는 docs/assets.md에 기록했다.
- 최초 단순 카드에 대한 사용자 피드백을 반영해 큰 굵은 두 줄 제목·확대 브랜드 심볼·하단 정보 구성으로
  재작업했다. 최종 ko/en 이미지를 직접 시각 검토했고 잘림이나 한글 누락이 없었다.
  실제 production 결과는 `test-results/seo/{ko,en}-production.png`에 보관했다(Git 제외).
- 변경 소스 Prettier와 `git diff --check`: PASS. React 검토에서 서버 컴포넌트 유지,
  기존 DB 조회 cache 재사용, 정적 폰트 병렬 읽기, JSON-LD의 `<` 이스케이프를 확인했다.

기존 Three.js Clock 및 React 클라이언트 script 경고가 브라우저 로그에 남았다.
운영 환경 변수·DB·검색 소유권 계정·배포는 변경하지 않았다. 따라서 실제 공유 URL은 아직 이전 배포이며
이번 변경은 재배포해야 반영된다. PUBLIC_INDEXING=false도 유지되므로 검색 공개는 별도 설정이다.
관리 방법과 배포 후 확인 항목은 docs/seo.md에 기록했다. 작업 시작 전에 존재하던 문서 변경은 보존했다.

## 2026-10-30 — 자체 제작 3D 운영 공개

사용자 후속 지시에 따라 홈의 `deviceAsset` 게이트를 제거했다. 직접 작성한 Three.js 모형과 자체 생성
WebP 배경을 로컬 PNG 유무와 독립적으로 표시한다. 로딩·WebGL 실패·컨텍스트 손실에는 자체 SVG
도식을 사용한다. 권리 미확인 PNG는 런타임에서 참조하지 않으며 기존 Vercel 404 및 배포 제외를
유지한다. 설치된 Next.js 문서의 Image preload/SVG 및 client-only lazy loading을 확인했다.

- 저장소 `npm run lint`, `npm run typecheck`: PASS. 단위 검사 첫 실행은 동시 진행 중인 별도 인기 앱
  작업의 ko/en 키 불일치로 1 FAIL/80 PASS였다. 해당 작업에서 양 언어 키가 완성된 후 `npm test`
  재실행은 17 files/81 tests PASS였다. 이번 3D 작업에서는 메시지 파일을 변경하지 않았다.
- 배포 고정 소스(HEAD `9e39214` + 이번 수정, 선택적 PNG 및 별도 작업 제외)의 lint/typecheck/unit:
  PASS, 16 files/78 tests. 소스는 `/private/tmp/duoready-3d-release-20261030`에 준비했다.
- `DUO_TEST_PORT=3386 npm run test:e2e`: 28/28 PASS (1.1m). 양 언어 회전·가장자리 접힘·초기화,
  터치, 테마/반응형/axe, 화면 블러/reduced motion 및 컨텍스트 손실 후 SVG 정상 로딩·PNG 요청 없음
  검증을 포함한다. 선택적 PNG에 의존하던 skip을 제거했다.
- `npm run build`: 기존 Turbopack 내부 포트 생성 EPERM으로 FAIL. 고정 소스의
  `npm run build -- --webpack`: PASS. 원격 기본 빌드 결과는 아래 운영 결과에 별도 기록한다.
- 고정 소스의 `npm run test:production`: 3 scenarios PASS. Vercel에서도 3D SSR·SVG/WebP 200,
  PNG 404, fixture/관리자/상세/사이트맵 차단 경계를 확인했다.
- 기존 Three.js Clock deprecation 및 React 클라이언트 script 경고가 브라우저 로그에 남아 있다.
- 실제 로그: `/tmp/duoready-3d-{unit,snapshot-unit,e2e,build,webpack-build,production,deploy}.log`.

Vercel 기존 팀/프로젝트 `yonos-projects-8566d4cb/is-duo-ready`와 연결 ID를 확인했다. 배포 입력은
237개이며 환경 파일·개발 PNG·테스트·별도 인기 앱 수집 작업을 제외한다. 파일 경로/크기/SHA manifest의
SHA-256은 `dba59929a4a5abb40380b8084840f465d0ea9790f343ca96db7b80fb815397ed`다.
운영 빌드는 `--prod --skip-domain`으로 준비했으며 신규 프로젝트·DB 변경은 없다.

운영 결과: `dpl_DGNx1wrhHQ9agbhNdrsJ7TRoFP1E`가 READY가 됐다. Vercel의 기본 Turbopack 빌드는
PASS이며, `vercel curl`로 ko/en 200 및 3D SSR, SVG 200/image/svg+xml, WebP 200/image/webp,
기존 PNG 404를 확인한 뒤 같은 빌드를 기존 `https://is-duo-ready.vercel.app`에 promote했다.
고유 배포 URL은 `https://is-duo-ready-5ujco1xz6-yonos-projects-8566d4cb.vercel.app`이다.
고유 URL은 Vercel 인증으로 보호되어 있어 인증 CLI로 응답을 확인하고 실제 브라우저 조작은 공개
운영 도메인에서 수행했다. Deployment Protection 설정은 변경하지 않았다.

공개 ko/en 브라우저에서 실제 WebGL canvas와 `data-status=ready`를 확인했다. 한국어 화면에서
방향키 회전(yaw -16 → -1), 가장자리 Home 접힘(angle 0), 초기화 및 영어 가장자리 End 펼침(angle 180),
초기화를 직접 확인했다. 앱 목록 128개와 기존 운영 내용이 표시됐다. 해당 서비스 origin의 브라우저
오류는 관측하지 않았으며, 앞서 방문한 Vercel 로그인 페이지의 FedCM 오류만 탭 로그에 남아 있었다.
컨텍스트 손실 및 SVG fallback은 앞서 로컬 E2E에서 실제 WebGL 컨텍스트를 잃게 하여 검증했다.
첫 배포 때 Git commit/push를 하지 않았다. 사용자 후속 지시로 이번 3D 변경만 커밋·푸시하여
main과 동기화한다. 배포는 위 고정 소스이며 저장소의 동시 진행 작업은 보존했다.

최종 inspect: production / READY, 원격 build 41s. 해당 배포의 `vercel logs --level error --since 10m
--limit 20 --json`은 정상 종료했고 반환된 오류 행은 0개였다. 로그 범위 밖의 전체 운영 무오류를
보증하는 결과는 아니다. `git diff --check`도 통과했다.

## 인기 차트 앱 우선 DB 등록 — 2026-10-30

사용자 정정에 따라 정렬 UI보다 실제 인기 앱 수록을 우선했다. `collect-popular-apps.ts`는
공식 KR 무료·유료 차트 각 100개와 KR Lookup을 수집·재개하고 CSV를 만든다. 이 명령의
DB 쓰기는 0건이다. `import-popular-apps.ts`는 명시적 대상·프로젝트·완료 자료·검토한
원문 발췌를 검증하고 기존 역할/RLS/가져오기·편집·공개 함수를 재사용한다. 기존 앱은
갱신하지 않고 발견 기록만 추가하며, 분류 없는 앱은 원본 장르를 가진 초안으로 남긴다.
임시 CLI 실행 신원은 실제 사람의 검토자로 표현하지 않고 같은 트랜잭션에서 제거한다.

실제 결과: Lookup 200/200 성공, 차트 기존 13개·누락 187개. dry-run은 rollback했고,
apply는 신규 supported 9개·unknown 178개를 저장했다. 전체 DB 315개, 공개 310개
(supported 31·unknown 279), 의료 초안 5개, 저장 아이콘 315개다. 차트 앱과 지원 상태는
200/200 DB에 있으며 공개 차트 앱은 195개다. 기존 공개 128개의 스냅샷 해시가 같았다.
동일 자료로 apply를 다시 실행해 신규 생성 0개와 콘텐츠 16개 테이블 해시 변경 0개를
확인했다. 익명 역할에서 의료 초안 아이콘 조회는 0개였다. 상세 출처·검토 범위·초안 목록은
`docs/popular-data.md`, 실제 메타데이터/발췌는 Git 제외 `docs/data/popular-app-import-2026-10-30*`에 있다.

실제 운영 HTTP 검사: 한국어 네이버플러스 검색 200/앱 카드, Chromagraph Camera 상세
200/지원 원문/관찰 버전 1.1.3, 해당 아이콘 200/image/jpeg/56,267 bytes, 영어 Google Gemini
검색 200/미확인 설명을 확인했다. 최신 릴리스 노트 검토는 전체 배지·과거 개발사 공지·실기기
조사를 완료했다는 뜻이 아니다. 기존 판정·검토일과 근거를 수집 시각으로 바꾸지 않았다.

회귀 검사:

- `npm run lint`: 통과. 마지막 배치 변경 후 대상 ESLint/`tsc --noEmit`과 diff 공백 검사도 통과.
- `npm run typecheck`: 통과.
- `npm test`: 17개 파일, 81개 테스트 통과. 새 차트 테스트 3개는 국가/종류 혼합,
  중복·불일치 ID·잘못된 시각 거부와 순위/지원 상태 분리를 검증한다. 누락했던 영어 메시지
  키를 보완한 후 전체 i18n 검사도 통과했다.
- `npm run test:e2e`: Chromium 28개 통과(55.8초). 공개 fixture 탐색·ko/en·테마·접근성·SEO
  회귀이며 운영 DB 관리자 브라우저 전체 흐름을 새로 검증한 것으로 보고하지 않는다.
- `npm run build`: 기본 Turbopack은 CSS 처리 중 포트 바인딩 `Operation not permitted`로
  실패했고 제한 밖 재시도도 같았다. 설치된 Next 문서의 `--webpack` 옵션으로 실행한
  `npm run build -- --webpack`은 컴파일·타입 검사·페이지 생성까지 통과했다.
- 추가 `npm run test:production` 시도는 서버 exit 1로 중단돼 이 배치의 통과 항목으로
  집계하지 않았다. 서버 stderr가 숨겨진 도구여서 이 실행의 구체적인 원인은 확정하지 않았다.

공유 작업 폴더의 별도 기기 이미지·3D 공개·배포/commit 작업은 이 배치의 변경이나 성과로
집계하지 않았다. 이번에는 DB 콘텐츠와 수집/반영 도구만 변경했으며 새 스키마·외부 프로젝트·
앱 배포·상시 수집 스케줄러는 추가하지 않았다.

## 홈 광고 공간 확보 — 2026-10-30

현재 페이지에 7개 이상의 앱이 있을 때 6번째 카드 다음에 광고 공간 하나를 서버에서
렌더링한다. 전체 카드 열을 차지하며 콘텐츠 최소 높이는 250px이고 ko/en 라벨·테마
토큰을 적용했다. 6개 이하·빈 결과·오류에는 공간이 없다. 기존 작업 폴더 변경은 보존했다.
실제 광고 스크립트·광고 ID·외부 광고 요청·배포는 추가하지 않았다.

- `npm run lint`: PASS.
- `npm run typecheck`: PASS.
- `npm test`: 17개 파일, 81개 PASS.
- `npm run test:e2e`: 최초 샌드박스 실행은 127.0.0.1:3351 바인딩 EPERM으로 중단.
  권한을 허용한 재실행에서 Chromium 28개 PASS (50.1초). 기존 ko/en·테마·반응형·
  키보드·접근성·탐색 회귀 검사이며 광고 송출 테스트는 아니다.
- 로컬 IAB 한국어 다크 화면에서 6번째 카드(종이숲)와 7번째 카드(주간조각) 사이의
  광고 라벨, 전체 열 폭, 상하 구분선 및 예약 공간을 직접 확인했다.
- `npm run build`: FAIL. Turbopack CSS 처리 중 포트 바인딩 Operation not permitted.
- 설치된 Next CLI 문서의 대안 `npm run build -- --webpack`: PASS, 컴파일·타입·페이지 생성 완료.
- 변경 소스 Prettier 검사와 `git diff --check`: PASS. JSX 포맷 수정은 의미 변경 없음.

로그: `/tmp/duoready-ad-{e2e,build,webpack-build}.log`. 애드센스 계정 연결·심사·
광고 단위 생성·ads.txt·개인정보 고지 및 CMP 후속 절차는 `docs/adsense.md`에 기록했다.
실제 광고 크기·미송출·동의 전후·운영 광고 요청은 계정 연결 후 별도 검증이 필요하다.

## AdSense account verification meta — 2026-10-30

Added the user-provided `ca-pub-8224851078290204` to the shared layout Metadata
`other` field. Read-only HTTP checks of local `/ko` and `/en` confirmed exactly
one correct `google-adsense-account` tag inside each initial HTML head. Local
HTTP access required sandbox escalation. No advertising script was added.

- `npm run lint`, `npm run typecheck`: PASS.
- `npm test`: 17 files, 85 tests PASS (shared workspace).
- `npm run test:e2e`: Chromium 28 PASS (55.6s).
- `npm run build`: FAIL, existing Turbopack CSS port-binding EPERM.
- `npm run build -- --webpack`: PASS.
- Layout Prettier and `git diff --check`: PASS.

Logs: `/tmp/duoready-adsense-meta-{e2e,build,webpack}.log`.
Local code only. Production deployment, AdSense verification, review request,
and approval have not been performed.

## Git sensitive-information audit — 2026-10-30

Snapshot: `HEAD` / local `origin/main` = `6edbe29`. The shared workspace gained a
commit during inspection, so the checks were repeated against this snapshot.
Scope: 282 tracked files, 5 untracked non-ignored files, the index, all 7 local
commits, and all 1,114 stored Git blobs, including Codex checkpoint objects and
unreachable objects. An additional 171 local ignored files were pattern-scanned;
dependency, build, browser-report and agent-tooling caches were excluded from
that additional working-directory scan. Remote-only refs, GitHub logs/artifacts,
and account security settings were not audited.

- Gitleaks 8.30.1, downloaded from its official release with SHA-256 checksum
  verification: `git . --log-opts='--all --reflog' --redact` PASS, 0 findings.
- Gitleaks directory scan of a temporary working-file / Git-object snapshot:
  PASS, 0 findings. Scans ran locally; repository content and secrets were not
  uploaded to an external scanner.
- Additional byte-level patterns and exact comparison against local environment
  secrets: no Production DB password, Supabase secret key or generated local
  admin password found in tracked/untracked upload candidates, index or stored
  Git blobs. Credential-shaped test strings and local PostgreSQL defaults were
  reviewed as fixtures/defaults, not Production credentials.
- `.env.local` and `.env.hosted.production.local` are untracked, ignored and
  mode `0600`. `.env.example` has empty credential fields. No tracked file is
  currently covered by an ignore rule.
- **Privacy finding:** personal Gmail author/committer metadata exists in
  `cc53d31`, `9e39214`, `31f0eed` and `6edbe29`, all contained in local
  `origin/main`. The effective Git email is also personal. Use a verified GitHub
  noreply address for future commits; changing configuration alone does not
  remove existing metadata. No history rewrite or Git configuration change was
  performed.
- Three `docs/data/initial-app-*` files remain in a local `refs/codex` checkpoint,
  not in the seven branch commits. They contained no detected credentials and
  are not part of an ordinary branch push; a mirror push would include custom
  refs. Current working copies are ignored.
- Prevention gaps: repository CI has no dedicated secret scan, and standalone
  private-key/credential/DB-dump filenames outside the ignored directories are
  not covered by `.gitignore`. These are future commit risks, not discovered
  leaks. GitHub push-protection status was not checked.

Only this audit record was added by the audit. Application lint/typecheck/unit/
E2E/build were not rerun because no application code changed. This is a bounded
secret/privacy audit, not a guarantee that arbitrary unknown secrets cannot be
present. Redacted scan reports: `/tmp/duoready-gitleaks-history.json`,
`/tmp/duoready-gitleaks-snapshot.json`, `/tmp/duoready-secret-audit.json`.

## 전체 앱 1,000개 확장 — 2026-10-30 후속 요청

사용자는 기존 315개를 전체 약 1,000개까지만 확장하도록 요청했다. 기존 ID를 스냅샷으로
보존하고 공식 KR 카테고리 RSS 44곳(22개 분류·무료/유료)에서 고유 후보 4,282개를
수집했다. 기존 앱 제외 후보 4,056개 중 같은 차트 순위를 번갈아 택해 신규 685개를 선정했다.
선정 출처 순위의 최댓값은 21위다. 실제 KR 일괄 Lookup 685/685 성공·실패 0개였다.
수집은 DB 쓰기 0건이며 완료 자료 재실행에서 manifest 전체 해시·원래 관측/완료 시각이
같았다. 첫 수집 구간은 2026-10-29T23:56:45.314Z–2026-10-30T00:01:23.860Z (UTC)다.

일괄 조회는 기존 제한된 전송 경로를 재사용하고 요청당 20개 이하로 고정했다. 응답 순서와
독립적으로 ID를 연결하고 누락/다른 국가/중복/예상 외 ID를 검증한다. 기존 단일 앱 조회의
시간·본문·호출 간격·재시도 계약은 유지한다. 앱별 수집 시각은 해당 응답 성공 시각이며
사람이나 실기기 검토 날짜로 바꾸지 않았다.

공식 릴리스 노트의 긍정 후보를 직접 읽고 43개에 지원·화면 대응 근거를 준비했다. iPad의
Duo 준비, 이름 없는 foldable iPhone 표현, 단독 버그 수정 2건은 unknown으로 유지했다.
'아이폰 Duo' 혼합 표기도 확인했다. 상세 자료는 Git 제외
`docs/data/popular-apps-1000-2026-10-30{,.reviews,.review-notes}.json`에 있다.

최종 dry-run은 신규 685개(지원 43·미확인 642), 총 1,000개, 신규 분류 보류 0개,
기존 공개 스냅샷 보존을 검증하고 rollback했다. 앞선 dry-run 뒤 혼합 표기 근거 1건을
보완했으므로 최종 자료로 다시 dry-run한 뒤 apply했다. 315개 콘텐츠 백업을 남겼고
기존 함수/역할/RLS를 사용했다. CLI UUID는 일회 실행 식별자이며 지속 관리자를 만들지
않는다. 실제 반영은 총 1,000개·공개 995개(supported 74·unknown 921), 기존 의료
초안 5개, 앱별 아이콘 1,000건이다. DB 전체 unknown은 초안을 포함해 926개다.

반영 후 백업의 기존 315개 관련 콘텐츠 **모든 행**이 보존됨을 해시로 비교했다. 동일 자료로
apply를 다시 실행해 기존 685개·신규 0개·총 1,000개, 콘텐츠 16개 테이블 해시 변경 0개를
확인했다. 익명 역할에서 공개 아이콘 995개와 초안 아이콘 조회 0개를 검증했다. 상한 함수는
정확한 최초 적용·재실행을 허용하고 DB 증가나 부족/초과 선정으로 합계가 1,000과 달라지면
쓰기 전에 중단한다.

실제 운영 HTTP: 카카오버스 한국어 검색 200/앱 카드, Shazam 상세 200/공식 지원 원문,
저장 아이콘 200/image/jpeg/34,266 bytes, NFC Tools 영어 상세 200/접힘·펼침·Split View
설명을 확인했다. 모든 앱의 실기기 지원이나 배지를 확인했다는 뜻은 아니다.

회귀 검사:

- `npm run lint`, `npm run typecheck`: 통과. 최종 대상 ESLint/`tsc --noEmit`과 공백·포맷 검사도 통과.
- `npm test`: 17개 파일·86개 통과. 추가 검증은 일괄 ID 매칭·KR 실패·중복/초과/예상 외 응답,
  공식 카테고리 출처·앱 URL, 균등 순위·중복 제외, 1,000개 상한·DB 변경·재실행이다.
- `npm run test:db`: 격리 임시 DB 통합 15개 통과. 일반 앱 DB를 reset하지 않았다.
- `npm run test:e2e`: 첫 실행은 3351 포트 `listen EPERM`으로 서버 시작 전 실패.
  제한 밖 `DUO_TEST_PORT=3389 npm run test:e2e`는 Chromium 28개 통과(52.4초).
  Next가 추가한 중복 tsconfig 경로 두 줄은 정리했다.
- `npm run build`: 기본 Turbopack CSS 처리의 포트 바인딩 `Operation not permitted`로 실패.
  설치된 Next CLI 문서의 옵션으로 실행한 `npm run build -- --webpack`은 최종 변경 후에도
  컴파일·타입·정적 페이지 생성까지 통과했다. 기본 빌드를 통과로 기록하지 않는다.

로컬 앱 콘텐츠, 운영 스키마·비밀 설정·기존 지원 판정은 변경하지 않았다. 새 프로젝트·
앱 배포·상시 스케줄러는 만들지 않았고, 공유 작업 폴더의 별도 광고 레이아웃/감사/배포
작업은 이 데이터 확장의 성과로 집계하지 않았다.

## Common footer information — 2026-10-30

Added localized copyright, independent-service disclosure, support information
and information-submission links using the existing Astryx locale Link. Kept all
footer copy in ko/en messages and updated the existing navigation E2E locator.

- `npm run lint`, `npm run typecheck`: PASS.
- `npm test`: 17 files, 86 tests PASS in the shared workspace.
- `npm run test:e2e`: initial sandbox server bind failed (EPERM); permission-enabled
  retry passed all 28 Chromium tests (52.3s), including navigation, accessibility,
  themes and responsive checks.
- `npm run build`: FAIL, existing Turbopack CSS port-binding EPERM, also on retry.
- `npm run build -- --webpack`: PASS.
- Built-site IAB check: ko/en footer text and both localized link destinations
  verified; 360px viewport had no horizontal overflow. Korean mobile dark footer
  was visually inspected. Standalone Playwright CLI could not launch because its
  expected system Chrome was absent; bundled Chromium E2E and IAB checks succeeded.
- `git diff --check`: PASS.

Logs: `/tmp/duoready-footer-{lint,types,unit,e2e-retry,build,build-retry,webpack}.log`.
The footer commit uses the GitHub noreply identity already present in repository
history. Unrelated in-progress changes are excluded from this commit.

## 007 데이터 정합성·공개 집계 — 2026-10-30

우선순위를 앱 수 확대에서 DB 정합성과 근거 품질로 전환했다. 공개 모집단은 KR/published
앱 ID별 1행이며 내부 초안/보관은 제외한다. WorksOnDuo는 상태별 수 표시 방식만 참고했다.
다른 서비스의 미국 스토어/화면 적응 분류를 우리 지원 판정 근거로 복사하지 않았다.

반복 검사 `npm run data:check`와 `scripts/lib/content-quality.ts`의 25개 SQL 규칙을 추가했다.
CLI는 REPEATABLE READ READ ONLY에서 읽고 기록을 `.data/quality/`의 0600 파일로 남긴다.
공개된 판정·근거·원문·이력을 검사하며 정상 편집 초안의 차이는 경고로 구분한다. 공개
스냅샷의 evidence ID로 남은 역사적 자료는 비공개 편집의 연결 변경만으로 무효화하지 않는다.
실제 소스 재확인·실기기 검증·물리 아이콘 바이트 재검사를 수행한 것으로 표현하지 않는다.

최종 감사 시각 2026-10-30T00:34:01.674Z (UTC): 내부 등록 1,000, 공개 995, 의료 초안 5,
공식 지원 74, 내부 근거 미확인 926. 검사 오류 0건, 경고는 미분류 의료 초안 5건뿐이다.
원본은 `.data/quality/audit-1793320442034.json`, 규칙 코드 SHA-256은
`57800c29f7e977ae3003c598cd0f5a8834ccd6a3869776a6894daca4012a0bea`다.
오류 0건이 미확인 926개 앱의 지원 여부를 검증했다는 뜻은 아니다.

홈에 실제 Astryx Card·의미 있는 dl/dt/dd·국제화 숫자로 전역 집계 5개를 추가했다.
공개 총수/지원/예정/미확인/미지원 확인을 구별하고 모집단 설명을 표시한다. fixture는
가상 집계라고 표시하며 DB 오류에서 가상 값이나 0으로 대체하지 않는다.
`queryDirectory`의 기존 별도 SELECT를 하나의 SQL로 합쳐 집계·검색 수·페이지 보정·정렬된
목록이 같은 문장 스냅샷을 사용한다. 모든 상태의 합계가 총수와 다르거나 음수·누락·잘못된
수이면 오류로 거부한다. 공개 집계 SQL은 비공개 앱 테이블을 읽거나 RLS를 우회하지 않는다.

운영 DB 익명 역할에서 새 SQL을 읽기 전용 대조했다. 전역 집계는 공개 995/지원 74/예정 0/
미확인 921/미지원 확인 0이었다. 전체는 24개씩 42페이지, 빈 검색 결과는 0개, 지원 필터는
74개/4페이지이며 과도한 페이지 요청도 마지막 2개로 보정했다. 전역 집계는 필터와
무관하게 같았고 초안 5개는 제외됐다. `.data/quality/public-stats-verification.json`에 기록했다.

검증 결과:

- `npm run lint`, `npm run typecheck`: 통과.
- `npm test`: 18개 파일·89개 통과. 합계/빈 모집단/필터 독립/잘못된 수 거부를 추가 검증했다.
- `npm run test:db`: 격리 임시 DB 16개 통과. 공개 자료에 고의로 잘못된 상태/근거를 넣어
  검사하는 테스트와 정상 초안·역사적 근거 보존, 기존 검색/빈 결과/페이지 검증을 포함한다.
  테스트 자료는 일반 앱 DB에 넣지 않았다.
- `DUO_TEST_PORT=3388 npm run test:e2e`: Chromium 30개 통과(51.7초). ko/en 집계 값과
  검색 0개에서도 전역 수 유지, 360px 넘침 없음, 기존 테마·접근성·키보드 회귀를 확인했다.
- `npm run build`: 기본 Turbopack은 CSS 처리 중 포트 바인딩 `Operation not permitted`로 실패.
  `npm run build -- --webpack`은 컴파일·타입·페이지 생성까지 통과했다.
- 포맷/공백 검사 통과. 테스트가 추가한 중복 tsconfig 경로는 제거했다. React 검토에서
  추가 DB 요청·클라이언트 상태 없이 서버 집계를 사용하고 독립 locale 요청을 병렬화했다.

이번 작업은 로컬 구현·읽기 전용 운영 점검이다. 운영 DB 행/판정/스키마는 변경하지 않았고
집계 UI는 아직 배포하지 않았다. 공유 폴더의 별도 footer/광고/개인정보 감사 작업은 이
정합성 작업의 성과로 집계하지 않는다. 정의·남은 근거 보강 과제는 `docs/data-quality.md`에 있다.

### 007 집계 시각 수정 — 2026-10-30

사용자 첨부 화면에 맞춰 숫자 Card를 제거하고 스토어·총수, 가로 비율 막대,
아이콘·라벨·수의 가로 범례로 변경했다. 정적 그래프는 HTML/CSS와 Astryx 의미색을
사용한다. 상태별 실제 개수로 폭을 계산하고 0개 상태는 범례에만 표시한다.
막대는 장식으로 숨기고 전체 값은 텍스트와 dl/dt/dd로 제공한다. 빈 모집단은 빈 트랙이다.

- `npm run lint`, `npm run typecheck`: 통과.
- `npm test`: 18개 파일·89개 통과.
- `DUO_TEST_PORT=3388 npm run test:e2e`: Chromium 30개 통과(1.3분).
  ko/en 총수·범례·실제 막대 비율·빈 검색의 전역 집계 유지·360px 넘침과 기존 접근성을 검증했다.
- `npm run build`: 기존 Turbopack CSS 포트 바인딩 EPERM으로 실패.
  Webpack 첫 시도는 공유 폴더의 빌드 잠금으로 중단됐으며 잠금 해제 후
  `npm run build -- --webpack` 재시도는 컴파일·타입·페이지 생성 모두 통과했다.
- 3390 로컬 미리보기는 기존 1,000개 스냅샷의 임시 PostgreSQL 복사본을 읽기 전용으로
  제공한다. IAB 다크 화면에서 공개 995·지원 74·예정 0·미지원 확인 0·미확인 921을 확인했다.
  양수 상태 두 구간만 있고 실제 너비 비율도 74/995와 921/995에 일치했다.
- 화면 이미지: `/tmp/duoready-status-bar.jpg`. 테스트가 추가한 3388 tsconfig 경로만 제거했다.
  운영 DB 변경·배포는 수행하지 않았다.

### 007 실제 Astryx VegaChart 적용 — 2026-10-30

사용자 승인으로 CSS 막대를 실제 `@astryxdesign/vega`의 VegaChart로 교체했다.
`@astryxdesign/vega@0.7.5-canary.70ea859`, `vega@6.2.0`, `vega-lite@6.4.3`을
잠금 파일과 정확한 버전으로 고정했다. core/theme-neutral 0.7.4와 React 19.3.1은 유지했다.
차트만 별도 클라이언트 번들에서 SVG로 렌더하며, 집계·범례는 서버 HTML에 남긴다.
Astryx 데이터 시각화 색상, 20px 가로 100% 누적 막대, 국제화 설명/툴팁, 차트 오류 안내를
추가했다. 입력은 검토한 고정 spec와 공개 집계이며 외부 spec나 원격 데이터 로드를 받지 않는다.

- `npm run lint`, `npm run typecheck`: 통과.
- `npm test`: 18개 파일·89개 통과.
- 최종 `DUO_TEST_PORT=3388 npm run test:e2e`: 31개 통과(57.8초).
  실제 SVG 4구간·개수 비율·차트 색상·모바일 너비·검색 독립성·JS 비활성 상태의 서버 집계와
  기존 두 언어/테마/접근성 흐름을 확인했다. 초기 개발 검사에서 description 채널 타입 오류를
  발견해 계산 필드로 수정한 뒤 최종 검사를 실행했다.
- `npm run build`: 기존 Turbopack CSS 프로세스/포트 EPERM으로 실패.
- `npm run build -- --webpack`: 타입·페이지 생성 통과. Vega의 사용하지 않는 wordcloud
  의존 경로에서 선택적 Node `canvas` 모듈을 찾지 못하는 경고가 있다. SVG 브라우저 렌더는
  정상이며 경고를 없애기 위한 네이티브 Canvas 의존성은 추가하지 않았다.
- IAB production build 확인: 공개 995, 지원 74(7.4%), 미확인 921(92.6%). 양수 2구간만
  렌더됐고 SVG 실제 너비도 74/995와 921/995였다. 색상은 green rgb(11,153,31), neutral
  rgb(140,147,155)로 적용됐다. `/tmp/duoready-astryx-vega.jpg`에 화면을 저장했다.
- 3390 미리보기는 검증한 실제 데이터 스냅샷의 읽기 전용 임시 로컬 DB를 사용한다.
  운영 DB 변경/배포 없음. 이번 테스트가 추가한 3388 tsconfig 경로만 제거했다.

진행 중 사용자가 일반 차트 대안도 질문했다. 공식 문서와 npm 배포 조건을 비교해
Recharts/Nivo/ECharts/Chart.js를 안내하고, 이 서비스에는 Recharts를 추천했다.
전환에 대한 새 선택을 받기 전에는 기존 승인 범위의 Astryx 구현을 유지했다.

### 007 Recharts 전환 — 2026-10-30

사용자가 Recharts 전환을 선택했다. `recharts@3.10.1`과 React 버전에 맞춘
`react-is@19.3.1`을 정확히 고정하고 `@astryxdesign/vega`, `vega`, `vega-lite`를
의존성과 잠금 파일에서 제거했다. 일반 UI와 툴팁 표면은 Astryx를 유지한다.
DESIGN.md·PRD·007 명세/계획에 사용자가 선택한 차트 예외를 기록했다.

`BarChart`의 vertical layout/expand stack으로 가로 100% 누적 막대를 렌더한다.
0개 상태는 막대에서 제외하고 전체 범례에는 남긴다. 별도 클라이언트 번들로 로드하며,
국제화 개수·비율 툴팁과 Recharts 키보드 접근성, 구간별 이름/이미지 역할을 제공한다.
서버 HTML의 전체 개수·범례는 JS 없이 읽을 수 있다. 차트용 Astryx 데이터 색상을 유지한다.

- `npm run lint`, `npm run typecheck`: 통과. `npm test`: 18개 파일·89개 통과.
- 최초 Recharts 집중 3개와 전체 Chromium 31개는 통과했다. 실제 브라우저에서 숨김 영역의
  SVG 포커스를 발견해 접근성 기능을 켰고, 다음 검사에서 구간 path의 aria-label에 필요한
  role 누락 4개 시나리오를 발견해 `role="img"`로 수정했다.
- 최종 `DUO_TEST_PORT=3388 npm run test:e2e`: 병행 작업의 새 본문 바로가기 검사가 포함돼
  32개가 실행됐다. 차트·모바일·툴팁·키보드·ko/en·양 테마·axe를 포함한 31개 통과,
  본문 바로가기 후 다음 Tab 초점 테스트 1개가 실패했다(1.2분). 코드 변경 없이 해당 1개를
  단독 재실행하여 통과했다(3.1초). 전체를 한 번에 32개 통과했다고 기록하지 않는다.
- `npm run build`: 기존 Turbopack의 device-preview CSS 프로세스/포트 EPERM으로 실패.
  최종 `npm run build -- --webpack`은 경고 없이 컴파일·타입·페이지 생성 통과했다.
  중간 재빌드 1회는 공유 폴더 빌드 잠금으로 중단돼 잠금 해제 후 재시도했다.
  Vega의 선택적 Node canvas 경고는 제거됐다.
- IAB 최종 production build: 995개 중 지원 74(7.4%)·미확인 921(92.6%), 0개 상태는
  구간 없이 범례에만 표시됐다. 각 실제 너비는 83.2965/1036.7035px(합계 1120px)로 일치했다.
  키보드 ArrowRight로 공식 지원 74 · 7.4% 툴팁과 접근 가능한 구간 이름을 확인했다.
  화면은 `/tmp/duoready-recharts.jpg`에 저장했고 3390 로컬 미리보기를 갱신했다.
- React 검토: 추가 DB 요청 없이 검증한 전역 숫자만 직렬화하고 차트만 지연 로드한다.
  서버 범례·실제 Astryx Card·메시지 사전·모션 없는 렌더링·국가 KR을 유지한다.
  포맷/공백 검사 통과. 테스트가 추가한 3388 tsconfig 경로만 제거하고 병행 작업의 경로와
  본문 바로가기·관리자·색상 토큰 수정은 보존했다. 운영 DB 변경과 배포는 수행하지 않았다.

### 007 Recharts 시각 완성도 — 2026-10-30

사용자가 Recharts를 유지하며 디자인 디테일을 개선하도록 요청했다. 공개 총수 캡션과
공식 지원 수 40px·전체 대비 비율을 나눠 읽히게 하고, 표시 막대는 14px·차트 영역은
32px로 조정했다. 실제 구간 비율은 유지한다. 미확인 구간은 apple-theme.css의
neutral/바탕색 혼합 토큰으로 낮은 강조를 주고, 범례는 4열/2열에서 아이콘·라벨·개수를
가까이 정렬한다. Astryx 툴팁은 상태·큰 개수·보조 비율로 구분하고 끝 구간 모서리만 둥글린다.
새 설명은 메시지 사전에 두고 기존 fixture·검색 독립·SSR·키보드·SVG 역할을 보존했다.

- `npm run lint`, `npm run typecheck`: 통과. `npm test`: 18개 파일·89개 통과.
- 최초 집중 3개 통과. 전체 `DUO_TEST_PORT=3388 npm run test:e2e`: 32개 통과(1.4분).
- 실제 화면에서 범례 숫자와 라벨의 간격을 추가로 좁힌 뒤, 집계/SSR 및 ko/en·light/dark
  반응형/axe 시나리오 7개를 재실행해 모두 통과했다(20.1초). 불필요한 전체 재실행은 하지 않았다.
- `npm run build`: 기존 Turbopack device-preview CSS 프로세스/포트 EPERM으로 실패.
  마지막 간격 수정을 포함한 `npm run build -- --webpack`은 경고 없이 컴파일·타입·페이지 생성 통과.
- 영어 라이트 fixture의 데스크톱 화면을 눈으로 확인했다. IAB 실제 데이터 복사본의 한국어
  다크 화면에서 995개·지원 74(7.4%)·미확인 921(92.6%)와 얇아진 막대·가까운 범례를 확인했다.
  SVG 높이 14px, 실제 너비 83.2965/1036.7035px로 비율 불변을 확인했다.
  `/tmp/duoready-recharts-polished.jpg`에 결과를 저장하고 3390 로컬 화면을 갱신했다.
- 포맷·공백 검사 통과. 이번 테스트의 3388 tsconfig 경로만 제거하고 병행 작업의 경로는 유지했다.
  읽기 전용 임시 로컬 DB 복사본을 사용하며 운영 DB 변경·배포는 수행하지 않았다.

### 007 공개 집계·Recharts 운영 배포 — 2026-10-30

사용자의 “이대로 배포” 지시에 따라 기존 `yonos-projects-8566d4cb/is-duo-ready`의 운영
배포를 수행했다. Vercel 연결 플러그인은 올바른 기존 프로젝트 ID에도 404를 반환해,
기존 인증 CLI 59.25.4로 팀·프로젝트 ID·Node 22·production 대상을 재확인했다.

공유 폴더의 후속 변경이 섞이지 않게 HEAD `15cb021` 위에 검토한 공개 UI·집계 SQL·메시지·
의존성 및 공개 공통 컴포넌트를 복사한 소스를 고정했다. 병행 중 관리자/operations 변경은
제외했다. 고정 소스 경로는 `/private/tmp/duoready-directory-release-ba288wj6`, 실제 업로드는
`/private/tmp/duoready-directory-upload-jez0ct48`이다. CLI dry-run과 파일 해시를 대조해
248개 파일에 환경 파일·비공개 데이터·개발 PNG·로컬 도구/브라우저 자료가 없음을 확인했다.
PNG 차단용 route.ts는 이미지가 아니라 404 경계 코드로 유지했다. 업로드 manifest SHA-256:
`aa50c35e2cedaf894bcb19d2212cf7f7c039175949f3abf569ce304c2a26b25a`.

- 고정 소스 `npm run lint`, `npm run typecheck`: PASS. `npm test`: 17개 파일·81개 PASS.
  공유 폴더의 89개와 달리 미배포 수집/가져오기 변경 테스트는 포함하지 않았다.
- 처음 E2E는 임시 폴더 밖 node_modules 심볼릭 링크를 Turbopack이 거부해 시작하지 못했다.
  해당 테스트 프로세스만 중지하고 같은 의존성을 임시 폴더 안에 물리 복사한 뒤 재실행했다.
  `DUO_TEST_PORT=3420 npm run test:e2e`: 32개 PASS(53.3초).
- 고정 소스 `npm run build -- --webpack` PASS. `npm run test:production` 3개 PASS:
  기본 fixture 차단·명시적 로컬 QA 허용·Vercel override/관리자/개발 이미지 차단.
- `vercel deploy --prod --skip-domain`으로 만든 production 배포가 READY가 됐다.
  고유 URL은 `https://is-duo-ready-b4xwj8y2c-yonos-projects-8566d4cb.vercel.app`이다.
  원격 env:check와 Next 16.4.3 기본 Turbopack 빌드는 PASS(컴파일 9.6초·전체 약 1분).
  기존 아이콘 저장소 동적 파일 접근 추적 경고 4개는 남아 있으며 오류로 기록하지 않는다.
- Deployment Protection을 유지하고 `vercel curl`로 ko/en·빈 검색·지원 필터 200을 확인했다.
  모두 전역 995/74/0/0/921을 유지하며 전체/지원 첫 페이지는 24개, 빈 검색은 0개였다.
  실제 `/api/admin/collections` 401, 개발 PNG 404, SVG·WebP·실제 앱 아이콘·ads.txt 200.
  첫 점검의 잘못된 `/api/admin/collect` 경로 404는 검증 경로를 수정하고 재확인했다.
- 같은 READY 배포 `dpl_AXnktebDxPzs4Pi1n1vxefHvyGKz`를 promote했고 운영 별칭이
  해당 ID를 가리키는 것을 다시 inspect했다. 이전 배포는 `dpl_BWrqsgqapobUvwfwX9XYNg4CGQCW`다.
- 실제 공개 ko/en 브라우저에서 995개·74(7.4%)·921(92.6%)와 Recharts 렌더를 확인했다.
  두 양수 구간은 83.2965/1036.7035px·높이 14px로 실제 비율에 일치했다. 한국어 차트의
  ArrowRight 키보드 툴팁 74/7.4%와 영어 accessible name도 확인했다. 운영 화면을
  `/tmp/duoready-production-directory.jpg`에 저장했다.
- 최종 확인 시각 `2026-10-30T01:57:54Z`: 해당 배포의 최근 10분 error 로그(최대 100건)
  0건, 새 공개 페이지 브라우저 error 로그 0건을 관측했다. 장기 무오류나 상시 모니터링을
  의미하지 않는다. DB/스키마/Storage·환경 값·배포 보호는 변경하지 않았다.

이번 배포는 위 고정 파일의 스냅샷이다. Git 커밋·푸시는 수행하지 않았으며 기준 HEAD만의
배포로 표현하지 않는다. 재현·검증·복구 기록은 `.data/release/directory-ui-*.json`에 보존했다.
로컬 기본 Turbopack EPERM 제한은 이전 기록과 같고, 원격 기본 빌드 성공과 구분한다.

## AdSense ads.txt — 2026-10-30

Added `public/ads.txt` with the user's publisher ID:
`google.com, pub-8224851078290204, DIRECT, f08c47fec0942fa0`.
Local GET `/ads.txt` returned HTTP 200 and `text/plain; charset=UTF-8`, with no
redirect and byte-identical content (59 bytes). The locale proxy excludes this path.

- `npm run lint`, `npm run typecheck`: PASS.
- `npm test`: 18 files, 89 tests PASS (shared workspace, including unrelated work).
- `DUO_TEST_PORT=3397 npm run test:e2e`: 28 passed, 2 existing navigation tests
  timed out (language switching and submit navigation).
- `DUO_TEST_PORT=3397 npm run test:e2e -- --last-failed --workers=1`: both PASS.
- `npm run build`: FAIL, existing Turbopack CSS port-binding EPERM.
- `npm run build -- --webpack`: PASS.
- `git diff --check`: PASS.

Only ads.txt and its documentation are selected for this commit; concurrent
application/data work is excluded. Production HTTP verification follows deployment.
Logs: `/tmp/duoready-adstxt-{e2e,e2e-retry,build,webpack}.log`.

## Astryx 전수검사 — 2026-10-30

검사 보고서: [astryx-audit.md](astryx-audit.md). 최초 TSX 54개와 검사 중 병행 추가된
Vega 통계 파일 1개를 확인했다. 제품 수정·배포는 수행하지 않았다. 오류 토큰·Button
로딩 전달·관리자 현재 위치·EmptyState/Banner/Pagination/Link 누락 7개를 기록하고,
언어 메뉴 키보드 실패는 앱/라이브러리/테스트 경합의 원인 미확정으로 따로 남겼다.
001 T062–T064는 미완료다. 이전 전체 전환 완료 기록을 현재의 완전 적용 판정으로 삼지 않는다.

- `npm run lint`, `npm run typecheck`: 통과.
- `npm test`: 18개 파일·89개 통과.
- `DUO_TEST_PORT=3381 npm run test:e2e`: 29 통과·1 실패. Escape 뒤 ArrowDown으로
  언어 메뉴를 다시 열 때 첫 항목 초점 검사 실패 (`directory.spec.ts:314`).
- `DUO_TEST_PORT=3383 npm run test:e2e -- --grep 'language menu' --repeat-each=3 --workers=1`:
  2 통과·1 실패. 이번 실패는 Home/Enter 후 `/en`에 남아 URL 검사 실패 (`:317`).
  전체 실행의 1회까지 합하면 4회 중 2회 실패다. 통과로 보고하지 않는다.
- `DUO_TEST_PORT=3382 npm run test:admin`: 격리 임시 DB에서 39개 통과(3.5분), 종료 0.
  실제 날짜·파일·선택·체크·폼 저장/검토/공개와 ko/en·테마 접근성 흐름을 포함한다.
- 공개 E2E/관리자 DB의 첫 샌드박스 실행은 EPERM으로 시작하지 못했고 필요한 실행
  권한으로 재시도해 위 결과를 얻었다. 자동 승인 거절은 없었다.
- `npm run build`: 기본 Turbopack CSS의 포트 바인딩 EPERM으로 실패. 권한 재시도도 동일.
- `npm run build -- --webpack`: 컴파일·타입·정적 페이지 생성 통과.
- 별도 Chromium DOM 검사에서 없는 `--color-text-error`가 빈 값이고
  `text-destructive`가 본문색 `rgb(29,29,31)`로 떨어지는 것을 확인했다.
- 병행 추가된 실제 `@astryxdesign/vega`의 SVG 및 네 데이터 토큰 색상 해석도 확인했다.
  전체 테스트·빌드는 각각 실행 시점 코드 기준이며, 병행 Vega 변경 전체의 회귀 통과를
  대신하지 않는다. Safari/Firefox 또는 운영 배포를 검증했다고 주장하지 않는다.
- 실패 trace는 `test-results/fixtures-3381/`와 `test-results/fixtures-3383/`에 보존했다.

검사 보고서에 55개 파일별 위젯 경로와 정상 HTML/3D/이미지 예외를 함께 기록했다.

## Astryx 미적용 부분 전체 교체 — 2026-10-30

후속 사용자 요청에 따라 A01–A07을 수정했다. 공통 Button의 isLoading과 실제 disabled를 분리하고,
관리자 TopNav의 중첩 경로 선택, EmptyState 5개 분기, 알림 7곳·로컬 안내의 Banner,
검토/제보 hasMore Pagination, 브랜드·공식 배지·스킵 Link를 실제 Astryx로 연결했다.
오류 토큰은 존재하는 `--color-error`를 사용한다. FormData·기존 문구·공식 이미지·URL state와
가져오기 중지 동작은 보존했다. DB 쿼리/스키마·인증·배포는 변경하지 않았다.

초기 A06 설명의 누락을 정정한다. 설치된 Pagination 0.7.4는 totalPages 없이 hasMore를 지원한다.
RoutePagination이 기존 hasNext를 그대로 전달하고 URLSearchParams로 state 쿼리를 보존한다.
서버는 계속 기존의 31행 조회로 30개 표시·hasNext를 판정하며 가짜 전체 페이지 수를 만들지 않는다.

중간 검사에서 발견하고 수정한 회귀:

- Astryx Link를 locale Link로만 렌더링하면 스킵 후 다음 Tab이 본문으로 이어지지 않았다.
  해시는 Astryx의 `as='a'` 렌더러를 사용해 native fragment 이동을 보존했다. 새 회귀 검사에서
  첫 Tab·Enter 해시 이동·본문 표시·다음 Tab의 본문 링크 초점을 모두 확인했다.
- 첫 관리자 전체 E2E는 37 통과·2 실패였다. 768px 한국어 가져오기에서 선택 팝오버가
  스크롤 중 닫혔다. trace에서 애니메이션 중 이동하는 앵커를 확인하고 폼 focus-within 중의
  스크롤을 즉시 처리하자 두 실패 흐름이 통과했다.
- 이어 공개 전체 실행은 31 통과·1 실패로 정렬 선택 중 timeout이 났다. 폼 밖 필터에도 같은
  자동 스크롤 경로가 있어 최종적으로 smooth scroll을 해시 링크 탐색에만 적용했다.
  공개 선택·페이지 이동·모바일 필터·스킵 재검사 3개가 통과했고 이후 전체 검사도 통과했다.
  임의 대기·강제 클릭·테스트 삭제로 숨기지 않았다.

최종 검증:

- `npm run lint`, `npm run typecheck`: 통과.
- `npm test`: 18개 파일·89개 통과.
- `DUO_TEST_PORT=3404 npm run test:e2e -- --workers=1`: **32개 통과(1.5분)**.
  ko/en·양 테마·360/768/1440px·접근성·모바일 Dialog·URL 상태·스킵·기기 조작을 포함한다.
- `DUO_TEST_PORT=3402 npm run test:admin`: **42개 통과(3.3분)**, 격리 임시 DB 정리까지 종료 0.
  새 busy 초점/중복 요청 검사, 중첩 메뉴/360px 줄바꿈, 두 큐의 31개 항목 페이지 이동,
  기존 날짜·파일·체크·저장·검토·공개·알림 및 양 테마 오류 색상 검증을 포함한다.
- 별도 신규 관리자 회귀 3개, 768px 실패 흐름 2개 및 스킵 재검사도 통과했다.
- 언어 메뉴 기존 검사를 단일 worker로 반복 5회 실행해 모두 통과했다. 전체 공개 검사에서도
  통과했으나 원인을 수정한 것이 아니므로 A08/T064를 해결했다고 선언하지 않는다.
- `npm run build`: 기존 Turbopack CSS 포트 바인딩 EPERM으로 실패.
- `npm run build -- --webpack`: 최종 코드의 컴파일·타입·정적 페이지 생성 통과.
- 수정 파일 포맷·`git diff --check` 통과. React 검토에서 서버/클라이언트 경계,
  locale 메시지, 조건 없는 hook, pending 중 초점/중지 및 모바일 overflow를 확인했다.

최종 AST 재검사 대상은 TSX 57개다. native a/button/select/textarea/dialog/details/progress는 없고,
직접 작성된 input은 hidden payload/id/revision/operation 4곳과 숨겨진 honeypot 1곳만 남았다.
DESIGN.md의 전용 3D 조작과 병행 사용자 선택 Recharts 차트 예외는 보존한다.
단일 worker 전체 공개 실행은 동시 검증 시의 GPU/브라우저 자원 경합을 줄이기 위한 선택이며,
케이스·기대값·접근성 검사를 줄이지 않았다. 이번 실행 환경은 Chromium이며 운영 배포는 하지 않았다.

로그: `/tmp/duo-astryx-{complete-e2e,final-admin,final-unit,complete-webpack,final-build}.log`.
초기 회귀 trace는 `test-results/admin-3389/`, `test-results/fixtures-3394/`,
`test-results/fixtures-3401/`에 보존했다. 테스트가 추가한 전용 포트의 tsconfig 경로만 정리한다.

## Astryx 교체 후 재전수검사 — 2026-10-30

보고서: [astryx-reaudit.md](astryx-reaudit.md). TSX 57개를 AST로 재확인하고 래퍼·provider·
소비 화면·CSS/설치된 패키지 API를 대조했다. 추가 미교체 위젯은 발견하지 못했다.
native interactive JSX는 기존 hidden 서버 데이터 input 4곳과 숨겨진 honeypot 1곳만 남았다.
61개 자체 TSX/CSS의 변수 참조 중 미정의 값은 fallback이 있는 `--font-size-body-md`뿐이었다.

새 R01: TextArea 래퍼는 native textarea props를 받지만 Astryx maxLength를 소비자 검증 없이
전달한다. 해당 API는 grapheme counter/초과 표시이며 native maxlength를 설정하지 않는다.
실제 래퍼 SSR 마크업을 독립 Chromium 문서에 올려 4000자 + 키보드 1자를 입력하니
4001자·DOM maxLength=-1·form.checkValidity=true였다. native 대조군은 4000자에서 멈췄다.
React hydration 후 counter를 재현한 실험으로 확대하지 않는다. client 구현의 ARIA 표시와
native 제출 검증을 별도 대조했고 서버에는 UTF-16/UTF-8 길이 제한이 유지됨을 확인했다.
새 R01은 8개 TextArea 호출의 입력·안내·서버 길이 단위 계약 문제이며 제한 우회 보안 문제로 세지 않았다.

- `npm run lint`, `npm run typecheck`: 통과.
- `npm test`: 18파일·89개 통과.
- `DUO_TEST_PORT=3411 npm run test:e2e -- --workers=1`: **32개 통과(2.2분)**.
- `DUO_TEST_PORT=3412 npm run test:admin`: **41 통과·1 실패(4.2분)**. en/light/768 가져오기에서
  입력 방식 Selector를 열고 표시된 CSV option을 클릭하는 단계가 60초 timeout에 도달했다.
- `DUO_TEST_PORT=3414 npm run test:admin -- --grep 'import CSV.*en light 768' --repeat-each=3`:
  **3개 통과**. 원인은 미확정이며 전체 관리자 E2E 통과로 바꿔 보고하지 않는다.
- `DUO_TEST_PORT=3415 npm run test:e2e -- --grep 'language menu' --repeat-each=10 --workers=1`:
  **10개 통과**. 과거 A08의 원인을 수정한 것은 아니므로 T064를 완료하지 않았다.
- `npm run build`: 기존 Turbopack CSS 포트 바인딩 EPERM 실패.
- `npm run build -- --webpack`: 컴파일·타입·정적 페이지 생성 통과.
- `git diff --check`: 통과. 보고서·작업 목록 외 제품 구현 변경이나 배포는 수행하지 않았다.

확정 R01과 원인 미확정 R02는 각각 T066/T067로 미완료 등록했다. 검사 단계 T065만 완료했다.
파일별 위젯·source hash 목록과 독립 probe·브라우저 기록은 `test-results/astryx-reaudit/`에 보존했다.
실패 trace는 `test-results/admin-3412/`에 보존했다. 검증은 Chromium/격리 로컬 DB 기준이다.
로그: `/tmp/duo-astryx-reaudit-{unit,public,admin,import-repeat,language,build,webpack}.log`.

## CI failure investigation and parallel verification — 2026-10-30

The latest eight GitHub Actions runs were failures. The inspected initial run
40855538941 and recent runs 40977211376, 40978497291 and 40982113358 all passed
lint/types/unit/DB setup/DB tests, then failed `npm run test:admin`. Public E2E,
build and production checks were skipped because they followed that step.
Latest run: https://github.com/yono92/is-duo-ready/actions/runs/40982113358
(09:49:42–09:59:17 KST, 9m35s total; admin step 7m53s, 37 passed / 2 failed).
The preceding run took 7m15s, with 5m44s in the admin step.

Observed failures and scope:
- Latest/recent icon test: clicking the card surface left the browser on the
  listing instead of its detail URL. The test now waits for Astryx's effect-set
  `data-pressable-container` marker and clicks the visible app heading. Image
  loading alone does not establish delegated handler readiness. The remote log
  establishes lost navigation, not a proven hydration-only cause.
- Latest import test: the selected option moved, another panel intercepted the
  pointer, and the option disappeared until the 60s test timeout. The existing
  uncommitted globals.css change limits smooth scrolling to hash navigation;
  it predates this investigation and is part of the tested local source, but
  is absent from the failing remote HEAD. This investigation adds no new CSS
  workaround and does not mark the separate T064/T067 investigations complete.
- Previous import accessibility failure: axe reported a missing document title.
  The login helper returned immediately after clicking the import link. It now
  asserts the destination URL, import heading and non-empty title before using
  or scanning the destination. The axe rule remains enabled.
- Initial run also failed mobile detail overflow assertions. Those are historical
  failures, distinct from the latest two; current local public-data checks pass.

Workflow changes preserve every existing gate and the `verify` check name:
static checks, fixture browsers, two admin shards, and build/DB/production checks
run independently. Each admin runner provisions its own temporary database;
`workers: 1` preserves serial permission mutations. `fullyParallel: true` allows
individual tests to shard evenly (21 + 21 in the current 42-test suite, rather
than 29 + 13 by file). Matrix fail-fast is disabled. Failure traces/screenshots
are uploaded for seven days with a commit-pinned official action. Retry counts
remain zero and test timeouts are unchanged. The final verify job requires all
job results to equal success.

Validation on the current checkout (which already contains unrelated pending
product changes):
- `npm run lint`: PASS.
- `npm run typecheck`: PASS, including a final run after test/config changes.
- `npm test`: 89 PASS across 18 files.
- `npm run test:db`: 16 PASS in a temporary DB.
- Baseline targeted icon/import-accessibility reproduction: 5 PASS (15.4s)
  before this investigation's test changes. Local success alone does not prove
  the remote icon failure's exact cause.
- `DUO_TEST_PORT=3421 npm run test:admin`: 42 PASS (3.0m).
- `DUO_TEST_PORT=3423 npm run test:admin -- --grep 'stored icons|import accessibility'`:
  5 PASS (20.9s), using the new fullyParallel setting with one worker.
- The same targeted subset run with the actual `--shard=1/2` and `--shard=2/2`
  arguments at port 3424: 3 PASS (13.3s) + 2 PASS (6.9s), each invocation
  provisions and drops a different temporary DB.
- `DUO_TEST_PORT=3422 npm run test:e2e`: 32 PASS (59.5s).
- `npm run build`: FAIL, both ordinary and permission-expanded attempts hit the
  existing Turbopack CSS process/port-binding EPERM. Remote failed runs never
  reached build; this local restriction is not their observed failure cause.
- `npm run build -- --webpack`: PASS.
- `npm run test:production`: all 3 fixture/auth/asset boundary scenarios PASS
  against the Webpack output.
- `npm run test:production:db`: PASS, both locales and published-only/private
  boundaries, against the Webpack output and a temporary DB.
- Official actionlint 1.7.12 (download checksum verified): PASS for ci.yml;
  Ruby YAML parse and targeted git diff whitespace checks also PASS.

No remote commit/push, CI rerun or deployment was performed. Remote success and
wall-clock improvement remain unmeasured; the tested local source includes
pre-existing uncommitted fixes and must not be equated with GitHub HEAD.
Logs: `/tmp/duoready-ci-{admin,admin-repeat,e2e,db,lint,typecheck-final,unit,build,build-elevated,webpack,production,production-db}.log`.

## CI rollout and renderer mount timing — 2026-10-30

Commit 394ad19 was pushed to main. Run 40995536652 finished in 5m09s
(12:06:59–12:12:08 KST), with lint/types/unit and build/DB/production boundaries
passing, but all three browser jobs failing. This is not a green CI result.
The previous latest failing run took 9m35s; different failure locations mean
the shorter elapsed time alone does not establish completed verification.

The uploaded traces show navigation requests returning HTTP 200 in about
0.2s while the old screen/URL remained. Waiting for the card's hydration marker
was insufficient. A local copy of exactly 394ad19 passed the original 28 public
tests once, showing the timing sensitivity. Waiting for the device's ready
state did not fix the issue (30 passed/2 failed on the broader working tree);
Webpack dev also retained a pagination failure and logged App Router dispatch
before initialization plus an update-before-mount warning. These experiments
were reverted; no rules were disabled, assertions relaxed or retries added.

A diagnostic copy with only the 3D scene removed passed the two navigation
cases. Deferring Canvas creation to a cancellable animation frame scheduled
from DeviceScene's mount effect retained 3D and passed both cases. The original
Turbopack dev server then passed those cases five times each: 10 PASS (54.2s).
On the exact remote source plus that fix, the isolated icon/public-data/import
subset passed 10 tests (1.5m, Webpack dev comparison). This supports a renderer
mount timing issue; it does not establish a general Next.js or GPU defect.

The committed fix starts Canvas after the page commit. Existing 3D ready,
interaction, fallback and production gates remain in place. Fixture CI uses
one browser worker to avoid competing software WebGL renderers on the runner;
admin runners already used one worker, and independent CI jobs still run in
parallel. Both dev test configs retain their original Turbopack command.

Local lint/types/unit89 PASS after the fix. The second remote run is pending
at this commit; final CI results will be recorded separately. No manual
deployment or database content mutation was performed.

## CI renderer isolation follow-up — 2026-10-30

Run 40998808484 for 276ced4 still failed (admin shards: 19/20 and 18/19;
fixture browsers: 23/28). Static checks and default Turbopack build/DB/production
boundaries passed. A one-frame mount delay is therefore insufficient on the
Linux runner despite the earlier local repetitions; it is not a resolved CI.

Installed R3F 9.8.2 Canvas automatically bridges ancestor React contexts and
Activity visibility via its-fine 2.1.1. The device scene needs only explicit
view/angle/callback/ref props. Its Canvas now lives in a separately managed,
client-only React DOM root, so the bridge cannot inherit App Router contexts
or join a page's transition. Props are updated from effects; frame creation
is cancelled on cleanup and the root is unmounted in a microtask to avoid
unmounting a second root synchronously during another React commit. The
existing Canvas resize/DPR handling, error boundary and all scene content are
retained. No test assertions, retry counts or timeouts changed in this follow-up.

Local validation: lint/types PASS; unit89 PASS; CI-mode public32 PASS (1.4m),
including six live WebGL manipulation/blur/context-loss cases; the exact
remote-source admin icon/import/public-data subset10 PASS (53.8s). The remote
run for this follow-up is pending at this commit. Earlier failed rollout
results remain above.

## CI readiness and document-locale follow-up — 2026-10-30

Run 40999855601 for 6ec9f2b still failed: fixture26/28 (both remaining cases
involved locale switching), admin2/2 passed19/19, admin1/2 passed18/20
(icon navigation plus an option click timeout). Renderer isolation was not a
demonstrated remote fix and is fully reverted to the original device-scene.tsx.

The earlier ready-state experiment's two local failures were strict-selector
violations: a hidden Next Activity tree retained a second device-model node.
They were not ready-state timeouts. The new test helper scopes the model to
CSS-visible nodes, waits for exactly one, then for the existing ready or
unavailable state with the same 30s budget used by device tests. Home controls
are exercised after that prerequisite, including fresh home documents after
locale/detail round trips. Navigation assertions and global test timeouts
remain unchanged.

Selector tests instantly center the trigger before opening its popover, then
click the visible option and assert its actual selection. No forced clicks
or direct form-value mutation are used. This prevents Playwright's option
scrolling from moving the anchor and closing the popover mid-click.

Locale switching now uses next-intl getPathname plus location.replace to load
the complete translated document. URL path/query, locale-cookie negotiation,
KR region, themes and keyboard menu behavior remain covered. This deliberately
replaces the cross-locale client transition; other navigation is unchanged.

Local results: locale/root/history/menu scenarios repeated3 times each:9 PASS
(38.1s); public32 PASS (2.1m); full isolated admin42 PASS (4.0m); an additional
locale/detail/history scenario with device readiness repeated3 times:3 PASS
(34.5s). React skill checklist reviewed event-only browser access, lifecycle
cleanup (custom root removed), native keyboard behavior and URL preservation.
Remote verification of this smaller fix remains pending at this commit.

## Full official-wording rescan — 2026-10-30

Owner requested another whole-directory source check. Used the Supabase connector to read a
fixed baseline of 1,000 existing App Store identities, private support/evidence and public
snapshots. No database write, administrator approval, migration, publication or deployment
was performed. End-of-run connector SELECT confirmed registered1,000/draft5/public995,
supported74/planned0/unknown921/unsupported0.

- Latest KR Lookup: 1,000/1,000 successful. Captured release notes, descriptions, actual
  version and per-response observation times via the existing bounded/validated batch API
  (maximum20/request,3-second spacing and existing retries). A sandbox DNS failure initially
  recorded40 network failures; the authorized network retry replaced those failed rows.
  Final failure count0; failed fetches were never interpreted as lack of support.
- Public KR product pages: 1,000/1,000 successful, final failures0. Requested two at a time
  with750ms between pairs,20-second timeouts,4MiB limits and bounded retries. Validated KR
  product identity before extracting its description and embedded version history. Scanned
  19,692 version records, up to25/app. Completion2026-10-30T04:17:04.385Z.
- Excluded customer reviews, recommended apps and general compatible-device lists as
  support proof. Supplemented with three actual KR Apple Duo editorial collections and
  selected current-feature passages in the KR Apple announcement dated2026-10-22. Its
  forward-looking Outlook wording became a planned candidate, not current support.
- Directly reviewed device-relevant candidate wording and documented generic foldable,
  preparation, bug-only and unrelated-name cases. Additional support-evidence candidates90,
  planned candidate1, unresolved keyword-review candidates0. All90 are existing published
  unknown apps. This is AI-assisted source review, not administrator publication approval.
  Existing supported74 exact evidence excerpts were all reobserved in current source text
  or embedded history. No support cancellation or invented first-support/test/review date.
- Preserved material qualifications: Wide Web outer-display-only; VoidLink explicitly
  simulator-tested by its developer; The Outsiders current support versus future enhancements.
  Missing text is not evidence of unsupported behavior. Developer sites, every historical
  version, visual badge observation and physical devices were not comprehensively checked.
- Completed-manifest resume verified with global fetch disabled: both commands succeeded,
  source SHA-256 values and original observation/completion times unchanged. Independent
  report assertions checked1,000 unique baseline IDs,1,000 successes per source,90 published
  unknown candidates with source records,74 reobserved original claims and no pending review.

Versioned read-only CLIs: scripts/rescan-app-evidence.ts and scripts/rescan-app-pages.ts.
Source manifests, private baseline, per-app reviewed originals/reasons, supplemental source
hashes and final verification are ignored0600 files. Durable source links and scope are in
docs/evidence-review-2026-10-30.md. The temporary report generator initially had a template
quoting error; corrected it and rejected missing evidence URLs before producing the report.

Checks: npm run lint PASS; npm run typecheck PASS; npm test18files/89tests PASS;
DUO_TEST_PORT=3447 npm run test:e2e32Chromium tests PASS(1.2m). First E2E server start hit
local sandbox listen EPERM; retry with authorized local execution passed. Default npm run
build failed on the existing Turbopack CSS process/port EPERM even on retry; isolated
DUO_TEST_RUN=1 DUO_TEST_PORT=3448 npm run build -- --webpack PASS. Only test-generated
3447/3448 tsconfig include entries were removed afterward; concurrent pre-existing entries
were preserved. Formatting of both new scripts and final diff whitespace checks passed.

## CI remaining scenario budgets and shard balance — 2026-10-30

Run 41001179921 for 82eb2e8 passed both admin shards (39 tests), static
checks and build/DB/production boundaries. Public browsers passed26/28. The
remaining failures hit the overall30s test budget: root negotiation during an
unnecessary model wait on a later URL-only document, and the multi-document
search/history scenario near its final reset assertion.

Root negotiation now waits for the device only before the first interactive
menu; later cookie/explicit-locale URL assertions do not wait for unrelated
GPU work. The language-selection helper performs only that action. The
search/history scenario explicitly waits for the new homepage device before
clicking its card and has a60s total budget because locale changes now load
several full documents (matching existing long browser cases). Individual
navigation/assertion limits and retry counts are unchanged. These are scoped
scenario changes, not a global timeout increase.

Both cases repeated3 times each locally:6 PASS (50.2s), with lint/types PASS.
The workflow now runs public browsers as two14-test shards and admin browsers
as three13-test shards on the committed source. Every runner still has one
browser worker; the databases remain independent. All gates and the verify
aggregator remain required. Official checksum-verified actionlint1.7.12 PASS.
Remote completion and elapsed time for this commit remain pending.

## CI rollout completed — 2026-10-30

Main commit: 16aaacd0b787e50ae3adbe17e52550d92cf33a73.
Run: https://github.com/yono92/is-duo-ready/actions/runs/41002311291
Final status: completed / success, including verify.
KST:13:20:07–13:24:47, total4m40s (all8 jobs successful). The initially
inspected failing run took9m35s; this successful complete run took295s less
(about51% shorter). This is a measured single-run comparison, not a latency SLA.

Exact committed-source results:
- Lint and typecheck PASS; unit78 PASS across16 files.
- Fixture browsers:14 +14 =28 PASS.
- Isolated admin browsers:13 +13 +13 =39 PASS.
- Isolated DB integration:15 PASS.
- Default Turbopack production build PASS.
- All3 fixture/auth/asset production guard scenarios PASS.
- Production DB public/private, both locales, history/sitemap/admin robots PASS.
- Final verify aggregator PASS.

All product/workflow/test fixes are pushed to main. Final completion evidence
is recorded here in the working documentation; no extra documentation-only
CI rerun was triggered. Existing unrelated local product changes were not
included in these CI commits. The temporary renderer refactors remain fully
reverted.

## Latest source release validation and Git synchronization — 2026-10-30

The owner requested replacing the current production version with the latest local source.
Inspection confirmed production dpl_A1sJRTbHmEVR4QSLvC4tUs7p6pz3 came from main
16aaacd0b787e50ae3adbe17e52550d92cf33a73 at 13:20 KST. That commit lacked the
uncommitted Recharts overview previously deployed as a working-source snapshot.
The latest release therefore includes the existing public overview, single-statement
published statistics, Astryx public/admin changes, import/data-quality tooling and
associated tests/specifications in Git so subsequent main deployments retain them.
No production data, evidence decisions, schema, environment values or protection changes
are part of this release. Ignored credentials/data/development artwork and generated
Next type paths are excluded from the source commit.

Verification of the unchanged working source:
- npm run lint: PASS, zero errors; one warning in ignored local .data research code.
- npm run typecheck: PASS.
- npm test: 18 files / 89 tests PASS.
- DUO_TEST_PORT=3461 npm run test:e2e -- --workers=1: 32 Chromium tests PASS (2.0m).
- npm run test:db: 16 isolated database integration tests PASS.
- DUO_TEST_PORT=3462 npm run test:admin: 42 Chromium tests PASS (4.1m).
- npm run build: failed on existing local Turbopack CSS process/port EPERM.
- npm run build -- --webpack: PASS; production route generation completed.
- npm run test:production: all three fixture/auth/artwork guard scenarios PASS.
- npm run test:production:db: published/private, both locales, sitemap/detail/history
  and administrator crawler boundaries PASS using a disposable local database.
- Changed-source hashes were unchanged throughout verification. Credential-pattern
  scan of changed files found no matches; this is a bounded check, not a security audit.

Rollout uses the existing yonos-projects-8566d4cb/is-duo-ready project, Git main and
Node 22. Deployment and CI results must be checked separately from local validation.
The final commit/deployment IDs, public browser/HTTP checks and CI results are retained
in the ignored .data/release/latest-source-release-result.json release record.

## Apple-style support overview and save-navigation synchronization — 2026-10-30

The latest-source commit 0bc7ce5 was pushed and its Git production deployment
dpl_E6PVr5k3sU5zyHT7R1BFFSL4KoEj became READY on the existing public domain.
Public checks confirmed 995 published apps, 74 supported / 7.4%, 921 unverified / 92.6%,
Recharts, both locales, desktop/mobile layouts, keyboard tooltip and zero observed
browser/runtime errors during the bounded check. The working tree was clean.

That commit's CI run 41015505051 passed public browsers, types/unit and build/DB
boundaries but failed one of 42 admin browser tests. The retained trace shows the save
POST returned HTTP 200 and a valid x-action-redirect after 4828.769ms; the following
5s URL assertion expired before the new route committed. The save test now registers
page.waitForURL together with the submit click, then retains the original URL/status
and publication/archive assertions. No timeout/retry setting or product save behavior
was changed. The corrected complete scenario passed five consecutive local repetitions
on an isolated database (22.0s). Remote verification remains separate.

The user's follow-up requested a more Apple-like chart. The overview now uses an actual
Astryx Card with a 48px/40px support count, secondary percentage, right-aligned published
total, 12px rounded Recharts track and compact dot/count legends. Unknown dots and
segments use the same existing theme token. The actual Astryx tooltip appears above
the track; keyboard focus remains visible. SSR counts, zero-segment handling, true
proportions, both locales/themes, source labels and fixture boundaries are preserved.
No new imagery, database changes or dependency changes were introduced.

Checks:
- lint PASS (same single warning in ignored .data research code), typecheck PASS.
- 18 unit files / 89 tests PASS.
- DUO_TEST_PORT=3466 npm run test:e2e -- --workers=1: 32 Chromium tests PASS (1.9m).
- Corrected admin save/review/archive scenario repeated five times: 5 PASS.
- npm run build -- --webpack PASS; all three npm run test:production scenarios PASS.
- Default local Turbopack was not repeated after the already established process/port
  EPERM; the remote default build is checked independently.
- Prettier for edited code and git diff --check PASS.
- Actual local screenshots: Korean light desktop and English dark 360px. No horizontal
  overflow; all four fixture segments are 12px high. Fixture/sample wording remains
  explicit; these example counts are not production support claims.

The final Git commit, Vercel deployment, CI and public browser verification are stored
in ignored .data/release/apple-chart-release-result.json. Safari/Firefox and physical
devices are outside this Chromium check.

## Detail evidence dates and registration history — 2026-10-30

The user's final direction removes the evidence publication/release date UI entirely,
including the unknown-date placeholder. Existing source dates remain stored; no release
dates were backfilled and no database/schema or production deployment was changed.
App-scoped history excludes initial registration before counting/pagination, and the
detail section is omitted when no subsequent changes exist. Global updates retain
registrations with a localized directory-registration label and omit initial batch
reasons. Same-status corrections use a correction label instead of a repeated status
arrow; actual support transitions and public correction reasons remain visible.

Checks:
- npm run lint PASS, with the existing single unused-variable warning in ignored
  .data/evidence-rescan-2026-10-30/review.mjs; npm run typecheck PASS.
- npm test: 18 unit files / 89 tests PASS.
- npm run test:db: 16 isolated PostgreSQL tests PASS, including registration-only empty
  detail, global registration preservation, same-status correction, real status change,
  page clamping and archived/private data boundaries. The sandboxed connection initially
  failed with EPERM; the authorized local test rerun passed and cleaned up its test DB.
- DUO_TEST_PORT=3477 npm run test:admin -- public-data.spec.ts: final 6/6 Chromium PASS
  (37.4s). ko/en × light/dark verify that even a populated publication date is omitted,
  registration-only detail has no history heading, same-status evidence corrections
  become visible, and initial reasons remain hidden in detail/global feed. Existing
  status-change, redirect, invalidation, archive, HTML safety and outage checks pass.
  Initial run: 4 failures were caused by the new correction creating two app links in
  the global feed; the test now targets the registration row by its localized label.
  No product change or timeout/retry increase was needed for those failures.
- DUO_TEST_PORT=3478 npm run test:e2e -- --workers=1: 32/32 Chromium PASS (1.8m).
- npm run build: FAIL with the already observed Turbopack internal process/port EPERM
  in device-preview.module.css, including one escalated retry. npm run build -- --webpack:
  PASS, including TypeScript, static generation and build traces. Default Turbopack is
  not reported as passing.
- Edited-code Prettier and git diff --check PASS. Reviewed public-ko-light-360.png
  and public-en-dark-1440.png from isolated tests: no evidence date or initial-history
  section, readable source links/quotes, existing information-updated date retained.

No commit, push, deployment, new external project, production write or new asset was
performed. Browser coverage is Chromium; physical devices, Safari and Firefox were
not exercised. Test-generated next-env.d.ts/tsconfig.json path changes were removed.

## Methodology copy and support-status clarity — 2026-11-02

Requested on 2026-10-30: rewrite the Korean methodology page in conversational
haeyo style with question headings, and align the English explanation. The Info
messages now explicitly distinguish unverified support from an official developer
statement of non-support. Existing status labels and evidence/publication rules,
information-update versus device-test dates, evidence preservation on fetch failure,
and the KR store region independent of display language remain unchanged.

Checks:
- npm run lint PASS with the existing unused-variable warning in ignored
  .data/evidence-rescan-2026-10-30/review.mjs; npm run typecheck PASS.
- npm test: 18 files / 89 tests PASS.
- DUO_TEST_PORT=3488 npm run test:e2e -- --workers=1: 32/32 Chromium PASS (1.8m).
  The earlier 3486 run had 21 passes and 11 timeouts in WebGL/readiness, navigation
  and keyboard scenarios. The fresh full rerun passed without product/test changes
  or increased timeouts; no root-cause fix is claimed for those earlier failures.
- npm run build -- --webpack PASS. npm run build FAIL in both sandboxed and
  escalated runs with the previously recorded Turbopack process/port EPERM in
  device-preview.module.css; the default build is not reported as passing.
- Playwright CLI checked every Info message, locale, theme and horizontal overflow
  at ko/en × light/dark × 360/1440px: all 8 combinations PASS. Screenshots under
  /tmp/duo-methodology-review/ were captured; Korean light 360px and English dark
  1440px were visually reviewed. No clipped text or horizontal overflow was found.
- Prettier for both message dictionaries and git diff --check PASS.

Validation used the existing working tree, including unrelated pending detail/history
changes. The requested commit includes only the Info message changes, their 001
spec/plan/tasks and this verification entry; pending changes are preserved separately.
No database/schema or dependency changes and no direct deployment were performed.
Chromium was checked; Safari, Firefox and physical devices were not exercised.


## 001 — 기기 커버 화면 좌우 정정 (2026-11-02, Asia/Seoul)

사용자가 지적한 닫힌 기기의 좌우 배치를 Apple 공식 이미지
(https://www.apple.com/kr/iphone-duo/images/overview/media-hero/hero_startframe__fcol1x2us8i2_large.jpg)
와 대조했다. 공식 이미지의 커버 화면 정면은 왼쪽 힌지·우측 상단 카메라 홀이다.
기존 모델은 내부 화면 정면 기준 오른쪽 패널에 커버 화면이 있어 닫았을 때 반대였다.
커버 화면을 왼쪽 패널 뒷면으로, 후면 카메라를 오른쪽 패널 뒷면으로 교환했다.
커버 베젤의 후면 외곽·힌지 쪽 모서리와 카메라 홀 위치도 맞췄다. 회전·접힘 부호,
UV·블러·조작·번역·fallback 로직은 유지한다. 외부 이미지나 새 의존성은 추가하지 않았다.

- npm run lint: PASS, 기존 .data/evidence-rescan-2026-10-30/review.mjs의 unused variable 경고 1건.
- npm run typecheck: PASS.
- npm test: 18 files / 89 tests PASS.
- 첫 제한 환경 E2E 시도: 127.0.0.1:3396 listen EPERM으로 시작 실패.
- 권한을 확장한 DUO_TEST_PORT=3396 npm run test:e2e: 30 PASS / 2 FAIL.
  두 초기 기기 테스트는 ready 이후 canvas를 찾지 못했다. 이 실행 초반 device-scene.tsx
  주석 저장과 HMR이 겹쳤으며 원인을 확정하지 않는다. 소스 수정 없이 새 서버에서
  같은 포트로 두 시나리오를 재실행: 2/2 PASS (19.5s). 나머지 30개는 반복하지 않았다.
  ko/en 회전·초기화·접힘, 모바일 터치, 블러, reduced motion, WebGL fallback 및 axe 포함.
- npm run build: Turbopack CSS 프로세스의 포트 바인딩 EPERM으로 FAIL.
- npm run build -- --webpack: PASS. 기본 Turbopack 통과로 보고하지 않는다.
- git diff --check: PASS.

IAB 로컬 화면에서 닫힘·yaw 89°로 커버 화면 정면의 왼쪽 힌지와 우측 상단 홀을 확인했다.
output/playwright/duo-cover-hinge-left.png에 페이지 맥락을 포함해 저장했다.
재실행에서 생성한 test-results/device-ko-back.png의 카메라 왼쪽·커버 오른쪽 배치와
펼친 내부 화면·접힌 화면도 직접 확인했다. Chromium/IAB 검증이며 물리 기기 검증은 없다.
공유 작업 폴더의 다른 진행 중 변경은 보존했다. 커밋·푸시·배포는 수행하지 않았다.


## 발표일 기능·DB 컬럼 제거 — 2026-11-02

사용자 요청으로 관리자 날짜 입력·제안 표시·CSV 열·메시지·입력 검증·조회 SQL·공개 DTO와
사용하지 않는 DateInput export를 제거했다. src/·scripts/에서 announced_at/announcedAt
참조는 0개다. 이전 발표일 CSV 열은 unknown-header 오류로 거부하고, 예전 관리자 payload의
필드는 whitelist에서 제외한다. 과거 수집 원본·001–006 마이그레이션·불변 감사 이력은 보존했다.

007_remove_evidence_announcement_date.sql은 기존 checksum runner로 원자적으로 실행한다.
SECURITY INVOKER와 기존 grants/RLS를 유지한 save/publish/import 함수 및 날짜 없는
fingerprint로 교체하고, 근거 ID를 유지하며 현재 공개 JSON·가져오기 후보를 정리한 뒤
컬럼을 DROP한다. 날짜만 다른 근거/제안의 충돌은 변경 전 23505로 중단한다. CASCADE나
근거·이력 삭제는 없으며 검토일/지원 변경일을 갱신하지 않는다.

로컬 적용:
- 적용 전 근거 22개, 날짜 값 0개, 날짜 제외 중복 0개.
- 비공개 백업: .data/migrations/before-007-local-1793576116165.json (0600).
- 007 적용 후 information_schema에 컬럼 없음, 근거 22개 ID 보존, 이력 hash 동일.
- 실제 변경 테이블은 evidence, import_rows, import_proposals뿐이었다. 로컬 공개 스냅샷은
  기존에 없었으며, 공개 스냅샷 정리는 별도 격리 업그레이드 테스트에서 확인했다.

검증:
- npm run lint PASS (ignored .data 연구/병행 수집 코드의 unused-variable 경고 2개, 오류 0).
- npm run typecheck PASS; npm test 18파일/89개 PASS.
- npm run test:db 최종 17/17 PASS. 새 테스트는 006의 실제 날짜 있는 자료에서 007로
  업그레이드, 근거/제안 중복별 롤백, 재적용 무변경, ID·기능 연결·검토/감사 이력 유지,
  기존 payload 재저장·재가져오기 중복 방지와 익명 DTO를 확인했다.
- DUO_TEST_PORT=3488 npm run test:e2e -- --workers=1: 32/32 PASS (2.3m).
- DUO_TEST_PORT=3487 npm run test:admin -- import.spec.ts public-data.spec.ts:
  최초 21 PASS / 2 FAIL (4.7m). ko dark 360/768은 날짜 저장 전의 Selector 옵션 클릭에서
  60초 만료됐다. trace에서 레이아웃 이동 후 다른 하위 트리가 클릭을 가로채고 메뉴가
  닫힌 것을 확인했다. 초기 trace는 .data/verification/announcement-retirement-initial-failures에
  보존했다. 테스트 로직·timeout·retry 변경 없이 새 서버에서 해당 2건만 재실행: 2/2 PASS
  (22.4s). CSV 재입력·편집·공개·두 언어/테마·반응형·axe·공개 상세 23개 고유 시나리오를
  모두 통과했지만 최초 전체 실행의 실패를 통과로 바꾸어 기록하지 않는다.
- npm run build는 기존 Turbopack CSS 프로세스/포트 EPERM으로 FAIL.
  npm run build -- --webpack PASS (TypeScript·정적 생성·traces 포함).
- 변경한 코드의 Prettier와 git diff --check PASS. 테스트가 추가한 3487/3488 설정만
  정리했고 병행 작업의 3490 경로·기기 UI·자료 갱신 변경은 보존했다.

운영 DB/배포에는 아직 적용하지 않았다. 기존 운영 관리자 SQL이 삭제 대상 컬럼을 참조하므로
호환되는 코드 배포 후 기존 hosted migration runner로 적용해야 한다. 이번 작업은 새 외부
프로젝트·운영 쓰기·배포·커밋·푸시를 수행하지 않았다. Chromium 외 실기기 검증은 없다.

## KR ranking and official support refresh — 2026-11-02

The owner requested a fresh source check and explicitly allowed adding missing highly
ranked apps beyond the prior 1,000-app cap. Scope: official KR overall free/paid top
100 plus free/paid top 20 across the 22 mapped categories, and a fresh source check
of the existing 1,000 apps. The fixed baseline and content backup exclude credentials,
auth accounts, visitor submissions and worker leases.

Results:
- 46 official chart scopes, 885 unique priority apps: 699 existing + 186 new. Overall
  charts had 29 new apps and genre top-20 charts had 184; 27 overlap. New KR metadata
  and product pages: 186/186 success; 2,939 embedded version records inspected.
- Existing Lookup and product pages: final 999/1,000 successes each; 19,717 embedded
  version records. App Store ID 364222241 remained notFound/HTTP404 after rechecks.
  Existing content/status was retained; no permanent delisting or non-support claim.
  Another initial page HTTP403 cleared on the single resumable rerun.
- Original official support quotes reobserved for all 74 existing supported apps.
- Production now has 1,186 registered, 1,181 published, 5 unchanged Medical drafts;
  published status counts: supported188 / planned1 / unknown992 / unsupported0.
- Supported increased by 114: 90 previously unreflected, now rechecked candidates
  from the October30 research + 24 newly identified in this refresh (9 existing apps,
  15 newly ranked apps). These are not all newly released since the prior scan.
  Outlook uses planned based on Apple's upcoming-update statement, not assumed release.
- New apps used the existing import/save/publish flow; support changes used save/publish
  with a second save to confirm the reviewed translation state. All updated ko/en
  summaries are current. Review notes distinguish AI-assisted source review, source
  observations and actual publication time from named human review or device testing.
  External-screen-only and simulator-only limitations remain explicit.
- First supported correction batch changed100 rows (99 supported + planned1). A final
  complete-history sweep found 6 more explicit support passages, so the next dry-run/
  apply changed6 and skipped100. No retries/timeouts or product tests were weakened.
- Repeated ranked batch: created0/existing186. Repeated support batch: changed0/skipped106.
  Before/after replay hashes matched for all16 content/provenance tables, with no new
  review/public history timestamps or duplicate apps. Existing supported statuses,
  support versions and source quotes remained intact; unrelated public rows unchanged.
- 25 content-quality rules: errors0. Expected warnings:5 unmapped Medical drafts and
  41 historical/editorial/announcement quotes absent from latest release notes. Those
  warnings do not erase the separately verified historical evidence.
- Anonymous role saw0 draft entries and0 draft icons. Total app icon records1186.
- Live ko/en home stats: total1181 / supported188 / planned1 / unknown992. Both locale
  homes plus seven representative app details (16 HTML checks) returned200 with
  matching DB summaries. FoxPeek icon returned200/image, 22,836 bytes; live SHA-256
  matched stored metadata.

Repository checks in the current shared working tree: lint PASS (the existing ignored
research .mjs unused-variable warning), typecheck PASS, 18 unit files /89 tests PASS,
17 isolated PostgreSQL tests PASS, DUO_TEST_PORT=3490 npm run test:e2e -- --workers=1:
32 Chromium PASS (2.2m). npm run build failed with the previously recorded Turbopack
process/port EPERM; npm run build -- --webpack passed. Unrelated product edits continued
in the shared working tree, so these are time-scoped checks and not an immutable app
release verification. Only this task's generated3490 tsconfig includes were removed.

This operation changed production content through the existing project, with snapshots,
dry-runs and explicit owner-authorized apply. No production schema, new external project,
app deployment, scheduler, local catalogue content, Git commit or push was performed.
The DB tests used their isolated test database. Detailed source links and counts are in
docs/data-refresh-2026-11-02.md; private inputs, scripts, results, quality/HTTP evidence
and the replay hashes are under .data/refresh-2026-11-02/ and docs/data/.


## 메인 무료·유료 인기순 — 2026-11-02

기본 정렬을 KR 전체 무료 인기순으로 바꾸고 기존 Astryx 메뉴에 유료 인기순을 추가했다.
공식 지원 우선·최근 변경·이름순과 검색/상태/카테고리/언어/페이지 URL을 유지한다.
카드는 선택한 차트의 순위만 표시하고 미확인 순위 앱도 이름/slug 순으로 뒤에 유지한다.
차트 출처·수집일을 표시하며 카테고리 순위를 전체 순위와 혼합하거나 다시 번호 매기지 않는다.
테이블/관측이 없을 때는 이름순 대체를 명시한다. 실제 DB 오류를 빈 순위로 숨기지 않는다.

008_app_chart_rankings.sql은 별도 현재 순위 테이블과 published-only 읽기/admin-only 쓰기
RLS·제약·인덱스를 추가한다. 동기화 CLI는 완료된 KR 전체 무료/유료 각 100건을 검증하고
기존 App Store ID만 연결한다. 두 차트를 원자적으로 교체하고 오래된 관측을 거부한다.
지원 상태·근거·검토일·지원 변경일·이력·앱 수는 변경하지 않는다. 기존 curated-content
백업/가져오기 경로는 그대로 두며 순위는 별도 CLI로 연결한다. 사용법은 docs/rankings.md.

로컬 데이터: 008 적용 1건. 2026-11-02 08:27 KST에 수집된 실제 전체 차트 manifest로
CLI dry-run과 apply를 실행해 등록된 무료 8개/유료 5개를 연결했다. 로컬 앱은 초안이므로
익명 공개 순위나 운영 1,181개 전체 연결을 검증한 것으로 주장하지 않는다. 가짜 순위는
격리 테스트 DB에만 사용했다. 운영 migration/동기화·코드 배포·스케줄러는 실행하지 않았다.

검증:
- npm run lint PASS (기존/병행 작업의 ignored .data unused-variable 경고 2개, 코드 오류 0).
- npm run typecheck PASS. npm test: 최종 19파일/93개 PASS. URL 기본값/round-trip,
  순위 없는 앱 보존, 원래 정렬, 무료/유료 출처 문구의 실제 ICU 포맷과 데이터 검증 포함.
- npm run test:db: 최종 18/18 PASS. 실제 RLS, 서로 다른 무료/유료 순서, 초안 순위 비공개,
  카테고리/상태 필터·전역 집계 유지, 중복 동기화, 오래된 두 번째 차트에서 전체 롤백,
  지원/이력 불변, 008 미설치 대체 조회, 기존 콘텐츠 전송과 006→007 업그레이드 포함.
- DUO_TEST_PORT=3498 npm run test:e2e -- --workers=1: 최종 32/32 PASS (1.8m).
- DUO_TEST_PORT=3497 npm run test:admin -- public-data.spec.ts: 최종 7/7 PASS (43.5s).
  실제 순위가 있는 가상 앱의 무료→유료 순서 변경, unranked 보존, source URL, ko/en,
  360px 다크/1440px 라이트, axe·가로 넘침과 기존 상세/정정/보관 흐름을 확인했다.
- 초기 브라우저 실행에서 정렬 옵션이 status Select에 들어간 연결 실수와 하이픈이 든
  ICU select 키 오류를 발견해 수정하고 ICU 회귀 검사를 추가했다. 초기 공개 전체는
  30 PASS/2 FAIL(메뉴와 dev 디렉터리 삭제에 따른 서버 재시작), 해당 2건 새 서버 재확인
  후 최종 전체 32개를 다시 통과했다. 실제 DB 브라우저 7개 재검증 중 3건은 페이지 전환
  중 전역 텍스트가 두 DOM에 잡혀 실패했다. 보이는 article에 검증 범위를 한정한 뒤 최종
  7개 모두 통과했다. timeout/retry 설정을 늘리지 않았다. 초기/중간 trace는 ignored
  .data/verification/ranking-sort-initial-failures 및 ranking-sort-streamed-details에 보존했다.
- npm run build는 기존 Turbopack CSS 프로세스/포트 EPERM으로 FAIL. 최종
  npm run build -- --webpack PASS (타입·정적 생성·traces 포함); 기본 빌드 성공으로 기록하지 않는다.
- 수정 코드 Prettier와 git diff --check PASS. rankings-ko-mobile-dark.png를 직접 확인했다:
  순위 1/2와 미확인 순위 앱의 구분, 유료 선택과 출처 날짜, 작은 화면의 줄바꿈을 유지한다.
  테스트가 추가한 3497/3498 타입 경로만 정리하고 다른 작업 파일/데이터는 보존했다.

커밋·푸시·운영 쓰기·배포나 새 외부 프로젝트 생성은 없다. Chromium 밖의 실제 기기/
Safari/Firefox는 검증하지 않았다. 자동 순위 재수집은 별도 운영 작업이다.

## 인기순 공식 지원 우선 정정 — 2026-11-02

사용자 지적에 따라 무료·유료 인기순의 우선순위를 공식 지원 여부 → 그룹 내 차트 순위 →
이름/slug로 정정했다. 순위 없는 공식 지원 앱도 순위 1위 지원 미확인 앱보다 앞선다.
DB 조회는 페이지 분할 전에 정렬하며 격리 fixture 조회도 같은 규칙을 따른다. 차트 테이블/
관측이 없어도 공식 지원 우선·그룹 내 이름순을 유지하고 ko/en 안내에 명시한다.
공식 지원 필터로 다른 상태를 숨기지 않으며 기존 지원 상태·근거·순위 관측은 바꾸지 않는다.

검증:
- npm run lint PASS (기존 ignored .data 연구 스크립트 경고 2개, 오류 0).
- npm run typecheck PASS; npm test: 19파일/94개 PASS. 두 차트의 지원 여부·순위 혼합,
  순위 없는 지원 앱과 최상위 미확인 앱, 관측 없는 경우를 검증한다.
- npm run test:db: 18/18 PASS. 실제 SQL 정렬, 상태/카테고리 필터와 집계, 차트 테이블
  미설치 대체 정렬, RLS와 지원 이력 불변을 확인했다.
- DUO_TEST_PORT=3497 npm run test:admin -- public-data.spec.ts: 7/7 PASS (50.9s).
  두 지원 앱의 차트별 순서 변경, 순위 없는 세 번째 지원 앱, 마지막의 미확인 1위 앱을
  실제 DB→페이지에서 확인했다. ko/en·360px 다크·1440px 라이트·axe·가로 넘침 포함.
  rankings-ko-mobile-dark.png를 직접 확인해 공식 지원 3개 뒤에 미확인 1위가 있음을 확인했다.
- DUO_TEST_PORT=3498 npm run test:e2e -- --workers=1: 32/32 PASS (1.8m).
- npm run build: FAIL, 기존 CSS Turbopack 프로세스/포트 EPERM 재현.
  npm run build -- --webpack: PASS (컴파일·타입·정적 생성·traces).
- 수정 코드 Prettier 및 git diff --check PASS. 테스트가 추가한 3497/3498 타입 경로만 정리했다.

앞선 커밋·푸시 요청에 이은 정정 커밋으로 이 변경만 main에 후속 푸시한다. 병행 콘텐츠
갱신 문서/데이터는 별도로 보존한다. 새 마이그레이션·운영 DB 쓰기·수동 배포는 없다.
운영 순위 테이블/관측 연결은 기존처럼 별도 릴리스 작업이다. 실기기/Safari/Firefox는 미검증.


## Production administrator setup — 2026-11-02

The owner explicitly requested a permanent administrator and supplied the account email.
Read-only provider queries first confirmed zero existing Auth users and zero administrator rows.
The official server-side Supabase `auth.admin.createUser` API created the password-based account
with confirmed email; its actual Auth UUID was then enabled in `app_private.admin_users`.
No schema/RLS policy, catalogue row, deployment or environment variable changed. The random
password is in ignored `.data/admin/production-credentials.txt`, mode 0600; secret keys,
passwords, email and UUID are omitted from tracked documentation.

Verification on `https://is-duo-ready.vercel.app` with Playwright CLI and the existing Chromium:
- Submitted the real ko administrator email/password form and reached `/ko/admin/apps`.
- All six ko sections (`/admin`, apps, import, collections, reviews, submissions) and the en app
  list returned HTTP 200, retained their requested path and rendered the authenticated logout
  control.
- An explicit private app-icon request returned a successful image response; the authenticated
  collection API returned 200.
- Logged out through the UI; the collection API then returned 401 and the protected app list
  redirected to `/ko/admin/login?error=authRequired`.
- Final provider SQL confirmed email confirmation, enabled administrator membership and zero
  remaining Auth sessions for the account.
- Credential file Git exclusion and 0600 permissions verified. Private browser artifacts are under
  ignored `.data/admin/browser`; no browser storage state or credentials were committed.

The initial restricted-network account attempt failed before creating an identity; the authorized
network-enabled retry succeeded. The CLI's default Chrome path was absent, so verification used
an already installed Chromium executable. During section navigation the browser also logged a
404 for a different app's private icon; the explicitly tested icon passed. No claim that all stored
icons are available is made. Production save/import/publication mutations were not exercised;
T011 retains that broader write-flow gate. No application code changed, so lint, typecheck, unit,
local E2E and build suites were not rerun for this operational account setup.


## 자동 광고 전용 코드 준비 — 2026-11-02

사용자 결정에 따라 홈 중간 고정 광고 공간·CSS·미사용 ko/en 광고 라벨을 제거했다.
수동 광고 단위 ID는 연결하지 않았다. 공통 게시자 ID와 next/script afterInteractive 자동
광고 로더를 추가하고 홈·앱 상세·변경 목록의 실제 콘텐츠에 연결했다.
ADSENSE_AUTO_ADS_ENABLED=true 및 기존 Production/실데이터/HTTPS 경계를 모두 요구한다.
현재 운영 스위치는 변경하지 않았으며 개인정보처리방침·CMP URL·계정 제외 설정과 실제
탐색 중 광고 잔류 검증이 미완료이므로 활성화·배포하지 않았다.

- `npm run lint`: PASS, 0 errors. 기존 .data 관측 스크립트의 경고 3개를 유지했다.
  새 E2E 파일 추가 후 다시 실행해 같은 결과를 확인했다.
- `npm run typecheck`: PASS. 새 E2E 파일의 타입 검사도 아래 Webpack 빌드에서 통과했다.
- `npm test`: PASS, 20 files / 96 tests. 운영 opt-in·환경·실제 콘텐츠 게이트와 색인 독립성을 검증했다.
- `DUO_TEST_PORT=3413 npm run test:e2e`: 초기 로컬 서버 listen EPERM으로 실행 불가.
  로컬 서버 실행 권한을 허용한 재실행에서 기존 32 tests PASS (1.1m).
- `ADSENSE_AUTO_ADS_ENABLED=true DUO_TEST_PORT=3413 npm run test:e2e -- tests/e2e/adsense.spec.ts`:
  ko/en 2 tests PASS (7.6s). 홈 → 가상 앱 상세 → 변경 목록에서 광고 요청 0건,
  홈 고정 공간·수동 슬롯 및 광고 스크립트 부재를 확인했다. 광고 도메인 요청은 감시하고
  발생 시 중단하도록 구성하여 테스트 실패 시에도 실제 광고 트래픽을 보내지 않는다.
  이는 fixture 경계 검증이며 실제 Production 광고 송출/동의 검증이 아니다.
- `npm run build`: FAIL, 기존 device-preview.module.css PostCSS 처리 중
  Turbopack 프로세스의 port binding EPERM. 권한 조정 재시도에서도 같은 오류.
- `npm run build -- --webpack`: PASS, 컴파일·TypeScript·페이지 생성 완료.
- `git diff --check`: PASS. 테스트 서버가 생성한 next-env.d.ts/tsconfig.json의 임시
  포트별 경로 변경은 이번 변경에서 제외했다.

React 검토: 새 클라이언트 effect·상태·외부 의존성을 추가하지 않고 next/script의
중복 로딩 처리를 사용한다. 수동 ins/push 코드는 없다. 이미 실행된 타사 스크립트의
부작용을 unmount만으로 제거한다고 주장하지 않으며, 계정 페이지 제외·빈 결과/오류
이동 검증을 T075에 남겼다. 개인정보·쿠키 운영 정책을 임의로 만들지 않았다.

계정 브라우저 관측과 운영 선행 조건은 docs/adsense.md에 기록했다. 외부 계정 설정,
운영 환경 값, DB, 배포는 변경하지 않았다. 검증 로그는
`/tmp/duoready-auto-ads-{lint,lint-final,typecheck,unit,e2e,e2e-retry,fixture-e2e,build,build-retry,webpack-build}.log`.


## 008 Auto ads launch preparation - 2026-11-02

Owner-authorized production setup continues the prior auto-only code preparation.
See [release evidence](adsense-launch-2026-11-02.md) for the verified privacy disclosure,
document navigation boundary, saved eight AdSense exclusions and deployment checkpoints.
Lint/typecheck and 97 unit tests passed. Full E2E: 35 passed, one existing sorting
timeout; that unchanged test passed on an isolated one-worker rerun. New ko/en
privacy and fixture ad-traffic checks passed. Default Turbopack hit the existing
port EPERM; Webpack production build passed. Production activation is still pending
at this checkpoint and is not represented as approved or serving ads.


## 008 Auto ads production activation - 2026-11-02

Owner-authorized account and existing production changes are now saved. CMP policy
URL was updated to the public HTTPS English privacy page and the message list
showed Published with the actual 2026-11-02 modification date. Eight page exclusions
were saved. Production-only ad Config was enabled. Source a818ca0 built with the
remote default Turbopack builder and deployment dpl_F7r861b3f6PWf7VbYdNCgc4PRzvR
was inspected before promotion to the existing domain. No database or catalogue
change was included.

After the idle-loading adjustment, AdSense E2E passed 4/4 and typecheck passed.
Actual public browser checks verified one correct publisher bootstrap on real ko/en
home content, no manual slots, and no ad scripts/frames after home-to-policy,
home-to-submission and empty-search navigation. Direct methodology, administrator
login and missing-app documents were also free of ad scripts/frames. Search query
and hash were retained. The observed policy themes had no horizontal overflow at
1280px; the attempted live viewport override did not resize it, so 360px coverage
comes from local E2E only.

Public ads.txt is correct; the account still reports Not found and Preparing /
under review. The official forced GDPR preview did not display a CMP at this
checkpoint. Publication, approval, actual consent behavior and real ad fill are
separate facts. Refusal/revocation and actual creative delivery remain unverified.
Console warnings about Three.Clock and Google's unsupported data-nscript attribute
were observed; SDK and subsequent request-frame execution did occur. Full release
IDs, limits and rollback are in [launch record](adsense-launch-2026-11-02.md).


## 008 AdSense crawl and consent diagnosis - 2026-11-02

The owner authorized the crawl fix and consent diagnosis. Source 8f21e8a permits
only exact ads.txt discovery and explicit advertising/site-verification crawler
public access when the existing actual-production ad gate is enabled. General
search remains blocked/noindex, sitemap empty, private/API exclusions retained.
Disabled advertising, fixture, local and Preview boundaries were tested.

Lint/typecheck passed, unit 20 files / 98 tests passed, full E2E 36/36 passed on
3416. Default build reproduced the known CSS process/port EPERM; Webpack build
passed. Remote default build passed for dpl_9rAemkmHAXanuMRgFw6W4xT7cQJC. Stage
robots/home responses were checked before promotion, then public robots.txt and
ads.txt returned 200 with exact content and sitemap.xml was empty. No environment,
database or content setting was changed.

Actual Whale private-window Network: publisher SDK 200; Google ad response 200
with an empty HTML body; Funding Choices 0/71 requests. Console displayed only
the two previously recorded warnings. Published message, selected site and saved
policy URL were confirmed read-only in the account. After refreshing, the account
still showed under review and ads.txt Not found. Its current details/snippet UI
provided no Check for updates action, so no recrawl request is claimed. The
precise reason for missing CMP bootstrapping remains unresolved; actual
consent/refusal/revocation and creative fill remain unverified. See
[crawl diagnosis](adsense-crawl-2026-11-02.md) for evidence, limits and release IDs.

## README 정리 — 2026-11-03

README를 제품 소개·기능·현재 기술 구성·로컬 실행·검증·문서 탐색 중심으로 정리했다.
상단 shadcn/ui와 하단 Astryx의 충돌, 초기 128개를 현재 수량처럼 반복하는 문구,
완료된 006을 후속 범위로 적은 문구와 과거 이전 설명을 제거했다. UI fixture 실행과
DB/관리자 실행을 분리하고 세부 요구사항·운영 기록은 기존 문서로 연결했다.
운영 데이터·앱 코드·외부 프로젝트·배포는 이번 README 작업에서 변경하지 않았다.

- README의 상대 링크 27개와 npm script 15개가 실제 경로/`package.json`에 존재함을 확인했다. 외부 URL의 실시간 응답은 이번에 검증하지 않았다.
- `npm run lint`: 통과, 기존 ignored local `.data` 도구의 경고 3개(오류 0개).
- `npm run typecheck`: 통과.
- `npm test`: 20개 파일, 100개 테스트 통과.
- `DUO_TEST_PORT=3457 npm run test:e2e`: 최초 샌드박스 포트 EPERM으로 서버 시작 실패. 권한 조정 재실행은 **34개 통과·2개 실패**. `directory-stats.spec.ts`의 ko는 360px 차트 폭 검사, en은 SVG 상태 segment 4개 대기에서 각각 시간 초과했다. trace와 error context는 `test-results/fixtures-3457/`에 보존했다. 전체 E2E 통과로 기록하지 않는다.
- `npm run build`: 기본/권한 조정 재실행 모두 기존 Turbopack CSS 처리의 프로세스·포트 EPERM으로 실패했다. `npm run build -- --webpack`은 타입 검사·정적 페이지 생성까지 포함해 통과했다. 기본 빌드 성공과 구분한다.

검증 도중 같은 checkout의 009 관련 앱·메시지·테스트 파일이 다른 작업에서 변경되는 것을
관찰했다. 위 결과는 실행 시점의 작업 폴더에 대한 것이며 고정된 소스 스냅샷의 전체 검증이나
README 변경으로 발생한 회귀로 단정하지 않는다. 테스트 서버가 추가한 3457 전용 tsconfig
include는 정리했으며 기존 병행 작업은 보존했다. 001 T076에 문서 작업을 반영했다.

## 2026-11-03 — 009 국내 주요 앱 중심 탐색

기본 목록을 국내 주요 앱으로 바꾸고 듀오 지원 확인·전체 앱 목록을 분리했다. 선정 78개와
저장된 KR 무료 top 100을 합치되 지원 근거·상태·공개 여부와 독립적으로 처리한다.
검색 제출은 전체 앱을 대상으로 하며 URL/언어/상세 복귀/페이지 경계와 선택 목록의 통계
분모를 검증했다. 운영 앱·근거·스키마·외부 프로젝트·배포·스케줄은 변경하지 않았다.

- `npm run lint`: 오류 0, 기존 `.data` 연구/검증 스크립트 경고 3개.
- `npm run typecheck`: 최초 collection 필수 타입 추가 후 기존 통합 테스트 입력 3곳 누락을
  찾아 수정했고 재실행 통과했다.
- `npm test`: 20개 파일, 100개 테스트 통과. collection URL 왕복·기본/명시 범위·전문 앱
  전체 검색·선정과 지원 판정 독립성·목록별 통계 분모·기존 정렬 계약을 확인했다.
- `npm run test:db`: 최초 sandbox EPERM으로 연결 실패. 권한 조정 실행에서 격리 DB
  18개 통합 테스트 통과. 익명 RLS·무료 차트 합집합·정렬/언어와 무관한 목록 포함·초안
  비노출·지원 목록의 비인기 앱 유지·차트 테이블 부재 시 Apple ID 선정 대체를 확인했다.
- `npm run test:e2e`: Chromium 37개 중 최초 35개 통과·2개 실패. 영문 통계의 기존
  소문자 문자열 기대를 현재 메시지 사전과 일치하도록 수정했다. 개인정보 링크 이동은
  첫 실행에서 URL 대기 시간 초과였고 원인 수정은 하지 않았다. 두 시나리오를 지정해
  재실행하여 2개 모두 통과했다. 단일 전체 실행 37/37 통과라고 기록하지 않는다.
- 신규 목록 전환·지원 목록·전체 검색·언어·상세 복귀 흐름, 기존 ko/en 라이트/다크,
  360/768/1440px·모바일 필터·axe 검사 통과. 생성된 ko/light 모바일·en/dark 데스크톱
  화면을 직접 확인했고 버튼 줄바꿈·선택 상태·통계·설명·카드에 가로 넘침을 발견하지 않았다.
- React best practices 검토: 목록은 서버에서 조회·선택하고 기존 클라이언트 검색 컨트롤에
  collection만 추가했다. 새 클라이언트 데이터 요청/효과/상태를 추가하지 않고 실제 Astryx
  링크 버튼과 `aria-current`·명시적 목록 설명을 유지했다.
- `npm run build`: 첫 실행은 다른 빌드 잠금으로 중단. 잠금 해소 뒤 기본 Turbopack은
  기존 CSS 처리의 프로세스·포트 EPERM으로 실패했다. `npm run build -- --webpack`은
  컴파일·타입 검사·정적 페이지 생성·trace까지 통과했다.
- Supabase 읽기 전용 조회로 전체 공개 1,280개·지원 206개, 선정 78개(지원 13·예정 1·
  미확인 64)를 확인했다. 운영 차트 테이블이 없어 최초 차트 조인 조회는 relation 부재로
  실패했고, 존재 확인·선정 전용 조회로 확인했다. 기본 목록 78개 대체 동작은 명시적으로
  지원한다. 신규 코드를 운영에 배포했거나 운영에 순위 테이블을 적용한 것으로 주장하지 않는다.

검증 중 같은 checkout에서 별도 README 작업이 실행되고 있었으며 그 문서 변경과
검증 기록·001 작업 목록은 보존했다. 009 작업 항목은 `specs/009-core-directory/tasks.md`에
별도로 기록했다.

## 2026-11-03 — 009 커밋·운영 반영과 운영 경계 검사 보정

사용자 요청으로 009 변경만 `e07bf72`에 커밋해 `origin/main`에 푸시했다. 별도 README와
이전 데이터 갱신 문서·임시 산출물은 포함하지 않았다. 연결된 기존 Vercel 프로젝트의
Production Git 배포 `dpl_2JGh4JFqNosm2tGic21R3pAbJ4vv`가 READY에 도달하고
`is-duo-ready.vercel.app` 별칭이 연결됐음을 확인했다. 운영 DB·스키마는 변경하지 않았다.

Playwright CLI로 운영 ko 화면에서 국내 주요 앱 78개(지원 13), 지원 확인 206개,
전체 1,280개와 기본 목록 밖 `Le Conjugueur`의 검색 결과 1개를 확인했다. 각 목록 링크와
검색 제출을 실제로 조작했으며 운영 브라우저 console error는 0개였다. 기본 Chrome 경로가
없어 최초 CLI 실행은 실패했고, 이미 설치된 Chromium 실행 경로를 지정한 뒤 확인했다.

첫 원격 CI `41578398551`의 기본 빌드·격리 DB·fixture 노출 방지 검사는 통과했으나
`test:production:db`가 기본 목록에서 모든 공개 앱을 기대해 실패했다. 이 검사를 명시적인
`collection=all`로 옮기고 기본 목록에서 전문 fixture 제외·전체 검색으로 발견을 추가했다.
로컬 재검사에서 최초 등록 사유를 화면에 기대하는 기존 이력 검사도 현재 UI 계약과 달라
실패했다. 공개 앱의 이력 포함·보관 앱 이력 제외·최초 등록 사유 생략을 검증하도록 바로잡았다.
수정 후 `npm run test:production:db`가 양 언어에서 통과했다. 전체 앱을 기본 목록에 다시
넣거나 공개 경계를 완화하지 않았다. 후속 원격 CI 결과는 이 커밋 이후 별도로 확인한다.

## 2026-11-03 — 009 원격 브라우저 초기화 대기 보완

`5f3862e`의 원격 CI `41578975436`에서 빌드·DB·운영 경계·정적/단위 검사와 관리자
세 shard, 공개 두 번째 shard가 통과했다. 공개 첫 shard는 19개 중 17개 통과·2개 실패였다.
운영 배포 `dpl_58MA6DfB9uYtcHwd989avUcfFZWx`는 READY였고 실제 운영 화면은 정상 확인했다.

실패 artifact `13204844039`의 trace를 확인했다. 개인정보 링크 클릭 시 기기 상태가 loading이며
5초 URL 기대가 실패했고, 페이지 검사에서는 마지막 잘못된 query 정규화 화면까지 도착한 뒤
기기 준비 대기 중 시나리오 전체 30초 예산이 소진됐다. 개인정보 검사에 기존 `waitForDevice`
준비 대기를 적용하고, 여러 전체 문서를 여는 페이지 시나리오는 기존 검색/언어 시나리오와
같은 60초 예산을 부여했다. 임의 sleep·강제 클릭·재시도 옵션·결과 assertion 완화는 추가하지 않았다.

`CI=1 npm run test:e2e -- --grep 'privacy disclosure|pagination, sorting'`는 최초 sandbox
포트 EPERM 뒤 권한 조정 실행에서 단일 워커 3개 모두 통과(19.7초)했다. 변경 테스트의
ESLint와 diff whitespace 검사도 통과했다. 새 원격 전체 결과는 후속 CI에서 확인한다.


## 2026-11-04 — 운영 데이터 전수조사

오늘 요청은 조사로 처리했다. 운영 1,290개 전부의 새 KR API·제품 본문과 공식 차트 46개,
미등록 후보 71개를 확인했다. 기존 앱의 최종 API·제품 본문은 각각 1,285개 정상·보관 5개
notFound/404이며, 포함된 버전 기록은 기존 24,366건·신규 916건이다. DramaWave 403은
후속 제품 본문 재조회에서 해소됐다. FilmN 2개의 최초 일괄 성공과 후속 notFound를 모두 보존했다.

첫 일괄 Lookup은 버전 차이 0개였으나 다른 구성의 새 배치에서는 DB보다 새 버전 90개가
나왔다. 웹 대조 및 불일치 2개 앱의 추가 재조회 후 전부 버전이 일치했다. 원인으로 캐시나
전파 시차를 의심할 수 있지만 제공자 내부 원인을 확정하지 않았다. 기존 지원 206·예정 1
근거는 모두 재관측했고 기존 미확인 2개·미등록 8개에서 추가 지원 근거를 직접 확인했다.

운영 데이터 반영은 수행하지 않았다. 읽기 전용 25개 정합성 규칙에서 오류 0·기존 경고
의료 초안 5개 및 과거 발췌 62개를 확인했다. 같은 관측에서 공개 집계 1,280/206/1/1,073/0,
초안·보관 10개의 익명 행/아이콘/이력 각각 0, 전후 16개 콘텐츠 테이블 해시 동일을 확인했다.
운영 ko/en 전체 목록 집계 2개, 숨긴 상세 20개·아이콘 10개 차단도 통과했다.
최초 홈 검사는 현재 기본 '국내 주요 앱' 지원 13개를 전체 206개와 비교해 실패했으며,
`collection=all`을 명시해 검증 범위를 바로잡은 후 일치했다.

- `npm run lint`: 오류 0, 기존 로컬 연구/검증 파일 경고 3개.
- `npm run typecheck`: 통과.
- `npm test`: 20파일·100개 통과.
- `npm run test:e2e`: 37개 중 36개 통과, 앱 카드에서 상세로 이동 후 Back to apps를 찾던
  한 시나리오가 30초 타임아웃. 원본 테스트를 변경하지 않고 집중 재실행한 1개는 통과했다.
  전체 실행이 한 번에 37개 통과했다고 기록하지 않는다. 제품·테스트 소스 수정은 없다.
- `npm run build`: 기본 Turbopack의 process/port EPERM. 권한 조정한 동일 명령도 같은 실패.
  설치된 Next.js CLI 문서의 `npm run build -- --webpack`은 통과했다.
- `git diff --check`: 통과. 빌드/개발 서버가 생성한 next-env.d.ts 차이는 이번 작업 전 상태로 복원했다.

DB 격리 테스트는 이번 읽기 전용 조사에서 재실행하지 않았다. 계정·스키마·배포·자동화·
커밋·푸시 변경은 없다. 상세 범위·원본 경로·후속 우선순위는
[전수조사 기록](data-audit-2026-11-04.md), 비공개 실행/행렬/해시 증빙은
`.data/fullscan-2026-11-04/`에 보존한다.


## 2026-11-04 — 승인한 추가 지원 10개 운영 반영

오늘 전수조사의 후속 승인으로 기존 Genius Scan Enterprise·포커스에그를 지원으로 정정하고,
지원 근거를 검토한 미등록 8개만 새로 공개했다. 반영 직전 KR Lookup 10/10 정상,
콘텐츠 백업·고정 manifest·dry-run 후 기존 import/save/publish 경로로 apply했다.
공개 **1,288·지원 216·예정 1·미확인 1,071**, 등록 1,298·초안 5·보관 5다.

지원 근거·현재 버전을 구분했고 Pocket Mac Lab의 지원 버전은 null이다. ko/en 요약을
직접 검토해 current로 저장했다. 아이콘 10개를 기존 비공개 Storage 경로로 검증·저장했다.
같은 배치 재실행은 신규/지원/아이콘 변경 0·건너뜀 10·16개 콘텐츠 테이블 해시 불변이다.
독립 검증에서 대상 10개 근거/번역/버전/수집 시각과 모든 이전 근거·관련 없는 앱/이력의
보존, 익명 초안/보관 10개 행·아이콘·이력 조회 각각 0을 확인했다.

09:16 KST 운영 25규칙 검사에서 오류 0. 의료 미매핑 초안 5개 경고는 그대로다.
최신 노트 밖의 App Store 발췌는 62→66개이며 추가 4개는 신규 앱의 과거 버전 3개·설명
근거 1개다. 해당 원문과 지원 버전을 직접 확인했다. 보고서는 `.data/quality/audit-1793751401411.json`이다.
운영 ko/en 전체 집계·대상 상세 HTML 22개와 아이콘 10개의 HTTP/형식/SHA-256 대조도 통과했다.

이번 실행 코드 ESLint·diff whitespace 검사 통과. 제품·테스트 소스를 변경하지 않아 앞선
전수조사의 전체 검사 결과를 재사용하며 새 전체 검사를 수행했다고 주장하지 않는다.
스키마·기존 계정·환경·배포·스케줄러·커밋/푸시는 변경하지 않았다. 임시 관리자 권한 행은
각 트랜잭션에서 제거했다. 세부 결과는 [지원 반영 기록](support-update-2026-11-04.md),
비공개 백업·manifest·dry-run/apply/repeat·해시·독립/운영 검증·실행 코드는
`.data/support-apply-2026-11-04/`에 보존한다.

## 2026-11-09 — 운영 데이터 재검토

등록 1,298개와 미등록 후보 175개를 한국 App Store API와 제품 페이지로 대조했다.
등록 앱 1,293개는 두 경로 모두 정상이고 보관 5개는 API notFound·본문 404였다.
미등록 175개는 두 경로 모두 정상이다. 기존 지원 216개의 근거를 재확인했고
추가 지원 후보 29개 및 공개 DB와 다른 현재 버전 381개를 별도로 기록했다.
[전수 검토 결과](data-audit-2026-11-09.md)

09일 08:37 KST 운영 정합성 검사 25개 규칙에서 오류 0건, 의료 분류 5개·과거/설명 근거 66개
경고를 확인했다. 보고서는 `.data/quality/audit-1794181025561.json`이다.
읽기 전용 조사에서 콘텐츠 16개 테이블 해시가 일치했다. 익명 역할의 숨긴 행·아이콘·이력 0건,
한영 전체 집계 2개, 숨긴 상세 20개와 아이콘 10개의 접근 차단을 확인했다.

- `npm run lint` 오류 0건, 기존 로컬 파일 경고 3건.
- `npm run typecheck` 통과.
- `npm test` 20파일·100개 통과.
- `npm run test:e2e` Chromium 37개 통과.
- `npm run build` Turbopack 로컬 프로세스·포트 EPERM으로 실패.
  `npm run build -- --webpack` 통과.
- `git diff --check` 통과.

## 2026-11-09 — 지원·현재 버전 운영 갱신

운영 백업과 직전 한국 API 399개 확인 후 하나의 DB 트랜잭션으로 지원 29개와 별도
버전 갱신 370개를 처리했다. 지원 정정과 겹치는 기존 앱 11개를 포함해 현재 버전 변경은
381개다. dry-run과 실제 반영 모두 신규 17개, 지원 29개, 별도 버전 370개로 일치했다.
재실행 변경 0건, 콘텐츠 16개 테이블 해시 일치를 확인했다.

독립 읽기 검사에서 현재 버전·원문·지원 버전·한영 요약과 비공개 행/아이콘/이력 차단을 대조했다.
운영 공개 집계는 1,305개, 공식 지원 245개, 예정 0개, 근거 미확인 1,060개다.
운영 한영 집계·상세 HTML 66개, 지원 앱 아이콘 29개 SHA-256, Paprika 이전 이름 검색을 확인했다.
정합성 25규칙 오류 0건과 의료 분류 5개·과거/설명 인용 108개 경고를 기록했다.
정합성 보고서는 `.data/quality/audit-1794182152379.json`이다.

배치 코드 ESLint와 `git diff --check`를 통과했다. 제품 코드 검증은 같은 날 앞선
lint·typecheck·단위 100개·Chromium E2E 37개·Webpack 빌드 실행을 참조한다.
[운영 갱신 상세](data-update-2026-11-09.md)

## 운영 데이터 전체 최신화 — 2026-11-12

사용자 요청으로 기존 등록 1,315개와 신규 후보 172개를 공식 한국 App Store 자료로 재검토했다.
기존 API/제품 페이지는 각각 1,309개 정상·6개 notFound/404, 신규는 각각 172개 정상이며
버전 기록은 27,154건이다. 수집기의 종료 코드 1은 확인된 부재 6개 때문이며 네트워크 실패를
성공이나 부재로 바꾼 기록이 아니다. 기존 지원 245개는 241개 저장 인용과 4개 현재 설명으로
재확인했다. 잠글시간의 일시적 API/페이지 버전 차이는 개별 API 재조회로 해소했다.

운영 백업과 각 단계의 콘텐츠 16개 테이블 해시 검사, serializable 트랜잭션·advisory lock,
dry-run 후 다음을 적용했다. 각 입력 재실행에서 같은 작업의 추가 변경은 0개였다.

- 신규 172개: 지원 10개·근거 미확인 160개 공개, 의료 분류 2개 초안.
- 기존 공개 앱 1,304개의 수집 정보와 현재 버전 335개 갱신; 일반 지원 판정·검토일·이력 보존.
- 기존 7개 지원 정정과 해당 원문·지원 버전·한영 요약, 신규 포함 아이콘 179개 저장.
- 정상 KR notFound를 반복 확인한 Ship Finder 1개 보관; 근거·이력 보존.
- 같은 App Store ID의 Brim → Sidefill 명칭 및 이전 이름 검색 별칭; 상세 주소·지원 정보 보존.

독립 DB 검사(`.data/refresh-2026-11-12/verify.mts`)는 한국 시간 16:47에 통과했다.
등록 1,487개·공개 1,474개, 공식 지원 262개·근거 미확인 1,212개, 초안 7개·보관 6개다.
공개 앱 1,474개 모두 현재 API 메타데이터와 일치하고 1,424개는 페이지 버전도 일치했다.
정상 페이지에 버전 기록이 없는 기존 39개·신규 11개는 API 버전과 페이지 신원으로 확인했다.
신규 172개의 차트 발견 출처, 이전 근거·일반 검토일·이력 보존, 최종 16개 테이블 해시를 확인했다.
익명 역할에서 비공개 13개의 공개 행·아이콘·이력 조회는 각각 0개였다.
정합성 25규칙 오류 0개, 의료 분류 경고 7개·최신 노트 밖 인용 경고 125개를 기록했다.

운영 HTTP 검사(`live-check.mts`)는 16:49에 통과했다. 한영 전체 집계 2개, 지원 대상 17개의
한영 상세 34개, 버전 표본 한영 6개, Brim/Sidefill 한영 검색 4개, 보관 상세 2개로 HTML 48개다.
신규 공개 170개·기존 지원 정정 7개의 아이콘 SHA-256 177개가 DB와 일치했고 보관 아이콘은 404였다.
최초 검사는 보관 상세에 HTTP 404를 고정 기대해 실패했다. 설치된 Next.js 문서의 스트리밍
not-found 계약을 확인한 뒤 실제 HTTP 200·not-found 표식·noindex·앱 내용 부재를 대조해 통과했다.
제품 코드는 변경하지 않았다. 최초 실패와 정정 후 성공 로그를 모두 보존했다.

제품 코드 검사와 이번 배치 검사는 다음과 같다.

- `npm run lint`: 통과, 기존 `.data` 스크립트 경고 3개.
- `npm run typecheck`: 통과.
- `npm test`: 20개 파일·100개 테스트 통과.
- `npm run test:e2e`: 초기 sandbox localhost listen EPERM으로 시작 실패, 권한 조정 후 Chromium 37개 통과.
- `npm run build`: 기본 Turbopack의 PostCSS 프로세스·포트 EPERM으로 실패. 권한 조정 재실행도 동일.
- `npm run build -- --webpack`: 통과. 기본 빌드 성공으로 대체해 기록하지 않는다.
- 이번 적용·독립 검증 스크립트의 명시적 ESLint 및 `git diff --check`: 통과.

46개 차트 중 전체 유료는 재조회에서도 99개였다. 관측하지 못한 순위를 생성하지 않았고
운영 순위 테이블이 없어 공개 인기순 동기화·스키마 변경·배포는 수행하지 않았다.
차트는 신규 선정과 발견 출처다. 아이콘은 신규·지원 정정 대상에 한해 갱신했으며 기존 전체
아이콘 URL 차이의 교체로 표현하지 않는다.

원본·백업·검토·단계별 dry-run/apply/repeat·`verification.json`·`live-verification.json`·검사 로그는
`.data/refresh-2026-11-12/`에 있다. [앱별 출처와 반영 상세](data-update-2026-11-12.md)

## 운영 데이터 전체 최신화 — 2026-11-13

기존 등록 1,487개 전부와 신규 후보 48개를 공식 한국 App Store 자료로 조사했다. 기존 API는
1,480개 정상·7개 notFound, 제품 페이지는 1,479개 정상·7개 404·DramaWave 1개 403이다.
신규 API·페이지는 각각 48개 정상이며 버전 기록은 총 27,903건이다. 정상 페이지에 버전 기록이
없는 공개 앱 52개(기존 49·신규 3개)는 API 버전으로 확인했다. DramaWave는 공식 페이지
3회 모두 403이나 API는 정상이라 메타데이터만 갱신하고 판정을 유지했다. 기존 지원 262개는
256개 원문·5개 현재 설명을 재확인했고 Fold Counter 1개는 현재 명시적 문구를 재확인하지
못해 과거 근거와 지원 판정을 유지했다. 이를 전부 현재 지원 재검증 성공으로 표현하지 않는다.

운영 백업·단계별 콘텐츠 16개 테이블 해시 대조·serializable 트랜잭션·advisory lock과
dry-run 후 신규 48개 공개, 기존 현재 버전 75개·릴리스 노트 차이 44개, 기존 지원 정정 1개와
신규 지원 7개를 반영했다. Holy Rosary 1개는 정상 KR notFound 반복 확인 후 보관했다.
동일 ID의 이름 26개를 갱신하고 이전 이름을 별칭으로 보존했다. 6개는 한국어 이름만 변경해
영어를 보존했으며 Fold Counter 영어 이름은 한국 스토어 영어 페이지의 실제 제목을 사용했다.
아이콘은 신규 48개·기존 지원 정정 1개를 저장했고 기존 URL 차이 617개 전체를 교체하지 않았다.
보관·신규·메타데이터·지원·이름 단계의 같은 입력 재실행에서 추가 변경 0개 및 16개 테이블
해시 불변을 확인했다. 각 이름 배치의 익명 구/신 이름 한영 검색 104개가 통과했다.

한국 시간 09:35:16 독립 DB 검증에서 등록 1,535개·공개 1,521개, 공식 지원 270개·근거 미확인
1,251개, 초안 7개·보관 7개를 확인했다. 공개 1,521개 API 메타데이터 일치, 제품 페이지
1,520개 신원과 페이지 버전 1,468개 일치, 신규 48개 차트 발견 출처와 최종 콘텐츠 해시를
확인했다. 기존 근거·일반 검토일·이력을 보존했고 비공개 14개의 익명 행·아이콘·이력은 각각
조회 0개였다. 정합성 25규칙 오류 0개, 의료 초안 경고 7개·최신 노트 밖 인용 경고 131개다.

09:36:13 운영 HTTP 검사에서 한영 집계 2개·지원 상세 16개·버전 표본 6개·이름 검색 104개·
보관 안내 2개로 HTML 130개를 확인했다. 신규 48개와 기존 지원 정정 1개의 아이콘 49개
SHA-256이 DB와 일치했다. Holy Rosary는 한영 상세 HTTP 200의 streamed not-found·noindex·
앱 정보 부재, 아이콘 404를 확인했다. 최종 DB·운영 HTTP 검사는 각각 첫 실행에서 통과했다.

- `npm run lint`: 통과, 기존 경고 3개.
- `npm run typecheck`: 통과.
- `npm test`: 20개 파일·100개 통과.
- `npm run test:e2e`: 초기 sandbox의 localhost listen EPERM으로 테스트 전 실패; 권한 조정 후 Chromium 37개 통과.
- `npm run build`: 기본·권한 조정 재실행 모두 Turbopack의 PostCSS 프로세스·포트 EPERM으로 실패.
- `npm run build -- --webpack`: 통과. 기본 Turbopack 통과로 기록하지 않는다.
- 적용·독립 검증 배치 7개의 ESLint와 `git diff --check`: 통과.

오늘 전체 무료·유료 차트는 각각 100개이며 초기 timeout·502와 정상 재조회 원문을 보존했다.
운영 순위 테이블은 없어서 차트는 발견 출처로만 사용했다. 공개 인기순 동기화·스키마 변경·
배포·상시 수집 활성화는 수행하지 않았다. 원본·백업·검토·실행·최종 DB 및 운영 결과는
`.data/refresh-2026-11-13/`에 있고 테스트 로그는 그 아래 `checks/`에 있다.
[앱별 공식 출처·예외·반영 상세](data-update-2026-11-13.md)


## 통합 앱 탐색 — 2026-11-13 (로컬 코드)

사용자 요청으로 국내 주요 앱·지원 확인·전체 앱 선택을 하나의 공개 KR 앱 목록으로
통합했다. 검색 바로 아래에 Astryx 지원 상태 버튼을 모든 화면 크기에서 표시하고,
카테고리는 기존 사이드바·모바일 Dialog로 제공한다. 전체 통계는 Astryx Collapsible로
기본 접힘 상태이며 검색·필터와 독립적인 전체 공개 앱 수를 유지한다.

기본 `familiar` 정렬은 편집 선정 앱 또는 저장된 KR 전체 무료 상위 100위 앱을 우선하고,
그룹 안에서는 무료 순위·표시 언어 이름순으로 정렬한다. 차트 테이블이 없으면 선정 여부와
이름순으로 대체한다. 다른 정렬은 기존 계약을 유지한다. 새 URL에서는 `collection`을
생성하지 않고, 기존 core/all 링크는 통합 목록으로, supported 링크는 명시적 유효 상태가
없을 때 지원 필터로 해석한다. 명시적 all·검색어·카테고리·정렬·페이지를 보존한다.
`unknown` 표시는 “근거 미확인 / Unconfirmed”으로 바꿨으며 데이터 판정은 변경하지 않았다.

실제 검사:

- `npm run lint`: 오류 0개, 기존 `.data` 배치 파일 경고 3개. 후속 변경 파일 ESLint도 통과.
- `npm run typecheck`: 통과. 최종 Webpack 빌드의 TypeScript 검사도 통과.
- `npm test`: 20개 파일, 101개 통과. URL 호환·왕복·조건 보존·선정 앱 우선/전체 노출·전역 통계를 검증했다.
- `npm run test:db`: 18개 통과. 최초 sandbox EPERM 및 종료된 로컬 DB로 실패한 뒤,
  기존 로컬 PostgreSQL 컨테이너를 시작하고 권한 조정 실행으로 임시 DB 검증을 완료했다.
  익명 SQL·차트 유무·정렬·필터·통계·페이지와 공개 경계를 검사했으며 임시 DB는 정리됐다.
- `npm run test:e2e`: 최종 Chromium 38개 전부 통과(1.3분). 한영·라이트/다크·반응형,
  키보드 상태 선택, 모바일 Dialog 초점, 검색 조건 보존, 과거 URL, 페이지·상세 복귀·뒤로
  가기·언어 전환, 통계 펼침/접힘, 접근성 및 기존 광고·SEO·기기 동작 회귀를 확인했다.
- 최초 브라우저 실행은 37/38, 통계 재검사는 2/3이었다. 새로 추가한 JavaScript 비활성
  환경의 가시성 단언이 기존 `loading.tsx`의 스트리밍 로딩 화면을 발견했다. 원래 검사는
  서버 HTML의 수치 존재만 검사했으므로 그 계약을 유지하고 테스트명·주석을 정확히 고쳤다.
  JavaScript 없이 전체 페이지가 보이거나 탐색 가능하다고 주장하지 않는다. 임시 noscript
  중복 렌더링 수정은 제거했다.
- 이후 37/38 실행에서 새로 추가한 중복 페이지 이동 뒤 정렬 팝오버의 스크롤 타이밍 실패가
  발생했다. 중복 단계를 정리한 뒤 해당 시나리오 1/1 및 최종 전체 38/38이 통과했다.
  기존 유료 정렬 2페이지에서 이름순 변경·1페이지 초기화 검증은 유지했고 선택 헬퍼는 바꾸지 않았다.
- `npm run build`: 기본 및 권한 조정 실행 모두 기존 Turbopack CSS 처리의 process/port
  EPERM으로 실패. 설치된 Next.js CLI 문서의 `npm run build -- --webpack`은 최종 소스로
  컴파일·타입 검사·정적 생성까지 통과했다. 기본 Turbopack 성공으로 기록하지 않는다.
- `npm run test:production:db`: 최종 Webpack 빌드에서 통과. loopback의 `duo_test_*` 임시
  DB만 사용해 두 언어의 통합 목록·검색·기존 링크·명시적 상태 우선, sitemap/detail/history,
  비공개 초안·보관·내부 필드 차단과 admin robots를 확인했다. 테스트 서버와 임시 DB는 정리됐다.
- 변경 파일 Prettier 및 `git diff --check`: 통과.

시각 확인은 E2E가 생성한 `test-results/ko-light-desktop.png`와
`test-results/en-dark-mobile.png`를 직접 열어 수행했다. 데스크톱의 검색·상태·접힌 통계·카드
위계와 모바일 영어 버튼 줄바꿈·가로 넘침 부재를 확인했다. 별도 Playwright CLI 실행은
npm registry DNS 접근 실패로 시작하지 못했고, 실제 브라우저 검증은 설치된 Playwright
테스트 러너로 완료했다. `tests/e2e/public-data.spec.ts`는 기본 E2E에서 제외되며 이번에는
새 기본 정렬에 맞춰 기존 차트 시나리오 URL에 `sort=top-free`만 명시했다. 이 DB 전용
브라우저 파일 자체를 실행했다고 주장하지 않는다.

PRD·DESIGN·001/009 명세·설계·작업 목록·URL 계약·운영 안내 및 원칙 1.1.2를 정렬했다.
기존 사용자 변경을 보존하고, 실제 앱 지원 근거·검토일·운영 데이터·DB 스키마·RLS는
변경하지 않았다. fixture 운영 차단, 익명 공개 경계, locale/KR 분리와 번역 fallback을
유지했다. 위 구현·검증 단계에서는 외부 프로젝트 생성·운영 배포·커밋·푸시를 수행하지 않았다.
후속 사용자 요청에 따라 통합 탐색 변경만 main 커밋·푸시 대상으로 선정했으며, 기존 데이터
조사·README 등 별도 작업 변경과 로컬 개발 서버가 생성한 파일은 포함하지 않는다.

## 2026-11-13 — 검색 중심 홈·앱 흐름·화면 안내

사용자가 승인한 참고 방향을 로컬 코드에 적용했다. 상단 두 줄에는 기본 공개 목록의 앱
아이콘·이름·직접 App Store 배지 링크를 표시하고, 단일 검색창을 제목 아래로 옮겼다.
검색·필터·정렬·페이지는 공통 탐색 상태를 사용하므로 전환 중 서로의 조건을 덮어쓰지 않는다.
모션 정지/재생, hover/키보드 정지, reduced motion과 반복 링크의 탭 제외를 제공한다.
3D 기기는 보조 크기로 줄이고 기존 접힘·회전·키보드 조작을 유지했다. SDK별 자체 도식은
접힌 안내에서 제공하고, 실제 공개 변경 이력 최대 4건은 목록 아래에 표시한다. 같은 상태의
정보 수정과 초기 등록을 새 지원 확인으로 바꾸지 않으며 실제 이력이 없으면 숨긴다.

검사 결과:

- `npm run lint`: 오류 0, 기존 `.data` 파일 경고 3개. 변경한 TSX/테스트의 별도 ESLint 통과.
- `npm run typecheck`: 통과. `npm test`: 20개 파일, 101개 통과.
- `npm run test:e2e`: 최종 전체 Chromium 43/43 통과(1.5분). 새 상단 검색·조건 유지·
  모션 제어·동작 줄이기·SDK 안내 및 기존 한영/테마/반응형/키보드/광고/SEO/기기 회귀를 확인했다.
- `DUO_TEST_PORT=3352 npm run test:admin -- public-data.spec.ts`: 분리된 로컬 임시 DB에서
  8개 통과. 공개 원본/복제 앱 링크, 120×40 배지·가로 배치, 공개 이력과 비공개 제외,
  한영·테마·검색·차트·상세·변경·보관을 확인했다. 두 줄에 앱이 적어도 첫 카드가 보이도록
  grid 행 크기를 보완한 후 홈 시나리오를 1개 추가 재실행하여 통과했다. 임시 DB는 스크립트가 정리했다.
- `npm run build`: 기본 Turbopack 초기 빌드 통과. 후속 sandbox 빌드는 컴파일 단계에서
  출력 없이 진행이 멈춰 중단했고, 권한 조정 실행의 최종 빌드는 컴파일·타입·정적 생성까지 통과했다.
  기존 `src/lib/icons/storage.ts`의 동적 파일 경로 tracing 경고 4개는 남아 있다.
- 변경 소스/테스트 Prettier와 `git diff --check`: 통과.

초기 전체 E2E는 41/43이었다. 모바일 120×130 기기 영역에서 가장자리 hit target 일부가
잘려 터치 접힘이 실패했으며 높이를 80px로 조정하여 실제 도식 비율과 44px 조작 영역을
확보했다. 기존 터치 테스트를 변경하지 않고 단독 재검사 1개를 통과했다. 제거한 탐색 버튼을
찾던 테스트는 새 키보드 검색 동선으로 옮겼다. 후속 42/43 실행에서 테스트 검색어 `notes`가
실제로 두 앱에 일치하는 것을 확인하여 고유한 `Paper Grove` 이름으로 수정했다.

로컬 브라우저에서 데스크톱/360px 검색·기기·화면 안내를 직접 확인했고, 한영·라이트/다크
캡처와 `test-results/home-guide-ko.png`, `home-public-promos.png`를 열어 확인했다.
후자는 운영 앱이 아닌 격리 DB의 명시적 가상 테스트 앱이다. 기존 3000번 개발 서버는 fixture
미리보기로 유지했다. 별도로 열었던 3360번 서버의 로컬 PostgreSQL에는 공개 앱이 0개였으며,
이 상태에서도 가짜 아이콘·이력을 채우지 않음을 확인하고 해당 서버를 종료했다.
위 구현·검증 단계에서는 Apple 원본 기기 이미지·새 외부 자산·원격 데이터 변경·외부 프로젝트
생성·배포·커밋·푸시를 수행하지 않았다. 기존 사용자 작업을 보존하고 이 작업에서 추가된 임시 서버의 tsconfig
생성 경로는 제거했다. 자산 출처와 모션 예외는 PRD·DESIGN·001 명세/설계/작업 목록에 기록했다.
후속 사용자 요청에 따라 이번 홈 화면 변경과 관련 문서·테스트만 main 커밋·푸시 대상으로
선정했다. 기존 데이터 조사·README 등 별도 작업은 포함하지 않는다.

## 2026-11-13 — 검색 우선 배치와 앱 흐름 간소화

사용자의 후속 화면 검토에 따라 제목·기기 → 단일 검색창 → 두 줄 앱 흐름 순서로 바꿨다.
앱 흐름의 반복 App Store 배지 버튼을 제거하고 아이콘 아래 작은 앱 이름만 표시한다.
기존 아이콘 원본·KR 스토어 링크, 복제 링크의 탭 제외, 일시정지·키보드·동작 줄이기와
fixture 운영 차단은 유지했다. 데이터·지원 근거·검토 시각·환경 변수는 변경하지 않았다.

- `npm run lint`: 오류 0, 기존 `.data` 파일 경고 3개. 최종 변경 TSX/테스트 ESLint 통과.
- `npm run typecheck`, 최종 테스트 수정 후 `npx tsc --noEmit`: 통과.
- `npm test`: 20개 파일, 101개 통과.
- `npm run test:e2e`: 최종 전체 43/43 통과(2.1분). 검색 → 앱 흐름 → 목록 배치와
  스킵 링크 이후 기기 조작 → 검색의 키보드 순서, 한영·테마·모바일·모션 회귀를 확인했다.
- `DUO_TEST_PORT=3352 npm run test:admin -- public-data.spec.ts`: 격리된 임시 DB에서 8/8 통과.
  공개 원본·복제 링크, 비공개 제외, 이력·오류·보관과 접근성을 검증하고 DB를 자동 정리했다.
- `npm run build`: 기본 Turbopack 통과. 기존 아이콘 저장소의 동적 경로 tracing 경고 4개 유지.
- 변경 소스/테스트 Prettier와 `git diff --check`: 통과. `ko-light-desktop.png`,
  `en-dark-mobile.png`, `home-public-promos.png`를 열어 배치·검색·작은 타일을 확인했다.

첫 E2E는 41/43이었다. 배치 변경 전의 첫 Tab 기대값이 남아 있어 기기 → 검색 순서로
수정했다. 빌드·DB 검사를 병행한 첫 실행에서는 상세에서 목록으로 돌아올 때 검색 필드가
5초 안에 나타나지 않은 실패도 있었다. 이 탐색 로직이나 대기 시간을 바꾸지 않았으며,
최종 전체 재실행에서 두 시나리오를 포함한 43개가 통과했다. 테스트가 추가한 tsconfig의
3352번 생성 타입 경로만 제거했으며 기존 별도 작업은 커밋 범위에서 제외한다.

Vercel 미반영 문의도 확인했다. 이전 `d518cdc`의 Git 자동 배포
`dpl_2ceJG1uLcLjofuzXR48r1CY5YyjV`는 production Ready였고 기존 운영 도메인에 연결돼 있었다.
배포 시작은 11:14 KST, 빌드는 약 1분 42초였다. 연결 도구의 조회 권한 오류 후 같은
팀·프로젝트를 기존 CLI 로그인으로 읽어 확인했으며 별도 수동 재배포나 설정 변경은 하지 않았다.

## 2026-11-13 — 지원 확인과 지원 정보 없음 표현

사용자 승인에 따라 `supported`는 지원 확인/Support confirmed, `unknown`은
지원 정보 없음/No support information으로 표시한다. unknown 배지는 Astryx neutral 회색으로 바꾸고,
해당 필터 선택 시 공식 대응 정보를 아직 확인하지 못했으며 실제로 지원할 수도 있다는
설명을 표시한다. 설명은 선택 버튼의 `aria-describedby`와 연결했다. 전체/All 및
지원 안 함/Not supported 문구도 필터·카드·통계·상세·지원 기준에서 맞췄다. 지원 기준에는
공식 자료 확인이 실기기 테스트를 의미하지 않는다고 명시했다.

지원 상태 네 가지의 값, URL, 정렬 로직, 앱 데이터·공식 근거·검토 시각과 이력은
변경하지 않았다. 미확인을 미지원으로 분류하지 않는다.

- `npm run lint`: 통과, 오류 0 / 기존 `.data` 경고 3개.
- `npm run typecheck`: 통과.
- `npm test`: 20개 파일 / 101개 테스트 통과.
- `npm run test:e2e`: 최종 문구 43/43 통과(1.8분). 한국어와 영어 모바일에서
  지원 정보 없음 선택·설명 접근성·URL·기존 8개 fixture 결과 및 필터 변경 시 설명 제거를 확인했다.
  기존 테마·모바일·키보드·동작 줄이기 회귀 검사도 통과했다.
- `npm run build`: Turbopack 빌드 완료. 기존 아이콘 저장소 동적 경로 tracing 경고 4개 유지.
- 변경 소스/테스트 Prettier·ESLint 및 `git diff --check`: 통과.
- `test-results/status-unknown-ko.png`와 `status-unknown-en-mobile.png`를 직접 열어
  회색 배지, 상태명과 설명의 한영·모바일 줄바꿈을 확인했다.

변경은 표시와 접근성 설명에 한정되며 DB를 수정하지 않았다. 기존 별도 작업 파일과
문서의 다른 변경은 커밋 범위에서 제외했다.

사용자는 “미확인”과 “미지원”도 겹쳐 보인다고 지적했다. 푸시 전에 최종 표시를
“지원 정보 없음”과 “지원 안 함”으로 다시 구분했다. 데이터 판정은 바꾸지 않는다.

최종 문구 변경 뒤 lint·typecheck·단위 101개·E2E 43개·Turbopack build를 모두 재실행해
통과했다. 두 언어의 최신 화면을 다시 열어 긴 상태명의 줄바꿈과 배지 표시를 확인했다.

## 2026-11-13 — 출처별 조사 내역과 검토형 사용 경험 제보

사용자 승인에 따라 편집 선정 주요 앱 50개의 공식 개발사 자료를 조사하고 상세에 조사
범위·관측 시각·접근 실패·미조사를 구분해 표시했다. 기존 App Store 관측 50건의 원래 시각을
보존하고 개발사 URL 62건의 실제 조회 결과를 추가했다. 읽힌 42건에도 홈페이지·목록이
포함되며 앱별 가장 구체적인 범위는 본문 20개·목록 10개·홈/소개 7개·본문 확인 실패 13개다.
새로 확정할 명시적 지원 근거는 0개다. 네이버지도·리디의 기존 보류 문구는 적용 범위가
불명확한 개선 언급으로 공개하며 지원 상태를 올리지 않는다. 상세 내용은 별도 조사 문서를 따른다.

기기/시뮬레이터·OS/앱 버전·관찰일·접힘/펼침/전환 상태·결과·본문과 선택 이미지를 받는
사용 경험 제보를 추가했다. 동의한 원본과 이미지는 비공개로 접수하고 관리자 승인 후 별도
관찰로 공개하며 철회할 수 있다. 승인·철회는 기존 공식 지원 스냅샷·근거·검토일·이력을
변경하지 않는다. 이미지 디코딩·형식/크기 제한·메타데이터 제거와 비공개/공개 RLS를 적용했다.
이미지 링크가 언어 경로를 붙여 404가 되던 문제는 공용 Link의 API 경로 처리에서 고쳤다.

기존 초기 공개 템플릿이 unknown 앱을 미지원으로 표현하는 경우 현재 메시지로 표시하도록
보완했다. 저장된 원문·실제 근거와 이력은 수정하지 않으며 다른 원문 번역 fallback은 유지한다.

- `npm run lint`: 오류 0, 기존 `.data` 파일 경고 3개.
- `npm run typecheck`: 통과.
- `npm test`: 22개 파일, 108개 통과.
- 격리 임시 DB의 `npm run test:db`: 20/20 통과. 기존 제보 호환·중복/제한·동의·날짜·이미지·
  RLS·승인·철회와 공식 데이터 불변을 확인했다.
- `DUO_TEST_PORT=3353 npm run test:admin -- usage-reports.spec.ts operations.spec.ts public-data.spec.ts`:
  19/19 통과(2.0분). 사용 경험 4개는 ko/en × light/dark 전체 접수/승인/철회 경로를 검증했다.
  360/768/1440px 가로 넘침·axe·원문 언어 fallback과 실제 이미지 링크의 200/404를 확인했다.
- `usage-form-ko-light.png`, `usage-public-ko-light.png`를 열어 입력·동의·공개 관찰 배치를 확인했다.
  화면과 브라우저 검사의 데이터는 격리 DB의 명시적 가상 자료이며 운영에 보내지 않았다.

첫 DB 실행 19/20의 실패는 공개 후 이전 앱 revision을 사용하던 테스트를 수정해 해결했다.
첫 사용 경험 브라우저 실행들은 Next가 보존한 이전 화면 DOM과 중복 매칭하던 locator를
현재 main에 한정해 해결했다. 제품 대기 시간을 늘리거나 검증을 제거하지 않았다.
독립 코드 검토에서 발견한 이미지 링크 회귀는 정확한 href 및 실제 GET 검사로 보강했다.

- `npm run test:e2e`: 전체 fixture 43/43 통과(1.7분). 기존 검색·필터·테마·키보드·모바일·모션과 운영 fixture 차단을 유지했다.
- `npm run build`: 기본 Turbopack 통과. 기존 아이콘 저장소의 동적 파일 경로 tracing 경고 4개 유지.
- 변경 소스/테스트 Prettier 및 `git diff --check`: 통과.

기존 운영 프로젝트에 009만 선택 적용했다. 미적용된 007/008은 포함하지 않았으며 기존
커스텀 migration history에도 실제 SQL SHA-256을 기록했다. 새 앱 배포 전에도 기존
add/correction 제보와 검토 계약은 유지된다. 적용 전후 공개 스냅샷 전체 해시와 공식 이력
1,670건의 전체 해시가 동일했다. 새 3개 테이블의 RLS, 익명 원본 조회·공개 쓰기 금지와
익명 공개 조회 0건을 확인했다. 새 사용 경험·이미지·원본 이미지도 모두 0건이며 운영에
가짜 제보를 넣지 않았다. 운영 주소의 최종 검증은 아래 기록을 따른다.

Supabase 보안 advisory는 적용 전후 동일했다. 기존 비공개 submission_limits의 정책 없는
RLS 안내와 [유출 비밀번호 차단 미설정](https://supabase.com/docs/guides/auth/password-security#password-strength-and-leaked-password-protection)
경고만 남았으며 이번 변경의 새 경고는 없었다. submission_limits는 기존 권한 있는 ingress만
접근하도록 막아 둔 테이블이며 [해당 RLS 안내](https://supabase.com/docs/guides/database/database-linter?lint=0008_rls_enabled_no_policy)는
이번 기능에서 새로 만든 문제가 아니다.

코드 `522c7553ce38a832c76e51f89fa7eb53f9edb88a`를 기존 main에 푸시했고 Git 자동 운영
배포 `dpl_J4GTmLBBgs7tpJ5enWK4hQ2riuDM`의 READY를 확인했다. 2026-11-13 13:30 KST에
기존 https://is-duo-ready.vercel.app 주소에서 아래 공개 HTTP 8건이 통과했다.

- 네이버지도 ko/en 상세 200: 제한적 개선 언급, 원래 App Store/개발사 관측 시각 보존.
- CGV ko/en 상세 200: 자료 접근 실패와 사유·관측 시각 표시.
- 50개 조사 비대상인 SNOW ko/en 상세 200: 공개 조사 내역 없음, 출처 관측일 생성 없음.
- 미등록 UUID의 공개/관리자 이미지 API 익명 요청 각각 404와 private, no-store 확인.

실제 운영 브라우저에서 네이버지도 조사 내역의 배치를 직접 보고 사용 경험 남기기 →
앱 선택된 제보 화면의 환경·버전·날짜·화면 상태·파일·미체크 공개 동의를 확인했다.
운영 테스트 제보는 전송하지 않았다. 신규 제보 승인·철회 전체 경로는 앞서 격리 DB로 검증했다.
CLI 도움말 도구의 npm registry 접근이 실패해 운영 시각 검토에는 연결 브라우저를 사용했다.
기존 별도 변경은 유지하고 이번 기능의 코드·명세·검증 문서만 커밋 범위로 분리했다.


## AdSense 콘텐츠 반려 대응 — 2026-11-13

사용자 제공 화면에서 소유권 확인 통과와 ‘게시자 콘텐츠가 없는 화면에 Google 게재 광고’
반려를 확인했다. 실제 데이터만 있으면 광고를 허용하던 조건을 정확한 언어별 앱 경로의
편집 검토 목록으로 제한하고 홈·검색·최근 변경의 로더를 제거했다. 허용 목록은 현재 0개다.
소유권 메타·ads.txt·광고/심사 봇 접근·문서 이동 격리는 보존했다. 한영 지원 안내에 근거
해석·버전·미확인·사용 경험·정정 방법을 보강했다. DB·지원 판정·검토일은 변경하지 않았다.

- `npm run lint`: 통과, 기존 경고 3개·오류 0개.
- `npm run typecheck`: 통과.
- `npm test`: 22개 파일 / 125개 통과. 운영 환경 조건에서 미검토 페이지의 광고 로더가
  null인 경우, 정확한 경로·언어별 허용, 빈 콘텐츠·비운영·탐색 화면 차단을 포함한다.
- `DUO_TEST_PORT=3428 ADSENSE_AUTO_ADS_ENABLED=true npm run test:e2e`: 최초 sandbox
  서버 포트 EPERM으로 시작 실패, 권한 조정 후 45개 통과(1.4분). 한영 모바일 안내·제보
  연결·광고 요청 부재 및 기존 전체 탐색 회귀를 포함한다.
- `npm run build`: 로컬 Turbopack CSS 처리의 새 프로세스/포트 바인딩 EPERM으로 실패.
  종료 전에 지연됐으나 강제 종료하지 않았고 실제 오류가 반환됐다.
- `npm run build -- --webpack`: 컴파일·타입·페이지 생성 통과.
- 변경 파일 Prettier, `git diff --check`: 통과. 테스트가 추가한 3428 전용 tsconfig 경로는 제거했다.
- 한영 360px 밝은 테마 안내 스크린샷과 실제 운영 1440px 어두운 테마 안내를 직접 확인했다.

Vercel 연결 도구는 기존 프로젝트 ID에 404를 반환했다. 기존 로그인 CLI에서 동일 팀/
프로젝트를 확인한 뒤 격리된 `ea0660c` archive + 이번 제품 소스 11개만 배포했다.
업로드 dry-run 301개 파일에 .env·.data·.git·output·node_modules가 없었다.
원격 기본 Turbopack 빌드가 통과한 `dpl_6W3hfmzFJdSiYvVWv1BYuqfihHvq`를 단계적으로
검증 후 기존 공개 도메인에 승격했다. 이전 복구 대상은 `dpl_66FMerb9ievhM26CjVnxqhek3ryi`다.

배포 전후 각각 12개 HTTP 경로에서 광고 SDK/로더 부재·소유권·ads.txt·robots·추가 안내를
확인했다. 실제 공개 브라우저에서 홈·한영 상세·검색·최근 변경·한영 안내·정책의 8개 화면을
탐색하며 광고 도메인을 선제 차단했으며, 광고 요청 시도 및 광고 표시 요소가 0개였다.
콘솔에는 기존 THREE.Clock 경고만 관찰했다. 초기 Playwright CLI의 Chrome 미설치와
sandbox npm DNS 실패 후 설치된 Chromium과 권한 조정으로 검증했다. 최초 진단 코드의
콜백 인자 오류는 페이지 탐색 전에 발생했고 수정 후 결과를 기록했다.

운영 URL: https://is-duo-ready.vercel.app/ko/methodology
로그·파일 해시·진단 근거·남은 편집 검토는 [반려 대응 기록](adsense-remediation-2026-11-13.md).
Google 재심사를 요청하지 않았으며 콘텐츠 적합성·승인·광고 송출·CMP 동작을 해결했다고
주장하지 않는다. 앱별 광고 재개 전 편집 검토와 Google 심사는 008 T016/T008에 남아 있다.


## 공개 ‘지원 안 함’ 분류 제거 — 2026-11-13 후속

사용자 최신 지시에 따라 공개 상태를 지원 확인·지원 예정·지원 정보 없음의 세 분류로
정리했다. 필터·배지·상세·통계 범례/차트·최근 변경·지원 안내가 같은 투영을 사용한다.
이전 `status=unsupported`는 unknown으로 해석하고 새 탐색 URL은 unknown을 직렬화한다.
unknown 검색은 이전 내부 값을 포함하며 집계에서도 합쳐 총수를 유지한다. 저장된 상태·
원문·이력·검토일은 변경하지 않았다. 관리자의 신규 상태 선택도 세 분류이며 이전 값은
해당 기존 기록을 편집할 때만 ‘이전 상태 기록’으로 유지한다. 광고 허용 목록은 계속 비어 있다.

- `npm run lint`: 기존 경고 3개·오류 0개로 통과.
- `npm run typecheck`: 통과.
- `npm test`: 단위 127개 통과. 최종 메시지/관리자 문구 정리 후 재실행도 127개 통과.
- `npm run test:db`: 일회용 로컬 DB의 통합 20개 통과. 실제 SQL에 이전 내부 상태를 가진
  fixture를 넣고 unknown 필터의 합집합·전체 수·비공개 경계를 확인했다. 테스트 DB는 정리됐다.
- `DUO_TEST_PORT=3429 ADSENSE_AUTO_ADS_ENABLED=true npm run test:e2e`: 42개 통과,
  통계 3개는 이전 네 범주의 기대값 때문에 실패했다. 기대값을 세 범주의 8/8/14와 차트
  3개로 수정하고 삭제한 분류의 부재를 추가 검증했다. 동일 명령에
  `-- tests/e2e/directory-stats.spec.ts`를 붙인 재실행에서 해당 3개 모두 통과(4.2초).
- `npm run build`: 로컬 Turbopack CSS의 프로세스 생성/포트 바인딩 EPERM 실패.
- `npm run build -- --webpack`: 컴파일·타입·페이지 생성 통과.
- Vercel 기본 Turbopack 원격 빌드 통과. 기존 hooks/서버 경계·Astryx·키보드 접근을
  유지했고 공개 상태 변환은 렌더링/읽기 조회에만 적용했다. 새 의존성·DB 마이그레이션 없음.
- 테스트가 생성한 next-env.d.ts/tsconfig.json 변경은 이번 작업 직전 내용으로 복원했다.

격리된 `ea0660c` archive에 현재 제품 소스 23개만 덮어써 이전 광고 대응도 보존했다.
업로드 dry-run 301개 파일에서 로컬 비밀 설정·데이터·출력·node_modules를 제외했다.
준비된 배포는 `dpl_ERsdHFD8akRtyFoJyswVy2hbNBCy`, 직전 복구 대상은
`dpl_6W3hfmzFJdSiYvVWv1BYuqfihHvq`다. 운영 승격과 확인 결과는 아래에 추가한다.

로그: `/tmp/duoready-status-{lint,types,unit,unit-final,db,e2e,e2e-stats,build,webpack,deploy}.log`.
배포 소스 해시: `/tmp/duoready-status-manifest.json`.


공개 도메인 승격 전후 각각 8개 HTTP 경로에서 ‘지원 안 함’/‘Not supported’와 이전 통계
항목·광고 로더가 없음을 확인했다. `dpl_ERsdHFD8akRtyFoJyswVy2hbNBCy`를 기존 도메인에
승격한 뒤 실제 공개 브라우저에서 한국어 1440px·영어 360px 화면을 확인했다.
필터는 전체+세 공개 상태, 통계는 270/0/1,251이며 이전 unsupported URL은 지원 정보 없음
버튼을 선택한다. 양 언어의 안내·표본 상세·변경 이력에도 삭제한 분류가 없었고 가로 넘침과
광고 요청 시도는 0개였다. 두 스크린샷을 직접 확인했다. 작업용 브라우저만 닫았다.
운영 데이터·원문·검토일·심사 계정은 변경하지 않았다.

운영 증빙: `/tmp/duoready-status-{stage,live}-results.json`, `/tmp/duoready-status-browser.log`,
`output/playwright/status-removal-{ko,en}.png`. 반영한 23개 제품 파일은 manifest의 해시와
일치한다. 이번 범위의 작업은 009 T014–T015에 완료 표시했다.


## 운영 데이터 전체 최신화 — 2026-11-20

반영 전 16개 콘텐츠 테이블 해시는 11-13 최종 검증값과 같았다. 기존 등록 1,535개 전부와
신규 후보 133개를 공식 한국 App Store 자료로 조사했다. 기존 API·제품 페이지는 각각 1,521개
정상·14개 notFound/404(같은 집합, 7개는 기존 보관)이고 신규 133개는 모두 정상이다. 버전 기록은
29,844건이다. 11-13의 DramaWave 403은 오늘 200으로 해소됐다. 기존 지원 270개는 262개 원문·7개
현재 설명으로 재확인했고 Fold Counter 1개는 현재 명시적 문구를 재확인하지 못해 과거 근거와
판정을 유지했다. 이를 전부 현재 지원 재검증 성공으로 표현하지 않는다.

운영 백업·단계별 16개 테이블 해시 대조·serializable 트랜잭션·advisory lock과 dry-run 후
KR 부재 7개 보관, 신규 133개 등록(132개 공개·의료 미매핑 초안 1개), 기존 현재 버전 508개,
기존 지원 정정 12개·신규 지원 11개, 동일 ID 이름 18개(4개는 한국어만)를 반영했다. 각 단계의
같은 입력 재실행에서 추가 변경 0개·해시 불변을 확인했다. 이름 배치의 첫 dry-run은 불필요한
영어 페이지 입력 파일 부재로 DB 연결 전에 멈췄고 선택 입력으로 고친 뒤 dry-run부터 다시 했다.

한국 시간 15:54 독립 DB 검증에서 등록 1,668개·공개 1,646개, 공식 지원 293개·지원 정보 없음
1,353개, 초안 8개·보관 14개를 확인했다. 공개 1,646개 API 메타데이터·제품 페이지 신원 일치,
페이지 버전 1,590개 일치·버전 기록 부재 56개, 신규 133개 차트 발견 출처와 최종 콘텐츠 해시를
확인했다. 기존 근거·일반 검토일·이력을 보존했고 비공개 22개의 익명 행·아이콘·이력은 각각
0개였다. 정합성 25규칙 오류 0개, 미매핑 초안 경고 8개·최신 노트 밖 인용 경고 158개다.

15:55 운영 HTTP 검사에서 한영 세 분류 집계 2개·지원 상세 46개·버전 표본 6개·이름 검색 72개·
보관 안내 14개로 HTML 140개를 확인했고 이전 ‘지원 안 함’ 분류는 렌더링되지 않았다. 아이콘
144개 SHA-256이 DB와 일치했고 보관 7개 아이콘은 404였다. 두 최종 검사 모두 첫 실행에서 통과했다.

- `npm run lint`: 통과, 기존 경고 3개·오류 0개.
- `npm run typecheck`: 통과.
- `npm test`: 22개 파일·127개 통과.
- `npm run test:e2e`: 첫 실행은 Next.js 16.4.3 개발 서버의 보안 취약점 안내 종료로 테스트 전 실패; 재실행에서 Chromium 45개 통과.
- `npm run build`: 첫 실행은 같은 안내(`SecurityFatalError`)로 중단; 재실행에서 기본 Turbopack 빌드 통과. 기존 tracing 경고 유지.

공개 인기순 동기화·스키마 변경·배포·Next.js 업그레이드는 수행하지 않았다. 원본·백업·검토·실행·
최종 DB 및 운영 결과는 `.data/refresh-2026-11-20/`, 테스트 로그는 그 아래 `checks/`에 있다.
[앱별 공식 출처·예외·반영 상세](data-update-2026-11-20.md)


## 운영 데이터 전체 최신화 — 2026-11-23

반영 전 16개 콘텐츠 테이블 해시는 11-20 최종 검증값과 같았다. 기존 등록 1,668개 전부와
신규 후보 101개를 공식 한국 App Store 자료로 조사했다. 기존 API·제품 페이지는 각각 1,654개
정상, 14개 notFound/404(같은 집합)다. 신규 101개는 모두 정상이고 버전 기록은 31,366건이다.
기존 지원 293개 중 284개는 원문, 8개는 현재 공식 문구로 재확인했다. Fold Counter 1개는
현재 명시적 문구를 재확인하지 못해 과거 근거와 판정을 유지했다. 이전에 보관한
Holy Rosary·Oxford Deluxe가 한국 스토어에 다시 나타났다. 해제 정책이 없어 보관을 유지했다.

dry-run 후 KR 부재 2개를 보관하고 신규 101개를 등록·공개했다. 기존 현재 버전 144개, 기존
지원 정정 3개·신규 지원 11개, 동일 ID 이름 3개도 반영했다. 각 단계의 같은 입력 재실행에서
추가 변경 0개와 해시 불변을 확인했다. 신규 등록의 첫 세 실행은 zsh에서 묶음 인자가 나뉘지
않아 대상 지정 누락으로 사전 거부됐다. DB 반영 전 롤백이었고 인자를 풀어 다시 실행했다.

한국 시간 09:23 독립 DB 검증에서 등록 1,769개·공개 1,745개를 확인했다. 공식 지원 307개,
지원 정보 없음 1,438개, 초안 8개·보관 16개다. 공개 1,745개의 API 메타데이터와 제품 페이지
신원이 일치했다. 페이지 버전 1,685개가 일치했고 버전 기록 부재는 60개다. 신규 101개의
차트 발견 출처와 최종 해시도 확인했다. 비공개 24개의 익명 조회는 0개였다. 정합성 25규칙
오류는 0개, 경고는 미매핑 초안 8개·최신 노트 밖 인용 169개다.

09:24 운영 HTTP 검사에서 HTML 52개를 확인했다. 아이콘 104개 SHA-256은 DB와 일치했다.
보관 2개의 아이콘은 404였다. 두 최종 검사 모두 첫 실행에서 통과했다.

- `npm run lint`: 통과, 기존 경고 3개·오류 0개.
- `npm run typecheck`: 통과.
- `npm test`: 22개 파일·127개 통과.
- `npm run test:e2e`: 첫 실행은 Next.js 16.4.3 보안 안내 종료로 테스트 전 실패; 재실행에서 Chromium 45개 통과.
- `npm run build`: 첫 실행은 `SecurityFatalError`로 중단; 재실행에서 기본 Turbopack 빌드 통과.

공개 인기순 동기화·스키마 변경·배포·Next.js 업그레이드는 수행하지 않았다.
[앱별 공식 출처·예외·반영 상세](data-update-2026-11-23.md)


## 콘텐츠 품질과 광고 재심사 준비 — 2026-11-23 (로컬 코드)

사용자 지시로 [specs/011](../specs/011-content-quality/spec.md) 0~3단계를 진행했다.

- 운영 `dpl_ERsdHFD8akRtyFoJyswVy2hbNBCy`의 배포 파일 300개 SHA-1을 Vercel API로 받아 작업 트리와 대조했다.
  src·scripts·설정은 모두 같았고 문서만 달랐다. 운영 코드를 `4b2362b`, 미커밋 기록 문서를 `9c634e8`로 커밋했다.
- 소개(`/about`), 갱신 리포트 목록·상세(`/reports`, 11-20·11-23), 앱 상세의 최근 확인 내역과 같은 카테고리
  지원 확인 앱을 추가했다. 리포트 앱·인용·버전은 검토 manifest에서 생성했고 분석 문장은 직접 작성했다.
  확인 내역은 `scripts/build-source-scans.ts`로 11-23 수집 결과에서 생성했다(공개 1,745개: 근거 재확인 298·
  대체 문구 8·재확인 못함 1·언급 없음 1,357·호환 목록만 55·일반 폴더블 12·버그 수정만 7·범위 불명 5·준비 중 2).
  보류 사유 분류는 33건을 직접 대조했고, 처음 잘못 분류된 2건은 분류 순서를 고쳐 재생성했다.
- 광고 허용 경로 형식에 지원 안내·리포트 상세를 추가하고 검토 목록에 6개 경로를 기록했다. 앱 상세는 0개다.
- `PUBLIC_INDEXING=true`에서도 unknown 상세는 noindex·sitemap 제외. 환경 변수는 바꾸지 않았다.

로컬 미리보기: 별도 임시 DB `duo_preview`에 11-23 최종 스냅샷의 `apps`·`directory_entries`만 넣어
실제 데이터로 리포트·상세를 확인했다. 아이콘 저장소는 없어 기본 아이콘으로 보였다. 확인 후 DB를 삭제했다.
한영·light/dark·360/768/1440px 스크린샷 7장을 직접 확인했고 가로 넘침은 0이었다
(`output/playwright/content-quality/`).

- `npm run lint`: 통과, 기존 경고 3개·오류 0개.
- `npm run typecheck`: 통과.
- `npm test`: 23개 파일·139개 통과(새 콘텐츠 데이터·광고 경로·선택 색인 검사 포함).
- 새 `tests/e2e/content-pages.spec.ts`: 14개 통과. 첫 실행들의 실패는 Next.js 보안 안내로 서버가 종료된 경우,
  클릭 대상(카드 대신 내부 링크)과 not-found의 중복 robots 메타를 고려하지 않은 테스트 문제였다.
- `npm run test:e2e` 전체: 58개 통과, `directory.spec.ts`의 pagination 테스트 1개가 60초 시간 초과.
  같은 테스트 단독 재실행은 13.2초에 통과했다. 해당 테스트는 홈 목록과 3D 기기 준비만 다루며 이번 변경 경로를
  지나지 않는다. 전체 실행 통과로 기록하지 않는다.
- `npm run build`: 첫 실행은 Next.js `SecurityFatalError` 안내로 중단, 재실행에서 기본 Turbopack 통과.

운영 배포·PUBLIC_INDEXING 전환·Google 재심사는 수행하지 않았다.

### 운영 배포 — 2026-11-23

사용자 승인으로 `ea0660c..60b49c2` 4개 커밋을 main에 푸시했다. Git 자동 운영 배포
`dpl_HB7jEBfPuvaVXftEzzn1nDXKgNTg`가 Ready가 되어 https://is-duo-ready.vercel.app 에 연결됐다.
이전 운영 배포는 `dpl_ERsdHFD8akRtyFoJyswVy2hbNBCy`다. 로컬의 Next.js 보안 안내 중단은 코딩 에이전트가
감지될 때만 동작하는 기능이라 원격 빌드에는 영향이 없었다.

운영 HTTP 15개 경로를 확인했다. 소개·리포트 목록/상세·지원 안내·홈·최근 변경·개인정보처리방침·
앱 상세 2개는 모두 200이었다. 광고 로더는 검토 목록의 6개 경로(지원 안내·리포트 상세 ko/en)에만 있고
홈·최근 변경·개인정보처리방침·소개·리포트 목록·앱 상세에는 없다. 앱 상세에는 최근 확인 내역과 같은
카테고리 지원 확인 앱이 표시됐다. `PUBLIC_INDEXING`은 바꾸지 않아 모든 페이지가 noindex이고 sitemap은
비어 있다. ads.txt와 광고 크롤러 robots 규칙은 그대로다. 광고 요청을 차단한 실제 브라우저에서 리포트(ko 390px)·
소개(en 1440px 다크)·보류 앱 상세(ko 390px 다크)의 가로 넘침 0을 확인했다.

Google 재심사 요청은 수행하지 않았다(계정 작업).

## 부분 대응 상태와 itsub 대조 재조사 — 2026-11-23 (로컬 코드)

사용자 지시로 [specs/012](../specs/012-partial-support/spec.md)를 진행했다. 재조사 기록은
[support-review-2026-11-23-itsub.md](support-review-2026-11-23-itsub.md), 반영 후보는
`.data/itsub-review-2026-11-23/review-manifest.json`(10개, 미반영)이다.

- 원칙 1.3.0, PRD 판정 표, 상태 타입·배지(Astryx teal)·필터·집계·분포 차트·정렬·sitemap·품질 검사·메시지 ko/en,
  `db/migrations/010_partial_support.sql`. 가상 fixture 2개(차곡·집중숲, 이전 legacy 상태)를 `partial`로 바꿨다.
- `npm run lint`: 통과, 기존 경고 3개·오류 0개.
- `npm run typecheck`: 통과.
- `npm test`: 23개 파일·139개 통과.
- `npm run test:db`: 20개 통과(010 마이그레이션 적용, `partial`도 근거 없으면 공개 거부).
- `npm run test:e2e`: 첫 실행은 Next.js 보안 안내로 서버가 시작되지 않았다. 두 번째 실행은 fixture 분포 변경으로
  8개 실패해 기대값(지원 정보 없음 14→12, 집계 [8,2,8,12], 상태 버튼 5개)을 고치고 부분 대응 필터 검사를 추가했다.
  세 번째 전체 실행은 개발 서버 문제로 대부분 실패했고, 같은 파일 단독 실행은 통과했다. 네 번째 전체 실행에서 59개 통과.
- `npm run build`: 첫 실행은 `SecurityFatalError` 안내로 중단, 재실행에서 통과.

운영 DB 쓰기·마이그레이션·배포는 수행하지 않았다.

## Next.js 16.4.6 보안 패치 — 2026-11-23 (로컬 코드)

`npm audit`가 `next@16.4.3`에 대해 moderate 권고 7건(`<=16.4.4`: `use cache` 캐시 누출·오염, 이미지 최적화 SVG 차단 우회,
Edge HttpOnly 쿠키 헤더 노출, self-hosted 응답 혼입)을 보고했다. 앞 항목의 `SecurityFatalError` 안내도 같은 원인이다.
소스에서 `use cache`·`unstable_cache`·`cacheComponents` 사용은 없다.

- `next`, `@next/env`, `eslint-config-next`를 16.4.3 → 16.4.6(현재 latest, 패치 버전)으로 고정 갱신했다.
- `npm audit`: Next 권고 0건. 남은 moderate 7건은 개발 의존성 `typescript-eslint` → `minimatch` 경로다.
- `npm run lint`: 통과, 기존 경고 3개·오류 0개.
- `npm run typecheck`: 통과.
- `npm test`: 23개 파일·139개 통과.
- `npm run test:e2e`: 59개 통과(첫 실행).
- `npm run build`: 통과(첫 실행).

`npm run test:db`는 이번에 다시 실행하지 않았다. 배포는 수행하지 않았다.

### 검색 노출 활성화 — 2026-11-23

사용자 요청으로 Vercel Production의 `PUBLIC_INDEXING`을 `true`로 바꾸고, 문서 커밋 `71916b6` 푸시로
재배포했다(`dpl_B4N6TFbB6EwMzpE2XSjR2L6ngmFK`, 직전 `dpl_HB7jEBfPuvaVXftEzzn1nDXKgNTg`). 다른 환경 변수는
바꾸지 않았다.

- robots.txt: 모든 크롤러에 `/` 허용, 관리자·`/api/`(OG 이미지 제외) 차단, sitemap 주소를 안내한다.
- sitemap.xml: URL 628개 = 홈·최근 변경·지원 안내·소개·리포트 목록·리포트 2건(언어별 7개 × 2) +
  지원 확인 앱 상세 307개 × 2. ‘지원 정보 없음’ 앱 상세는 없다.
- 페이지 robots: 홈·소개·리포트·지원 안내·지원 확인 상세·개인정보처리방침은 `index, follow`,
  보류 앱 상세(unknown)는 `noindex, follow`, 제보는 기존대로 `noindex`.
- 광고 로더는 계속 검토된 6개 경로에만 있다.

Search Console·네이버·Bing 소유권 등록과 sitemap 제출은 계정 작업이라 수행하지 않았다.

추가 조사(같은 날): itsub 전체 카탈로그 1,613개 대조, 미등록 395개 KR 제품 페이지 수집(390 성공·404 5개), 신규 등록 후보
109개 KR Lookup(109 성공). 처음 사용한 Python 확인식 `\bduo\b`가 한글 조사가 붙은 문구를 놓친 것을 발견해 다시 확인했고
For Reel을 추가했다. 운영 반영 수치는 [재조사 기록](support-review-2026-11-23-itsub.md)에 있다. 운영 DB 쓰기는 하지 않았다.

## 부분 대응 운영 DB 반영 1단계 — 2026-11-23

사용자 요청(“커밋하고 운영 DB 반영까지 진행해줘”)으로 코드 `dbdb729`를 커밋하고 운영 DB에 반영했다. 푸시·배포는 하지 않았다.

- 반영 직전 읽기 전용 점검에서 운영 콘텐츠 해시가 같은 날 마지막 반영값과 같았다. 운영 마이그레이션 이력은
  001–006·009이며 007·008은 의도적으로 미적용 상태다. 그래서 전체 마이그레이션 대신 010만 선택 적용했다.
- 010: dry-run(롤백) 후 적용. `app_support_status_check`에 `partial` 추가, 이력에 SHA-256 기록, 적용 전후 콘텐츠 해시가 같다.
- 신규 등록 대상 109개 KR Lookup을 오후에 다시 수집했다(`docs/data/itsub-register-lookup-2026-11-23-pm.json`).
  이름·개발사·분류·현재 버전이 오전 수집과 모두 같다. 기존 부분 대응 5개와 지원 정보 없음 신규 7개는 새로 조회했다
  (`docs/data/itsub-apply-lookup-2026-11-23.json`, 12개 성공). 리디 현재 버전은 26.11.4이고 같은 Duo 문구가 유지된다.
  젠레스 존 제로의 Apple 뉴스룸 인용은 운영 반영 직전 원문 페이지에서 다시 확인했다.
- 현재 배포된 코드는 `partial`을 집계하지 못해 첫 화면 총계 검사가 실패한다. 그래서 반영을 둘로 나눴다.
  1단계(적용 완료): 신규 지원 확인 공개 80 · 비공개 초안 16, 지원 예정 1(젠레스 존 제로), 지원 정보 없음 7.
  dry-run 후 적용했고 아이콘 104개를 저장했다. 대상 외 앱의 공개 스냅샷·지원·번역·근거·이력·아이콘 행과 기존
  근거·출처 행은 바뀌지 않았다. 익명 역할로 공개 대상 88개의 상태와 근거 존재를 확인했다.
- 2단계(대기): 부분 대응 17개(기존 5 · 신규 공개 10 · 초안 2). 부분 대응 코드가 운영에 배포된 뒤에만 실행되도록
  스크립트가 운영 `/ko?status=partial`을 먼저 확인한다.
- 운영 첫 화면: 앱 1,835개, 지원 확인 387 · 지원 예정 1 · 지원 정보 없음 1,447. Citymapper ko/en·젠레스 존 제로·SOOP 상세
  200, Citymapper 아이콘 200(image/jpeg), 초안 Moshi는 공개되지 않는다.
- 실행 기록: `.data/itsub-review-2026-11-23/`(apply-manifest, migration-*, phase1-*, before-*).
  같은 날 다른 작업의 해시 기준 파일(`.data/refresh-2026-11-23/expected-hashes.json`)은 갱신하지 않았으므로
  그 스크립트는 다음 실행 때 이번 변경을 ‘동시 변경’으로 감지한다.
- 이번 커밋 직전 `npm run lint`(경고 4개, 모두 `.data/` 스크립트) · `npm run typecheck` · `npm test`(139개) 통과.
  E2E·빌드는 Next 16.4.3 시점 결과이며 16.4.6에서는 다른 작업이 59개·빌드 통과를 기록했다.

## 부분 대응 배포와 운영 DB 반영 2단계 — 2026-11-23

사용자 요청으로 푸시 직전 `npm run build`(Next 16.4.6) 통과를 확인하고 `894b413`까지 `main`에 푸시했다(다른 작업의 문서 커밋
`f12152f` 포함). Git 자동 운영 배포 `dpl_HwU3CZvx2yb6Vhx4z1amoEhDYBCY`가 READY가 된 뒤 운영 `/ko?status=partial`에 부분 대응
필터가 보이는 것을 확인하고 2단계를 실행했다.

- 2단계: dry-run 후 적용. 부분 대응 기존 5(리디·네이버지도·CNN·그해오늘·페이북) · 신규 공개 10 · 신규 초안 2.
  아이콘 17개 저장(기존 5개는 Lookup 아이콘 주소가 바뀌어 다시 저장). 대상 외 행과 기존 근거·출처 행 불변, 익명 역할로
  공개 대상 15개의 상태·근거를 확인했다.
- 운영 첫 화면: 앱 1,845개, 지원 확인 387 · 부분 대응 15 · 지원 예정 1 · 지원 정보 없음 1,442. 부분 대응 필터 15개.
  기존 5개 ko 상세가 200·‘부분 대응’, 리디 en 상세 200·‘Partial support’, 리디 아이콘 200(image/jpeg).
- sitemap.xml URL 820개 = 고정 14 + (지원 확인 387 + 부분 대응 15 + 지원 예정 1) × 2.

## 개발자 도구·의학·잡지 및 신문 분류 추가와 초안 18개 공개 — 2026-11-23

사용자 요청(“개발자 도구 분류 추가해서 초안 18개도 공개해줘”)으로 진행했다. 초안 18개의 공식 장르가 Developer Tools 15 ·
Medical 2 · Magazines & Newspapers 1이라 세 장르를 모두 추가했다. 한국어 표기는 Apple Developer 한국어 카테고리 문서
기준(개발자 도구·의학·잡지 및 신문)이며 [분류 기준](references/app-store-categories.md)에 기록했다.

- 코드 `fc95644`: 분류 목록·Apple 장르 매핑(6026·6020·6021)·ko/en 메시지, migration 011(분류 제약만 확장).
  `npm run lint`(오류 0, 기존 `.data/` 경고 4) · `npm run typecheck` · `npm test` 139 · `npm run test:db` 20 ·
  `npm run test:e2e` 59 · `npm run build` 통과. 이 과정에서 `.data/` 반영 스크립트의 `prefer-const` 오류 1건을 고쳤다.
- 운영 010과 같은 방식으로 011만 선택 적용했다(dry-run 후 적용, 이력 체크섬 기록, 콘텐츠 해시 불변).
- 푸시 후 운영 배포 `is-duo-ready-c1jnsomaw` READY를 확인하고, 공개 스크립트가 운영 분류 화면에 새 이름이 보이는지
  먼저 검사한 뒤 실행했다. 18개 KR Lookup을 다시 수집했고(`docs/data/itsub-draft-lookup-2026-11-23.json`) 버전 변화는 없었다.
- 공개: dry-run 후 적용. 개발자 도구·지원 확인 15, 의학·부분 대응 2, 잡지 및 신문·지원 확인 1. 지원 상태·근거·요약은
  검토 당시 그대로이며 근거 행과 앱-근거 연결은 바뀌지 않았다. 대상 외 앱의 모든 비교 대상 행이 같다.
- 운영 첫 화면: 앱 1,863개, 지원 확인 403 · 부분 대응 17 · 지원 예정 1 · 지원 정보 없음 1,442. 분류 필터 개발자 도구 15 ·
  의학 2 · 잡지 및 신문 1. GitHub ko/en·SnoreLab·Voicepaper·Moshi 상세 200. sitemap URL 856개 = 14 + 421 × 2.
- 기존 운영 초안 8개(AutoSnore, Essential Anatomy 5, Human Anatomy Atlas 2027, MD on Call, 건강보험25시, 나만의닥터,
  닥터나우, 모바일 건강보험증)도 공식 장르가 Medical이고 지원 정보 없음이다. 요청 범위가 아니라 공개하지 않았다.

### 기존 의학 초안 8개 공개 — 2026-11-23

사용자 요청(“의학 초안 8개도 공개해줘”)으로 기존 운영 초안 8개(AutoSnore, Essential Anatomy 5, Human Anatomy Atlas 2027,
MD on Call, 건강보험25시, 나만의닥터, 닥터나우, 모바일 건강보험증)를 ‘지원 정보 없음’으로 공개했다.

- 공개 직전 KR Lookup(`docs/data/medical-drafts-lookup-2026-11-23.json`)과 제품 페이지
  (`docs/data/medical-drafts-pages-2026-11-23.json`, 8개 성공·버전 기록 177건)을 다시 수집했다. 현재 노트·설명·버전 기록에
  iPhone Duo·듀오·폴더블 문구가 없고 Duo 관련 배지도 없다. 스크립트는 문구가 하나라도 있으면 중단하도록 했다.
- 기존 상태(지원 정보 없음)·조사 사유·한영 요약·근거 없음은 그대로 두고 분류(의학, 장르 6020)만 채워 공개했다.
  건강보험25시는 아이콘 주소가 바뀌어 아이콘 1개를 다시 저장했다. dry-run 후 적용했고 대상 외 행은 바뀌지 않았다.
- 운영 첫 화면: 앱 1,871개, 지원 확인 403 · 부분 대응 17 · 지원 예정 1 · 지원 정보 없음 1,450. 의학 필터 10개.
  닥터나우 ko/en·건강보험25시·모바일 건강보험증 상세 200, 건강보험25시 아이콘 200. sitemap은 856개로 그대로다
  (지원 정보 없음 상세는 색인 대상이 아니다). 운영 초안은 이제 0개다.

## 운영 데이터 전체 최신화 — 2026-11-27

사용자 요청(“데이터 최신화 ㄱ”)으로 진행했다. 11-24에 같은 요청으로 수집·검토했으나 운영 쓰기 단계가 권한 확인에서
멈춰 반영하지 않았고, 11-27 재요청 때 전부 다시 수집했다. 반영 전 16개 콘텐츠 테이블 해시는 11-23 마지막 반영값과 같았다.
기존 등록 1,885개 전부와 신규 후보 203개를 공식 한국 App Store 자료로 조사했다. 기존 API·제품 페이지는 각각 1,869개
정상, 16개 notFound/404(같은 집합)다. 신규 203개는 모두 정상이고 버전 기록은 36,651건이다. 공식 차트는 25개 분류를
포함한 52개이며, 전체 무료 차트는 기본 요청 시간 초과 두 번 뒤 같은 날 HTTP/1.1로 받았다. 기존 지원·부분 대응·지원 예정
421개 중 411개는 원문, 9개는 현재 공식 문구로 재확인했다. Fold Counter 1개는 재확인하지 못해 과거 근거와 판정을 유지했다.

dry-run 후 KR 부재 2개(Relax Melodies P·Fine° Rise)를 보관하고 신규 203개를 등록·공개했다. 기존 현재 버전 465개, 기존 지원
정정 7개(지원 확인 5 · 부분 대응 2)·신규 지원 23개(지원 확인 19 · 부분 대응 4), 동일 ID 이름 14개도 반영했다. 각 단계의
같은 입력 재실행에서 추가 변경 0개와 해시 불변을 확인했다. 반영 스크립트가 `partial`을 다루도록 고쳤다.

한국 시간 13:49 독립 DB 검증에서 등록 2,088개·공개 2,072개를 확인했다. 지원 확인 427 · 부분 대응 23 · 지원 예정 1 ·
지원 정보 없음 1,621, 초안 0개·보관 16개다. 공개 2,072개의 API 메타데이터와 제품 페이지 신원이 일치했다. 페이지 버전
2,003개가 일치했고 버전 기록 부재는 69개다. 신규 203개의 차트 발견 출처와 최종 해시도 확인했다. 비공개 16개의 익명
조회는 0개였다. 정합성 규칙 오류는 0개, 경고는 최신 노트 밖 인용 283개와 영어 요약 `needs-review` 5개다. 후자는 11-23
부분 대응 기존 5개의 반영 전 상태이며 이번에 바꾸지 않았다.

13:50 운영 HTTP 검사에서 HTML 128개를 확인했다. 아이콘 210개 SHA-256은 DB와 일치했다. 보관 2개의 아이콘은 404였다.
두 최종 검사 모두 첫 실행에서 통과했다.

- `npm run lint`: 통과, 경고 6개(모두 `.data/` 스크립트)·오류 0개.
- `npm run typecheck`: 통과.
- `npm test`: 23개 파일·139개 통과.
- `npm run test:e2e`: Chromium 59개 통과.
- `npm run build`: Next.js 16.4.6 기본 Turbopack 빌드 통과. 기존 코드의 동적 파일 시스템 추적 경고 4개.

공개 인기순 동기화·스키마 변경·배포는 수행하지 않았다.
[앱별 공식 출처·예외·반영 상세](data-update-2026-11-27.md)

## 존재하지 않는 페이지의 HTTP 404 — 2026-11-27

- 문제: Search Console 확인 중, 보관된 앱(`/ko/apps/app-1255141711`), 없는 앱(`/ko/apps/nonexistent-xyz`), 없는 섹션(`/ko/foo`), 없는 보고서 날짜(`/ko/reports/2099-01-01`)가 운영에서 HTTP 200과 not-found 화면, `noindex`를 함께 반환하는 것을 확인했다(소프트 404). `src/app/[locale]/loading.tsx`가 모든 하위 페이지를 감싸서, 페이지의 `notFound()`가 실행되기 전에 200으로 스트리밍이 시작됐기 때문이다(Next.js 16 `loading.md`의 Status codes 항목).
- 수정: 홈 페이지와 로딩 화면을 route group `src/app/[locale]/(home)/`으로 옮겼다. URL은 바뀌지 않고, 앱 상세·보고서·섹션 페이지는 로딩 경계 밖에서 렌더링되므로 `notFound()`가 스트리밍 전에 실행된다.
- 테스트: `tests/e2e/directory.spec.ts`(없는 앱·없는 페이지)와 `tests/e2e/content-pages.spec.ts`(없는 보고서 날짜, ko/en)에 HTTP 404 단언을 추가했다. 기존 위치에 `loading.tsx`를 임시로 되돌리면 3개 테스트가 모두 `Expected: 404, Received: 200`으로 실패하고, 수정 후에는 통과함을 확인했다.
- 확인: lint 통과(오류 0, 경고 6, 모두 `.data/`), typecheck 통과, 단위 테스트 139개 통과, E2E 59개 통과, build 통과(기존 Turbopack 경고 4개). 첫 typecheck/build는 이전 dev 서버가 생성한 gitignore 대상 타입 캐시(`.next/dev`, `.next-test-3365`)가 옛 `[locale]/page` 경로를 참조해 실패했고, 이 캐시만 지운 뒤 다시 실행해 통과했다.
- 배포: `a7cc92b` 푸시 후 Vercel Git 자동 운영 배포 `8j5Hw2YdadE9iSZ6YiHQft7Wg1Vg`가 성공했다. 운영에서 보관된 앱 2개(`app-1255141711`, `app-331529422`), 없는 앱(ko/en), `/ko/foo`, `/ko/reports/2099-01-01`이 일반 브라우저와 Googlebot User-Agent 모두에서 404를 반환했다. 홈(ko/en), `/ko?status=partial`, updates, methodology, reports 목록·2026-11-23 보고서, sitemap에서 고른 앱 상세 7개는 200을 유지했고, sitemap URL 수는 916개로 그대로다.
- 참고: 홈 이외 페이지로 이동할 때는 홈 모양의 스켈레톤 대신 이전 화면이 응답이 올 때까지 유지된다.

## 부분 대응 5개 영어 요약 승인 — 2026-11-27

사용자 요청으로 11-23 부분 대응 기존 5개(네이버지도 311867728, CNN 331786748, 리디 338813698, 페이북 369125087,
그해오늘 6806797738)의 영어 요약 `needs-review`를 정리했다. 한국어 원문 요약은 이미 `current`였고, 영어 페이지는
번역 미검토 때문에 한국어 원문을 대신 보여 주고 있었다.

- 검토: 각 영어 요약을 현재 한국어 원문과 대조했다. Duo 언급은 있으나 어떤 화면·기능이 바뀌었는지 밝히지 않았다는
  범위와 단서가 5개 모두 일치해 문구는 바꾸지 않았다(AI 보조 대조, 기기 테스트·실명 검토 없음). 결정은
  `.data/summary-fix-2026-11-27/reviewed-translations.json`에 남겼다.
- 반영 방식: `publish_app`은 검토 시각과 지원 변경 시각을 현재로 바꾸고 공개 변경 기록을 추가하므로 쓰지 않았다.
  이름 변경과 같은 방식으로 `app_translations.state`(en), `directory_entries.snapshot.translations.en.state`,
  `apps.revision/updated_at`만 바꿨다. 11-27 최신화 해시 체인에서 시작했고, 허용한 필드 밖 변경과 다른 표 변경이
  없음을 단언했다.
- 결과: dry-run 승인 5 → 반영 5 → 재실행 0(건너뜀 5). `reviewed_at`·`support_changed_at` 보존, 익명 역할에서 5개
  모두 `current`, 공개 항목의 남은 `needs-review` 번역 0개.
- 운영 확인: 5개 앱의 `/en` 상세는 영어 요약(`lang="en"`), `/ko` 상세는 한국어 요약(`lang="ko"`)을 보여 준다.
- 코드 변경과 배포는 없다(데이터만 변경).

## 운영 데이터 전체 최신화 — 2026-11-30

사용자 요청(“오늘자로 데이터 다시 좀 수집해줘”)으로 진행했다. 반영 전 16개 콘텐츠 테이블 해시는 11-27 마지막 반영(영어 요약
승인) 뒤 값과 같았다. 기존 등록 2,088개 전부와 신규 후보 97개를 공식 한국 App Store 자료로 조사했다. 기존 API·제품 페이지는
각각 2,072개 정상, 16개 notFound/404(기존 보관과 같은 집합)다. DramaWave 제품 페이지 1개는 첫 수집 403 뒤 같은 날 재요청에서
정상이었다. 신규 후보 중 SlotCairn(6838001523)은 API notFound·페이지 404라 등록하지 않았고 나머지 96개는 정상이다. 공식 차트
52개는 첫 요청에서 모두 받았다. 기존 지원·부분 대응·지원 예정 451개 중 441개는 원문, 9개는 11-27과 같은 현재 공식 문구로
재확인했다. Fold Counter 1개는 재확인하지 못해 과거 근거와 판정을 유지했다.

dry-run 후 신규 96개를 등록·공개하고 기존 현재 버전 219개, 기존 지원 정정 6개(지원 확인 5 · 부분 대응 1)·신규 지원 6개(모두
지원 확인), 동일 ID 이름 3개를 반영했다. 각 단계의 같은 입력 재실행에서 추가 변경 0개를 확인했다. 매머드오더(1486263787)는
제품 페이지 2.0.4·한국 Lookup 2.0.3(재조회 동일)이라 저장 버전 2.0.3을 유지하고 버전 갱신에서 제외했다. 이 예외와 차트 부재 앱
제외를 위해 이번 실행 스크립트(`.data/refresh-2026-11-30/`)에 확인 조건을 붙인 예외 처리를 추가했다.

한국 시간 13:46 독립 DB 검증에서 등록 2,184개·공개 2,168개를 확인했다. 지원 확인 438 · 부분 대응 24 · 지원 예정 1 · 지원 정보
없음 1,705, 초안 0개·보관 16개다. 공개 2,168개의 API 메타데이터와 제품 페이지 신원이 일치했고 페이지 버전 2,096개가 일치했다
(버전 기록 부재 71개, Lookup 지연 1개는 저장값·Lookup·페이지 버전을 따로 확인). 신규 96개의 차트 발견 출처와 최종 해시도
확인했다. 비공개 16개의 익명 조회는 0개였다. 정합성 규칙 오류는 0개, 경고는 최신 노트 밖 인용 291개다. 영어 요약
`needs-review` 경고는 0개다.

13:47 운영 HTTP 검사에서 HTML 44개, 지원 상세 12개, 이름 변경 검색 12개를 확인했다. 아이콘 102개 SHA-256은 DB와 일치했다.
두 최종 검사 모두 첫 실행에서 통과했다. 독립 검증 스크립트는 첫 실행에서 보관 대상 목록 파일 부재, Lookup 지연 앱, 차트 부재 앱
때문에 멈췄고, 각각 빈 보관 목록과 조건부 예외를 넣은 뒤 통과했다(운영 데이터는 바꾸지 않음).

- `npm run lint`: 통과, 경고 7개(모두 `.data/` 스크립트)·오류 0개.
- `npm run typecheck`: 통과.
- `npm test`: 23개 파일·139개 통과.
- `npm run test:e2e`: Chromium 59개 통과.
- `npm run build`: 통과. 기존 코드의 동적 파일 시스템 추적 경고 4개.

공개 인기순 동기화·스키마 변경·배포는 수행하지 않았다.
[앱별 공식 출처·예외·반영 상세](data-update-2026-11-30.md)
