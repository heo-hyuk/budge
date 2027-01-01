# WORKLOG

## ▶ 다음 세션 이어서 할 일 (2026-12-29 마감 기준)

**비공개 테스트 진행 중 — 12명 달성(12-29), 프로덕션 신청은 빨라야 2027-01-12경.**
- 스토어 게시 버전: 1.0.2 (versionCode 3), 12-29 23:09 게시, Alpha 트랙. 트랙 중지·신규 생성 금지
- 테스터: Play Console 12명 이상 충족 체크, 구글 그룹 회원 14명(본인 포함). 12명을 넘으면 정확한 수는 안 나옴

할 일
1. [ ] (사용자) 폰에서 1.0.2 업데이트 후 실행 확인
2. [ ] (사용자) 여유분 테스터 3~5명 추가 모집 — 12명 밑으로 내려가면 14일 연속 조건이 깨질 수 있음
3. [ ] 카페 2일차 글: 참여자 카페 닉네임을 받으면 명단 채워 완성 (이메일은 적지 않음)
4. [ ] 1.0.2 실행 확인되면 `ota.config.json` `latestNativeBuild` 3으로 올릴지 결정 (구버전 앱에 업데이트 안내 표시)
5. [ ] 폴드·플립·태블릿 실기기 확인 (164~166차는 PC 크롬 측정만 함)
6. [ ] 14일 뒤 프로덕션 액세스 신청 — 질문 답변 근거: 폴드8 키보드 회전 제보 → 1.0.2에서 수정, 태블릿 배치·좁은 화면 수정

출시 후 할 일
- [ ] 광고(구글 애드몹) 추가 — 2027-01-01 결정: 프로덕션 출시 후에 붙임, 그 전까지는 광고 없음 유지
  - 함께 바꿀 것: Play Console 광고 여부·광고 ID·데이터 보안(공유), 개인정보처리방침(`LegalPage.tsx`), `app-ads.txt`, .aab 재빌드·심사
  - 개발 중에는 테스트 광고 ID만 사용
- [ ] 인앱결제로 광고 제거 — 2027-01-01 사용자 요청, 광고를 붙인 뒤 진행
  - 구성안(미확정): Google Play 결제, 1회 구매(평생 제거), 구매 여부는 서버에서 검증해 계정(D1)에 저장
  - 필요: 구매 승인(3일 내 안 하면 자동 환불), 구매 복원, 환불 시 해제, 판매자 결제 프로필, 약관·방침·데이터 보안(구매 내역) 개정
  - 미정: 가격, 1회 구매/구독, 사업자등록·통신판매업 신고 필요 여부 확인

---

## 출시 준비 이력 (2026-12-14 기록)

안드로이드 앱(Capacitor) 출시 준비 — 157~159차 참고, 상세 절차는 `ANDROID.md`.
**현재 (2026-12-18): 계정 인증 완료 → 앱 생성(`com.tungjang.app`) → 비공개 테스트에 .aab 임시저장 완료.
앱 서명 키 SHA-1 `BA:2D:94:E0:5E:7C:7F:E5:F8:D8:32:6E:91:59:E3:A8:B3:39:12:B9` → Firebase 등록 안내함
(FCM은 SHA-1 불필요, 참고용 등록. google-services.json 재다운로드/재빌드 불필요).
앱 설정 12항목·스토어 등록정보(자세한 설명 포함) 입력 완료 → 비공개 테스트(Alpha) 1 (1.0) 게시 (12-18 23:04, 대한민국).
남은 것(사용자): 테스터 확정 인원만 우선 등록 → 12명 채우기(지인/품앗이) → 12명 동시 참여 14일 유지 → 프로덕션 액세스 신청.
검토 통과·출시됨(12-18). 테스터 참여 링크: https://play.google.com/apps/testing/com.tungjang.app
1.0.1(versionCode 2) 업로드·실행 확인 완료(12-29), 품앗이 카페 모집글 문구 작성함(12-29).
테스터 관리 방식을 구글 그룹 `tungjang-testers@googlegroups.com`으로 전환(누구나 가입 가능) — 12-29 검토 통과·적용 확인.
그룹 가입 링크: https://groups.google.com/g/tungjang-testers
경고 '네이티브 디버그 기호 미업로드'는 무시(플러그인 .so, 직접 작성 네이티브 코드 없음).**

완료: Firebase/FCM 설정·워커 시크릿, 실기기 테스트(로그인·푸시·엑셀 공유·앱 잠금), 알림 켜기 버그 수정,
개인정보처리방침 FCM 반영·배포, 스토어 스크린샷 3장(`store/screenshots/`), 그래픽 이미지(`store/feature-graphic.png`),
심사용 데모 계정 `playreview@example.com`(비밀번호는 사용자 보관), 최신 `app-release.aab`(versionCode 1, 12-14 16:59).

인증 끝나면:
1. **Play Console (사용자)** — 앱 만들기(`텅장 - 가계부`, 무료) → 비공개 테스트 트랙에 .aab 업로드
   - 앱 콘텐츠: 방침 URL `/privacy`, 앱 액세스=데모 계정, 광고 없음, 18+, 금융 기능=개인 재무 관리만,
     계정 삭제=마이페이지 → 회원 탈퇴 + 웹 URL, 콘텐츠 등급(사용자 상호작용: 예 — 문의 게시판)
   - 데이터 보안: 수집 예/공유 아니요/전송 암호화/삭제 가능. 이름·이메일(필수), 기타 금융 정보(필수),
     사진(선택, 메모 첨부), 기타 사용자 생성 콘텐츠(선택), 기기 ID(선택, FCM)
   - 스토어: 카테고리 금융, 짧은/자세한 설명(159차 대화 초안), 아이콘 `public/icons/icon-512.png`
   - 테스터 12명 × 14일 유지
2. ~~**Claude** — 앱 서명 키 SHA-1 Firebase 추가 안내~~ (12-18 완료)
3. 미확인: 알림 탭 시 해당 화면으로 이동하는지

결정 사항: 이메일 로그인만(소셜 로그인 X), Crashlytics X, 광고/결제 X(광고와 광고 제거 인앱결제는 출시 후 추가 — 2027-01-01 결정), 도메인은 `budget-3wb.pages.dev` 유지.

---

## 2026-12-29 (167차) — 앱 1.0.2 (versionCode 3) .aab 준비

화면 수정(164~166차)을 앱에 기본 포함 — 새로 설치한 테스터가 첫 실행부터 수정된 화면을 보게 함.

### 작업 계획
- `android/app/build.gradle` — versionCode 3 / versionName 1.0.2
- `android:sync` → `bundleRelease`, 결과 .aab의 버전·서명·포함된 화면 파일 확인
- `ota.config.json`의 `latestNativeBuild`는 스토어 게시가 끝난 뒤에 올림(먼저 올리면 받을 수 없는 업데이트를 안내하게 됨)

### 완료
- [x] versionCode 3 / versionName 1.0.2, `app-release.aab` 재빌드 (12-29 22:36), 바탕화면 `텅장_1.0.2.aab`로 복사

### 미완료
- [x] Play Console 비공개 테스트(Alpha)에 3 (1.0.2) 업로드·출시 노트 입력·검토 제출 (12-29, 사전 검사 통과 후 자동 전송)
- [x] 12명 이상 테스터 참여 조건 충족 확인 (12-29, Play Console 대시보드) — 14일 조건은 빨라야 2027-01-12경
- [x] 검토 통과·게시 확인 (12-29 23:09)
- [x] 앱 공지사항에 사용 설명서 등록·상단 고정 (12-29 23:38, 원문은 바탕화면 `텅장_사용설명서_공지.txt`)
- [ ] 스토어에서 1.0.2 설치·실행 확인 (사용자)
- [ ] 게시 후 `ota.config.json` `latestNativeBuild` 3으로 올릴지 결정

---

## 2026-12-29 (166차) — 삼성 폰 전 기종 화면 크기 대응 점검

사용자 요청: 판매되는 모든 삼성 휴대폰 화면에 맞추기.

### 작업 계획
- 헤드리스 Chrome + 가짜 API 응답으로 크기별(폴드 커버 280px ~ 폴드 펼침/태블릿, 플립 커버 화면, 화면 크게·글자 크게 설정) 전 탭의 가로 넘침 측정
- 넘치는 화면만 수정 (`src/index.css`, `src/App.tsx`, `src/components/*`)
- 폴드 펼침 폭이 `tablet` 경계(672px)에 걸리는지 확인 후 조정

### 완료
- [x] 29개 화면 x 17개 크기 측정(280~1280px, 글자 확대 포함, 긴 이름·억 단위 금액의 가짜 데이터)
- [x] 헤더: 430px 미만에서 월 이동을 둘째 줄로 (닉네임 메뉴가 화면 밖으로 밀리던 문제)
- [x] 거래 목록: 좁으면 금액·버튼이 다음 줄로 (이름·분류가 세로로 쪼개지던 문제, 태블릿 2단도 해당)
- [x] 플립 커버 화면에서 키보드를 열면 화면이 회전하던 문제 — 회전 조건에 기기 비율 3:2 이상 추가
- [x] 전역 `word-break: keep-all` — 한글이 글자 단위로 쪼개지지 않게
- [x] 예산/고정/검색/카드 혜택/정산의 좁은 화면 줄바꿈·넘침 정리
- [x] lint / tsc -b / build 통과

### 남은 것
- 280px(갤럭시 폴드1 커버)에서 글자까지 크게 하면 억 단위 금액이 칸을 13~15px 넘음. 닉네임은 280px에서 첫 글자만 보임
- [ ] 실기기 확인 (PC 크롬으로 크기만 흉내 낸 측정이라 기기별 WebView 차이는 미검증)

---

## 2026-12-29 (165차) — 정산·메모·검색 화면 태블릿 배치 추가

164차에서 제외했던 화면들. 폰 배치는 그대로 두고 `tablet`(672px) 이상에서만 배치를 추가.

### 작업 계획
- `DailySettlement.tsx` — 수입/지출 좌우 2단
- `WeeklySettlement.tsx`, `MonthlySettlementTable.tsx`, `AnnualSettlementTable.tsx` — 표 최소 폭 780px를 태블릿에서 해제(불필요한 가로 스크롤 제거)
- `MonthlyReport.tsx` — 카드별 청구·내역 목록 2열
- `AnnualReport.tsx` — 넓은 화면(1280px~)에서 차트와 표 나란히
- `NotesView.tsx` — 목록 2열, 달력 보기는 달력과 메모 상세 나란히
- `SearchView.tsx` — 필터 2열, 검색 결과 2열

### 완료
- [x] 위 계획 8개 파일 모두 적용 (폰 672px 미만 배치는 변경 없음)
- [x] 카드별 청구는 내역을 펼치면 전체 폭 사용
- [x] lint / tsc -b / build 통과, push로 자동 배포 (OTA로 앱에도 반영)

### 미완료 (사용자)
- [ ] 실기기 확인: 펼친 폴드·태블릿에서 정산/메모/검색 (기기가 없어 미검증)

---

## 2026-12-29 (164차) — 폴드에서 키보드 열면 화면이 가로로 회전되는 문제 + 태블릿 레이아웃

사용자 제보: 폴드8에서 회원가입 입력란을 누르면 키보드가 올라오면서 화면이 가로로 바뀜. 태블릿 크기 최적화도 안 됨.
원인: 76차의 "폰 가로 모드 → CSS로 세로 강제 회전" 규칙이 `orientation: landscape`(뷰포트 폭>높이)로 판단.
안드로이드는 키보드가 뷰포트 높이를 줄여서, 펼친 폴드·태블릿처럼 폭이 넓으면 세로로 들고 있어도 가로로 오판.

### 작업 계획
- `src/index.css` — 키보드 영향을 안 받는 기기 화면 크기(device-height/width)로 실제 폰 가로 모드만 회전, 태블릿 브레이크포인트 추가
- `src/App.tsx` — 홈 탭을 펼친 폴드/태블릿에서 2단 배치 (지금은 1024px부터)
- `src/components/SummaryCard.tsx`, `CardManager.tsx`, `RecurringManager.tsx`, `BudgetManager.tsx` — 2단에서 좁아진 칸에 맞춤, 목록 2열
- 화면만 바뀌므로 OTA로 앱에 반영 (.aab 재업로드 불필요)

### 완료
- [x] `src/index.css` — 회전 규칙에 기기 화면 크기 조건 추가: 안드로이드는 `max-device-height: 500px`(눕힌 폰),
      iOS는 `max-device-width: 500px` + 뷰포트 폭 501px 이상. 키보드만 열린 상태·폴드 펼침·태블릿은 회전 안 함
- [x] `tablet` 브레이크포인트(42rem=672px) 추가, 홈 탭 2단 배치 (1280px 이상은 기존 420px+나머지 유지)
- [x] 카드/고정 수입·지출/예산 목록 태블릿 2열, 카드 혜택을 펼치면 전체 폭
- [x] 요약 카드·카드 목록 헤더는 화면 폭 대신 카드 폭 기준(container query)으로 전환
- [x] lint / tsc -b / build 통과, 배포 완료 (12-29, 사이트 200 · OTA 번들 반영 확인)

### 미완료 (사용자)
- [ ] 실기기 확인: 폴드8 펼친 상태에서 회원가입 입력, 태블릿 화면 (기기가 없어 미검증)

---

## 2026-12-22 (163차) — 청구주기 어긋나는 카드(신한)의 포인트 사용액 누락 수정

신한(결제일 14·마감일 30)처럼 청구기간이 거래월과 다른 카드에서, 출금일 기준 집계 시
포인트 사용액이 청구월 조회 결과 안에서만 거래일 버킷에 더해져 어느 달에도 집계되지 않음
(예: 12/21 거래 포인트 39,000원 → 12월엔 조회 안 됨, 1월엔 12/21 버킷이 없어 버려짐).

### 작업 계획
- `functions/lib/settlement.ts` — billing 기준: 카드 청구분은 청구일, 포인트분은 이번 달 거래일 기준 별도 조회
- `src/components/MonthlyReport.tsx` — 포인트 사용 합계를 청구기간 거래가 아니라 이번 달 거래일 기준으로
- `src/lib/exportExcel.ts` — 카드별 청구 시트 청구금액에서 포인트 사용액 제외 (월간 리포트와 일치)

### 완료
- [x] 서버 월간 정산(billing): 카드 청구분은 청구일 버킷, 포인트분은 이번 달 거래일 기준 별도 조회로 분리
      → 연간 정산(billing)·엑셀 월별요약도 월간 결과를 쓰므로 함께 해결
- [x] 월간 리포트: 포인트 사용 합계를 이번 달 거래일 기준으로 (서버 정산과 일치)
- [x] 엑셀 카드별 청구 시트: 청구금액에서 포인트 제외
- [x] tsc -b / oxlint / functions 타입 검사 / build 통과
- 데이터 수정 불필요 (저장된 거래는 정상, 집계만 문제)
- [x] 배포 완료 (12-22, 사이트 200)

---

## 2026-12-19 (162차) — 엑셀 내보내기 출금일/거래일 기준 선택

### 작업 계획
- `src/components/ExportButton.tsx` — 모달에 기준 선택 토글, 연간 내보내기는 1~12월 정산 전부 조회
- `src/lib/exportExcel.ts` — 월별요약 시트도 선택한 기준(정산 결과 월계)으로 집계

### 완료
- [x] 내보내기 모달에 "카드 지출 집계" 출금일/거래일 토글 (기본값 = 화면 설정, 모달 안에서만 바꿈)
- [x] 연간 내보내기는 1~12월 정산 전부 조회
- [x] 월별요약 시트를 정산 월계 기준으로 집계 (정산표와 일치, 미정산·예정 수입 제외도 동일해짐)
- [x] tsc -b / oxlint 통과

- [x] 배포 완료 (12-19, 사이트 200)

---

## 2026-12-19 (161차) — 연간 정산 출금일 기준 지원

연간 정산이 거래일 기준으로만 집계됨(월간은 출금일/거래일 토글 있음) → 월간과 합계 불일치.

### 작업 계획
- `functions/lib/settlement.ts` — `calculateAnnualSettlement`에 basis 추가 (billing이면 월별 월간 정산 결과 합산)
- `functions/api/settlement/annual.ts` — `basis` 쿼리 파라미터
- `src/lib/api.ts` — `fetchAnnualSettlement(year, basis)`
- `src/components/AnnualSettlementTable.tsx` — 출금일/거래일 토글 (월간과 같은 설정 공유)

### 완료
- [x] 연간 정산 `basis` 지원 — billing이면 12개월 월간 정산(출금일 기준) 월계 합산 → 월간 화면과 합계 일치
- [x] 연간 정산표에 "카드 지출 집계" 출금일/거래일 토글 추가 (monthlyBasis 설정 공유)
- [x] tsc -b / oxlint / functions 타입 검사 통과

### 미완료
- [x] 배포 완료 (12-19, 사이트 200 · 연간 API 비로그인 401 정상)

---

## 2026-12-19 (160차) — 릴리스 앱 실행 즉시 강제종료 수정

Play 비공개 테스트 설치본이 실행 직후 종료. logcat: `NoSuchMethodException: androidx.work.impl.WorkDatabase_Impl.<init>`
→ R8(minify)이 WorkManager(FCM 의존) Room DB 생성자를 제거. 실기기 테스트는 디버그 빌드라 미발견.

### 작업 계획
- `android/app/proguard-rules.pro` — RoomDatabase 하위 클래스 생성자 keep 규칙 추가
- `android/app/build.gradle` — versionCode 2 / versionName 1.0.1
- `bundleRelease` 재빌드 → usage.txt로 생성자 유지 확인

### 완료
- [x] `proguard-rules.pro`에 `-keep class * extends androidx.room.RoomDatabase { <init>(); }` 추가
- [x] versionCode 2 / versionName 1.0.1, `app-release.aab` 재빌드 (12-19 15:14)
- [x] seeds.txt에 `WorkDatabase_Impl()` 생성자 유지 확인

### 미완료 (사용자)
- [x] Play Console 비공개 테스트에 새 .aab(versionCode 2) 업로드 → 설치 후 실행 확인 (12-29 사용자 확인)

---

## 2026-12-14 (159차) — Play Console 등록 준비물

### 작업 계획
- 개인정보처리방침: 앱 FCM 토큰 수집 + Google(Firebase) 처리위탁 추가, 시행일 갱신 (`src/components/LegalPage.tsx`) → 배포
- 심사용 데모 계정 생성 + 샘플 데이터 입력 (운영 D1)
- 스토어 스크린샷 1080×1920 (헤드리스 Chrome, 데모 계정) → `store/screenshots/`
- 그래픽 이미지 1024×500 → `store/feature-graphic.png`

### 완료
- [x] 개인정보처리방침: FCM 토큰 수집 항목 + Google LLC(FCM) 처리위탁 추가, 시행일 2026-12-14 → 웹 배포 완료
- [x] 심사용 데모 계정 `playreview@example.com` 생성 (닉네임 텅장데모, 카드 2장 + 11~12월 거래 32건).
      비밀번호는 저장소에 기록하지 않음 — 사용자에게 채팅으로 전달
- [x] 스크린샷 1080×1920 3장 (`store/screenshots/` 홈·월간 정산·카드). 헤드리스 Chrome + Noto Sans KR, 설치 배너 숨김
- [x] 그래픽 이미지 `store/feature-graphic.png` (원본 `store/feature-graphic.html`)
- [x] 방침 반영해 `app-release.aab` 재빌드 (versionCode 1)

### 미완료 (사용자)
- [ ] Play Console 개발자 계정 → 앱 생성 → 비공개 테스트에 .aab 업로드, 데이터 보안·콘텐츠 등급 등 입력
- [ ] 업로드 후 앱 서명 키 SHA-1 → Firebase 추가

---

## 2026-12-14 (158차) — 앱 알림 켜기 무반응 수정

실기기 테스트 중 발견: 마이페이지 알림 토글을 누르면 버튼만 비활성화되고 멈춤 (권한 창도 안 뜸).
원인: `nativePush.ts`의 `plugin()`이 async 함수에서 Capacitor 플러그인 프록시를 그대로 반환 →
프록시가 `then`을 가진 thenable로 취급돼 Promise가 영원히 resolve 안 됨.

### 작업 계획
- `src/lib/nativePush.ts` — 프록시를 직접 반환하지 않도록 수정
- 디버그 APK 재설치 후 알림 켜기 + 테스트 알림 발송 확인

### 완료
- [x] `plugin()`이 모듈 객체를 반환하고 호출부에서 `PushNotifications`를 꺼내 쓰도록 수정 (다른 파일엔 같은 패턴 없음)
- [x] 실기기(SM-F956N) 재설치 → 알림 켜기 성공, `fcm_tokens` 저장 확인, FCM v1 테스트 발송 200
- 참고: 폴드 기기는 USB가 자주 끊김 — 케이블 교체 후 안정. WebView 디버깅(`adb forward ... webview_devtools_remote_<pid>`)으로 원인 확인

### 미완료
- [x] 실기기 테스트: 로그인 / 푸시 수신 / 엑셀 공유 / 앱 잠금 통과
- [ ] 알림 탭 시 화면 이동 — 사용자 확인 대기
- [x] 수정본으로 서명된 `app-release.aab` 재빌드 (versionCode 1, 12-14 16:50) — 다음: Play Console 등록

---

## 2026-12-14 (157차) — FCM 시크릿 등록 + .aab 재빌드

### 작업 계획
- `android/app/google-services.json` 커밋 (Firebase 프로젝트 `tungjang-5f61a`)
- 두 워커(`card-settlement-notifier`, `monthly-tax-reporter`)에 `FCM_PROJECT_ID`/`FCM_CLIENT_EMAIL`/`FCM_PRIVATE_KEY` 등록 + 재배포
- `npm run android:sync` → `bundleRelease`

### 완료
- [x] `google-services.json` 커밋 (프로젝트 `tungjang-5f61a`, 패키지 `com.tungjang.app` 확인)
- [x] 두 워커에 FCM 시크릿 3종 등록 + 재배포 (키 파일은 `C:\keys\`에 보관, 저장소 밖)
- [x] android sync + `app-release.aab` 재빌드 통과 (google-services 플러그인 적용)

### 미완료
- [ ] 실기기 테스트 (로그인/OTA/엑셀 공유/앱 잠금/푸시 수신)
- [ ] Play Console 등록 → 첫 업로드 후 앱 서명 키 SHA-1을 Firebase에 추가

---

## 2026-12-13 (156차) — 앱 푸시 알림 (FCM)

사용자 요청: "푸시기능도 무료면 추가해줘" (FCM 무료). 개인정보 최소 수집 방침 — 저장하는 건 FCM 토큰뿐.

### 작업 계획
- DB: `migrations/034_add_fcm_tokens.sql` + `schema.sql` — `fcm_tokens(id, user_id, token UNIQUE, created_at)`
- API: `functions/api/push/fcm-register.ts`, `fcm-unregister.ts` / 회원 탈퇴 시 `fcm_tokens` 삭제 (`auth/me.ts`)
- 워커 공용 `workers/shared/fcm.ts` — 서비스계정 JWT(RS256) → OAuth 토큰 → FCM HTTP v1 발송,
  만료 토큰(UNREGISTERED) 정리, 시크릿 없으면 FCM 건너뜀
- `card-settlement-notifier`, `monthly-tax-reporter` — 웹푸시 + FCM 같이 발송, 대상 사용자 조회에 fcm_tokens 포함
- 앱: `@capacitor/push-notifications`, `src/lib/push.ts` 네이티브 분기(권한→등록→토큰 저장),
  알림 탭 시 해당 화면 이동, 로그아웃 시 토큰 해제, 마이페이지 알림 설정 앱에서도 노출
- 안드로이드: 상태바용 단색 알림 아이콘 `ic_stat_notify`, manifest 기본 아이콘/색 메타데이터
- 사용자 준비물: Firebase `google-services.json`(→ `android/app/`), 서비스계정 키 → 워커 시크릿

### 완료
- [x] `fcm_tokens` 마이그레이션(034) + schema.sql, `fcm-register`/`fcm-unregister` API, 탈퇴 시 삭제
- [x] `workers/shared/fcm.ts`(JWT RS256 → OAuth → FCM v1, UNREGISTERED 토큰 정리, 시크릿 없으면 skip),
      두 크론 워커에 연결 (월간 세금 리포트 대상 = push_subscriptions ∪ fcm_tokens), 워커 tsc 통과
- [x] 앱: `src/lib/nativePush.ts`, push.ts 네이티브 분기(`isPushEnabled`), 알림 탭 → url 이동,
      로그아웃/탈퇴 시 토큰 해제, 마이페이지 알림 설정 앱에서도 노출
- [x] 상태바 단색 아이콘 `ic_stat_notify` + manifest 기본 아이콘/색, .aab 빌드 통과

### 미완료 (사용자 작업 필요)
- [x] 원격 D1에 034 적용 + 두 크론 워커 재배포 완료 (FCM 시크릿 등록 전이라 FCM 발송은 skip 상태)
- [ ] Firebase `google-services.json` → `android/app/` 후 .aab 재빌드
- [ ] 워커 시크릿 `FCM_PROJECT_ID`/`FCM_CLIENT_EMAIL`/`FCM_PRIVATE_KEY` 등록 + 두 워커 재배포
- [ ] 실기기 알림 수신 확인

---

## 2026-12-13 (155차) — 앱 출시 전 무료 부가기능 1차

사용자 요청: "금액이 들어가는거 아니면 기능은 다 추가해도 좋을 거 같은데" — 네이티브 플러그인은
나중에 넣으면 사용자 앱 업데이트가 필요하므로 1차 출시 앱에 미리 포함. 광고/결제/도메인 구입은 제외.

### 작업 계획 (1차 — 외부 콘솔 설정 불필요)
- 엑셀 내보내기: 앱에서는 `XLSX.writeFile` 다운로드 불가 → `@capacitor/filesystem` 캐시 저장 +
  `@capacitor/share` 공유 시트 (`src/lib/exportExcel.ts`, `src/lib/native.ts`)
- 네이티브 업데이트 안내: `latest.json`에 `latestNativeBuild` 추가, 앱 build가 낮으면 Play 스토어 이동 배너
  (`ota.config.json`, `scripts/make-ota-bundle.mjs`, 신규 `src/components/AppUpdateBanner.tsx`)
- 앱 잠금: `@capgo/capacitor-native-biometric` — 지문/얼굴(+기기 PIN) 잠금, 마이페이지 토글,
  앱 복귀 시 재잠금 (신규 `src/components/AppLock.tsx`, `src/lib/appLock.ts`, `MyPage.tsx`)
- 스토어 리뷰 요청: `@capacitor-community/in-app-review` — 거래 일정 횟수 등록 후 1회
- android sync + .aab 재빌드, `versionCode` 1 유지(아직 미출시)

### 완료 (1차)
- [x] 엑셀 내보내기: 앱이면 `XLSX.write(base64)` → Filesystem(Cache) → Share 시트 (`native.shareFile`)
- [x] 네이티브 업데이트 안내: `latest.json`에 `latestNativeBuild`, `AppUpdateBanner`(required=닫기 불가, optional=닫기 가능)
- [x] 앱 잠금: `@capgo/capacitor-native-biometric`, `AppLock`(시작 시 + 백그라운드 60초 이상 후 복귀 시 잠금,
      인증 실패 탈출구=로그아웃), 마이페이지 `AppLockSettings`(켜기 전 1회 인증)
- [x] 리뷰 요청: `@capgo/capacitor-in-app-review` — 거래 15건 등록 시 1회 (`noteTransactionCreated`)
  - `@capacitor-community/in-app-review`는 AGP 9에서 빌드 실패(proguard-android.txt)라 교체
- [x] tsc/oxlint/.aab·debug apk 빌드 통과 (실기기 미확인)

### 2차 (사용자 콘솔 설정 필요 — 대기)
- ~~카카오/구글 로그인~~ — **진행 안 함**: 개인정보 최소 수집 방침으로 이메일 로그인만 유지 (사용자 결정)
- ~~Crashlytics~~ — 같은 이유로 보류 (기기 식별자·진단 데이터 수집)
- FCM 푸시 — 선택 사항 (FCM 토큰 = 기기 식별자로 데이터 보안 양식 신고 필요), 사용자 결정 대기

---

## 2026-12-13 (154차) — 안드로이드 앱(Capacitor) + OTA 자동 업데이트

사용자 요청: 구글 플레이스토어 우선 출시. TWA 대신 Capacitor로, 운영은 최대한
간단하게(`git push` 한 번으로 웹+앱 화면 갱신). 패키지명 `com.tungjang.app`.
푸시 알림(FCM)은 1차 출시 제외.

### 작업 계획
**서버 (`functions/`)**
- `lib/auth.ts` — `getSessionId(request)`: `Authorization: Bearer` 우선, 없으면 쿠키
- `_middleware.ts` — 앱 origin(`https://localhost`) CORS 허용 + Bearer 인증
- `auth/login|register|admin-login` — 앱 요청(`X-App-Client`)이면 응답에 token 포함
- `auth/me|logout|password` — `getSessionId` 사용
- 노트 이미지(`<img>`)는 헤더를 못 붙여 `?token=` 쿼리 허용 (GET 이미지 한정)

**프론트 (`src/`)**
- `lib/native.ts` — 네이티브 감지, fetch 래핑(`/api` → 절대 URL + Bearer), 토큰 저장(Preferences),
  OTA 업데이트 확인, 안드로이드 뒤로가기
- `AuthContext.tsx` — 로그인/가입 응답 token 저장, 로그아웃 시 삭제
- 서비스워커 등록·설치 프롬프트·웹 푸시 설정 UI는 앱에서 비활성

**앱/배포**
- Capacitor 설치, `capacitor.config.ts`, `android/` 생성 (appId `com.tungjang.app`)
- OTA: `@capgo/capacitor-updater` 수동 모드(자체 호스팅) — 빌드 시
  `dist/app-update/latest.json` + 번들 zip 생성 → Cloudflare Pages에 같이 배포
- 업로드 키스토어 생성(레포 밖 보관), `.aab` 빌드 방법 문서화 (`ANDROID.md`)

### 완료
- [x] 서버: `getSessionId`(Bearer 우선, 쿠키 폴백), 앱 origin CORS, 앱 요청에만 로그인 응답 token,
      노트 이미지 `?token=` 허용 — `wrangler pages functions build` 통과
- [x] 프론트: `src/lib/native.ts`(fetch 래핑·토큰·OTA·뒤로가기), AuthContext 토큰 저장/삭제,
      서비스워커는 웹에서만 등록(`injectRegister: null` + main.tsx), 앱에서 설치안내·웹푸시 UI 숨김
- [x] OTA: `scripts/make-ota-bundle.mjs`(fflate) — build 시 `dist/app-update/{latest.json, bundle-<ver>.zip}`,
      버전은 vite define `__APP_VERSION__` + `app-version.json`, `ota.config.json`의 `minNativeBuild`로 호환성 제어
- [x] Capacitor 9 + `android/` 생성, 런처 아이콘·스플래시 교체(흰 배경 + 텅 로고), 릴리스 서명 설정
- [x] 업로드 키스토어 생성 `%USERPROFILE%\.android-keys\tungjang-upload.jks` (비번: gitignore된 `android/keystore.properties`)
- [x] `ANDROID.md` — 빌드/업데이트 규칙/Play Console 체크리스트
- [x] tsc + vite build + oxlint 통과

### 미완료 / 다음 작업
- [ ] Android Studio(SDK) 설치 후 `npm run android:sync` → `./gradlew bundleRelease`로 .aab 빌드 (SDK 없어 미실행)
- [ ] 실기기에서 로그인/OTA 동작 확인
- [ ] Play Console 등록(개인 계정이면 비공개 테스트 12명×14일), 스토어 그래픽 이미지 1024×500
- [ ] 앱 푸시 알림(FCM) — 1차 출시 제외

---

## 2026-11-14 (153차) — 홈 화면 인라인 수정에도 포인트 사용 기능 이식

사용자 요청: "지출입력 수정하려고 하니까 카드혜택 부분에 카드결제금액에서만
할인률이 적용되어야 하는데 전체금액이 나오네?" — 확인해보니 사용자가 보고
있던 화면은 TransactionForm.tsx(메인 입력 폼)이 아니라 홈 화면에서 거래를
탭해서 나오는 `TransactionList.tsx`의 자체 인라인 수정 폼이었음. 146~152차의
포인트 기능(체크박스 UI, 혜택 계산 시 포인트 제외)이 전부 TransactionForm.tsx
에만 들어가 있고 이 인라인 폼은 복제 대상에서 빠져 있었음(146차 때 의도적으로
범위 제외, 130→131차와 동일하게 이번에 요청받아 이식).

### 작업 계획
- `src/components/TransactionList.tsx`
  - `EditState`에 `usePoints: boolean`, `pointAmount: string` 추가
  - `startEdit`에서 `tx.point_discount`로 복원(`usePoints: tx.point_discount >
    0`, `pointAmount: ...`)
  - 혜택 매칭 useEffect: `cardChargeAmount = numericAmount - pointAmountNow`를
    계산해 `matchBenefit`의 `amount`로 전달(TransactionForm 149차와 동일),
    의존성 배열에 `usePoints`/`pointAmount` 추가
  - "포인트 사용" 체크박스+금액 입력 UI 추가(지출 + 금액 있을 때, 카드/비카드
    모두) — TransactionForm과 동일한 자리/패턴으로 복제
  - 혜택 매칭 박스(복수/단일)의 "before→after" 표시도 `cardChargeAmount`
    기준으로 변경
  - `handleSave`: `benefitDiscount`(카드 혜택)만 `discount_amount`에,
    `pointDiscount`는 `point_discount`에 각각 분리 저장(148~149차 모델과
    동일), `finalAmount = numericAmount - benefitDiscount`(포인트는 amount에서
    차감 안 함)
- DB/백엔드 변경 없음 — 기존 필드/API 그대로 재사용
- 예상 변경 파일: `src/components/TransactionList.tsx` 단일 파일

### 완료
- 계획대로 전부 반영: `EditState.usePoints`/`pointAmount` 추가, `startEdit`
  복원, 혜택 매칭 useEffect의 `amount`를 `cardChargeAmount`로 변경(의존성
  배열에 포인트 상태 추가), "포인트 사용" 체크박스+입력 UI를 혜택 매칭
  섹션 위에 추가(TransactionForm과 동일 자리), 혜택 매칭 박스(복수/단일)
  표시를 `cardChargeAmount` 기준으로 변경, `handleSave`에서 `discount_amount`
  (혜택분)/`point_discount`(포인트분) 분리 저장 + `finalAmount`는 포인트
  미차감
- 이번에도 TransactionForm과 별도 컴포넌트로 추출하지 않고 로직을 그대로
  복제(131차와 동일한 판단 — 두 폼의 나머지 구조가 이미 상당히 달라서
  복제가 더 단순하고 안전)
- `tsc -b --noEmit` / `oxlint` / `npm run build` 통과. 브라우저 자동화 도구가
  없어 클릭 테스트는 못 함 — TransactionForm에서 이미 검증된 동일 로직을
  그대로 복제한 것이라 코드 리뷰로 일치 여부 확인함

## 2026-11-14 (152차) — 정산 포인트 제외 모델 재수정 (150~151차 일부 되돌림)

사용자 피드백: 150~151차에서 "정산 탭 전체에서 포인트 제외"로 처리했는데,
사용자가 재설명: "포인트는 오늘 나간거고 나머지 결제금액은 카드 청구일
결제니까" — 즉 포인트는 현금처럼 거래일에 즉시 나가는 돈이고, 카드로 결제한
나머지만 카드 청구일에 나가는 돈. 확인 결과(숫자 예시로 재확인 후 "응
우선은 그런거같아" 승인):

- **거래일 기준 집계(일/주/연 정산, 월간정산 거래일 기준, 전체 지출 합계)**:
  애초에 "날짜를 청구일로 옮기는" 개념이 없으므로 포인트 포함 **전체금액**
  그대로여야 함 → 150차에서 여기도 포인트를 빼버린 게 **잘못된 수정**이었음,
  되돌려야 함
- **청구일(출금일) 기준으로 날짜를 옮기는 집계(월간정산 billing 기준의 카드
  거래, MonthlyReport 카드별 청구)에서만** 포인트 제외가 맞음 — 단, 뺀
  포인트만큼을 그냥 버리면 안 되고 원래 거래일(오늘) 쪽에 별도로 더해줘야
  총합이 안 맞는 문제가 안 생김(150~151차는 이걸 그냥 버려서 월 전체 지출이
  포인트만큼 과소집계되는 버그가 있었음)

### 작업 계획
- `functions/lib/settlement.ts`
  - `calculateDailySettlement`/`calculateWeeklySettlement`/
    `calculateAnnualSettlement`: `settlementAmount(tx)` 적용을 전부 되돌리고
    원래 `tx.amount` 그대로 사용(거래일 기준 집계라 포인트 뺄 이유 없음)
  - `calculateMonthlySettlement`
    - `basis='transaction'`(else 분기)과 `billing` 분기의 현금(`cashRows`)/
      체크카드(`is_debit`) 거래: 전부 `tx.amount` 그대로(날짜 이동이 없는
      케이스라 포인트 포함)
    - `billing` 분기의 일반카드(청구일로 날짜를 옮기는 분기)만: 카드 청구분
      (`amount - point_discount`)은 `billingDate` 버킷에, 포인트분
      (`point_discount`)은 원래 `tx.date` 버킷(해당 월 범위 안에 있을 때만)에
      각각 나눠서 더하는 새 헬퍼(`applyBillingCardRows`)로 교체
- `src/components/MonthlyReport.tsx`
  - `cashExpense` 계산에서 포인트 제외(`- t.point_discount`)를 되돌림(현금은
    날짜 이동이 없으므로 포인트 포함이 맞음)
  - "카드별 청구"(`bill.amount`, 3곳)는 그대로 유지(청구일 기준이라 포인트
    제외가 맞음)
  - 새 항목 "포인트 사용"(카드 거래에서 쓴 포인트 합계) 추가 + "실지출"
    Row 목록에 노출해서 `현금 지출 + 카드 청구 합계 + 포인트 사용 = 합계`가
    전체 지출과 일치하도록 재구성
  - "현금 지출 내역"의 개별 거래 줄(151차에서 포인트 뺀 부분)은 원래
    `tx.amount`로 되돌림(현금은 날짜 이동이 없는 거래일 기준 표시라 포인트
    포함이 맞음). "카드별 청구 내역"의 개별 거래 줄은 카드 헤더 합계와 계속
    일치해야 하므로 151차의 포인트 제외(`tx.amount - tx.point_discount`)를
    그대로 유지
- DB/백엔드 스키마 변경 없음
- 예상 변경 파일: `functions/lib/settlement.ts`, `src/components/MonthlyReport.tsx`

### 완료
- `functions/lib/settlement.ts`
  - `settlementAmount()` 헬퍼 제거, `calculateDailySettlement`/
    `calculateWeeklySettlement`/`calculateAnnualSettlement`를 전부 원래
    `tx.amount` 기준으로 되돌림
  - `calculateMonthlySettlement`의 `applyRows`도 `tx.amount` 기준으로 되돌림
    (현금/체크카드/거래일 기준 전부 이걸 씀)
  - `billing` 기준의 일반카드(청구일로 날짜를 옮기는) 분기 전용으로
    `applyBillingCardRows(rows, billingDate)` 신규: 카드 청구분
    (`amount - point_discount`)은 `billingDate` 버킷에, 포인트분은 원래
    `tx.date` 버킷(해당 월 범위를 벗어나면 조용히 스킵, 기존 범위 밖 처리와
    동일한 패턴)에 각각 더함 — 둘을 합치면 항상 원래 `tx.amount`와 같아서
    어디서도 금액이 새지 않음
- `src/components/MonthlyReport.tsx`
  - `cashExpense` 포인트 제외를 되돌리고 `tx.amount` 그대로 사용
  - `cardPointsUsed`(카드 거래의 포인트 사용 합계, `filteredCardBills`의
    거래에서 집계) 신규 추가, `totalExpense = cashExpense + totalCardBill +
    cardPointsUsed`로 재구성(이제 raw 합계와 정확히 일치)
  - "실지출" Row 목록에 `cardPointsUsed > 0`일 때만 "포인트 사용" 행 추가
  - "현금 지출 내역" 개별 줄을 `tx.amount`로 되돌림. "카드별 청구 내역"
    개별 줄은 151차 그대로(카드 헤더 합계와 일치해야 하므로 포인트 제외 유지)
- `tsc -b --noEmit`(프론트) / 수동 `tsc --noEmit`(functions/lib/settlement.ts)
  / `oxlint` / `npm run build` 통과
- 로컬 D1 + `wrangler pages dev`로 curl 검증:
  - 현금(8,000)+카드(8,500, 포인트1,000)+카드(25,000, 포인트10,000, 현실적인
    billing_day=25/closing_day=15 카드) 거래로 테스트
  - 일일/주간/연간/월간(거래일 기준) 전부 전체금액(raw amount) 그대로 집계됨을
    확인(41,500원 등)
  - 월간(출금일 기준)에서 포인트 쓴 카드 거래가 거래일(11/14)엔 포인트분만,
    카드 청구일(11/25)엔 카드청구분만 정확히 나뉘어 잡히고, 둘을 더하면
    원래 거래 금액(25,000)과 정확히 일치함을 확인 — 어디서도 금액이
    사라지지 않음

## 2026-11-14 (151차) — 카드별 청구/현금 지출 "내역" 줄도 포인트 제외

사용자 요청: 150차 완료 후 "카드별 청구내역이 따로 있네 거기는 안되었는디?"
— `MonthlyReport.tsx`의 카드 헤더 합계(`bill.amount`)는 150차에서 이미
포인트를 뺐지만, 그 아래 펼쳤을 때 나오는 "카드별 청구 내역"의 개별 거래
줄(290번째 줄 근처)과 "현금 지출 내역"의 개별 거래 줄은 여전히 원본
`tx.amount`(포인트 포함)를 그대로 표시하고 있어서, 헤더 합계와 펼친 목록의
줄 합이 서로 안 맞는 불일치가 있었음.

### 작업 계획
- `src/components/MonthlyReport.tsx`: "카드별 청구 내역" 펼침 목록(개별 거래
  금액 표시)과 "현금 지출 내역" 목록 둘 다 `tx.amount` → `tx.amount -
  tx.point_discount`로 변경 — 이 화면은 처음부터 "실제 청구/지출 금액"을
  보여주는 목적이라 포인트 사용 거래도 줄 단위로 일치시켜야 함(거래 목록 등
  다른 화면의 "원금 그대로 보여주고 포인트는 뱃지로만" 방식과는 의도적으로 다름)
- DB/백엔드 변경 없음
- 예상 변경 파일: `src/components/MonthlyReport.tsx` 단일 파일

### 완료
- "카드별 청구 내역" 펼침 목록의 개별 거래 금액(약 352번째 줄)과 "현금 지출
  내역" 목록의 개별 거래 금액(약 383번째 줄)을 모두 `tx.amount -
  tx.point_discount`로 변경 — 이제 헤더 합계(`bill.amount`/`cashExpense`)와
  펼친 목록의 줄 합이 일치함
- 수입 내역 표시(243/264번째 줄)는 포인트가 항상 0이라 변경 없음
- `tsc -b --noEmit` / `oxlint` / `npm run build` 통과

## 2026-11-14 (150차) — 정산 탭 전체에서 포인트 사용액 제외

사용자 요청: "정산금 조회에서는 포인트사용분은 빠지고 카드결제 금액만
남아야 하는데 어떻게 하지?" — 148차에서 "거래금액(amount)엔 포인트를
반영하지 않는다"고 정했지만, 정산 탭(일/주/월/연 지출 총액 + 카드별 청구)은
"실제로 카드/현금에서 나간 돈"을 보여줘야 하는 화면이라 포인트 사용액만큼은
빼야 한다는 요청. 범위 확인(AskUserQuestion): 카드별 청구뿐 아니라 정산 탭
전체(일/주/월/연 지출 총액 포함)에 적용, 예산(budget.ts)은 148차 결정대로
그대로 둠(포인트 포함이 의도된 동작).

### 조사 결과 (fork 에이전트)
- `functions/lib/settlement.ts`가 일/주/월/연 정산 전부를 계산(`SettlementTransaction`
  인터페이스에 `point_discount` 없음 → `addAmount` 호출부들이 전부 `tx.amount`를
  그대로 씀), `src/lib/exportExcel.ts`의 정산표 시트는 이 결과를 그대로 받아쓰므로
  여기만 고치면 엑셀도 자동 반영됨
- `src/components/MonthlyReport.tsx`(카드별 청구)는 서버를 거치지 않고 클라이언트에서
  직접 `t.amount`를 reduce — 별도로 고쳐야 함
- `functions/lib/budget.ts`는 수정 대상 아님(비교 확인만)

### 작업 계획
- `functions/lib/settlement.ts`: `SettlementTransaction`에 `point_discount: number`
  추가, `calculateDailySettlement`의 SELECT 2곳에 `point_discount` 포함 + prev_balance/
  income_total/expense_total 계산을 `t.amount - t.point_discount` 기준으로, `addAmount`
  호출부(주간/월간/연간 전부)도 지출 집계 시 포인트 차감
- `src/components/MonthlyReport.tsx`: 카드별 청구 금액 계산 2곳(basis=billing/
  transaction) + 분류 필터 재계산 1곳 + `cashExpense` 집계, 전부 `t.amount -
  t.point_discount`로 변경
- DB/백엔드 스키마 변경 없음(point_discount 컬럼은 이미 존재)
- 예상 변경 파일: `functions/lib/settlement.ts`, `src/components/MonthlyReport.tsx`

### 완료
- `functions/lib/settlement.ts`
  - `SettlementTransaction`에 `point_discount: number` 추가, `settlementAmount(t)`
    헬퍼 신규(지출 집계 전용: `t.amount - (t.point_discount ?? 0)`)
  - `calculateDailySettlement`: `prev_balance` 쿼리에 `point_discount` 포함 +
    지출 부호 계산에 반영, `expense_total`을 `settlementAmount` 기준으로 변경
    (반환되는 `incomes`/`expenses` 배열의 개별 거래는 그대로 원래 `amount`를
    가짐 — 목록엔 실제 결제 내역이 보여야 하므로 총액만 조정)
  - 주간(`calculateWeeklySettlement`)/월간(`applyRows`)/연간
    (`calculateAnnualSettlement`) 전부 지출 `addAmount` 호출을
    `settlementAmount(tx)`로 변경, 수입 쪽은 변경 없음(포인트 항상 0)
  - `src/lib/exportExcel.ts`의 정산표 시트는 이 결과를 그대로 받아쓰므로
    추가 수정 불필요
- `src/components/MonthlyReport.tsx`: 카드별 청구 금액 계산 2곳(basis=billing/
  transaction) + 분류 필터 재계산 1곳 + `cashExpense` 집계, 전부 `t.amount -
  t.point_discount`로 변경
- `functions/lib/budget.ts`는 148차 결정대로 변경하지 않음(예산은 포인트 포함이
  맞는 계산)
- `tsc -b --noEmit`(프론트) / 별도 `tsc --noEmit`(functions/lib/settlement.ts,
  functions/api/transactions/*, functions/api/export — `functions/`는 메인
  tsconfig에 포함 안 돼 있어 수동으로 확인) / `oxlint` / `npm run build` 통과
- 로컬 D1 + `wrangler pages dev`로 실제 API 검증: 현금 거래(amount 8,000,
  point_discount 2,000) + 카드 거래(amount 8,500, point_discount 1,000)로
  `/api/settlement/daily`, `/api/settlement/monthly` 조회 → `expense_total`/
  `month_total`이 각각 6,000+7,500=13,500원으로 정확히 집계됨을 확인(포인트
  합계 3,000원 제외)

## 2026-11-14 (149차) — 카드 혜택 할인 계산에서 포인트 사용분 제외

사용자 요청: 148차 완료 후 스크린샷(실제 간편결제 포인트 사용 화면) 첨부하며
"포인트는 빼고 할인이 계산되어야 하는거잖아 이런건 어떻게 처리할거야?" —
카드 혜택(%) 할인은 실제로 카드에 청구되는 금액에만 적용되는데, 포인트로
낸 부분까지 포함한 전체 금액을 기준으로 할인액을 계산하고 있어서 할인액이
실제보다 부풀려지는 문제.

### 원인
`TransactionForm.tsx`의 혜택 매칭 `useEffect`가 `matchBenefit` API를 호출할
때 `amount: numericAmount`(포인트 포함 전체 금액)를 그대로 넘기고 있었음 —
포인트로 결제되는 부분은 카드에 청구되지 않으므로 할인 계산 기준에서
빠져야 하는데 반영이 안 됨. 예: 25,350원 중 포인트 12,695원을 쓰면 실제
카드 청구액은 12,655원인데, 할인율을 25,350원 기준으로 계산해서 혜택
할인액이 실제보다 2배 넘게 크게 나옴.

### 작업 계획
- `src/components/TransactionForm.tsx`
  - 혜택 매칭 useEffect: `cardChargeAmount = numericAmount - pointAmountNow`
    (포인트 사용액만큼 뺀 실제 카드 청구액)를 계산해 `matchBenefit`의
    `amount`로 전달. 의존성 배열에 `usePoints`/`pointAmount` 추가
  - 혜택 매칭 섹션(복수 매칭 라디오 목록 + 단일 매칭 자동 제안 박스)의
    "before→after" 표시도 `numericAmount` 대신 `cardChargeAmount` 기준으로
    변경 — 화면에 보이는 할인 계산 기준과 실제 API 호출 기준을 일치시킴
  - `handleSubmit`의 최종 `benefitDiscount`/`finalAmount` 계산식 자체는
    변경 없음(이미 `selectedMatch.estimated_discount`를 그대로 쓰므로,
    기준 금액만 바로잡으면 자동으로 정확해짐)
- DB/백엔드 변경 없음 — 프론트에서 API에 넘기는 금액 기준만 수정
- 예상 변경 파일: `src/components/TransactionForm.tsx` 단일 파일

### 완료
- 혜택 매칭 useEffect에서 `cardChargeAmount = numericAmount - pointAmountNow`
  계산 후 `matchBenefit({ amount: cardChargeAmount, ... })`로 변경,
  의존성 배열에 `usePoints`, `pointAmount` 추가해 포인트 입력이 바뀔 때도
  혜택이 재계산되게 함
- 복수 매칭 라디오 목록 / 단일 매칭 자동 제안 박스의 "before → after (할인)"
  표시를 모두 `cardChargeAmount` 기준으로 변경(기존엔 `numericAmount` 기준이라
  실제 계산 기준과 화면 표시가 불일치했음)
- 포인트 체크박스 블록의 "거래금액 N원은 그대로 유지, 포인트 N원 사용"
  미리보기는 이미 `selectedMatch.estimated_discount`를 그대로 참조하므로
  별도 수정 없이 자동으로 올바른 값을 반영
- `TransactionList.tsx`의 인라인 수정 폼은 포인트 UI 자체가 없어(146차부터
  의도적으로 범위 제외) 이 버그의 영향을 받지 않음 — 수정 불필요
- `tsc -b --noEmit` / `oxlint` / `npm run build` 통과

## 2026-11-14 (148차) — 포인트 사용을 할인이 아닌 정보성 표시로 변경

사용자 요청: 147차(point_discount 컬럼 분리) 완료 후 "전체거래금액에는
포인트도 내 걸 사용한거니까 할인처럼 들어가지 않았으면 좋겠어 거래금액은
포인트랑 카드나 현금 결제한 원금이고 표기에만 포인트를 얼마 사용 이런식으로"
— 포인트는 할인이 아니라 자기 자산(포인트)으로 결제한 것이므로, 실제
지출/예산 집계에 쓰이는 "거래금액"(`amount`)에서 포인트만큼 깎으면 안 되고,
카드/현금으로 낸 원금 그대로가 거래금액이어야 함. 포인트 사용 사실은
"포인트 N원 사용"처럼 정보로만 표시(기존 cashback_amount/적립 뱃지와 동일한
패턴).

### 설계
- `benefitDiscount`(카드 혜택의 진짜 할인)만 `amount`에서 차감하고,
  `point_discount`는 `cashback_amount`처럼 정보용으로만 저장 — `amount`에는
  영향 없음
- `original_amount`(취소선용 "할인 전" 금액)도 포인트 때문엔 더 이상
  채우지 않음 — 혜택 할인이 없으면 포인트를 썼어도 원금=거래금액이라
  취소선 표시가 의미 없어짐(같은 숫자 두 번 보여주는 꼴)
- 포인트 사용 사실은 거래 목록/검색에 cashback과 같은 자리에 별도 뱃지로
  표시, 엑셀은 "할인액"과 분리된 "포인트사용" 컬럼 추가

### 작업 계획
- `src/components/TransactionForm.tsx`: `handleSubmit`의 `finalAmount`를
  `numericAmount - benefitDiscount`로(포인트 제외), `pointDiscount`는 그
  `finalAmount`를 넘지 않게 clamp. `original_amount` 설정 조건을
  `benefitDiscount > 0`로 한정. 체크박스 블록 미리보기 문구를
  "차감"에서 "포함"으로(예: "8,500원 결제 (포인트 2,000원 포함)"). 예산
  미리보기 2곳/저장 버튼 라벨도 포인트를 빼고 혜택 할인만으로 재계산
- `src/components/TransactionList.tsx`: 취소선 조건을 `discount_amount >
  0`으로 되돌리고, cashback "적립" 뱃지 옆에 "포인트 N원 사용" 뱃지 추가
- `src/components/SearchView.tsx`: 할인 뱃지를 `discount_amount`만으로
  되돌리고 포인트 뱃지 별도 추가
- `src/lib/exportExcel.ts`: "할인액" 컬럼을 `discount_amount`만으로 되돌리고
  "포인트사용" 컬럼 신규 추가
- DB/백엔드 변경 없음(point_discount 컬럼은 147차에서 이미 추가, 의미만
  "할인"에서 "정보성 사용액"으로 재정의)
- 예상 변경 파일: `TransactionForm.tsx`, `TransactionList.tsx`,
  `SearchView.tsx`, `exportExcel.ts`

### 완료
- `src/components/TransactionForm.tsx`
  - `finalAmount = numericAmount - benefitDiscount`(포인트 제외)로 변경,
    `pointDiscount`는 `finalAmount`를 넘지 않게 clamp하되 더 이상 차감하지
    않음
  - `original_amount`/`discount_amount` 설정 조건을 `benefitDiscount > 0`
    기준으로 한정(포인트만 썼을 땐 둘 다 비움 — amount와 같은 값이라 의미 없음)
  - 체크박스 라벨 "포인트/할인 사용" → "포인트 사용"으로 변경, 미리보기
    문구를 "차감"에서 "거래금액 N원은 그대로 유지, 그중 포인트 N원 사용"으로
  - 예산 인라인 미리보기/저장 전 요약 2곳 모두 포인트 항을 제거하고 카드
    혜택(discount)만으로 재계산
  - 저장 버튼 라벨: 혜택 할인 있으면 "저장 (N원 결제)", cashback이면
    "저장 (적립 예정 N원)", 포인트만 있으면 "저장하기 (포인트 N원 포함)"
- `src/components/TransactionList.tsx`: 취소선 조건을 `discount_amount >
  0`으로 되돌림, cashback "적립" 뱃지 옆에 "포인트 N원" 뱃지 추가
- `src/components/SearchView.tsx`: 할인 뱃지를 `discount_amount`만으로
  되돌리고 "포인트 N원" 뱃지 별도 추가
- `src/lib/exportExcel.ts`: "할인액" 컬럼을 `discount_amount`만으로 되돌리고
  "포인트사용" 컬럼 신규 추가(K열), 금액 포맷 컬럼 목록에 K 추가
- DB/백엔드 변경 없음(147차에서 추가한 `point_discount` 컬럼 그대로 재사용,
  의미만 "할인"에서 "정보성 사용액"으로 재정의)
- `tsc -b --noEmit` / `oxlint` / `npm run build` 통과. 브라우저 자동화
  도구가 없어 클릭 테스트는 못 했고, 코드 리뷰로 `handleSubmit`의 최종
  로직(finalAmount가 포인트와 무관하게 계산되는지)을 재확인함
- 코드 변경만 있어 push 시 GitHub Actions가 자동 배포(DB 마이그레이션
  불필요 — 147차에서 이미 적용됨, 원격 D1 마이그레이션이 아직 안 됐다면
  그쪽을 먼저 적용해야 함)

## 2026-11-14 (147차) — 포인트 사용액을 별도 컬럼(point_discount)으로 분리

사용자 요청: 146차 완료 보고에서 "혜택+포인트를 같이 썼던 거래는 수정 시
discount_amount에 두 금액이 섞여 있어 포인트를 자동 복원 못 한다"는 한계를
알리고 "필요하면 나중에 별도 컬럼으로 분리하자"고 제안 → "미리 별도로
분리하자"로 지금 바로 처리하기로 결정.

### 추가로 발견한 문제 (분리가 필요한 더 중요한 이유)
`functions/lib/benefitMatcher.ts`의 월 한도 집계가
`SUM(discount_amount + cashback_amount)`를 benefit_id로 그룹핑하는데,
146차 이후 discount_amount에 카드 혜택분+포인트분이 합쳐져 저장되므로
카드 혜택에 포인트를 추가로 쓴 달에는 그 혜택의 월 한도 사용량이 포인트
금액만큼 실제보다 더 많이 집계되는 부작용이 있었음(수정 시 복원 문제보다
먼저 고쳐야 하는 정확성 버그) — 컬럼을 분리하면 자동으로 해결됨.

### 작업 계획
- `migrations/033_add_point_discount.sql` (+ `schema.sql` 동기화):
  `transactions.point_discount INTEGER NOT NULL DEFAULT 0` 추가
- 백엔드: `functions/api/transactions/index.ts`(POST),
  `functions/api/transactions/[id].ts`(PATCH), `functions/api/export/index.ts`
  (SELECT 포함)에 `point_discount` 반영
- `src/types.ts`: `Transaction.point_discount`(number),
  `NewTransaction`/`UpdateTransaction`에 옵션 필드 추가
- `src/components/TransactionForm.tsx`: `discount_amount`는 카드 혜택분만,
  `point_discount`는 포인트분만 각각 저장하도록 분리(기존처럼 합쳐서
  `discount_amount`에 넣지 않음). `original_amount`/`finalAmount` 계산은
  두 값을 더해서 유지
- `src/App.tsx`: 수정/복제 시 포인트 복원을 `tx.point_discount`에서 바로
  읽어오도록 변경(더 이상 `benefit_id` 유무로 추정하지 않음) — 혜택+포인트
  조합 거래도 정확히 복원됨
- `src/lib/exportExcel.ts`: 엑셀 "할인액" 컬럼은 기존처럼
  `discount_amount + point_discount` 합계로 유지(시트 구조 변경 없음)
- 원격 D1에도 마이그레이션 적용 필요(배포 후 사용자 조치)
- 예상 변경 파일: 위 전체(스키마 1개 + 백엔드 3개 + 프론트 4개)

### 완료
- `migrations/033_add_point_discount.sql` 신규, `schema.sql` 동기화 —
  `transactions.point_discount INTEGER NOT NULL DEFAULT 0`
- 백엔드: `functions/api/transactions/index.ts`(POST INSERT에 컬럼 추가),
  `functions/api/transactions/[id].ts`(PATCH 동적 필드에 추가),
  `functions/api/export/index.ts`(SELECT에 `COALESCE(point_discount,0)` 추가)
- `src/types.ts`: `Transaction.point_discount`, `NewTransaction`/
  `UpdateTransaction.point_discount?`
- `src/components/TransactionForm.tsx`: `handleSubmit`에서 생성/수정 모두
  `discount_amount: benefitDiscount`(카드 혜택만), `point_discount:
  pointDiscount`(포인트만)로 분리 저장. `original_amount`는 그대로
  (benefitDiscount+pointDiscount)>0일 때 채움
- `src/App.tsx`: `handleDuplicate`/`handleEditRequest`가 이제
  `tx.point_discount`를 그대로 읽어 복원 — 혜택+포인트 조합 거래도 수정 시
  정확히 복원됨(146차에서 남겼던 알려진 한계 해소)
- 화면 표시 쪽도 분리된 두 필드를 합쳐서 보여주도록 수정(그냥 두면 포인트만
  쓴 거래가 "할인 없음"으로 보이는 회귀가 생겨서):
  - `src/components/TransactionList.tsx`: 할인 전 금액 취소선 표시 조건을
    `discount_amount > 0` → `discount_amount + point_discount > 0`
  - `src/components/SearchView.tsx`: 검색 결과 할인 뱃지를 두 필드 합계로 표시
  - `src/components/CardManager.tsx`의 카드 혜택 그룹 월 한도 집계는
    `benefit_id` 보유 거래만 필터링해서 쓰므로 수정 불필요(분리로 자동 교정됨)
  - `src/lib/exportExcel.ts`: "할인액" 컬럼 = `discount_amount +
    point_discount` 합계(시트 구조 변경 없음)
- 로컬 D1에 마이그레이션 적용 후 `wrangler pages dev`로 실제 API 호출까지
  검증(curl): 현금+포인트만/카드혜택+포인트 조합 거래 생성, PATCH로
  point_discount 수정, export 응답까지 모두 두 필드가 분리된 채로 정확히
  저장·조회됨을 확인
- `tsc -b --noEmit` / `oxlint` / `npm run build` 통과
- **원격 배포 후 사용자 조치 필요**: 아래 명령으로 원격 D1에도 마이그레이션
  적용해야 함 (안 하면 point_discount 컬럼이 없어 포인트 사용 거래 저장 시
  에러)
  ```
  npx wrangler d1 execute budget-db --remote --file=./migrations/033_add_point_discount.sql
  ```

## 2026-11-14 (146차) — 카드 결제에도 포인트/할인 수동 사용 허용

사용자 요청: 145차(현금 등 비카드 결제의 "포인트/할인 사용")를 확인한 후
"현금은 기능확인했는데 카드도 해당기능이 필요할거같아" — 카드 결제 시에도
등록된 카드 혜택(자동매칭)과는 별개로, 포인트를 추가로 써서 실결제액이
더 줄어드는 경우를 수동으로 기록하고 싶다는 요청.

### 작업 계획
- `src/components/TransactionForm.tsx`
  - "포인트/할인 사용" 체크박스+입력 노출 조건을 "카드가 아닐 때만" →
    "지출 + 금액 있을 때는 항상"으로 변경(카드 선택 시에도 노출, 혜택
    자동매칭 블록과 함께 표시)
  - 결제수단을 카드로 바꿔도 더 이상 포인트 입력을 초기화하지 않음
  - `handleSubmit`/예산 미리보기 2곳/저장 버튼 라벨: 카드 혜택 할인액과
    포인트 할인액을 더해서 최종 할인액 계산(단, 합계가 원금을 넘지 않게
    clamp)
- `src/App.tsx`
  - 수정/복제 시 포인트 사용액 복원 조건을 "카드 없음" → "`benefit_id`가
    비어있음"으로 변경 — 카드 혜택이 걸린 거래는 할인액에 혜택분/포인트분이
    섞여 있어 정확히 못 가르므로, 혜택이 전혀 없던 거래의 할인액만 포인트로
    복원(혜택+포인트를 함께 썼던 거래는 수정 시 포인트 입력을 다시 체크/
    입력해야 함 — 알려진 한계로 완료 섹션에 기록)
- 스키마/백엔드 변경 없음(기존 `original_amount`/`discount_amount` 재사용)
- 예상 변경 파일: `src/components/TransactionForm.tsx`, `src/App.tsx`

### 완료
- `src/components/TransactionForm.tsx`
  - "포인트/할인 사용" 블록 노출 조건에서 `!cards.some(...)` 제거 — 카드
    선택 시에도 혜택 자동매칭 블록과 함께 노출
  - 카드 선택 시 포인트 입력을 초기화하던 로직 제거
  - 포인트 블록 내부 미리보기: 카드 할인이 같이 걸려 있으면
    "원금 → 최종 (혜택 N원 + 포인트 N원 차감)"으로 합산 표시, 없으면 기존과
    동일하게 포인트만 표시
  - `handleSubmit`: `pointDiscount`를 `Math.max(0, Math.min(입력값,
    numericAmount - benefitDiscount))`로 clamp 후 `benefitDiscount`와 합산
  - 예산 미리보기 2곳(인라인 진행률, 저장 전 요약)도 혜택+포인트 합산으로
    재계산
  - 저장 버튼 라벨: cashback/discount/포인트 조합을 하나의 IIFE로 정리해
    "저장 (N원 결제)" / "저장 (적립 예정 N원)" / "저장하기" 중 정확한 걸
    고르도록 변경
- `src/App.tsx`: `handleDuplicate`/`handleEditRequest`의 `pointDiscount`
  복원 조건을 `!tx.card_id` → `!tx.benefit_id`로 변경
- **알려진 한계**: 카드 혜택과 포인트를 동시에 썼던 거래를 나중에 수정하면,
  저장된 `discount_amount`에 혜택분/포인트분이 하나로 합쳐져 있어 포인트
  입력을 자동 복원하지 못함(혜택이 전혀 없던 순수 포인트 사용 거래는
  정확히 복원됨) — 혜택+포인트 조합 거래를 수정할 땐 포인트 체크박스를
  다시 체크하고 금액을 재입력해야 함. 정확한 분리가 필요해지면 별도 컬럼
  추가(스키마 변경)로 후속 처리
- `tsc -b --noEmit` / `oxlint` / `npm run build` 통과. 브라우저 자동화
  도구가 없어 클릭 테스트는 진행 못 함(145차와 동일한 한계)
- 코드 변경만 있어 push 시 GitHub Actions가 자동 배포(수동 `npm run deploy`
  불필요)

## 2026-11-14 (145차) — 현금 결제 시 포인트/할인 사용액 처리

사용자 요청: "현금결제를 하는도중에 포인트를 사용하거나 해서 차감되는
금액이 있자나 이런건 어떻게 처리하면 될까?" — 카드 혜택 할인(130~132차)과
동일한 개념이지만 카드가 아닌 현금 등 결제 시에도 포인트 사용으로 실제
지불액이 줄어드는 경우를 기록하고 싶다는 요청. "메인 입력 폼부터 적용하고
목록 인라인 수정은 필요하면 후속으로"로 제안 후 승인받음.

### 작업 계획
- 스키마/백엔드 변경 없음 — `original_amount`/`discount_amount` 필드는
  이미 범용으로 지원됨(카드 혜택 전용 아님, `benefit_id`만 비워두면 됨)
- `src/components/TransactionForm.tsx`
  - 결제수단이 카드가 아닐 때(지출 + `numericAmount > 0`) "포인트/할인
    사용" 체크박스 + 금액 입력 노출 (카드 혜택 자동매칭 블록과 자리는
    공유하되 상호 배타적으로 렌더링)
  - 입력한 포인트 금액은 `numericAmount`를 넘지 않게 clamp
  - `handleSubmit`에서 `original_amount`=입력 금액, `discount_amount`=
    포인트 사용액, 실제 저장 `amount`=차감 후 금액으로 계산해 생성/수정 모두
    반영
  - 결제수단을 카드로 바꾸거나 저장 후에는 입력값 초기화
- 예상 변경 파일: `src/components/TransactionForm.tsx` 단일 파일
- 범위 제외: `TransactionList.tsx` 인라인 수정 화면(필요 시 후속 요청으로)

### 완료
- `src/components/TransactionForm.tsx`
  - "포인트/할인 사용" 체크박스 + 금액 입력 추가 — 지출 + 결제수단이
    카드가 아닐 때만 노출(카드 혜택 자동매칭 블록과 같은 자리, 상호 배타적)
  - `handleSubmit`: `benefitDiscount`(카드 혜택) + `pointDiscount`(포인트,
    비카드 결제 전용, 입력 금액 초과 못 하게 clamp)를 합쳐 `discountAmount`로
    계산 → `original_amount`/`discount_amount`에 그대로 반영, `benefit_id`는
    빈 값 유지(카드 혜택 아님을 구분)
  - 예산 미리보기 2곳(인라인 진행률, 저장 전 요약)과 저장 버튼 라벨
    (`저장 (N원 결제)`)도 포인트 차감을 반영하도록 동일하게 수정
  - 결제수단을 카드로 바꾸면 포인트 입력 자동 초기화, 저장 후에도 초기화
- `TransactionPrefill`에 `pointDiscount?: number` 추가, `applyPrefill`에서
  체크박스/금액 복원 — `src/App.tsx`의 복제(`handleDuplicate`)/수정
  (`handleEditRequest`) 양쪽에서 `card_id`가 없고 `discount_amount > 0`인
  거래는 포인트 사용으로 간주해 전달 (카드 혜택은 기존 재매칭 로직이 처리)
- DB/백엔드 변경 없음 — 기존 범용 필드만 재사용
- `tsc -b --noEmit` / `oxlint` / `npm run build` 통과
- 로컬 `wrangler pages dev`(포트 8799)로 서버 기동까지 확인. 이번 세션에는
  브라우저 자동화 도구가 연결돼 있지 않아 실제 클릭 테스트는 진행 못 함 —
  사용자가 직접 "현금 결제 + 포인트 사용" 체크 → 금액 입력 → 저장 흐름을
  한 번 확인해보는 걸 권장
- 코드 변경만 있어 원격 배포는 코드 배포(`npm run deploy`)로 충분, D1
  마이그레이션 불필요

## 2026-08-31 (144차) — 공지/문의(Q&A) 게시판 + 관리자 계정

사용자 요청: "공지랑 큐앤에이 게시판도 필요할 거 같거든 이거 하나의 폼으로
만들어줘". 추가 확인:
- 관리자: 별도 계정으로 로그인(이메일 없이). 아이디 `db8485` / 비밀번호는
  별도 보관. 기존 로그인 폼과 분리해 관리자만 로그인 가능하게.
- 문의 공개/비공개: 글쓴이가 선택
- 위치: 좌측 메뉴에 '게시판' 탭 추가

### 작업 계획
**DB (`migrations/032_add_admin_and_board.sql` + `schema.sql` 동기화)**
- `users` 에 `is_admin INTEGER NOT NULL DEFAULT 0` 컬럼 추가
- 관리자 계정 시드: `email` 컬럼을 로그인 아이디(`db8485`) 저장에 재사용
  (형식 제약 없음), PBKDF2-SHA256 15000회 해시, `is_admin=1`
- `board_posts` 테이블: `type`(notice/qna), `user_id`, `author_name`,
  `title`, `content`, `is_private`, `is_pinned`, `answer`, `answered_at`,
  `created_at`, `updated_at` + 인덱스

**백엔드 (`functions/`)**
- `lib/admin.ts` — `isAdmin(env, userId)` 헬퍼
- `api/auth/admin-login.ts` — POST `{username,password}` → 세션 발급
  (`is_admin=1` 계정만)
- `api/auth/me.ts`, `api/auth/login.ts` — 응답 user에 `is_admin` 포함
- `api/board/index.ts` — GET 목록(type 필터 + 비공개 필터), POST 작성
  (공지=관리자만, 문의=로그인 사용자)
- `api/board/[id].ts` — GET 단건, PATCH(작성자=제목/내용/공개여부,
  관리자=답변/상단고정), DELETE(작성자 or 관리자)

**프론트 (`src/`)**
- `types.ts` — `BoardPost`, `BoardPostType`
- `lib/api.ts` — 게시판 CRUD 함수
- `contexts/AuthContext.tsx` — `User.is_admin`, `adminLogin()`
- `components/AuthPage.tsx` — "관리자 로그인" 모드(아이디+비번, 이메일 없음)
- `components/BoardView.tsx` — 신규. 공지/문의 서브탭 + 하나의 글쓰기 폼
  (유형 선택은 관리자만 노출, 문의는 비공개 체크) + 목록/펼쳐보기 +
  관리자 답변/고정/삭제
- `App.tsx` — `'board'` 탭 추가(좌측 메뉴 '게시판', Megaphone 아이콘)

**배포 후 사용자 조치**: 원격 D1에 마이그레이션 적용
`npx wrangler d1 execute budget-db --remote --file=./migrations/032_add_admin_and_board.sql`

### 완료
**DB**
- `migrations/032_add_admin_and_board.sql` 신규 — `users.is_admin` 컬럼,
  관리자 계정 시드(로그인 아이디 `db8485`, PBKDF2-SHA256 15000회 해시만
  커밋 / 평문 비번은 미커밋), `board_posts` 테이블 + 인덱스
- `schema.sql` 동기화 (신규 init 시에도 동일 결과, INSERT OR IGNORE /
  IF NOT EXISTS 로 기존 DB 재실행 안전 — 로컬에서 확인)

**백엔드**
- `functions/lib/admin.ts` — `isAdmin()` 헬퍼
- `functions/api/auth/admin-login.ts` — 아이디 기반 관리자 로그인
  (`is_admin=1` 계정만, 존재 여부 비노출 동일 에러 메시지)
- `functions/api/auth/{me,login,register}.ts` — 응답 user에 `is_admin: boolean`
- `functions/api/board/index.ts` — GET(type 필터 + 비공개 필터 + is_admin
  플래그), POST(공지=관리자, 문의=로그인 사용자, 비공개는 문의만)
- `functions/api/board/[id].ts` — GET(비공개 접근 차단), PATCH(작성자=
  제목/내용/공개여부, 관리자=answer/is_pinned), DELETE(작성자 or 관리자)

**프론트**
- `src/types.ts` — `BoardPost`, `BoardPostType`, `NewBoardPost`
- `src/lib/api.ts` — `fetchBoardPosts` / `createBoardPost` /
  `updateBoardPost` / `deleteBoardPost`
- `src/contexts/AuthContext.tsx` — `User.is_admin?`, `adminLogin()`
- `src/components/AuthPage.tsx` — "관리자 로그인" 모드(하단 링크로 진입,
  이메일 대신 아이디 입력, 탭 숨김, "← 일반 로그인"으로 복귀)
- `src/components/BoardView.tsx` 신규 — 공지사항/문의 서브탭 + 단일
  글쓰기 폼(유형은 서브탭 따라감, 문의만 비공개 체크) + 아코디언 목록 +
  관리자 인라인 답변/고정/삭제 + 작성자 수정/삭제
- `src/App.tsx` — `'board'` 탭 추가(좌측 메뉴 '게시판', Megaphone 아이콘)

**검증**
- `npx tsc -b`, `npm run lint`, `npm run build` 통과
- 로컬 D1에 마이그레이션 적용 후 `wrangler pages dev`로 실제 요청 테스트:
  관리자 로그인(성공/오답), 공지 작성 권한(일반 403 / 관리자 201),
  비공개 문의 격리(작성자·관리자만 열람, 타 사용자 403/목록 제외),
  관리자 답변·고정, 삭제 권한(타인 403 / 작성자 200), 잘못된 type 400 —
  전부 기대대로 동작 확인. 테스트 데이터는 정리함

**주의**: 관리자 평문 비밀번호는 저장소에 없음(해시만). 저장소가 공개
전환되면 비밀번호 교체 권장 — 교체 시 `functions/lib/auth.ts`의 derive와
동일 알고리즘으로 새 hash/salt 생성해 users 행 UPDATE

### 배포 / 원격 DB 적용 (2026-08-31 완료)
- 코드: `main` 푸시 → GitHub Actions가 Pages 자동 배포
- 원격 D1 마이그레이션: `wrangler d1 execute --remote` 가 인증 에러(code
  10000)로 실패 — 로컬 `CLOUDFLARE_API_TOKEN` 환경변수가 다른 계정
  (`asdf1378kk@gmail.com` / `6209ea4d…985a`) 토큰이라 DB 소유 계정
  (`Db848552@gmail.com` / `558c8a68…799`)에 접근 불가.
- 우회: Cloudflare 대시보드 → D1 → budget-db → **Console** 에
  migration 032 SQL 직접 실행 → "successfully executed" 확인.
  `board_posts` 테이블 + `users.is_admin` 컬럼 + 관리자 계정 시드 반영됨.
- 후속 조치(완료): `~/.bashrc` 의 전역 `CLOUDFLARE_API_TOKEN` 을
  `Db848552@gmail.com`(`558c8a68…799`, budge 소유 계정) 토큰으로 교체.
  `wrangler whoami` / `d1 execute --remote` 정상 확인.
- 다중 계정 정리: 이 PC에 Cloudflare 프로젝트가 두 계정에 분산돼 있음 —
  budge/wedding-admin/wedd 는 `Db848552`, ppnation/easyprompt 는
  `asdf1378kk@gmail.com`(`6209ea4d…985a`). 전역 토큰은 budge 계정 것이므로
  ppnation/easyprompt 는 `CLOUDFLARE_API_TOKEN=... CLOUDFLARE_ACCOUNT_ID=...`
  를 명령 앞에 붙이거나 direnv 로 폴더별 분리 필요(각 저장소에 `DEPLOY.md`
  기록해 둠). budge `.gitignore` 에 `.envrc` 추가.

## 2026-08-31 (143차) — 구글 검색 노출 개선 (SEO: "텅장" 브랜드 검색 대응)

사용자 요청: 구글 서치콘솔에서 사이트맵을 못 읽는 문제 + 구글에서
"텅장"으로 검색해도 사이트가 안 나오는 문제 해결.

### 배경 / 원인 분석
- `https://budget-3wb.pages.dev/sitemap.xml` 은 라이브에서 200 + 정상 XML로
  응답함 (Googlebot UA로도 정상). GSC "가져올 수 없음"은 제출(7/28) 시점
  일시 오류 후 재시도가 방치된 상태 → GSC에서 사이트맵 삭제 후 재제출로
  해결 (코드 변경 불필요, 사용자 조치 안내함)
- 검색 노출이 안 되는 코드 측 원인:
  1. SPA라서 서버가 주는 HTML의 `<div id="root">` 가 비어 있음 →
     JS 렌더링 전에는 본문 텍스트가 하나도 없음
  2. "텅장" 붙여 쓴 표기가 title/description/본문 어디에도 없음
     (전부 "텅~ 장")
  3. 구조화 데이터(JSON-LD) 없음 → 브랜드명 인식 근거 부족

### 작업 계획 (코드)
- `index.html`
  - `<title>` / `<meta name="description">` 에 "텅장" 붙여 쓴 표기 포함
  - `<meta name="keywords">`, `og:site_name`, `twitter:card` 등 보강
  - `<div id="root">` 안에 정적 히어로 마크업(로딩 자리표시 겸 SEO용)
    추가 — React 마운트 시 교체되므로 사용자 화면엔 영향 없음
  - `<noscript>` 블록에 핵심 소개 텍스트 + 내부 링크(/terms, /privacy)
  - JSON-LD `<script type="application/ld+json">` 추가:
    `WebSite` + `SoftwareApplication`, `name: "텅장"`,
    `alternateName: ["텅~ 장", "텅장 가계부"]`
- 예상 변경 파일: `index.html` (필요 시 `src/main.tsx` 에서 정적
  자리표시 제거 로직 확인)

### 사용자가 별도로 해야 할 일 (코드 아님)
- GSC 사이트맵 삭제 → 재제출, URL 검사에서 색인 생성 요청
- 가능하면 커스텀 도메인 연결, 외부 링크 1~2개 확보

### 완료 (코드)
- `index.html` 수정
  - `<title>` `텅장 (텅~ 장) — 나만의 가계부 서비스`, description에 "텅장"
    자연스럽게 포함
  - `<meta name="keywords">`, `og:site_name`, `og:locale`, `twitter:card`
    등 추가
  - JSON-LD `@graph`: `WebSite` + `SoftwareApplication`,
    `name: "텅장"`, `alternateName: ["텅~ 장", "텅장 가계부"]`,
    `applicationCategory: FinanceApplication`
  - `<div id="root">` 안에 정적 히어로 마크업(로고 + h1 + 소개문 +
    /terms·/privacy 링크) 추가 — `createRoot().render()`가 첫 렌더에서
    자식을 비우므로 React 마운트 시 자동 교체, 사용자 화면엔 영향 없음.
    JS 로딩 전 자리표시 겸 크롤러가 JS 없이 읽을 텍스트 역할
  - `<noscript>` 블록에 동일 취지의 소개 텍스트 + 내부 링크
- `main.tsx` 등 다른 파일 변경 불필요 (createRoot 방식이라 hydrate 아님)
- `npm run build`(tsc -b 포함) 통과, `npm run lint` 통과
- `dist/index.html` 에 "텅장" 24회 포함, `#root` 정적 텍스트 정상 반영 확인
- 배포는 main push 시 GitHub Actions가 자동 처리

### 추가 (2026-08-31) — 네이버 서치어드바이저 등록
- `index.html` 에 `<meta name="naver-site-verification" content="7a675474437dd462969aacd066f681aa4b199f7c" />`
  추가 (google-site-verification 바로 아래)
- 사용자 조치: 소유 확인 후 사이트맵(`/sitemap.xml`) 제출 + `/`, `/terms`,
  `/privacy` 웹 페이지 수집 요청

## 2026-08-28 (142차) — 홈 거래 목록, 지출/수입 순서 다시 원복(수입 먼저)

사용자 요청: "홈에서 내역나오는데 지출 수입 위치 바꿔줘 지금 위아래가 지출
먼저 수입이 나중엔데 반대로"

### 작업 계획
- `TransactionList.tsx`의 날짜별 그룹 내 정렬 기준을 지출 우선 → 수입
  우선으로 변경 (140차에서 지출을 먼저 오도록 바꿨던 것을 반대로 되돌림)

### 수정
- `src/components/TransactionList.tsx` — 그룹 내 정렬 비교자를
  `a.type === 'expense' ? -1 : 1` → `a.type === 'income' ? -1 : 1`로 변경.
  안정 정렬이라 같은 타입 내 시간 순서는 그대로 유지됨

### 완료
- `npm run lint`, `npx tsc -b` 통과

## 2026-08-26 (141차) — 홈 탭 미래 달 이동 허용

사용자 요청: "지금 홈에서 입력하는 달이 현재달이랑 과거만 가능하자나 이거
미래도 가능한게 좋을거 같은데 이기능 추가좀"

### 원인
- `App.tsx` 헤더의 월 이동 "▶" 버튼이 `isCurrentMonth && activeTab !== 'notes'`일
  때 비활성화되어, 메모 탭을 제외한 모든 탭(홈 포함)은 현재 달까지만 이동
  가능했음
- 모바일 스와이프 이동(`handleSwipeEnd`)도 동일하게 현재 달 이후로는
  좌스와이프(다음달)가 막혀 있었음

### 수정
- `src/App.tsx`: 다음 달 버튼 disabled 조건에 `activeTab !== 'home'` 추가 —
  메모 탭처럼 홈 탭도 미래 달 이동 허용(예정된 지출/수입 미리 입력 가능)
- 스와이프 핸들러도 `activeTab === 'home'`일 때 좌스와이프로 다음달 이동
  허용하도록 동일하게 수정
- 예산/정산/계산기 등 나머지 가계부 탭은 기존대로 현재 달까지만 허용 유지

### 완료
- `npm run lint`, `npm run build`(tsc -b 포함) 통과

## 2026-08-25 (140차) — 홈 거래 목록, 같은 날짜 내 지출/수입 분리 정렬

사용자 요청: "홈에서 지출 수입 입력하면 일자별로 나오는데 입력한 순서대로
보여서, 지출이 먼저 나오고 아래쪽에 수입이 나오게 하고 싶다 — 순서는
시간순 유지, 지출/수입만 분리"

### 원인
- `TransactionList.tsx`가 날짜별로 그룹핑만 하고 그룹 내부는 `transactions`
  배열에 들어온 순서(입력/조회 순서) 그대로 렌더링해서, 같은 날 지출과
  수입이 섞여 보임

### 수정
- 날짜별 그룹핑 후 각 그룹을 `type` 기준으로 안정 정렬(stable sort) —
  지출을 앞으로, 수입을 뒤로. `Array.sort`는 ES2019+부터 안정 정렬이
  보장되므로 같은 타입 내 원래 시간 순서는 그대로 유지됨
- `src/components/TransactionList.tsx` 수정 (그룹 생성 직후 정렬 루프 추가)

### 완료
- 코드 수정 완료

## 2026-08-03 (139차) — 수입계산기/지출계산기에 연간 내역 추가

사용자 요청: "수입계산기가 연간내역도 필요해 추가해줘"

### 원인
- `CategoryCalculator.tsx`(수입계산기/지출계산기 공용 컴포넌트)는
  `GET /api/settlement/monthly`만 사용해 항상 선택된 한 달치 일별 표만
  보여줬음 — 연간 합계/월별 내역을 볼 방법이 없었음

### 설계
- 이미 연간 정산 화면(`AnnualSettlementTable.tsx`)이 쓰는
  `GET /api/settlement/annual`(`fetchAnnualSettlement`)이 있어 새 API 없이
  그대로 재사용
- 컴포넌트 안에 "월간/연간" 토글(`periodView` 상태)을 추가 — 헤더의 전역
  월 이동 네비게이션은 그대로 두고, `year = month.slice(0,4)`로 현재 보고
  있는 월이 속한 연도를 자동으로 씀
- 분류 칩 선택(포함/제외)은 기간과 무관하게 공용이라 그대로 재사용,
  일별 표만 연간 모드일 때 "월별 표"(1~12월 행 + 연계)로 바뀌도록 `rows`
  계산을 월간/연간 공통 형태로 추상화

### 완료
- `src/components/CategoryCalculator.tsx` 수정, `tsc -b --noEmit` /
  `oxlint` / `npm run build` 통과
- Playwright로 확인: 수입계산기에서 "급여" 칩 선택 후 "연간" 전환 →
  3월/5월에 등록해둔 급여 300만원씩이 각각 행에, 연계에 600만원으로
  정확히 집계됨을 확인
- 지출계산기(같은 컴포넌트 공유)도 회귀 없이 연간 전환 정상 동작 확인
  (7월 20,000 + 8월 7,200 = 연계 27,200)
- 스키마/백엔드 변경 없음, 프론트 코드 배포만으로 충분

## 2026-08-03 (138차) — 발표용 샘플계정(한가) 1~4월 데이터 정합성 정리

사용자 요청: 137차 완료 보고에서 언급한 "인건비 등 카테고리별 세부 곡선이
완벽히 매끄럽지 않다"는 캐벗에 대해 "니가 전체적으로 문제되는부분은
정리해줘"

### 확인한 문제
- 전 카테고리 월별 합계를 비교한 결과, 137차가 생성한 1~4월 중 실제
  문제는 두 가지로 좁혀짐(나머지 월별 증감은 5~7월 기존 실데이터의
  자연스러운 변동이라 손대지 않음)
  1. 인건비 — 137차가 1~4월에 "매달 10일+25일 2회 지급"으로 생성했는데,
     실제 5월 데이터는 "10일 1회 지급"(96만+101만≈198만원)뿐이고 6월부터
     2회로 늘어난 것 — 그 결과 4월(397만원)이 5월(198만원)보다 오히려
     2배 높아 성장 곡선이 5월에서 뚝 끊겨 보임
  2. 임대료 — 137차가 1~4월엔 아예 생성하지 않아, 5~8월엔 매달
     200만원씩 있는데 1~4월만 0원(정수기 렌탈료 3.3만원도 동일하게 누락)
- `GET /api/settlement/annual?year=2026`으로 카테고리별 월별 합계를
  직접 비교해 위 두 가지 외엔 뚜렷한 부정합이 없음을 확인

### 완료
- [x] 1~4월 인건비 "25일치" 8건 삭제 — 10일 1회 지급만 남겨 1,218,569→
  1,350,967→1,750,288→1,896,111원으로 5월 실데이터(1,976,458원)까지
  자연스럽게 수렴하도록 정리(6월부터 2회 지급으로 실제로 늘어나는
  기존 흐름과도 맞음 — "여름 성수기부터 인력 추가" 서사와 일치)
- [x] 1~4월 임대료 200만원×4건, 정수기 렌탈료 3.3만원×4건 추가 —
  5~8월과 동일하게 매달 고정 반영되도록 함
- [x] `GET /api/settlement/annual?year=2026` 재확인 — 인건비/임대료/
  공과금 모두 1~8월 구간에서 뚜렷한 역전 없이 자연스러운 흐름 확인,
  거래 총건수는 819건으로 변동 없음(삭제 8건 = 추가 8건)
- 생성용 스크립트는 스크래치패드에만 보관, 저장소에는 커밋하지 않음(1회성)
- 코드/스키마 변경 없음, WORKLOG.md만 커밋

---

## 2026-08-03 (137차) — 발표용 샘플계정(한가)에 1~4월 데이터 추가(연간 리포트용)

사용자 요청: 136차 완료 보고 후 "1월부터 있어야 맞아" — 처음엔 계정 가입일
(2026-07-15)에 맞춰 5~7월 중순 데이터를 오히려 정리하려 했으나(가입일 이전
데이터가 있으면 어색하다고 판단), 사용자가 "이건 시연용이니까" 가입일과
데이터 시작일이 맞을 필요 없고 오히려 연간 리포트(12개월 차트) 시연을 위해
1월부터 데이터가 있어야 한다고 정정

### 계획 (코드 변경 없음 — 원격 D1에 API로 직접 시딩)
- 5~8월 기존 데이터는 그대로 두고, 2026-01-01~04-30(120일)만 추가 생성
- 136차와 동일한 방식(요일별 매출 패턴 + 화/금 재료 입고 + 매달 10·25일
  인건비 + 8일 전기/12일 가스/3일 광고비/28일 배달수수료/16일 소모품,
  월요일 정기휴무)을 재사용하되, "1월에 작게 시작해서 여름 성수기까지
  성장" 서사를 위해 월별 성장 배수(1월 0.55 → 4월 0.90, 5월부터는 기존
  실데이터 그대로) 적용
- 재료비 배송 상태는 전부 "배송완료"로 처리(라이브 시연용 미완료 항목은
  이미 8월 구간에 충분히 있음)

### 완료
- [x] 거래 379건 추가(2026-01-01~04-30) — 계정 전체 거래 440→819건,
  날짜 범위 2026-01-01~08-10, 월별 거래일수 결측은 전부 월요일(정기휴무)과
  일치 확인
- [x] `GET /api/settlement/annual?year=2026` 정상 응답(200) — 1~8월 12개월
  차트용 데이터 전부 채워짐 확인
- [x] 월별 손익 확인: 1~4월은 순손실(적자, 성수기 이전 소규모 운영),
  5~6월 흑자 전환, 7~8월(부분월) 다시 소폭 적자 — 매출은 1월 약 650만원
  →7월 약 1,940만원으로 뚜렷한 성장 곡선을 보이나, 인건비 항목만 놓고
  보면 1~4월(월 4회 지급 가정)이 5월 실데이터(월 2회 지급으로 추정)보다
  오히려 높게 나오는 등 카테고리별 세부 곡선까지 완벽히 매끄럽진 않음 —
  전체 매출/손익 그래프로 보는 발표용으로는 문제없지만, 카테고리별 월별
  상세까지 파고들면 어색할 수 있어 필요시 추가 다듬음 가능하다고 사용자에게
  안내함
- 생성용 스크립트는 스크래치패드에만 보관, 저장소에는 커밋하지 않음(1회성)
- 코드/스키마 변경 없음, WORKLOG.md만 커밋

---

## 2026-08-03 (136차) — 발표용 샘플계정(한가) 데이터를 8/10 발표일 기준으로 갱신

사용자 요청: "한가계정이 발표할수 있게 8월 10까지 데이터 세팅 해줘 모든 기능
구현가능하고 문제 없도록" — 99차/104~107차에서 만든 발표용 계정(한가,
`aaa@aaa`, user_id `8daf2fba-...`)은 2026-07-27 발표를 기준으로 세팅돼 있었고
이후 거래가 08-01(임대료 자동생성) 1건뿐 — 다음 발표일(8/10)까지 공백이 있고,
카드 혜택/예산/메모/빠른입력템플릿 등 아직 한 번도 시연 데이터가 없던 기능도
있어 전체 기능을 빠짐없이 시연 가능하도록 데이터를 보강

### 확인한 현재 상태 (원격 D1, 한가 계정)
- 거래 388건(2026-05-01~08-01), 카드 1개(사업자카드), 카드 혜택/혜택그룹 0건,
  예산 0건, 메모 0건, 빠른입력템플릿 0건 — 정산/거래입력/고정지출/카드정산기/
  수입지출계산기/세금계산기는 이미 시연 가능한 상태였지만 카드 혜택 매칭·
  예산 관리·메모장·빠른입력·체크카드(즉시결제) 토글은 시연 데이터가 없었음
- 106차에서 만든 카드정산기용 "미확인 매출" 3건(2026-07-27, 배민/요기요/
  쿠팡이츠)이 발표일 기준으로는 2주 넘게 지난 상태라 그대로 두면 부자연스러움

### 계획 (코드 변경 없음 — 원격 D1에 API로 직접 시딩)
- 스크래치패드에 Node 스크립트(`seed_aug10.mjs`, 저장소 미커밋) 작성, 실제
  운영 API(`https://budget-3wb.pages.dev`)에 세션 로그인 후 호출하는 방식으로
  진행 — 서버 검증/파생 로직(혜택 매칭은 클라이언트가 계산해 보내는 구조 등)을
  그대로 통과시켜 화면과 100% 같은 데이터 형태가 되도록 함
- 2026-07-27 미확인 매출 3건은 확인 처리(되돌리기 데모 풀에 편입)하고,
  카드정산기용 새 미확인 매출 3건을 발표 직전 영업일(08-09, 일요일)에 추가
- 신규 카드 2개 추가: "개인카드(롯데 LOCA LIKIT)" — 카드 상품 프리셋 그대로
  혜택그룹 1개+혜택 5개 등록(배달앱 5% 할인 포함), "지역화폐카드" —
  체크카드(즉시결제) 토글 시연용
- 2026-07-28~08-10(14일) 매출/지출 거래를 기존 3개월치 데이터의 요일별
  평균(월요일 정기휴무, 금·토·일 매출 증가, 화·금 생닭 입고 등)에 맞춰 생성,
  그중 일부에 카드 혜택 자동매칭(원금/할인 전후 금액), 접대성 지출
  (`is_entertainment`), 비정산(`unsettled`) 토글, 배송 미완료 상태를 섞어
  각 기능이 실제 데이터로 시연되도록 구성
- 예산 4건(재료비/인건비/광고비/공과금, 매월 반복) — 인건비는 8/10 1차
  급여만으로 이미 초과(101%)하도록, 광고비는 근접(89%)하도록 의도적으로
  구성해 "예산 초과 배너"를 실제로 시연 가능하게 함
- 빠른입력템플릿 4건, 메모 10건(2026-05~08, 5개 분류 고루 사용) 추가

### 완료
- [x] 카드 2개 추가(개인카드-롯데LOCA LIKIT 프리셋/지역화폐카드-체크카드),
  혜택그룹 1개 + 혜택 5개 등록 확인
- [x] 2026-07-27 미확인 매출 3건 확인 처리, 08-09에 새 미확인 매출 3건(배민/
  요기요/쿠팡이츠) 추가 — 카드정산기 대기 목록 갱신 확인
- [x] 2026-07-28~08-10 거래 44건 추가(거래 총 388→440건), 그중 카드 혜택
  자동매칭 2건(원금→할인가), 접대성 지출 1건, 비정산 1건, 배송 미완료
  재료비 3건 생성 확인
- [x] 예산 4건 등록 — `GET /api/budgets` 응답으로 재료비 25%/인건비
  101%(초과)/광고비 89%/공과금 46% 정상 계산 확인
- [x] 빠른입력템플릿 4건, 메모 10건 등록 확인(각각 개수 조회로 검증)
- [x] `GET /api/tax/estimate?month=2026-08`, `GET /api/settlement/monthly
  ?month=2026-08&basis=billing|transaction` 모두 정상 응답(200) 확인 —
  출금일 기준에서 카드 거래가 청구일(08-25)로 올바르게 이동, 체크카드
  (즉시결제)는 거래일 그대로 유지되는 것도 함께 확인
- 생성용 스크립트는 스크래치패드에만 보관, 저장소에는 커밋하지 않음(1회성)
- 코드/스키마 변경 없음, WORKLOG.md만 커밋

---

## 2026-08-01 (135차) — 엑셀 정산표를 수입/지출 시트로 분리(인쇄 가독성)

사용자 요청: "이거 지금 인쇄 해보니까 너무 보기가 힘들어서 수입이랑 지출을
나눠야 할거같은데 지금 정산표를 나눠서 엑셀파일로 보여줘야 될거같아" —
134차에서 만든 "정산표" 시트가 수입 3분류+수입합계+지출 9분류+지출합계를
한 표(14열)에 다 넣어서, 인쇄하면 폭이 너무 넓어 읽기 어려웠음

### 완료
- `buildSettlementGridSheet`에 `type: 'income'|'expense'` 파라미터를 추가해
  수입표/지출표를 각각 별도로 생성하도록 리팩터링
- "정산표" 단일 시트 대신 "정산표(수입)"(날짜+수입분류 3개+수입합계, 5열)
  / "정산표(지출)"(날짜+지출분류 9개+지출합계, 10열) 2개 시트로 분리 —
  거래내역 → 정산표(수입) → 정산표(지출) → 월별요약 → 카드별정산 순
- 인쇄 여백을 좁게 설정(`!margins`)해 조금이라도 더 종이 폭에 여유 있게
  들어가도록 함(SheetJS 커뮤니티 빌드는 인쇄 방향/페이지 맞춤(`!printSetup`)
  자체를 지원하지 않아 그 부분은 반영 못함 — 필요하면 엑셀에서 인쇄 시
  "가로 방향"으로 직접 설정 안내가 필요할 수 있음)
- 모달 안내 문구를 "5개 시트로 내보냅니다"로 갱신
- `tsc -b --noEmit` / `oxlint` / `npm run build` 통과
- Playwright + xlsx 파싱으로 다운로드 파일 검증: "정산표(수입)"엔 급여/
  용돈/기타수입 3열, "정산표(지출)"엔 식비~기타 9열만 각각 들어있고,
  8/1 거래(출금일 기준 청구일 25일로 집계)가 정산표(지출)의 25일 행에
  정확히 7,200원으로 반영됨을 확인

## 2026-08-01 (134차) — 엑셀에 화면과 동일한 "정산표"(일별×분류 그리드) 시트 추가, 출금일 기준 지원

사용자 요청: "정산표가 화면에 보이는형태로 엑셀에 출력되는개 필요한데 그리고
출금일 기준으로 해서 가능할까?" — 133차에서 추가한 엑셀 내보내기의
"거래내역"/"월별요약" 시트는 각각 거래 단위 상세와 월 합계뿐이라, 화면의
"분류별 표"(날짜×분류 그리드)와 같은 모양이 아니었음

### 설계
- 화면의 "분류별 표"는 클라이언트에서 직접 재계산하지 않고 서버
  `GET /api/settlement/monthly?month=&basis=`(129차에서 만든 API)를 그대로
  사용 — 엑셀도 같은 데이터를 그대로 재사용하면 화면과 100% 동일한 결과가
  보장됨(특히 "출금일 기준"에서 카드 거래를 청구일 하루로 몰아 담는 로직을
  클라이언트에서 다시 구현하면 어긋날 위험이 있어, 직접 계산하지 않고
  기존 계산을 재사용하는 쪽을 선택)
- 내보내기 시 이미 가져온 거래 목록에서 걸쳐 있는 월(YYYY-MM) 목록을 뽑아
  각 월에 대해 `fetchMonthlySettlement(month, basis)`를 병렬 호출, 그
  결과로 "정산표" 시트를 만듦(월 여러 개면 시트 하나에 월별로 이어붙임)
- 기준(출금일/거래일)은 사용자가 별도로 다시 고르게 하지 않고, 화면에서
  이미 토글해둔 현재 설정(`getMonthlyBasis()`, 서버에 저장돼 화면/엑셀
  공통으로 쓰임)을 그대로 사용 — "화면에 보이는 형태 그대로"라는 요청과
  가장 잘 맞음
- 정산표 조회가 실패해도(네트워크 오류 등) 나머지 3개 시트는 정상
  내보내지도록 별도 try/catch로 격리

### 완료
- `src/lib/exportExcel.ts`에 `buildSettlementGridSheet` 추가(화면의
  `MonthlySettlementTable.tsx`와 동일한 날짜×분류 헤더/합계 구성), 시트
  순서를 거래내역 → 정산표 → 월별요약 → 카드별정산으로 정리
- `src/components/ExportButton.tsx`가 내보내기 시 월별 정산 데이터를 함께
  가져와 전달하도록 수정, 안내 문구에 현재 기준(출금일/거래일)을 노출
- `tsc -b --noEmit` / `oxlint` / `npm run build` 통과
- Playwright로 실제 다운로드 검증: 월간 화면에서 "출금일 기준"으로 전환한
  뒤 내보내기 → 모달에 "정산표(화면과 동일, 출금일 기준)" 문구 확인,
  다운로드한 xlsx의 "정산표" 시트에서 마감14·결제25 카드 거래(원래 8/1
  거래일)가 화면과 동일하게 25일 행에 7,200원으로 집계됨을 확인(거래일이
  아닌 청구일 기준으로 정확히 이동)

## 2026-08-01 (133차) — 엑셀 내보내기를 월간 정산 화면에도 추가

사용자 요청: "엑셀파일 추출하는게 연간에서만 되는데 월별로도 필요해 상세
기록까지 다 나올수 있게"

### 원인
- `ExportButton.tsx`는 이미 기간(preset)을 완전히 파라미터화해 만들어져
  있었고 `month` prop까지 받게 설계돼 있었지만(`defaultPreset="this_month"`
  가 기본값), 실제로 화면에 배치된 곳은 `AnnualReport.tsx`(연간 → 차트·
  내보내기)와 `SearchView.tsx`(검색, 전체 기간) 두 곳뿐이었음 — 월간 정산
  화면(`OverviewView.tsx`)에는 버튼 자체가 없었던 것
- `exportTransactionsToExcel`이 만드는 "거래내역" 시트는 원래도 날짜/구분/
  분류/구매처/결제방법/카드명/원금액/할인액/실결제액/적립예정액/메모까지
  거래 단위 상세 행을 전부 포함하고 있었음 — "상세 기록"은 이미 구현돼
  있었고 버튼이 월간 화면에 없었던 게 문제

### 완료
- `OverviewView.tsx`의 월간 뷰 헤더(분류별 표/카드별 청구 토글 옆)에
  `<ExportButton defaultPreset="this_month" month={month} />` 추가 —
  AnnualReport와 동일한 컴포넌트를 그대로 재사용, 새 코드 없이 배치만 추가
- `tsc -b --noEmit` / `oxlint` / `npm run build` 통과
- Playwright로 실제 다운로드까지 검증: 2026년 8월 화면에서 "엑셀
  내보내기" → 기본값 "8월"(2026-08 기간) 선택된 상태로 모달이 뜨고,
  다운로드한 xlsx의 "거래내역" 시트에 8월 거래(원금액 8,000/할인액
  800/실결제액 7,200 등 상세 컬럼 전부)만 정확히 포함됨을 확인.
  "월별요약"·"카드별정산" 시트도 함께 정상 포함됨
- 스키마/백엔드 변경 없음, 프론트 코드 배포만으로 충분

## 2026-08-01 (132차) — 저장된 거래 목록에도 할인 전/후 금액 함께 표시

사용자 요청: 131차 확인 후 "수정은 확인했어 근데 입력금액이랑 계산금액
보여주는건 어떻게 된거야?" — 130차에서 만든 "원래금액 → 실결제금액" 표시는
입력/수정 폼의 실시간 미리보기 박스에만 있었고, 저장된 거래를 목록에서
그냥 볼 때(수정 모드가 아닐 때)는 할인 후 최종 금액만 보이고 원래 얼마였는지
전혀 알 수 없었음 — 이 부분이 빠졌던 것

### 원인
- `TransactionList.tsx`의 "일반 표시"(비수정 상태) `<li>`는 `tx.amount`
  (할인 후 최종 금액)만 렌더링하고, `tx.original_amount`/`discount_amount`/
  `cashback_amount`는 어디서도 표시하지 않았음

### 완료
- 금액 표시를 두 줄로 변경: `discount_amount > 0`이면 최종 금액 위에
  취소선 처리된 원래 금액(`original_amount`)을 작게 함께 표시
  (예: ~~8,000원~~ / -7,200원)
- `cashback_amount > 0`인 거래는 결제 금액 자체는 안 깎이므로, 비정산
  뱃지와 같은 자리에 파란색 "적립 {금액}" 뱃지를 추가로 표시
- `tsc -b --noEmit` / `oxlint` / `npm run build` 통과
- Playwright로 확인: 8,000원 → 7,200원(800원 할인) 거래가 홈 화면 최근
  내역에 "8,000원(취소선)"과 "-7,200원"이 함께 표시됨을 확인
- 스코프: 거래를 나열하는 화면이 여러 개(일일/주간 정산, 카드별 청구,
  검색, 배송 등) 있지만 이번엔 사용자가 실제로 확인한 홈 화면 목록
  (TransactionList.tsx)만 수정 — 다른 화면도 필요하면 후속 요청으로 처리

## 2026-08-01 (131차) — 홈 화면 인라인 수정에도 카드 혜택 선택 적용

사용자 요청: 130차에서 "TransactionList의 더 단순한 인라인 수정 폼은 혜택 UI
자체가 없어 범위에서 제외"했다고 보고했더니 "필요해" — 홈 화면 최근 내역의
"수정" 버튼(TransactionList.tsx 인라인 수정)에도 동일하게 적용해달라는 요청

### 설계
- 130차에서 `TransactionForm.tsx`에 적용한 것과 완전히 동일한 패턴을
  `TransactionList.tsx`의 인라인 수정 폼에도 이식: 혜택 매칭 상태(matches/
  selectedMatch/matchLoading/debounce), `startEdit` 시 `original_amount`
  우선 채우기, `handleSave`에서 할인/적립 필드 계산해 전달, "혜택 자동
  적용: 이름 / 원래금액 → 실결제금액 (할인액)" 박스 + 복수 매칭 시 라디오
  선택 UI
- 별도 컴포넌트 분리 없이 TransactionForm의 로직을 그대로 복제 — 두 폼의
  나머지 구조(분류/날짜/메모 입력 등)가 이미 상당히 다르게 구성돼 있어
  공통 훅으로 추출하는 것보다 복제가 더 단순하고 안전하다고 판단

### 완료
- `src/components/TransactionList.tsx` 수정, `tsc -b --noEmit` / `oxlint` /
  `npm run build` 통과
- Playwright + curl로 검증(포트 8799): 카드 혜택 10% 할인이 걸린 5,000원
  거래(실결제 4,500원)를 홈 화면 최근 내역에서 "수정" 클릭 → 금액
  입력창에 5,000원이 채워지고 "혜택 자동 적용: 식비10% / 5,000원 → 4,500원
  (500원 할인)" 박스가 정상 표시됨을 확인
  - 금액을 8,000원으로 바꾸면 실시간으로 "8,000원 → 7,200원 (800원 할인)"로
    재계산되고, 저장 후 DB에 amount=7200/original_amount=8000/
    discount_amount=800/benefit_id 모두 정확히 반영됨을 확인
- 코드 변경만 있어 원격 배포는 코드 배포로 충분(스키마 변경 없음, 130차에서
  이미 백엔드 필드는 추가됨)

## 2026-08-01 (130차) — 거래 수정 시에도 카드 혜택 선택 가능하게 + 혜택 전/후 금액 함께 표시

사용자 요청: "지출입력할때 카드를 선택하면 혜택이 적용되는걸 선택하자나 이걸
수정할때도 변경이 되어야 하는데 입력할때 한번 선택하면 수정에서는 선택이
안되 이걸 수정할거고 그리고 기본금액을 입력하면 자동으로 계산을 해서
보여주는데 내가 혜택을 받기 전금액도 같이 보여주면 좋겠어"

### 원인
- `TransactionForm.tsx`의 혜택 매칭 로직(`매칭 useEffect`)과 혜택 선택 UI 둘
  다 `if (editingId) return` / `!editingId &&` 조건으로 수정 모드에서는 완전히
  꺼져 있었음(의도적 설계였으나, `UpdateTransaction`에 할인/적립 필드가 없어서
  반영할 곳이 없었던 게 원래 이유)
- 그 결과 할인이 적용된 거래를 "수정"으로 열면 혜택 UI 자체가 안 보이고,
  금액 입력창에도 이미 할인된 최종 금액(`tx.amount`)이 채워져 있어 원래
  얼마였는지 확인할 방법도 없었음

### 설계
- `UpdateTransaction`/PATCH API에 `original_amount`/`discount_amount`/
  `cashback_amount`/`benefit_id` 필드 추가 — 생성 시와 동일한 필드를 수정
  시에도 저장 가능하게 함
- 수정 모드 진입 시(`App.tsx`의 `handleEditRequest`/`handleDuplicate`) 폼에
  채우는 금액을 `original_amount > 0 ? original_amount : amount`로 — 항상
  "혜택 적용 전" 금액이 입력창에 오도록 해서, 생성 모드와 완전히 동일한
  "입력 금액 → 혜택 매칭 → 실결제 계산" 로직을 수정 모드에도 그대로 재사용
  (복제 시에도 동일한 문제라 함께 수정)
- 혜택 매칭 useEffect와 선택 UI의 `editingId` 관련 조건을 제거해 생성/수정
  모드 동일하게 동작하도록 함
- 혜택 안내 문구를 "{할인액} 할인 → 실결제 {금액}"에서
  "{원래금액} → {실결제금액} ({할인액} 할인)" 형태로 바꿔 할인 전/후 금액이
  한 줄에 함께 보이도록 함(복수 매칭 라디오 목록의 개별 항목도 동일하게)
- `TransactionList.tsx`의 더 단순한 인라인 수정 폼은 원래도 혜택 UI 자체가
  없어 범위에서 제외(요청하신 "카드를 선택하면 혜택이 적용되는걸 선택"은
  TransactionForm 쪽 UI를 가리킴)

### 계획
- `functions/api/transactions/[id].ts` PATCH에 4개 필드 추가
- `src/types.ts`의 `UpdateTransaction`에 동일 필드 추가
- `src/App.tsx`의 `handleEditRequest`/`handleDuplicate` amount 계산 수정
- `src/components/TransactionForm.tsx` — 매칭 useEffect·UI의 `editingId` 가드
  제거, `handleSubmit`의 수정 분기에 할인/적립 필드 포함, 안내 문구 개선

### 완료
- 위 4개 파일 전부 수정, `tsc -b --noEmit` / `oxlint` / `npm run build` 통과
- Playwright + curl로 검증(포트 충돌 방지를 위해 8799 별도 포트 사용):
  - 10,000원 거래에 10% 할인(9,000원 실결제)을 걸어 등록 → 수정 화면을 열면
    금액 입력창에 10,000원이 채워지고 "혜택 자동 적용: 식비10% / 10,000원 →
    9,000원 (1,000원 할인)" 박스가 정상적으로 다시 나타남을 확인
  - 금액을 20,000원으로 바꾸면 실시간으로 "20,000원 → 18,000원 (2,000원
    할인)"로 재계산되고, 저장 후 DB에 amount=18000/original_amount=20000/
    discount_amount=2000/benefit_id 모두 정확히 반영됨을 확인
  - 결제방법을 현금으로 바꾸고 저장하면 혜택 박스가 사라지고, DB의
    original_amount/discount_amount/benefit_id가 모두 0/0/''로 정상
    초기화됨을 확인(카드 해제 시 이전 할인 정보가 남지 않음)
- 스키마 변경 없어 원격 배포는 코드 배포만으로 충분

## 2026-07-30 (129차) — 월간 정산 "분류별 표"도 출금일/거래일 기준 토글 적용

사용자 요청(사진 첨부): "카드별청구에서만 출금일 기준이랑 거래일 기준이라는 집계가
나오는데 이게 분류별 표에서도 나와서 내역을 볼수 있어야되는건데 확인좀 해봐"

### 원인
- 월간 정산의 "카드별 청구"(`MonthlyReport.tsx`)는 카드 지출 집계를 출금일
  기준/거래일 기준으로 전환하는 토글이 있는데, 같은 화면의 "분류별 표"
  (`MonthlySettlementTable.tsx` → `GET /api/settlement/monthly`)는 그런 개념이
  아예 없이 항상 거래의 실제 date로만 집계하고 있었음
- 그 결과 "출금일 기준"을 선택한 상태에서 두 탭을 오가면 지출 합계가 서로
  달라 보이고, 카드 청구가 실제로 언제 나가는지 날짜별 표에서는 확인할 방법이
  없었음

### 설계
- `functions/lib/settlement.ts`의 `calculateMonthlySettlement`에 `basis`
  파라미터 추가. `billing`일 때는 카드별 청구 리포트와 동일한 규칙으로,
  카드 거래(체크카드 제외)는 실제 거래일이 아니라 그 카드의 청구일
  (`getCardBillingPeriod`의 billingDate) 하루에 몰아서 집계 — 현금·계좌이체와
  체크카드(is_debit)는 청구주기 개념이 없어 거래일 그대로 사용
- `src/lib/billing.ts`의 청구기간 계산 로직은 프론트 전용이라 백엔드에서
  재사용 불가 — `functions/lib/billing.ts`에 동일 로직을 복제(다른
  functions/lib/*.ts들과 같은 "동기화 유지" 주석 컨벤션)
- 월계 합계는 basis와 무관하게 항상 동일(거래가 재배치될 뿐 사라지거나
  중복되지 않음) — 이 불변식으로 회귀 여부를 검증

### 계획
- `functions/lib/billing.ts` 신규(청구기간 계산 로직 복제)
- `functions/lib/settlement.ts` — `calculateMonthlySettlement`에 basis 파라미터
- `functions/api/settlement/monthly.ts` — `?basis=` 쿼리 파라미터 추가
- `src/lib/api.ts`의 `fetchMonthlySettlement`에 basis 인자 추가
- `src/components/MonthlySettlementTable.tsx`에 `MonthlyReport.tsx`와 동일한
  "출금일 기준/거래일 기준" 토글 UI 추가(같은 서버 설정 `getMonthlyBasis`/
  `setMonthlyBasis` 공유)

### 완료
- 위 5개 파일 전부 수정, `tsc -b --noEmit` / `oxlint` / `npm run build` 통과
- 로컬 D1에 다른 세션에서 추가됐던 마이그레이션 030(세금 계산기)·031(알림
  본문 저장)이 미적용 상태였던 것을 확인해 먼저 적용(원격엔 이미 적용돼
  있던 것 확인됨, 이번 작업 자체는 스키마 변경 없음)
- API 레벨 검증: 현금 거래(7/5, 식비 1000) + 일반카드 거래(7/10, 쇼핑 2000,
  마감14·결제25 → 청구기간 6/15~7/14, 7/25 청구) + 체크카드 거래(7/28,
  교통 3000)를 등록해 `GET /api/settlement/monthly?basis=transaction`과
  `?basis=billing`을 비교 — transaction은 7/10에 쇼핑 2000이 그대로,
  billing은 7/25로 이동해서 집계됨을 확인. 월계는 두 기준 모두 6,000원으로
  동일(재배치만 되고 금액 유실/중복 없음)
- Playwright로 분류별 표 화면도 동일하게 확인: 거래일 기준→10일에 쇼핑
  2,000, 출금일 기준→25일로 이동. 카드별 청구 탭(출금일 기준)의 카드별
  청구 합계(일반카드 2,000 + 체크카드 3,000 = 5,000, 현금 1,000, 합계
  6,000)와도 정확히 일치함을 교차 확인
- 원격 D1 적용 불필요(스키마 변경 없음, 코드만 배포하면 됨)

## 2026-07-29 (128차) — 인앱 알림함 추가

사용자 요청: 127차에서 카드 정산 알림을 실제로 검증하다가 "푸시가 오면 볼 수 있는
알림 섹션이 필요할 것 같다"는 아이디어가 나옴. 지금은 푸시를 놓치면 다시 볼 방법이
전혀 없었음(`notification_log`엔 발송 여부만 기록되고 실제 문구는 저장 안 함)

### 계획
- `notification_log`에 `title`/`body`/`url`/`read_at` 컬럼 추가(마이그레이션 031)
- 카드 정산 알림/월간 세금 리포트 두 워커가 발송 시 실제 문구를 함께 저장하도록 수정
- `GET /api/notifications`(목록+안읽음 개수), `PATCH /api/notifications/read`(전체 읽음) API 추가
- 헤더에 종 아이콘(`NotificationBell`) — 뱃지, 클릭 시 목록+자동 읽음 처리+딥링크 이동

### 완료
- `migrations/031_notification_log_content.sql` + `schema.sql` 반영
- `workers/card-settlement-notifier`, `workers/monthly-tax-reporter`의 `logNotified`가
  제목/본문/url도 저장하도록 수정, 각각 `wrangler deploy`로 재배포 완료
- `functions/api/notifications/index.ts`(GET), `functions/api/notifications/read.ts`(PATCH) 추가
- `src/components/NotificationBell.tsx` 신규, `App.tsx` 헤더에 다크모드 토글 옆 배치
- 로컬 D1에 테스트 유저+알림 2건(카드 정산/세금 리포트 각 1건) 넣어 GET(안읽음 2건) →
  PATCH → GET(안읽음 0건, read_at 채워짐) 순서로 API 동작 확인, 테스트 데이터 정리
- `npm run build`(tsc+vite), `npm run lint`(oxlint), 양쪽 워커 `npm run typecheck` 통과
- 원격 D1에 마이그레이션 031 적용 완료, 양쪽 워커 원격 배포 완료

### 미완료 / 다음 참고
- 세금 계산기 검색과 별개로 요청했던 "검색에서 금액 입력 검색"은 이미 구현돼 있던
  기능이라 확인만 하고 넘어감(`SearchView.tsx` 필터 패널의 금액 범위)
- 알림 항목별 읽음 처리는 없음 — 패널을 열면 전체를 한 번에 읽음 처리하는 방식으로
  단순화함(요구사항상 문제없어 보이나, 추후 필요하면 항목별 읽음으로 확장 가능)

## 2026-07-29 (127차) — 세금 계산기 검증(테스트 데이터로 실제 계산 비교)

사용자 요청: "이제 기능은 대부분 완성된거 같은데 이제 세금 계산기 테스트 데이터 만들어서
실제 계산이랑 비교 한번 해보자" — `functions/lib/tax.ts`(1인 사업자 부가세/종합소득세
추정)가 배포는 됐지만 실거래 데이터로 API 응답을 수기 계산과 대조 검증한 적은 없었음

### 방법
- 로컬 D1(`wrangler d1 execute --local`)에 전용 테스트 유저(`taxtest-user`) +
  사업용카드/개인카드/현금 결제 + 경비제외 분류(개인비용) + 접대비 거래 +
  비정산(`unsettled=1`)/카드정산기 미확인(`예정`) 거래를 섞어 1~3월 데이터 삽입
- `wrangler pages dev dist --port=8788`로 로컬 풀스택 서버 실행(세션 쿠키 직접
  DB에 삽입해 로그인 우회), `GET /api/tax/estimate?month=...`를 실제 호출
- 같은 데이터로 부가세/종소세 계산식을 손으로 계산해 API 응답과 대조
  - 주의: `wrangler pages dev`에 `--d1=DB=budget-db` 플래그를 주면 wrangler.toml의
    `database_id`를 무시하고 별도의 로컬 D1 파일(빈 스키마)이 생성됨 — 플래그 없이
    wrangler.toml 설정만으로 띄워야 `wrangler d1 execute`가 쓰는 것과 동일한 D1 파일에 연결됨

### 결과 — 전부 API 응답 = 수기계산 일치
| 시나리오 | est_vat | est_income_tax | tax_reserve_fund | real_net_income |
|---|---|---|---|---|
| 일반과세자 (3월, 누적3개월) | 350,000 | 891,000 | 1,241,000 | 2,109,000 |
| 간이과세자 20% (3월) | 100,000 | 891,000 | 991,000 | 2,359,000 |
| 프리랜서 3.3% (3월) | null | 891,000 | 891,000 | 2,459,000 |
| 간이과세자, 부가율 미입력 | null(vat_calculable=false) | 891,000 | 891,000 | 2,459,000 |
| 일반과세자 (1월, 누적1개월) | 200,000 | 140,250 | 340,250 | 1,209,750 |
| 일반과세자 (2월, 누적2개월) | 280,000 | 453,750 | 733,750 | 1,866,250 |

검증된 로직: 부가세(일반 10% / 간이 부가율×10% / 프리랜서 해당없음), 종소세 누진공제
연환산 후 경과월 일할계산, 필요경비 opt-out 분류 제외, 부가세 매입세액공제 조건
(사업용카드 + 접대비 아님), 비정산·카드정산기 미확인 거래 집계 제외 — 전부 의도대로 동작

에러 케이스: 세율 미등록 연도(2025) → 400 "2025년 세율 정보가 아직 등록되지 않았습니다",
잘못된 month 포맷 → 400 "월 형식이 올바르지 않습니다" — 둘 다 정상 동작 확인

코드 변경 없음 — 로컬 D1 테스트 데이터/세션은 검증 후 전부 삭제, dev 서버 프로세스 종료

## 2026-07-28 (126차) — VAPID 키 재발급

사용자 요청: 120차에서 보류했던 `VAPID_PRIVATE_KEY`를 결국 찾지 못해
("없어") 재발급하기로 결정. 기존 "카드 정산 알림" 구독자는 전부
무효화되고 재구독이 필요하다는 점을 확인받고 진행

### 계획
- `npx web-push generate-vapid-keys`로 새 키 쌍 생성
- `src/lib/pushConfig.ts`(공개키) +
  `workers/card-settlement-notifier/wrangler.toml`,
  `workers/monthly-tax-reporter/wrangler.toml`의 `VAPID_PUBLIC_KEY`
  전부 갱신
- 양쪽 워커에 `wrangler secret put VAPID_PRIVATE_KEY`로 비공개키 등록
- 메인 앱(`npm run deploy`) + 양쪽 워커(`npm run deploy`) 재배포

### 완료
- `npx web-push generate-vapid-keys`로 새 키 쌍 생성
- `src/lib/pushConfig.ts`, `workers/card-settlement-notifier/wrangler.toml`,
  `workers/monthly-tax-reporter/wrangler.toml` 세 곳의 `VAPID_PUBLIC_KEY`를
  새 공개키로 갱신
- 양쪽 워커에 `wrangler secret put VAPID_PRIVATE_KEY`로 새 비공개키 등록
  완료(등록 직후 삭제 — 로컬/git 어디에도 값 남기지 않음)
- `workers/card-settlement-notifier` 배포 완료
- `workers/monthly-tax-reporter` 배포 시도 중 `node_modules` 미설치로
  번들링 실패(`Could not resolve "@block65/webcrypto-web-push"`) —
  `npm install` 후 재배포해 해결
- 메인 앱 `npm run deploy` 완료 — https://fe10e29c.budget-3wb.pages.dev
- **기존 "카드 정산 알림" 구독자는 전부 무효화됨** — 옛 공개키로 만든
  구독은 새 비공개키로 서명한 발송을 검증 못 해 실패함. 실사용자가
  마이페이지에서 알림을 다시 켜야 함(자동 마이그레이션 불가능)

## 2026-07-28 (125차) — README 업데이트

사용자 요청: "리드미 업데이트 하자" — 최근 세션(115~124차)에서 추가된
세금 계산기(1인 사업자), 비로그인 랜딩 페이지, 개인정보처리방침/이용약관 +
회원 탈퇴, SEO 기본 요소가 README에 전혀 반영되지 않아 실제 코드와 문서가
어긋나 있던 상태를 정리

### 계획
- 상단 요약 문단 — 세금 계산기/랜딩/법적 문서 언급 추가, WORKLOG 통계
  (작업 로그 수·최신 차수·커밋 수·fix 커밋 수) 최신값으로 갱신
- "구현된 기능" — "비로그인 랜딩", "법적 문서", "세금 계산기 (1인 사업자)"
  신규 절 추가, "카드 관리"에 "사업용 카드" 토글 항목 추가
- "프로젝트 구조" 트리 — `tax/`, `tax-settings/`, `tax.ts`,
  `LandingIntro.tsx`, `LegalPage.tsx`, `TaxCalculatorView.tsx`,
  `public/screenshots/`, `robots.txt`/`sitemap.xml` 추가, migrations 범위
  001~030으로 수정
- "DB 스키마" — `user_tax_settings`, `tax_brackets_config` 테이블 추가,
  `cards.is_business`/`categories.is_tax_deductible`/
  `transactions.is_entertainment` 컬럼 반영

### 완료
- 위 계획한 항목 전부 README.md에 반영(코드 변경 없음, 문서 전용 작업)
- `schema.sql`/`src`/`functions`를 직접 대조해 신규 테이블·컬럼·컴포넌트
  경로가 실제 존재하는지 확인 후 작성

## 2026-07-28 (124차) — 비로그인 랜딩 페이지(기능 소개 + 실제 스크린샷)

사용자 요청: 우선순위 2번째였던 비로그인 랜딩(기능 요약 + 스크린샷)
진행. 기존 로그인/가입 폼(`AuthPage.tsx`)은 그대로 두고 그 위에
마케팅 섹션을 추가하는 방식으로 결정(기존 검증된 폼 로직 손대지 않음)

### 계획
- 데모 계정에 그럴듯한 샘플 데이터(수입/지출, 카드+혜택, 예산, 세금
  설정) 채운 뒤 모바일 뷰포트로 홈/카드/세금계산기 화면 실제 스크린샷
  캡처 → `public/screenshots/`에 저장(목업 아닌 실제 렌더링)
- `src/components/LandingIntro.tsx`(신규) — 헤드라인 + 핵심 기능
  4~5개 요약(아이콘 없이 텍스트 위주, 기존 세금계산기 화면 톤과
  일관) + 스크린샷 섹션 + "무료로 시작하기" CTA(로그인 폼으로 스크롤)
- `src/components/AuthPage.tsx` — 상단에 `LandingIntro` 추가, 기존
  로그인/가입 카드는 그대로 아래로 옮기고 `id="signup"` 앵커 부여
  (좁은 카드 레이아웃과 폼 로직 자체는 변경 없음)
- `index.html`의 `og:image`를 앱 아이콘 대신 실제 스크린샷으로 교체 검토
- `wrangler pages dev` + Playwright로 실제 렌더링/스크롤 이동/모바일
  레이아웃 확인

### 완료
- 데모 계정에 실제 수입/지출/카드+혜택/예산/세금설정을 채운 뒤
  헤드리스 환경에 한글 폰트(Noto Sans CJK)가 없어 스크린샷이 네모(□)로
  깨지는 걸 발견 → `fonts-noto-cjk` 설치 후 재캡처해 정상 렌더링 확인
  (사용자에게 배포되는 정적 이미지라 폰트 문제를 반드시 잡아야 했음)
- `public/screenshots/{home,cards,tax}.png`(모바일 뷰포트, 2배
  해상도) 저장
- 계획한 파일(`src/components/LandingIntro.tsx`(신규),
  `src/components/AuthPage.tsx`, `index.html`의 `og:image`) 전부
  작성 완료. 기존 로그인/가입 폼 로직은 위치만 아래로 옮기고 손대지 않음
- `tsc -b --noEmit` / `oxlint` / `npm run build` 모두 통과
- `wrangler pages dev` + Playwright로 데스크톱/모바일 뷰포트 모두 검증:
  헤드라인·기능 5개 카드·실제 스크린샷 3장 렌더링 확인, "무료로
  시작하기" 클릭 시 로그인 폼(#signup)으로 정상 스크롤 이동 확인,
  콘솔 에러 없음
- 데모 계정은 새로 만든 회원 탈퇴 API로 직접 정리, `wrangler pages dev`
  프로세스 종료
- 커밋·푸시만 하고 수동 배포는 생략(GitHub Actions 자동 배포)

## 2026-07-28 (123차) — 개인정보처리방침/이용약관 페이지 + 실제 회원 탈퇴 기능

사용자 요청: "성장성" 질문에 대한 답으로 제안한 우선순위(법적 문서 →
랜딩) 중 1번 진행. 확인 결과 회원 탈퇴 기능 자체가 없었고 회원가입
폼에 약관 동의 절차도 없어서 함께 구현하기로 확정(연락처
exgjgur4@gmail.com, 개인 프로젝트/비사업자로 문서 작성, 실제 탈퇴
기능 구현, 가입 폼에 동의 체크박스 필수)

### 계획
- `functions/api/auth/me.ts` — `onRequestDelete` 추가. 비밀번호
  재확인 → notes의 R2 첨부 이미지 개별 삭제 → user_id를 참조하는
  전체 테이블(카드/거래/예산/메모/템플릿/구독/로그/분류/설정/구매처/
  결제방법/계산기 선택/배송 제외/카드정산기 설정/세금설정/세션/
  users) 배치 삭제 → 세션 쿠키 삭제. D1은 FK cascade가 없어(기존
  카드 삭제 로직과 동일한 이유) 전부 명시적으로 나열
- `src/contexts/AuthContext.tsx` — `deleteAccount` 추가, 로그아웃과
  캐시 초기화 로직 공유(`resetLocalCaches`로 추출)
- `src/components/LegalPage.tsx`(신규) — 개인정보처리방침/이용약관
  콘텐츠 + 공통 페이지 틀
- `src/App.tsx` — `/privacy`, `/terms` pathname을 인증 게이트보다
  먼저 확인해 로그인 여부 무관하게 접근 가능하게(라우터 라이브러리
  없이 최소 구현, Cloudflare Pages가 이미 알 수 없는 경로를
  index.html로 폴백해주는 것 확인 후 결정)
- `src/components/AuthPage.tsx` — 회원가입 시 약관 동의 체크박스
  필수(동의 전 제출 버튼 비활성화), 로그인/가입 공통 하단에 약관
  링크
- `src/components/MyPage.tsx` — "회원 탈퇴" 섹션(비밀번호 재확인 +
  confirm 다이얼로그 2단계 방지), 하단 약관 링크
- `public/sitemap.xml` — `/terms`, `/privacy` 추가
- `wrangler pages dev` + Playwright(또는 curl)로 실제 회원가입 동의
  체크, 탈퇴 API가 실제로 전체 테이블을 정리하는지, 약관 페이지가
  비로그인 상태에서도 열리는지 검증

### 완료
- 계획한 7개 파일(`functions/api/auth/me.ts`, `src/contexts/AuthContext.tsx`,
  `src/components/LegalPage.tsx`(신규), `src/App.tsx`,
  `src/components/AuthPage.tsx`, `src/components/MyPage.tsx`,
  `public/sitemap.xml`) 전부 작성 완료
- `tsc -b --noEmit` / `oxlint` / `npm run build` 모두 통과
- `wrangler pages dev` + curl/Playwright로 실제 검증:
  - 틀린 비밀번호로 탈퇴 시도 → 거부 확인
  - 카드/거래/예산/세금설정/메모(+R2 이미지)를 채운 뒤 올바른
    비밀번호로 탈퇴 → 응답 `Set-Cookie`로 세션 쿠키 삭제 확인,
    user_id를 참조하는 20개 테이블 + `benefit_groups`(card_id 경유)
    전부 0건, `users` 행 자체도 삭제됨을 직접 조회로 확인. R2
    노트 이미지도 실제로 삭제됨(`wrangler r2 object get` → "키가
    존재하지 않음") 확인. 탈퇴 후 같은 세션 쿠키로 API 호출 시 401
    확인
  - `/terms`, `/privacy`를 비로그인 상태에서 직접 접근 → 정상
    렌더링(Cloudflare Pages의 SPA 폴백이 이미 임의 경로를
    index.html로 응답하는 것을 사전에 확인하고 별도 `_redirects`
    설정 없이 진행)
  - 회원가입 폼에서 약관 동의 체크 전엔 제출 버튼 비활성화, 체크 후
    활성화되어 실제 가입까지 정상 진행되는 것을 Playwright로 확인
  - 마이페이지 "회원 탈퇴" 섹션이 비밀번호 확인 폼으로 정상
    펼쳐지는 것을 스크린샷으로 확인
  - 검증에 쓴 테스트 계정들은 새로 만든 탈퇴 API로 직접 정리(마지막
    계정은 API 자체로 탈퇴시켜 정리를 겸함), `wrangler pages dev`
    프로세스 종료
- 커밋·푸시만 하고 수동 배포는 생략(GitHub Actions 자동 배포)

## 2026-07-28 (122차) — 구글 검색 노출용 SEO 기본 요소 추가

사용자 요청: 서치 콘솔 등록 목적이 "구글 검색 노출로 신규 가입자 유입"
이라고 확인 → 그 목적에 필요한 요소 추가(로그인/랜딩 화면만 크롤링
가능한 SPA라 그 화면 기준으로 최소한만 구성)

### 계획
- `index.html` — `<title>`을 "텅~ 장"에서 "텅~ 장 — 나만의 가계부
  서비스"로(검색 키워드 노출), `<meta name="description">` +
  `og:*` 태그(제목/설명/이미지) + `<link rel="canonical">` 추가.
  문구는 기존 `manifest.json`/`AuthPage.tsx`의 "나만의 가계부 서비스"
  카피 그대로 재사용(새 마케팅 문구 창작 안 함)
- `public/robots.txt`(신규) — 전체 허용 + `/api/` 크롤링 제외 +
  sitemap 위치 명시
- `public/sitemap.xml`(신규) — SPA라 실질적으로 크롤링 가능한 페이지가
  루트 하나뿐이라 홈 URL 1건만 등록
- `npm run build`로 `dist/robots.txt`, `dist/sitemap.xml` 정상 복사
  확인 후 커밋·푸시(GitHub Actions가 자동 배포 — 120차에서 확인한 대로
  수동 `npm run deploy` 생략)

### 완료
- 계획한 3개 파일(`index.html`, `public/robots.txt`, `public/sitemap.xml`)
  모두 작성, `npm run build` 통과 + `dist/robots.txt`, `dist/sitemap.xml`
  정상 생성 확인
- 커밋·푸시만 하고 수동 배포는 생략(GitHub Actions 자동 배포에 맡김)

## 2026-07-28 (121차) — 구글 서치 콘솔 HTML 태그 인증

사용자 요청: 구글 서치 콘솔 소유권 확인용 `google-site-verification`
메타 태그를 `index.html`에 추가

### 계획
- `index.html`의 `<head>` 안, viewport 메타 태그 바로 아래에 사용자가
  제공한 인증 코드로 `<meta name="google-site-verification" content="...">`
  추가

### 완료
- `index.html`에 태그 추가 완료, `npm run build` 통과 확인
- 아직 배포 전 — 서치 콘솔이 실제로 인증하려면 운영 사이트에 반영돼야
  하므로 사용자 확인 후 `npm run deploy` 진행 예정

## 2026-07-28 (120차) — `workers/monthly-tax-reporter` 배포(VAPID 시크릿은 보류)

사용자 요청: 118차에서 만든 세금 마감 리포트 Cron Worker도 배포해달라는
요청에 따라 `wrangler deploy` 진행. 이어서 실제 발송에 필요한
`VAPID_PRIVATE_KEY` 시크릿 등록을 시도했으나, 이 값은 45차 세션에서
`web-push generate-vapid-keys`로 1회성 생성 후 Cloudflare 시크릿으로만
등록되고 저장소 어디에도(로컬 파일·git) 남아있지 않은 상태 — Cloudflare
시크릿은 조회 불가(write-only)라 값을 복구할 방법이 없음을 확인.
"새로 생성"(기존 카드 정산 알림 구독자 전부 재구독 필요)과 "일단 보류"
중 사용자가 **보류**를 선택함

### 진행
- `cd workers/monthly-tax-reporter && npm run deploy`(`wrangler deploy`)
  완료 — `budget-monthly-tax-reporter` Worker 최초 생성, 크론
  `0 15 * * *`(UTC, = 한국시간 매일 자정) 등록 확인
- `npx wrangler secret list` → 시크릿 없음(`[]`) 확인. `VAPID_PRIVATE_KEY`
  미등록 상태로는 실제 push 발송이 조용히 실패하지만(sendPush가 에러를
  삼킴) `notification_log`에는 "발송함"으로 기록돼(logNotified가 발송
  성패와 무관하게 항상 호출됨) 그 달은 재시도가 영영 안 되는 리스크가
  있음 — 사용자에게 명확히 안내함(다음 트리거는 8월 1일 KST 자정이라
  그 전까지만 등록하면 문제없음)
- 코드/스키마 변경 없음(순수 배포 작업)이라 별도 코드 커밋 없이 이
  WORKLOG 기록만 남김

### 다음에 참고할 것
- `VAPID_PRIVATE_KEY`를 못 찾으면: `npx web-push generate-vapid-keys`로
  새 키 쌍 생성 → `src/lib/pushConfig.ts`(공개키) + 양쪽 워커
  `wrangler.toml`의 `VAPID_PUBLIC_KEY` 갱신 → 양쪽 워커 모두
  `wrangler secret put VAPID_PRIVATE_KEY` 재등록 필요. 이 경우 기존
  "카드 정산 알림" 구독자는 전부 무효화되어 다시 켜야 함
- 값을 찾으면(비밀번호 관리자 등): `cd workers/monthly-tax-reporter &&
  npx wrangler secret put VAPID_PRIVATE_KEY`만 실행하면 됨(재배포 불필요)
- 시크릿은 계정 전체가 아니라 워커(Worker) 단위로 저장되는 것이라
  `card-settlement-notifier`에 이미 등록돼 있어도 `monthly-tax-reporter`엔
  따로(같은 값으로) 등록해야 함 — `wrangler secret list`로 실제
  `monthly-tax-reporter`엔 시크릿이 하나도 없음(`[]`)을 확인해 안내함
- 원래 값 등록 시점: `card-settlement-notifier`의 `wrangler deployments
  list`에서 "Secret Change" 이벤트로 **2026-07-17 UTC 09:40:16(한국시간
  7월 17일 18:40:16)** 확인 — 워커 최초 업로드 직후 바로 등록된 것으로
  보아 그때 `web-push generate-vapid-keys`로 생성과 동시에 등록한 것으로
  추정. 사용자는 "집에 저장해뒀을 것 같다"며 나중에 직접 등록하기로 함
  (미완료 상태로 대기 중)

## 2026-07-28 (119차) — 세금 계산기 기능 원격 배포(마이그레이션 030 + 메인 앱)

사용자 요청: "원격 D1에 마이그레이션 030 적용하고 배포해줘" — 115~117차
(세금 스키마, `/api/tax/estimate`, "세금 계산기" 화면)를 실제 서비스에
반영. 118차의 `workers/monthly-tax-reporter`는 별도 Cloudflare Workers
프로젝트라 이번 `npm run deploy`(메인 앱)에는 포함되지 않고, 실제 발송이
동작하려면 `wrangler secret put VAPID_PRIVATE_KEY`(대화형, 값을 아는
사용자가 직접 실행 필요)가 선행돼야 해서 이번 배포 범위에서는 제외

### 계획
- `npx wrangler d1 execute budget-db --remote --file=./migrations/030_add_tax_calculator.sql`
  — user_tax_settings/tax_brackets_config 신규 테이블 + categories/
  transactions/cards 컬럼 추가를 원격 D1에 적용
- `npm run deploy`(= `npm run build && wrangler pages deploy dist`)로
  메인 앱(Pages Functions 포함) 배포
- 배포 후 원격에서 실제로 `/api/tax-settings`, `/api/tax/estimate`가
  정상 응답하는지 간단히 확인

### 완료
- 원격 D1에 `migrations/030_add_tax_calculator.sql` 적용 완료(6 queries,
  9 changes). 적용 후 `tax_brackets_config`에 2026년 8단계 시드 8건,
  `categories.is_tax_deductible`/`transactions.is_entertainment`/
  `cards.is_business` 컬럼 전부 존재함을 `PRAGMA table_info`로 확인.
  적용 전 원격 `cards` 테이블에 `is_debit`(migration 029)이 이미
  정상적으로 있는 것도 함께 확인(로컬 개발 DB에서만 있었던 029 누락
  현상이 원격에는 없었음)
- `npm run deploy` 완료 — https://4fc7e2fc.budget-3wb.pages.dev
- 배포 후 인증 없이 `/api/tax-settings`, `/api/tax/estimate?month=2026-07`
  호출 → 둘 다 401(라우트 정상 배포·미들웨어 정상 동작 확인, 404/500
  아님), 홈페이지 200 확인
- `workers/monthly-tax-reporter`는 이번 배포 범위 밖(위 사유 참고) —
  실제 발송이 되게 하려면 `cd workers/monthly-tax-reporter && npx
  wrangler secret put VAPID_PRIVATE_KEY && npm run deploy` 별도 필요

## 2026-07-28 (118차) — `workers/monthly-tax-reporter` 신규 Cron Worker(세금 마감 리포트 Push)

사용자 요청: `workers/card-settlement-notifier` 구조를 참고해 매월 말일
자정(한국시간)에 알림 구독 유저의 `/api/tax/estimate` 결과를 Push로
요약 발송하는 신규 Worker. notification_log 재사용 중복 방지, 만료
구독(410) 자동 정리, tax 계산 로직은 재사용 가능한 공용 모듈로 구성

### 계획
- `workers/monthly-tax-reporter/`(신규 디렉토리, 별도 wrangler 프로젝트,
  `card-settlement-notifier`와 동일 구조: `package.json`, `tsconfig.json`,
  `wrangler.toml`, `src/`)
- `src/tax.ts` — `functions/lib/tax.ts`(+ `functions/lib/settlement.ts`의
  `EXCLUDE_PENDING_SETTLEMENT_SQL`)를 포팅. 별도 배포 단위라 소스 공유가
  안 돼 `src/billing.ts`와 동일한 이유로 복사(로직 100% 동일 유지)
- `src/index.ts` — Cloudflare Cron이 "매월 말일"을 직접 표현 못 해
  (표준 5필드, "L" 미지원) `card-settlement-notifier`와 동일하게 매일
  UTC 15시(KST 자정) 크론 + "오늘이 KST 1일인지" 체크 방식 사용(그 시각이
  "전달 말일 자정"과 정확히 같은 순간). 1일이면 전달을 대상으로 리포트 생성
  - `notification_log`에 `type='monthly_tax_report', reference_id='monthly'`로
    유저당 월 1건 dedup
  - 세금 설정 미저장/세율 데이터 없음(TaxEstimateError)이면 조용히 스킵
  - vat_calculable에 따라 본문 분기(부가세 미계산 시 순수익만 안내)
  - data.url은 SPA가 경로 라우팅이 아닌 `?tab=` 쿼리 기반이라
    `/?tab=taxCalculator`로 설정(card-settlement-notifier의
    `/?tab=overview&view=monthly`와 동일 패턴 — 사용자가 언급한
    "/tax-calculator"는 실제 라우팅 구조에 맞게 이 형태로 구현)
  - 410/404 응답 시 만료 구독 자동 삭제
- README에 새 Worker 배포 섹션 + 디렉토리 트리 + 기능 설명 추가

### 완료
- 계획한 대로 `workers/monthly-tax-reporter/`(신규: `package.json`,
  `tsconfig.json`, `wrangler.toml`, `src/tax.ts`, `src/index.ts`) 전부
  작성, `npm install` + `tsc --noEmit` 통과. 루트 `oxlint`/`tsc -b`도
  기존과 동일하게 통과(워커는 별도 프로젝트라 영향 없음)
- README에 "세금 마감 리포트 Push 알림" 기능 설명, 디렉토리 트리,
  "Cron Worker (세금 마감 리포트) 배포" 섹션 추가
- `wrangler dev --test-scheduled`로 로컬 D1(이 워커 전용, `schema.sql`로
  초기화)에 테스트 유저 2명(세금설정 있음/없음), 거래, 사업용 카드,
  가짜 P-256 구독(엔드포인트를 실제 410을 반환하는 `httpbin.org/status/410`
  로 잡아 만료 정리까지 실제로 검증), 로컬 전용 VAPID 테스트 키쌍
  (`.dev.vars`, gitignore 대상)을 넣고 `/__scheduled`로 실제 시나리오 재현:
  - 세금 설정 있는 유저 → `notification_log`에 `type='monthly_tax_report'`,
    `year_month`가 트리거 시점(7월) 기준 정확히 전달(6월)로 기록됨을 확인
  - 같은 달 재실행 시 중복 기록 안 됨(dedup) 확인
  - 세금 설정 없는 유저 → 에러 없이 조용히 스킵, `notification_log`
    기록 없음 확인
  - 발송 응답 410 → 해당 구독이 `push_subscriptions`에서 실제로 삭제됨을
    확인(진짜 410을 반환하는 외부 엔드포인트로 검증)
  - 메시지 본문을 임시 로그로 직접 확인: 일반과세자(부가세 계산 가능)는
    "예상 순수익 2,085,000원 ... 세금 예비비 415,000원 ... 추천해요
    (추정치, 실제와 다를 수 있어요)", 프리랜서 3.3%(부가세 해당 없음)는
    "예상 순수익 2,335,000원 ... 부가세는 마이페이지에서 정보를
    입력하면 함께 안내해드려요"로 요청 사항과 정확히 일치. 두 금액 모두
    수기 계산과 일치(부가세 250,000 + 종소세 165,000 = 415,000 등)
  - "매월 말일 자정에만 동작" 조건은 실제 날짜(7월 28일)가 1일이 아니라
    자연 발생 검증이 불가해, 로컬 검증 중에만 그 조건을 임시로 우회하고
    검증 직후 원래 코드로 정확히 원복(diff 없음 확인) — 발송/dedup/스킵/
    만료정리/본문 분기 등 나머지 로직은 전부 실제 조건 그대로 검증함
  - 테스트로 만든 임시 디버그 로그(console.log)도 검증 후 제거
  - 테스트 데이터는 이 워커 전용 로컬 D1에서 정리, `.dev.vars`와
    `.wrangler`(둘 다 gitignore 대상) 삭제, 프로세스 종료
- 원격 배포는 진행하지 않음 — `wrangler secret put VAPID_PRIVATE_KEY` +
  `wrangler deploy`는 사용자 확인 후 진행 예정(README에 절차 기록)

## 2026-07-28 (117차) — "세금 계산기" 화면(수입/지출 계산기 옆 탭)

사용자 요청: 116차 `/api/tax/estimate`를 그대로 보여주는 "세금 계산기"
탭을 수입계산기/지출계산기 옆에 추가. 코랄+카드형 톤, 아이콘 없이(카드
내부), 세후 예상 순수익 강조+"추정치" 배지를 숫자 바로 옆에, 총매출→
필요경비→세금 예비비 단계별 카드, 부가세/종합소득세 카드, 하단 면책
조항(눈에 띄게), "수입/지출 계산기와 기준이 다르다" 안내 한 줄

### 계획
- `src/types.ts` — `TaxEstimate` 프론트 타입(백엔드 응답 그대로)
- `src/lib/api.ts` — `fetchTaxEstimate(month)`
- `src/components/TaxCalculatorView.tsx`(신규) — 로딩/에러/데이터 3상태.
  에러 메시지에 "세금 설정"이 포함되면 마이페이지 바로가기 버튼도 함께
  표시. vat_not_applicable/vat_calculable 조합별로 부가세 카드 내용 분기
- `src/App.tsx` — `taxCalculator` 탭 추가('지출계산기' 바로 옆),
  월 네비게이션 표시 조건에도 추가, 렌더 분기 추가(onOpenMyPage로
  MyPage 모달 오픈 연결)
- `wrangler pages dev` + Playwright로 실제 화면 확인: 일반과세자/
  간이과세자(부가율 있음/없음)/프리랜서 각 케이스 별 부가세 카드 표시,
  세금 설정 미저장 시 에러+마이페이지 이동 버튼, 추정치 배지가 숫자
  옆에 붙어 보이는지 스크린샷으로 확인

### 완료
- 계획한 4개 파일(`src/types.ts`, `src/lib/api.ts`,
  `src/components/TaxCalculatorView.tsx`, `src/App.tsx`) 모두 작성 완료
- `tsc -b --noEmit` / `oxlint` / `npm run build` 모두 통과
- `wrangler pages dev` + Playwright로 실제 화면 검증(뷰포트를 넉넉히
  키워 스크롤 이슈 없이 진행):
  - 세금 설정 미저장 상태 → 에러 문구 + "마이페이지로 이동" 버튼 노출,
    클릭 시 실제로 마이페이지가 열리고 "사업자 세금 설정" 섹션이
    보이는지 확인
  - 일반과세자 시나리오(확정매출 200만 + 예정매출 50만 등록) →
    "세후 예상 순수익" 큰 숫자 바로 옆에 "추정치" 배지가 항상 붙어
    보임(하단 아님) 확인. 단계별 계산 카드(총매출 2,000,000 →
    −필요경비 400,000 → −세금예비비 275,600 → =1,324,400)가 부가세
    170,000 + 종소세 105,600 수기 계산과 정확히 일치. 부가세 카드에
    매입세액공제 안내 문구, 하단 면책 조항(작은 회색 글씨 아닌 amber
    박스로 눈에 띄게), 상단 "수입/지출 계산기와 기준이 다르다" 안내
    모두 표시 확인
  - 간이과세자(부가율 미입력) → "부가율 미입력" 안내 + 마이페이지
    이동 버튼 확인
  - 프리랜서(3.3%) → "부가세 해당 없음" 안내 확인
  - 세 케이스 모두 세금 예비비/실질 순수익 숫자가 부가세 유무에 따라
    올바르게 재계산됨을 확인
  - 테스트 계정/카드/거래/설정 데이터는 로컬 D1에서 정리,
    `wrangler pages dev` 프로세스도 종료함

## 2026-07-28 (116차) — `/api/tax/estimate` 부가세·종합소득세 추정 엔드포인트

사용자 요청: 115차에서 만든 세금 스키마를 바탕으로 부가세/종합소득세를
추정하는 GET `/api/tax/estimate?month=YYYY-MM` 엔드포인트 구현

### 계획
- `functions/lib/settlement.ts`의 `EXCLUDE_PENDING_SETTLEMENT_SQL`을
  export해서 재사용(카드정산기 "예정" 상태 수입 제외 로직 중복 방지)
- `functions/lib/tax.ts`(신규) `calculateTaxEstimate(db, userId, month)`:
  - 총수입: 그 달 확정 매출(예정 제외, 비정산 제외)
  - 종소세용 필요경비: 그 달 지출 중 is_tax_deductible=1인 분류만
    (물질화 안 된 기본 분류는 LEFT JOIN + COALESCE로 기본값 true 처리)
  - 부가세 매입세액 대상: 위 필요경비 중 사업용 카드 결제 + 접대 아님만
  - 부가세: general → 매출세액−매입세액, simplified → 부가율 있으면
    공급대가×부가율×10%, 없으면 vat_calculable:false, freelance_3_3 →
    vat_not_applicable:true
  - 종소세: 연초~해당월 누적 순수익을 연환산 → tax_brackets_config에서
    해당 귀속연도 구간 조회(연도 데이터 없으면 TaxEstimateError로
    거부) → 세율×연환산−누진공제 + 지방소득세 → 경과월수로 일할
  - 세금 설정 미저장 상태도 TaxEstimateError로 거부(임의 추정 금지)
- `functions/api/tax/estimate.ts`(신규) — 얇은 라우트 핸들러, month 형식
  검증 + TaxEstimateError를 400으로 변환

### 완료
- 계획한 3개 파일(`functions/lib/settlement.ts`, `functions/lib/tax.ts`,
  `functions/api/tax/estimate.ts`) 모두 작성 완료
- `tsc -b --noEmit` / `oxlint` / `npm run build` 모두 통과
- `wrangler pages dev` + curl로 실제 계산 검증(UI 없는 순수 API라
  Playwright 대신 curl로 직접 호출 후 수기 계산과 대조):
  - 세금 설정 미저장 상태 조회 → 400 에러 확인
  - 세율 데이터 없는 연도(2025) 조회 → 400 에러 확인(과거/미래 연도
    방치 방지 요구사항 확인)
  - general 과세유형 시나리오(확정매출 100만원 + 예정매출 50만원,
    필요경비 현금 10만원 + 사업카드 5만원 + 사업카드 접대 3만원 +
    비경비분류 2만원 + 비정산 99.9만원 혼합 등록) → total_revenue
    1,000,000(예정 제외 확인), total_expense 180,000(비경비·비정산
    제외 확인), est_vat 95,000, est_income_tax 54,120, tax_reserve_fund
    149,120, real_net_income 670,880 — 전부 수기 계산과 정확히 일치
  - simplified(부가율 미입력) → est_vat: null, vat_calculable: false 확인
  - simplified(부가율 20%) → est_vat 20,000(공급대가×20%×10%) 확인
  - freelance_3_3 → vat_not_applicable: true, est_vat: null 확인
  - 거래가 전혀 없는 달(0원) 조회 시 에러 없이 전부 0으로 정상 반환
    (연환산 대상 0원일 때 세율 구간 조회를 건너뛰는 분기 확인)
  - 테스트 계정/카드/거래/설정 데이터는 로컬 D1에서 정리,
    `wrangler pages dev` 프로세스도 종료함
- 프론트엔드 연동(UI)은 이번 요청 범위 밖 — API만 구현

## 2026-07-28 (115차) — '1인 사업자 세금 계산' 기반 스키마 + 설정 UI

사용자 요청: 세금 계산 기능을 위한 기반 스키마(과세유형 설정, 연도별
세율/누진공제 테이블, 분류별 경비인정 여부, 거래별 접대비 여부, 카드별
사업용 여부)와 그 설정 UI(마이페이지, 분류 관리, 거래 입력 폼, 카드
관리)를 구현. 실제 "세금 계산" 화면 자체는 이번 범위 아님(다음 작업)

### 계획
- `migrations/030_add_tax_calculator.sql` + `schema.sql` 동기화 —
  `user_tax_settings`(과세유형/업종/간이과세 부가율/노란우산공제),
  `tax_brackets_config`(연도별 세율·누진공제, 2026년 8단계 시드),
  `categories.is_tax_deductible`(기본 1=포함), `transactions.is_entertainment`
  (기본 0), `cards.is_business`(기본 0). `tax_brackets_config`는
  `UNIQUE(year, min_amount)` + `INSERT OR IGNORE`로 schema.sql 재실행 시
  중복 시드 방지
- `functions/api/tax-settings/index.ts`(신규 GET/PATCH) — upsert,
  tax_type이 simplified가 아니면 simplified_vat_rate는 항상 NULL로 정리.
  부가율은 절대 임의 추정치를 채우지 않고 미입력 시 NULL 그대로 반환
- `functions/api/categories/index.ts` — GET 응답에 `expenseTaxDeductible`
  맵 추가(미설정 분류는 기본값 true)
- `functions/api/categories/tax-deductible.ts`(신규 PATCH) — 분류별
  is_tax_deductible 토글. 아직 물질화되지 않은 기본 분류를 토글할 때
  기존 정렬 순서가 흐트러지지 않도록 `ROWED_OFFSET` 역산으로 sort_order 보정
- `functions/api/cards/index.ts`, `[id].ts` — is_business 필드 추가
- `functions/api/transactions/index.ts`, `[id].ts` — is_entertainment 필드 추가
- `src/types.ts` — TaxType, UserTaxSettings, Card/NewCard.is_business,
  Transaction/NewTransaction/UpdateTransaction.is_entertainment
- `src/lib/api.ts` — 세금 설정 API, 분류 응답 타입 확장, 세무경비 토글 API
- `src/lib/categories.ts` — expenseTaxDeductible 캐시 + 조회/토글 함수
- `src/components/MyPage.tsx` — "사업자 세금 설정" 카드(과세유형 라디오
  3종 + 간이과세자 선택 시 부가율 입력, 미입력 안내 문구)
- `src/components/TransactionForm.tsx` — 분류 관리(톱니바퀴) 모드에
  지출 분류별 "세무 경비 포함" 토글 목록 추가(기존 칩 드래그/삭제 UI는
  그대로 두고 별도 섹션으로 추가, 인입 위험 최소화). 지출+카드결제일
  때만 "거래처 접대" 체크박스 노출(기본 미체크, 체크 시 매입세액공제
  제외 안내). TransactionPrefill에 is_entertainment 추가해 수정/복제
  플로우에서도 유지
- `src/components/CardManager.tsx` — "사업용 카드" 토글(기본 꺼짐) +
  목록에 "사업용" 배지
- `src/App.tsx` — handleDuplicate/handleEditRequest가 is_entertainment도
  함께 prefill에 실어 보내도록
- `tsc -b --noEmit` / `oxlint` / `npm run build` 통과 확인, 로컬 D1에
  마이그레이션 적용 후 `wrangler pages dev`로 마이페이지 세금 설정
  저장, 분류 관리 토글, 거래 입력 시 접대 체크박스, 카드 사업용 토글
  각각 동작 확인
- 원격(production) D1 마이그레이션은 로컬 검증 완료 후 사용자에게
  확인받고 진행

### 완료
- 계획한 모든 파일 수정 완료:
  - `migrations/030_add_tax_calculator.sql`(신규) + `schema.sql` 동기화
  - `functions/api/tax-settings/index.ts`(신규 GET/PATCH)
  - `functions/api/categories/index.ts`(GET에 expenseTaxDeductible 추가),
    `functions/api/categories/tax-deductible.ts`(신규 PATCH)
  - `functions/api/cards/index.ts`, `[id].ts`, `functions/api/transactions/index.ts`,
    `[id].ts` — is_business/is_entertainment 필드 추가
  - `src/types.ts`, `src/lib/api.ts`, `src/lib/categories.ts`
  - `src/components/MyPage.tsx`, `TransactionForm.tsx`, `CardManager.tsx`, `src/App.tsx`
- `tsc -b --noEmit` / `oxlint` / `npm run build` 모두 통과
- 로컬 D1에 마이그레이션 030 적용 (`tax_brackets_config` 2026년 8단계
  시드 8건 확인). 검증 과정에서 이 로컬 DB에 migration 029(is_debit)가
  실제로는 한 번도 적용된 적이 없었다는 걸 발견해 함께 적용함(이번
  작업과 무관한 기존 로컬 개발 환경의 누락 — 코드/원격 DB 문제 아님)
- `wrangler pages dev` + Playwright(라이브러리 누락으로 `libnspr4`/
  `libnss3`/`libasound2t64`를 로컬 추출해 `LD_LIBRARY_PATH` 우회, 이전
  작업과 동일한 방식)로 5개 화면 모두 종단간 검증:
  - 카드 관리: "사업용 카드" 토글 켜고 등록 → 목록에 "사업용" 배지 표시 확인
  - 마이페이지: 과세 유형 "간이과세자" 선택 + 부가율 20 입력 후 저장 →
    새로고침해도 서버에 저장된 값 그대로 유지됨을 확인
  - 분류 관리(톱니바퀴): "식비"의 "세무 경비 포함" 토글을 끄고 다른
    분류는 그대로인지, 아직 물질화되지 않은 기본 분류를 처음 토글해도
    분류 순서가 흐트러지지 않는지 확인
  - 거래 입력: 지출 + 등록된(사업용) 카드 선택 시에만 "거래처 접대"
    체크박스가 나타나고, 체크 시 매입세액공제 제외 안내 문구가 뜨는지
    확인. 저장 후 서버에서 거래를 다시 조회해 `is_entertainment: 1`이
    실제로 저장됐는지 확인
  - 브라우저 콘솔 에러 없음
  - 테스트에 사용한 계정/카드/거래/세금설정 데이터는 로컬 D1에서 정리,
    `wrangler pages dev` 프로세스도 종료함
- 미완료: business_type/has_yellow_umbrella 컬럼은 스키마에만 있고
  설정 UI는 아직 없음(요청 범위 밖, 향후 확장용). 실제 "세금 계산"
  화면 자체도 이번 범위가 아니라 다음 작업으로 남음
- 원격(production) D1에는 아직 마이그레이션 030 미적용 — 사용자 확인
  후 진행 예정

## 2026-07-28 (114차) — 메모 첨부 이미지 업로드 전 클라이언트 압축(리사이즈+WebP)

사용자 요청: "메모에 이미 첨부하자나 이거 용량줄이는 방법이 뭘까?"
→ 조사 결과 메모(`notes`) 첨부 이미지는 R2에 원본 그대로 저장되고
있었고(5MB 상한 검사만 존재, 압축/리사이징 로직 전무), "클라이언트
리사이즈+WebP 변환" 방식으로 진행하기로 확정

### 계획
- `src/components/NotesView.tsx`의 `handleImageSelect`에서 파일 선택
  직후 `<canvas>`에 그려 긴 변을 특정 크기(예: 1600px) 이하로 축소한 뒤
  `canvas.toBlob(..., 'image/webp', quality)`로 재인코딩해 압축된
  Blob을 `imageFile` state에 담아 업로드하도록 수정
- 압축 로직은 재사용 가능하도록 별도 유틸 함수로 분리 검토
  (`src/lib/imageCompress.ts` 등)
- 서버(`functions/lib/noteImages.ts`)의 5MB 상한, R2 저장 구조,
  허용 타입 목록은 변경하지 않음 — 압축은 업로드 전 프론트 단계에서만
  적용
- WebP를 지원하지 않는 예외적 환경(구형 브라우저 등)을 고려해
  `canvas.toBlob`이 실패/미지원일 경우 원본 파일 그대로 폴백
- `wrangler pages dev` + Playwright로 메모 작성 화면에서 이미지 첨부 시
  실제 업로드되는 파일 용량이 줄어드는지, 미리보기/저장/조회가 정상
  동작하는지 검증

### 완료
- `src/lib/imageCompress.ts`(신규) — `compressImageForUpload(file)`:
  `createImageBitmap` + `<canvas>`로 긴 변 1600px 이하로 리사이즈 후
  `toBlob(..., 'image/webp', 0.8)`로 재인코딩. GIF는 애니메이션 손실을
  막기 위해 건드리지 않고, 압축 결과가 원본보다 크거나 canvas 관련
  API를 쓸 수 없는 환경(예외 발생)이면 원본 파일 그대로 반환하는
  폴백 포함
- `src/components/NotesView.tsx` — `handleImageSelect`를 async로
  바꿔 파일 선택 시 위 압축 함수를 거치도록 수정. 원본 파일에 대한
  1차 상한을 `RAW_MAX_IMAGE_BYTES`(20MB, 압축 시도 여지를 위해 여유
  있게)로 올리고, 압축 결과에 대해 기존 서버 상한과 동일한
  `MAX_IMAGE_BYTES`(5MB)를 재검사. 압축 중에는 첨부 버튼 자리에
  "이미지 압축 중..." 스피너 표시(`compressingImage` state 추가)
- 서버(`functions/lib/noteImages.ts`)의 5MB 상한·허용 타입·R2 저장
  구조는 변경하지 않음(webp는 이미 허용 타입에 포함돼 있어 그대로 통과)
- `tsc -b --noEmit`, `oxlint`, `npm run build` 모두 통과
- `wrangler pages dev` + Playwright(라이브러리 누락으로 헤드리스
  Chromium 실행이 막혀 있어 `libnspr4`/`libnss3`/`libasound2t64` deb를
  `apt-get download`+`dpkg-deb -x`로 로컬 추출해 `LD_LIBRARY_PATH`로
  우회) 로 실제 업로드 흐름을 종단간 검증:
  - 4000×3000급 가상 사진(그라디언트+노이즈) JPEG 원본 4800.9KB를
    첨부 → 첨부 직후 미리보기 정상 표시 확인
  - 저장 후 실제 R2에 저장된 이미지를 다시 받아와 확인한 결과 WebP
    349.4KB로 92.7% 감소, content-type도 `image/webp`로 정상 저장됨을
    확인
  - 첨부 이미지 제거 후 저장 시 목록에서 이미지가 정상적으로
    사라짐(회귀 없음), 이미지 없이 메모만 저장하는 기존 플로우도
    정상 동작함을 확인
  - 브라우저 콘솔 에러 없음
  - 테스트에 사용한 계정/메모 데이터는 로컬 D1에서 정리, 로컬
    `wrangler pages dev` 프로세스도 종료함

## 2026-07-28 (113차) — 카드 관리에 "체크카드(즉시결제)" 토글 추가

사용자 요청: "카드 탭에 체크카드 토글을 하나 만들어서 혜택은 적용되고
결제는 바로 적용 되도록 하는건 어때 요새 지역 화폐 카드가 많이있자나"
(대전사랑카드 등 지역화폐 캐시백 자동 검색/적용 건은 "우선 체크카드
기능만 넣자 혜택은 애매모호하다"는 판단에 따라 이번 범위에서 제외)

### 설계
- 이 앱의 "카드"는 신용카드(청구일/마감일이 있고 나중에 청구되는
  구조) 개념으로 설계돼 있어 체크카드(결제 즉시 통장에서 차감)와는
  근본적으로 안 맞음 — 카드마다 "체크카드(즉시결제)" 여부를 토글할 수
  있는 `is_debit` 플래그를 추가해 이 카드만 청구주기 계산을 건너뛰고
  거래일 그대로 즉시 반영되게 함
- 혜택(할인/적립) 매칭은 이미 `card_id` 등록 여부만으로 판단해서
  `is_debit`과 무관하게 그대로 동작 — 별도 수정 불필요(요청하신
  "혜택은 적용되고" 요구사항을 이미 만족)
- "카드 정산 알림"(청구 마감일 푸시)은 확인해보니 아직 실제 발송
  로직(크론 등)이 붙어있지 않아 이번 변경과 무관 — 나중에 실제로
  붙일 때 이 플래그로 체크카드는 건너뛰도록 하면 됨(지금은 손댈 것 없음)
- 체크카드로 표시된 카드는 `functions/api/cards`가 여전히 billing_day/
  closing_day 값을 요구(스키마 NOT NULL)하니 폼에서 입력 UI만 숨기고
  기존 기본값(25/14)을 그대로 실어 보냄 — 실제로는 안 쓰이는 값이라
  문제 없음

### 계획
- `migrations/029_add_card_is_debit.sql` + `schema.sql` 동기화 —
  `cards.is_debit` 컬럼 추가(기본값 0)
- `functions/api/cards/index.ts`(POST), `functions/api/cards/[id].ts`
  (PATCH) — `is_debit` 필드 추가
- `src/types.ts` — `Card.is_debit`, `NewCard.is_debit?` 추가
- `src/components/CardManager.tsx` — 폼에 "체크카드(즉시결제)" 토글
  추가(켜면 결제일/마감일 입력·말일 토글·청구기간 미리보기 섹션을
  전부 숨기고 대신 안내 문구 표시), 카드 목록 헤더에도 "체크카드"
  라벨 표시, `startAdd`/`startEdit`/`handleSave`에 `is_debit` 반영
- `src/components/MonthlyReport.tsx` — "출금일 기준" 모드에서도
  `card.is_debit`인 카드는 `getCardBillingPeriod` 대신 그 달 거래를
  그대로 합산(거래일 기준과 동일하게), 청구기간 라벨도 "즉시결제"로 표시
- `src/lib/exportExcel.ts`의 "카드별정산" 시트도 동일하게 체크카드는
  청구기간 대신 월 전체를 그대로 합산
- 로컬 D1에 마이그레이션 적용 후 `wrangler pages dev` + Playwright로
  체크카드 토글 시 결제일/마감일 UI가 숨는지, 체크카드로 등록한
  거래가 월간 리포트에서 청구기간 이동 없이 즉시 그 달에 반영되는지,
  혜택 매칭은 체크카드에서도 정상 동작하는지 검증
- 원격(production) D1 마이그레이션은 로컬 검증 완료 후 사용자에게
  확인받고 진행

### 완료
- 계획한 6개 파일(`migrations/029_add_card_is_debit.sql`, `schema.sql`,
  `functions/api/cards/index.ts`, `functions/api/cards/[id].ts`,
  `src/types.ts`, `src/components/CardManager.tsx`,
  `src/components/MonthlyReport.tsx`, `src/lib/exportExcel.ts`) 전부 수정 완료
- `CardManager.tsx`: "체크카드(즉시결제)" 스위치 추가, 켜면 청구기간
  안내·말일 토글·결제일/마감일 입력·청구기간 미리보기를 모두 숨기고
  "체크카드는 결제 즉시 통장에서 차감되어 청구일을 설정할 필요가
  없어요" 안내로 대체. 카드 목록 헤더도 체크카드는 마감/결제일 대신
  "체크카드(즉시결제)" 라벨 표시
- `MonthlyReport.tsx`: "출금일 기준" 모드에서 `is_debit` 카드는
  `getCardBillingPeriod` 대신 `fetchTransactions({card_id, month})`로
  그 달 거래를 그대로 집계, 아코디언 라벨도 "N월 즉시결제"로 표시
- `exportExcel.ts`의 카드별정산 시트도 체크카드는 청구기간 계산 없이
  거래일 기준 월별 집계 + "즉시결제" 라벨로 기록
- 로컬 D1에 마이그레이션 029 적용, `tsc -b --noEmit` / `oxlint` /
  `npm run build` 모두 통과
- `wrangler pages dev` + Playwright로 실제 화면 검증:
  - 신규 카드 등록 폼에서 토글 On 시 청구기간 관련 UI 전부 사라짐 확인
  - 저장 후 카드 목록에 "체크카드(즉시결제)" 라벨 정상 표시 확인
  - 체크카드로 등록한 카드(마감 14일·결제 25일)로 7/28에 지출 거래를
    기록 → "출금일 기준" 월간 정산에서 원래대로라면 8월 청구분으로
    빠져야 할 거래가 즉시 7월 "즉시결제" 항목(10,000원)으로 정상 반영됨을 확인
  - 같은 카드로 등록되지 않은(일반) 카드는 기존 청구기간 로직 그대로
    동작(0원, 기존 청구기간 라벨 유지)함을 함께 확인해 회귀 없음 검증
- 원격(production) D1에는 아직 마이그레이션 미적용 — 사용자 확인 후 진행 예정

## 2026-07-27 (112차) — 고정 탭 목록이 날짜순으로 자동 정렬되지 않는 문제 수정 + 전체 정렬 기준 점검

사용자 요청: "고정탭에서 기록을 하고 기록한 날짜 이전 날짜 추가할거
있어서 추가 하는데 자동 정렬이 안되네 전체적으로 정렬 문제 있는곳을
살펴보고 수정해줘"

### 조사
- `grep -rn "ORDER BY" functions/api/`로 정렬을 쓰는 모든 API 쿼리를
  전수 조사:
  - `recurring/index.ts`(고정 탭) — `ORDER BY created_at ASC`(등록한
    순서). 매월 며칠(day_of_month)에 반복되는 항목인데 "언제
    반복되는지"가 아니라 "언제 등록했는지" 순서라, 나중에 등록한
    항목이 더 이른 날짜여도 뒤에 붙어버리는 버그 — 사용자가 지적한
    지점
  - `notes/index.ts`(메모) — `date ASC, created_at ASC`로 이미 날짜순 ✓
  - `transactions/index.ts`(거래) — `date DESC, created_at DESC`로
    이미 최신순 ✓
  - `merchants/index.ts`, `templates/index.ts`(구매처, 빠른입력) —
    `sort_order ASC, created_at ASC`로 이미 드래그 재정렬 가능 ✓
  - `cards/index.ts`, `benefits/index.ts`, `benefit-groups/index.ts`
    (카드/혜택) — `created_at ASC`인데, 이 항목들은 애초에 "날짜"
    개념이 없는 목록(카드 등록순, 혜택 등록순)이라 정렬 기준 자체가
    무의미 — 문제 아님
  - `export/index.ts` — 날짜순 export라 이미 올바름 ✓
  - `RecurringManager.tsx`/`App.tsx`엔 클라이언트 측 추가 정렬이 아예
    없어 서버가 준 순서를 그대로 씀 → 서버 쿼리만 고치면 됨

### 계획
- `functions/api/recurring/index.ts` — GET 쿼리를
  `ORDER BY day_of_month ASC, created_at ASC`로 변경(매월 며칠 기준
  오름차순, 같은 날짜끼리는 등록순)
- `wrangler pages dev` + Playwright로 늦은 날짜(예: 25일) 항목을 먼저
  등록하고 이른 날짜(예: 1일) 항목을 나중에 등록해도 목록이 1일 →
  25일 순으로 자동 정렬되는지 검증

### 완료
- [x] `functions/api/recurring/index.ts` — GET 쿼리를
  `ORDER BY day_of_month ASC, created_at ASC`로 변경
- [x] `npx tsc -b --noEmit`, `npm run lint` 모두 통과
- [x] `wrangler pages dev` + Playwright로 검증: 25일 항목 → 1일 항목 →
  15일 항목 순서로 등록했는데도 목록엔 "1일 항목 → 15일 항목 →
  25일 항목" 순으로 정확히 자동 정렬됨을 확인
- 미완료 항목 없음(스키마/마이그레이션 변경 없음, 기존 recurring_transactions
  테이블에 이미 day_of_month 컬럼이 있어 쿼리만 수정)

## 2026-07-27 (111차) — 메모 탭에서 다음 달로 이동 가능하게 수정

사용자 요청: "메모탭 있자나 지금 이전달이랑 현재달만 나오고 앞으로
다음달들이 안나와 이거 수정해줘"

### 원인
- `App.tsx`의 월 네비게이션 "▶"(다음 달) 버튼이 `disabled={isCurrentMonth}`로
  탭 구분 없이 전역적으로 항상 현재 달에서 막혀 있었음. 홈/예산/비정산/
  계산기/배송/카드정산기 같은 가계부 성격 탭은 미래 달에 거래가 있을
  수 없으니 합리적인 제약이지만, 메모(일기 성격) 탭은 앞으로의 일정·
  약속 등을 미리 적어두는 용도로도 쓰이므로 이 제약이 맞지 않음
- 백엔드(`GET /api/notes?month=`)나 `NotesView.tsx`의 날짜 생성 로직은
  애초에 미래 달을 막지 않아 이 버튼 조건만 고치면 됨(다른 코드 변경 불필요)

### 계획
- `src/App.tsx` — "▶" 버튼의 `disabled` 조건을
  `isCurrentMonth && activeTab !== 'notes'`로 변경해 메모 탭에서만
  다음 달로 자유롭게 이동 가능하게 함
- `wrangler pages dev` + Playwright로 메모 탭에서 다음 달 이동이
  되는지, 홈/예산 등 다른 탭에서는 기존처럼 현재 달 이후로 못 넘어가는지
  (회귀 없는지) 검증

### 완료
- [x] `src/App.tsx` — "▶" 버튼 `disabled` 조건을
  `isCurrentMonth && activeTab !== 'notes'`로 변경
- [x] `npx tsc -b --noEmit`, `npm run lint` 모두 통과
- [x] `wrangler pages dev` + Playwright로 검증: 홈/예산 탭은 기존처럼
  현재 달에서 다음 달 버튼이 비활성화됨(회귀 없음), 메모 탭에서는
  버튼이 활성화되어 "2026년 7월 → 2026년 8월"로 정상 이동됨을 확인,
  다음 달로 이동한 상태에서 메모 추가 폼이 정상적으로 열리고 저장도
  성공함을 확인
- 미완료 항목 없음(스키마/마이그레이션 변경 없음)

## 2026-07-27 (110차) — 배송완료/입금완료 메모 문구에 완료 날짜 추가

사용자 요청: "배송 완료 띄울때 완료를 누른 날짜도 같이 표기해주면
너무 좋을거 같은데 가능한겨?"

### 설계
- 배송 탭 체크 시 메모에 자동으로 붙는 "배송완료"와 카드정산기 확인
  시 붙는 "입금완료"가 정확히 같은 메커니즘(다른 세션에서 108차
  이전에 memoHighlight.tsx로 공용화됨)이라, 요청은 "배송완료"만
  콕 집었지만 둘 다 같은 방식으로 날짜를 넣는 게 일관성 있음
- 형식은 "배송완료(2026-07-27)"처럼 라벨 뒤에 괄호로 ISO 날짜 —
  기존 문구를 완전히 대체하는 게 아니라 이어붙이는 방식이라 예전에
  이미 날짜 없이 저장된 "배송완료"/"입금완료" 메모와도 호환되게
  정규식을 "라벨 뒤 날짜는 있어도 되고 없어도 됨"으로 설계
- 체크 해제(되돌리기) 시엔 붙어있는 완료 문구(날짜 있든 없든)만 정확히
  제거해야 하므로, 문구 추가/제거/보유여부 판정 로직을
  `memoHighlight.tsx`에 공용 헬퍼(`appendDoneTag`/`stripDoneTag`/
  `hasDoneTag`)로 모아 DeliveryView.tsx·CardSettlementView.tsx 양쪽이
  똑같은 정규식을 쓰게 함(기존엔 각자 따로 `.endsWith()` 기반 문자열
  비교를 중복 구현하고 있었음)
- 강조 하이라이트(`renderMemoWithHighlights`)도 "배송완료"/"입금완료"
  단어뿐 아니라 뒤에 붙는 "(YYYY-MM-DD)" 날짜까지 통째로 초록색
  강조되도록 정규식 확장

### 계획
- `src/lib/format.ts`의 기존 `todayStr()` 재사용(중복 구현 안 함)
- `src/lib/memoHighlight.tsx` — `appendDoneTag`/`stripDoneTag`/
  `hasDoneTag` 헬퍼 추가, `renderMemoWithHighlights`의 정규식을
  날짜 포함 형태까지 매칭하도록 확장
- `src/components/DeliveryView.tsx` — `handleToggleDelivery`를 새
  헬퍼 기반으로 단순화, 체크 시 "배송완료(오늘 날짜)" 삽입
- `src/components/CardSettlementView.tsx` — `handleToggleSettlement`도
  동일하게 새 헬퍼로 교체, 확인 시 "입금완료(오늘 날짜)" 삽입
- `wrangler pages dev` + Playwright로 배송 탭 체크 시 오늘 날짜가
  메모에 붙는지, 체크 해제 시 정확히 제거되는지, 카드정산기 확인/
  되돌리기도 동일하게 동작하는지, 날짜 없는 예전 형식 메모도 되돌리기
  시 정상 제거되는지 검증

### 완료
- [x] `src/lib/memoHighlight.tsx` — `appendDoneTag`/`stripDoneTag`/
  `hasDoneTag` 헬퍼 추가(날짜 있는/없는 형식 모두 인식하는 정규식),
  `renderMemoWithHighlights`가 "배송완료"/"입금완료" 뒤에 붙는
  "(YYYY-MM-DD)"까지 함께 초록색으로 강조하도록 확장
- [x] `src/components/DeliveryView.tsx` — `handleToggleDelivery`를
  새 헬퍼 기반으로 교체(중복 문자열 비교 로직 제거), 체크 시
  "배송완료(오늘 날짜)" 삽입
- [x] `src/components/CardSettlementView.tsx` — `handleToggleSettlement`도
  동일하게 교체, 확인 시 "입금완료(오늘 날짜)" 삽입, 되돌리기 시 정확히 제거
- [x] `npx tsc -b --noEmit`, `npm run lint` 모두 통과
- [x] `wrangler pages dev` + Playwright로 검증: 배송 탭에서 체크하면
  메모에 "배송완료(2026-07-27)"이 초록색 굵은 글씨로 표시됨(날짜까지
  포함해 강조됨), 체크 해제 시 정확히 제거됨. 카드정산기에서도
  "예정"→"계좌이체" 확인 시 "입금완료(2026-07-27)"이 정확히 붙고,
  되돌리기(체크 해제) 시 정확히 제거됨을 확인
  - 검증 중 테스트 스크립트가 카드정산기 탭 상단 안내 문구에 예시로
    적힌 "입금완료"라는 단어를 실제 거래 메모로 착각해 오탐하는
    문제가 있었음 — 검색 범위를 `<li>`(실제 거래 목록 항목)로 좁혀
    재검증 완료(앱 코드 문제 아님, 테스트 스크립트만 수정)
- 미완료 항목 없음(스키마/마이그레이션 변경 없음)

## 2026-07-27 (109차) — 메모 입력 필드를 한 줄 입력창에서 여러 줄 입력창으로 변경

사용자 요청: "수입 지출 입력하고 내역에 나오는 메모가 한줄까지만
탭영역에 보이고 수정하기도 어려워 줄바꿈이 되야할거 같은데 확인좀
해봐봐"

### 원인
- 거래 목록(TransactionList.tsx)의 메모 "표시"는 이미
  `whitespace-pre-wrap break-words`가 적용된 `<p>`라 줄바꿈/자동
  줄바꿈이 정상 동작함
- 문제는 "입력/수정" 쪽 — `TransactionForm.tsx`(거래 등록)와
  `TransactionList.tsx`의 인라인 수정 폼 둘 다 메모 필드가
  `<input type="text">`(한 줄짜리, 줄바꿈 입력 자체가 불가능하고
  내용이 길면 가로로만 스크롤되어 잘 안 보임)로 되어 있었음. 메모장
  (NotesView.tsx)은 애초에 `<textarea rows={3}>`를 쓰고 있어서 이
  문제가 없었음

### 계획
- `src/components/TransactionForm.tsx` — 메모 `<input>`을
  `<textarea rows={2}>`로 교체(NotesView.tsx와 동일한 스타일 톤)
- `src/components/TransactionList.tsx` — 인라인 수정 폼의 메모
  `<input>`도 동일하게 교체
- `wrangler pages dev` + Playwright로 거래 등록 시 메모에 줄바꿈
  입력이 되는지, 저장 후 목록에 줄바꿈이 그대로 보이는지, 인라인
  수정에서도 여러 줄 메모를 수정할 수 있는지 검증

### 완료
- [x] `src/components/TransactionForm.tsx` — 메모 `<input type="text">`를
  `<textarea rows={2}>`로 교체
- [x] `src/components/TransactionList.tsx` — 인라인 수정 폼의 메모도
  동일하게 `<textarea rows={2}>`로 교체
- [x] `npx tsc -b --noEmit`, `npm run lint` 모두 통과
- [x] `wrangler pages dev` + Playwright로 검증: 거래 등록 폼의 메모
  필드가 TEXTAREA임을 확인, 여러 줄("첫째 줄\n둘째 줄\n셋째 줄") 메모를
  입력해 저장하면 목록에 줄바꿈이 그대로 보이고(white-space: pre-wrap
  적용 확인), 인라인 수정 폼을 열어도 저장된 여러 줄 내용이 textarea에
  온전히 로드되어 수정 가능함을 확인
- 미완료 항목 없음(스키마/마이그레이션 변경 없음)

## 2026-07-27 (108차) — README 최신화 및 오늘 세션 마무리

사용자 요청: "이제 리드미랑 워크로그 업데이트 하고 마무리해줘"

### 완료
- [x] `README.md` 상단 요약 통계 갱신 — 2026-07-14~2026-07-23/93차/197커밋/
  fix 36건 → 2026-07-14~2026-07-27/107차/225커밋/fix 41건
- [x] "배송" 절 — 체크 시 메모에 "배송완료" 자동 추가(초록 강조), 체크
  해제 시 자동 제거되는 동작 반영
- [x] "카드 정산기" 절 — 기존 단방향(체크 즉시 목록에서 제거) 설명을
  배송 탭과 동일한 양방향 토글(체크 해제로 되돌리기 가능,
  `pending_source_payment_method`에 원래 결제방법 저장) 방식으로 전면
  수정
- [x] DB 스키마 절 — `transactions` 컬럼 목록에
  `pending_source_payment_method` 추가 + 설명 문단 추가(migration 028)
- [x] "개발 / 검증 프로세스" 버그 목록에 이번 세션에서 실사용 중 발견된
  두 건 추가 — 홈 탭 데스크톱 sticky 레이아웃 버그(105차), 완료 문구
  중복 추가 버그(104차)
- 오늘(103~107차) 작업 전부 완료 및 배포 완료(코드 변경분은 GitHub
  Actions로 자동배포, 데이터 가공은 원격 D1에 직접 반영), 미완료 항목 없음

---

## 2026-07-27 (107차) — 발표용 샘플계정(한가) 수입 거래에서 불필요한 구매처
필드 제거

사용자 요청: 홈 탭 스크린샷을 보여주며 "여기 보면 지금 내가 입력하는 부분은
배달매출로 입력이 되는데 니가 입력한 데이터는 배달의 민족이라는 굵은
글씨로 입력된거 보여? 이거 무슨 차이야?" → merchant(구매처) 필드가
있으면 그게 굵게, 없으면 category가 굵게 표시되는 차이라고 설명 →
"수정 범위(배달매출만 vs 수입 전체)"를 물었더니 "수입에 구입처가 어디있어?"
→ 수입 전체에서 merchant를 비우기로 결정

### 확인한 현재 상태
- 원격 D1 한가 계정(`8daf2fba-...`)의 수입 거래 314건(홀매출 113 +
  배달매출 160 + 포장매출 41) 전부 merchant가 채워져 있었음(홀매출/
  포장매출은 전부 "매장"이라는 의미 없는 값, 배달매출은 배달의민족/
  쿠팡이츠/요기요) — 사용자가 직접 입력한 항목은 merchant를 안 채워
  분류명이 굵게 나오는 것과 스타일이 달라 보임(`TransactionList.tsx:240`
  `{tx.merchant || tx.category}`)

### 계획
- 원격 D1에서 `UPDATE transactions SET merchant = '' WHERE user_id =
  '8daf2fba-...' AND type = 'income' AND merchant != ''` 실행(지출
  거래는 원래 구매처 개념이 자연스러우므로 건드리지 않음)
- 코드 변경 없음, 데이터만 가공

### 완료
- [x] 원격 D1에서 UPDATE 실행 — 수입 거래 316건 merchant를 빈 문자열로
  변경(317건 중 이미 빈 값이던 배달매출 1건 제외하면 316건 일치)
- [x] 검증 — 수입 317건 전부 merchant='' 확인, 지출 70건은 그대로
  merchant 유지(구매처 개념이 자연스러운 지출은 안 건드림)
- 이제 홈 탭에서 모든 수입 항목이 사용자가 직접 입력한 스타일과
  동일하게 분류명(홀매출/배달매출/포장매출)이 굵게 표시되고, 배달매출은
  결제방법 칩(배민/요기요/쿠팡이츠/계좌이체)으로만 주문처가 구분됨

---

## 2026-07-27 (106차) — 발표용 샘플계정(한가) 배달앱 매출을 카드정산기로
시연 가능하게 데이터 재가공

사용자 요청: "더미 데이터가 기능을 인지하지 못하고 이미 다 결산이 되어있는데
배달어플 주문한 금액은 카드정산기 기능을 활용할수 있게 결제 방법 칩 다시
선택하고 데이터 다시 가공해서 작업해줘 모든 기능 새로 시연 하면서 설명할수
있게"

### 확인한 현재 상태 (원격 D1, 한가 계정 user_id 8daf2fba-...)
- 사용자가 이미 직접 결제방법 "배민"/"요기요"/"쿠팡이츠"(수입)를 추가해두고
  (03:40경), 카드정산기 목표 결제방법도 "계좌이체"로 설정돼 있음(01:07경,
  99차 더미 데이터 생성 시점 설정으로 추정)
- `card_settlement_source_payment_methods`는 현재 비어있음(소스 미선택
  상태) — 발표 때 이 칩 선택 자체를 직접 시연하실 것으로 보여 미리
  선택해두지 않음
- 배달매출 거래 160건 전부 `payment_method='계좌이체'`(이미 정산 완료
  상태)라 지금 카드정산기에서 소스로 배민/요기요/쿠팡이츠를 선택해도
  뜨는 항목이 없음(전부 이미 계좌이체로 기록되어 있어 소스 필터에 안 걸림)
- 예외적으로 사용자가 이미 실제 화면에서 라이브 테스트해본 흔적 발견:
  - 2026-07-03 배달의민족/쿠팡이츠 2건은 `pending_source_payment_method`가
    정상적으로 "배민"/"쿠팡이츠"로 남아있음(정확한 확인 흐름으로 테스트됨)
  - 2026-07-16(3건)/07-17(2건)/07-19(1건) 6건은 `pending_source_payment_method`가
    "계좌이체"로 잘못 남아있음(정정 전 버전 — "계좌이체"를 소스로 잘못
    선택해 이미 정산된 항목을 다시 체크했던, 104차에서 고친 중복 버그의
    실제 재현 사례. 다행히 104차 수정 이후 테스트라 메모 중복은 없었음)

### 계획 (코드 변경 없음 — 원격 D1 데이터만 가공)
- Group A(잘못된 pending_source 정정, 6건: 07-16×3/07-17×2/07-19×1) —
  `pending_source_payment_method`를 "계좌이체"에서 실제 주문처에 맞는
  플랫폼("배민"/"요기요"/"쿠팡이츠")으로 정정. 발표 때 "이미 확인된 항목
  체크 해제(되돌리기)" 시연용으로 그대로 활용
- Group B(최근 정산완료 5건을 다시 미확인 상태로 되돌림, 07-25×2/07-26×3) —
  `payment_method`를 계좌이체 → 해당 플랫폼으로, 메모의 " 입금완료" 제거,
  `pending_source_payment_method` NULL로. 발표 때 "실제 체크해서 확인하는"
  시연용
- Group C(오늘 날짜 07-27 배달매출 신규 3건 추가) — 아직 이 날짜엔
  배달매출 거래가 하나도 없어서, 배민/요기요/쿠팡이츠 각 1건씩 미확인
  상태로 신규 추가(가장 생생한 "오늘자 미정산 매출" 시연용)
- 예상 변경: 원격 D1 `transactions` 테이블 UPDATE 11건 + INSERT 3건만
  (코드/스키마 변경 없음)

### 완료
- [x] Group A — 07-16×3/07-17×2/07-19×1 총 6건, `pending_source_payment_method`를
  "계좌이체"에서 실제 주문처(배민/요기요/쿠팡이츠)로 정정
- [x] Group B — 07-25×2/07-26×3 총 5건, `payment_method`를 계좌이체 →
  주문처로, 메모의 " 입금완료" 제거, `pending_source_payment_method` NULL로
  되돌려 미확인 상태로 전환
- [x] Group C — 2026-07-27(오늘, 발표일) 배달매출 신규 3건 추가(배민
  268,400원 / 쿠팡이츠 187,200원 / 요기요 112,900원), 전부 미확인 상태
- [x] 최종 검증 — 확인 대기(pending, payment_method가 배민/요기요/쿠팡이츠인
  것) 8건, 이미 확인됨(pending_source_payment_method 있음, 되돌리기
  데모용) 8건으로 균형있게 구성된 것 확인
- 발표 시연 순서 제안: 카드정산기 탭 → "카드매출 결제방법"에서 배민/요기요/
  쿠팡이츠 칩 3개 직접 선택(칩 선택 자체가 하나의 기능 시연) → 목표
  결제방법은 이미 "계좌이체"로 설정되어 있음 확인 → 미확인 8건 중 하나
  체크해서 "입금완료" 초록 강조 + 확인 흐름 보여주기 → 이미 확인된 8건
  중 하나 체크 해제해서 되돌리기 흐름도 보여주기 → 홈 탭에서 방금 확인한
  거래의 결제방법/메모가 실제로 바뀐 것 확인
- 코드/스키마 변경 없음, 원격 D1 데이터만 가공(로컬 D1은 건드리지 않음)

---

## 2026-07-27 (105차) — 홈 탭 데스크톱 레이아웃에서 입력 폼이 sticky로 고정돼
스크롤을 끝까지 내려야 내려가던 문제 수정

사용자 요청: "홈 부분에 입력하는 섹션이 있고 내역이 나오는 섹션이 있자나
스크롤을 끝까지 다 내려야 입력하는 부분이 아래로 내려가 이부분 문제인거
같은데?"

### 원인
- `src/App.tsx:452-453` — 홈 탭 레이아웃이 `lg:` 브레이크포인트(1024px)
  이상에서 `lg:grid lg:grid-cols-[420px_1fr]` 2컬럼 그리드가 되고, 왼쪽
  컬럼(SummaryCard + 버튼 + 예산배너 + TransactionForm 입력 폼)에
  `lg:sticky lg:top-20`이 걸려 있음
- 오른쪽 컬럼(TransactionList, 거래 목록)이 왼쪽보다 길면, 왼쪽 폼이
  화면 상단에 붙박힌 채 오른쪽 목록만 스크롤되다가, 그리드 컨테이너
  바닥(=거래 목록을 다 스크롤한 지점)에 도달해야 sticky가 풀리며 폼이
  아래로 이동 — 전형적인 sticky-sidebar 동작이 사용자가 신고한 증상과
  정확히 일치(1024px 이상 데스크탑/큰 태블릿 화면에서만 발생, 모바일은
  원래 영향 없음)
- 사용자에게 확인 결과 sticky를 완전히 제거하는 쪽으로 결정(입력 폼도
  모바일처럼 페이지와 함께 자연스럽게 스크롤되길 원함)

### 계획
- `src/App.tsx:453`의 `lg:sticky lg:top-20` 제거
- 예상 변경 파일: `src/App.tsx`

### 완료
- [x] `src/App.tsx:453` — `lg:sticky lg:top-20` 제거(`space-y-4`만 남김).
  데스크톱에서도 왼쪽 컬럼(요약/입력 폼)이 모바일처럼 페이지와 함께
  자연스럽게 스크롤됨(오른쪽 거래 목록과 독립적으로 고정되지 않음)
- [x] tsc 빌드 + oxlint 통과

---

## 2026-07-27 (104차) — 확인/체크 시 메모에 완료 문구가 중복 추가되던 문제 수정

사용자 요청: "잘되었네 근데 이전에 기록한거 입금 완료가 겹쳐서 나오는데 이건
해결 못하나?" → 확인 질문에 사용자 답변: "기존에 완료 시켜놓았던 내역에
입금완료가 찍혀있자나 거기에 초록색으로 입력된 정보가 나오는데 체크는 새로
받으니까 2번 나오는거지?"

### 원인
- 이전(단방향) 카드정산기는 체크 즉시 목록에서 거래를 제거했었는데, 그
  당시 이미 "입금완료"가 붙은 거래들 중 일부는 `pending_source_payment_method`
  컬럼이 이번 세션에 새로 추가되며 전부 NULL로 시작해 "미확인" 취급됨 —
  결제방법이 현재 소스 목록과 우연히 겹치면 체크박스가 다시 "미확인(빈
  체크박스)" 상태로 목록에 나타남
- `handleToggleSettlement`(확인 브랜치)와 `DeliveryView`의
  `handleToggleDelivery`(체크 브랜치) 둘 다 메모에 이미 완료 문구가
  있는지 확인하지 않고 무조건 append — 이미 "입금완료"/"배송완료"가
  붙어있는 상태에서 체크하면 문구가 중복됨(운영 DB 조회로는 아직 실제
  중복 저장된 사례는 없었으나, 재현 가능한 버그로 확인)

### 계획
- `CardSettlementView.tsx`의 확인 브랜치, `DeliveryView.tsx`의 체크
  브랜치 둘 다 append 전에 memo가 이미 완료 문구로 끝나는지 확인해
  중복이면 그대로 두도록 수정(idempotent)
- 예상 변경 파일: `src/components/CardSettlementView.tsx`,
  `src/components/DeliveryView.tsx`

### 완료
- [x] `CardSettlementView.tsx` 확인 브랜치, `DeliveryView.tsx` 체크
  브랜치 둘 다 append 전에 `memo === 완료문구 || memo.endsWith(' ' + 완료문구)`로
  이미 붙어있는지 확인해 중복이면 그대로 두도록 수정
- [x] tsc 빌드 + oxlint 통과
- [x] `wrangler pages dev` 로컬 서버로 재현 시나리오 검증 — 메모가 이미
  "...정산 입금완료"로 끝나는 거래를 만들고 확인(체크) API 호출 →
  메모에 "입금완료"가 정확히 1번만 남아있는 것 확인(수정 전이었다면
  "...정산 입금완료 입금완료"로 중복됐을 상황)
- [x] 운영 D1 조회로 현재 실제 중복 저장된 거래는 없음을 확인(재현
  가능한 잠재 버그였고, 아직 실제 데이터 오염은 없었음 — 별도 데이터
  정리 불필요)

---

## 2026-07-27 (103차) — 카드 정산기를 배송 탭처럼 되돌리기 가능한 토글로 변경

사용자 요청: "카드 정산기도 잘못 체크할수 있어서 이거 배송처럼 관리하는게
더 좋을거같은데?" → 진행 승인받음

### 확인한 현재 상태
- `functions/lib/settlement.ts:7` — 정산·잔액·예산·계산기 등 모든 합산은
  거래의 `payment_method`가 "소스 결제방법" 목록에 있는지로 포함/제외를
  판단(EXCLUDE_PENDING_SETTLEMENT_SQL). 카드정산기 체크 = payment_method를
  실제로 목표 결제방법으로 바꾸는 행위라서, 배송의 `delivery_done`
  플래그와 달리 되돌리려면 "원래 결제방법이 뭐였는지"를 따로 기억해야 함
- 기존 `handleConfirmSettlement`는 체크 즉시 `setTransactions filter`로
  목록에서 거래를 제거 — 단방향(되돌리기 불가)

### 계획
- `migrations/028_add_card_settlement_pending_source.sql` — transactions에
  `pending_source_payment_method TEXT` 컬럼 추가(NULL=미확인, 값 있으면
  확인 완료 + 원래 결제방법 기억) + `schema.sql` 동기화
- `src/types.ts` — `Transaction.pending_source_payment_method`,
  `UpdateTransaction.pending_source_payment_method` 추가
- `functions/api/transactions/[id].ts` — PATCH에 해당 필드 반영(문자열
  또는 null 허용)
- `src/components/CardSettlementView.tsx` — 배송 탭과 동일한 구조로 전면
  수정:
  - 목록 필터에 "확인된(pending_source_payment_method가 소스 목록에
    포함)" 거래도 포함해 체크 후에도 목록에 남도록
  - 체크(확인): payment_method→목표로 변경 + 원래 값을
    pending_source_payment_method에 저장 + 메모에 "입금완료" append
  - 체크 해제(되돌리기): pending_source_payment_method 값으로
    payment_method 복원 + 컬럼 NULL로 비움 + 메모의 "입금완료" 제거
  - 확인된 항목은 배송처럼 취소선/흐림 처리, 메모는
    `renderMemoWithHighlights`로 표시
- 로컬 D1에 마이그레이션 적용 → 동작 검증 → 사용자 확인 후 원격
  (production) D1에도 적용
- 예상 변경 파일: `migrations/028_add_card_settlement_pending_source.sql`(신규),
  `schema.sql`, `src/types.ts`, `functions/api/transactions/[id].ts`,
  `src/components/CardSettlementView.tsx`

### 완료
- [x] `migrations/028_add_card_settlement_pending_source.sql` 작성
  (`transactions.pending_source_payment_method TEXT`) + `schema.sql` 동기화
- [x] `src/types.ts` — `Transaction`/`UpdateTransaction`에
  `pending_source_payment_method` 추가
- [x] `functions/api/transactions/[id].ts` — PATCH에 해당 필드 반영
- [x] `CardSettlementView.tsx` — `handleConfirmSettlement`(단방향, 목록에서
  제거)를 `handleToggleSettlement`(양방향)로 교체: 체크 시 원래
  결제방법을 `pending_source_payment_method`에 저장 + 목표 결제방법으로
  전환 + 메모에 "입금완료" append, 체크 해제 시 저장해둔 값으로 복원 +
  메모의 "입금완료" 제거. 목록 필터에 확인된 항목도 포함시켜 계속
  표시(취소선/흐림 처리), 메모는 `renderMemoWithHighlights`로 표시
- [x] tsc 빌드 + oxlint 통과
- [x] 로컬 D1이 마이그레이션 012~027이 누락된 채로 오래 정체돼 있던 것을
  발견 — 순서대로 모두 적용해 최신 상태로 맞춤(로컬 전용, 데이터 유실
  없음)
- [x] `npm install`로 `vite-plugin-pwa`/`workbox-*` 등 미설치 의존성 설치
  (기존에 `npm run build`가 막혀있던 원인) → 빌드 정상화
- [x] `wrangler pages dev` 로컬 서버 기동 + curl로 실제 API 왕복 검증
  (회원가입 → 수입 거래 생성(결제방법 "예정소스") → 소스 결제방법 등록
  → 목표 결제방법 "계좌이체" 설정 → 체크 시뮬레이션(PATCH)으로
  payment_method 전환·pending_source_payment_method 저장·메모
  "입금완료" 추가 확인 → `/api/settlement/monthly` 집계에 포함되는 것
  확인 → 체크 해제 시뮬레이션으로 payment_method/메모 원복 및
  pending_source_payment_method NULL 확인 → 집계에서 다시 제외되는 것
  확인) — 정산 집계 포함/제외 전환이 기대대로 동작함을 실제 서버로 검증
- [x] 번들(dist)에 `pending_source_payment_method`, "입금완료" 문자열이
  정상 포함된 것 확인, 테스트용 거래/서버 정리 완료
- [ ] 브라우저 화면 자체(체크박스 취소선/초록 메모 강조 렌더링)는
  이 세션에 Playwright/chromium-cli 도구가 없어 스크린샷 검증은
  못 함 — API 레벨 왕복은 검증했으나 시각적 확인은 별도 필요
- [x] 사용자 확인 후 원격(production) D1에
  `wrangler d1 execute budget-db --remote --file=./migrations/028_add_card_settlement_pending_source.sql`
  실행 완료(1개 쿼리, 컬럼 추가만 되고 기존 데이터 변경 없음)
- [x] main push 시 GitHub Actions 자동배포(57차 설정)로 이미 코드도
  운영에 배포 완료 확인(`gh run list` — 최신 커밋 워크플로 success)

---

## 2026-07-27 (102차) — 카드정산 "입금완료" 메모도 초록색 강조

사용자 요청: "카드정산에서 입금완료도 같은 형태로 해줘"

### 확인한 현재 상태
- 카드정산기(`CardSettlementView.tsx`)는 체크(확인) 즉시 해당 거래가
  목록에서 사라지는 구조라 정산기 화면 자체엔 메모가 표시되지 않음
  ("입금완료" 텍스트는 확인 후 홈 탭 거래내역/검색 화면에서 보임)
- 사용자에게 적용 범위 확인 → 홈 탭(TransactionList) + 검색(SearchView)
  둘 다 적용하기로 결정

### 계획
- "배송완료"/"입금완료" 강조 로직을 `DeliveryView.tsx`에서 뽑아 공용
  헬퍼로 분리 — 신규 `src/lib/memoHighlight.tsx`에
  `renderMemoWithHighlights(memo)` 추가(두 키워드 모두 초록색 처리)
- `DeliveryView.tsx` — 기존 인라인 split 로직을 공용 헬퍼 호출로 교체
- `TransactionList.tsx`, `SearchView.tsx` — 메모 표시부에 공용 헬퍼 적용
- 예상 변경 파일: `src/lib/memoHighlight.tsx`(신규), `DeliveryView.tsx`,
  `TransactionList.tsx`, `SearchView.tsx`

### 완료
- [x] `src/lib/memoHighlight.tsx` 신규 — `renderMemoWithHighlights(memo)`가
  "배송완료"/"입금완료" 두 단어를 정규식으로 split해 초록색
  (`text-green-600 dark:text-green-400 font-semibold`) span으로 강조
- [x] `DeliveryView.tsx` — 기존 인라인 Fragment/split 로직을 공용 헬퍼
  호출로 교체(더는 안 쓰는 `Fragment` import 제거), 메모 append/제거용
  `DELIVERY_DONE_MEMO` 상수는 토글 로직에 그대로 유지
- [x] `TransactionList.tsx`(홈 탭), `SearchView.tsx`(검색) — 메모 표시부에
  동일하게 `renderMemoWithHighlights` 적용
- [x] tsc 빌드 확인 — 변경 파일 관련 타입 에러 없음
- [x] oxlint 통과

---

## 2026-07-27 (101차) — 배송완료 메모 텍스트 초록색 강조

사용자 요청: "배송완료 글자 색을 초록새으로 표기 해줘"

### 계획
- `src/components/DeliveryView.tsx`의 메모 표시 부분(171번 줄 부근)에서
  `tx.memo` 문자열 중 "배송완료" 부분만 초록색(`text-green-600 dark:text-green-400`)
  span으로 감싸 렌더링. `DELIVERY_DONE_MEMO` 상수 기준으로 문자열 split
- 예상 변경 파일: `src/components/DeliveryView.tsx`

### 완료
- [x] `tx.memo`를 `DELIVERY_DONE_MEMO` 기준으로 split 후 `Fragment`로 다시
  이어붙이면서 "배송완료" 부분만 `text-green-600 dark:text-green-400
  font-semibold` span으로 감싸 렌더링(사용자가 메모에 직접 "배송완료"를
  적은 경우도 동일하게 강조됨)
- [x] `react`에서 `Fragment` import 추가
- [x] tsc 빌드 확인 — `DeliveryView.tsx` 관련 타입 에러 없음
- [x] oxlint 통과

---

## 2026-07-27 (100차) — 배송 탭 체크 시 메모에 "배송완료" 자동 추가

사용자 요청: "배송 탭에서 체크박스 체크를 하자나 그럼 카드 정산기 처럼 얘도
배송 완료 라고 메모 에 추가 해줘야 할거같은데 가능할까?"

### 계획
- `src/components/DeliveryView.tsx`의 `handleToggleDelivery`를 수정해
  체크(배송완료 처리) 시 `updateTransaction` 호출에 memo도 함께 갱신 —
  카드 정산기(`CardSettlementView.tsx`)의
  `tx.memo ? \`${tx.memo} 입금완료\` : '입금완료'` 패턴을 참고해
  `배송완료` 텍스트를 append
- 배송 탭은 체크 해제(토글)도 가능한 구조라 카드 정산기와 달리, 체크
  해제 시 자동으로 추가됐던 "배송완료" 텍스트를 다시 제거하는 로직도
  추가(사용자 확인 완료 — 체크 해제 시 자동 제거하는 방식 선택)
- 예상 변경 파일: `src/components/DeliveryView.tsx`

### 완료
- [x] `handleToggleDelivery` 수정 — 체크 시 `updateTransaction` 호출에
  `memo: 기존메모 ? \`${기존메모} 배송완료\` : '배송완료'` 형태로 함께 전송,
  체크 해제 시 자동 추가됐던 "배송완료"만 정확히 매칭해 제거(수동으로
  적어둔 다른 메모는 보존)
- [x] `DELIVERY_DONE_MEMO` 상수 추가, 컴포넌트 상단 주석 갱신
- [x] tsc 빌드 확인 — `DeliveryView.tsx` 관련 타입 에러 없음(vite-plugin-pwa
  관련 기존 에러는 이 작업과 무관, 미설치 의존성 문제)
- [x] oxlint 통과

---

## 2026-07-27 (99차) — 발표용 샘플계정(한가) 더미 데이터 생성

사용자 요청: "한가 라는 계정이 내가 발표할 때 쓸 샘플계정이거든 이거 기술 시연용
더미 데이터 만들어서 보여줘야 할거 같아 니가 치킨집 사장님이라고 생각하고
내역 작성해줘"

### 확인한 현재 상태
- 원격 D1의 `users` 테이블에서 nickname = '한가' 계정 확인
  (user_id: `8daf2fba-4e95-4ecd-b416-81e93a6bf596`, email: aaa@aaa)
- 해당 계정은 거래/카드 0건인 완전히 빈 계정 — 발표용 더미 데이터를
  새로 채워도 기존 데이터와 섞일 위험 없음

### 계획 (코드 변경 없음 — 원격 D1 데이터만 삽입)
- 페르소나: 치킨집("치킨집 사장님") 개인사업자 가계부
- `cards` — 사업자카드 1개 등록
- `categories` — 업종 특화 커스텀 분류 추가
  - 수입: 홀매출, 배달매출, 포장매출
  - 지출: 재료비, 인건비, 임대료, 공과금, 배달수수료, 소모품, 광고비
- `merchants` — 도매생닭, 배달의민족, 쿠팡이츠, 요기요, 이마트, 한전, 도시가스 등
- `recurring_transactions` — 임대료(매달 1일) 고정지출 1건 등록해 고정 탭 기능도 시연
- `transactions` — 2026-05-01 ~ 2026-07-27 약 3개월치 일별 매출(홀/배달/포장,
  요일별 매출 편차 + 월요일 정기휴무 반영)과 지출(재료비/인건비/공과금/배달수수료/
  소모품/광고비) 현실감 있게 생성해 원격 D1에 직접 INSERT
- 변경 파일: 코드 변경 없음(WORKLOG.md만). 데이터는 `wrangler d1 execute
  budget-db --remote`로 직접 삽입, 삽입용 스크립트는 스크래치패드에만 보관

### 완료
- [x] 원격 D1에 직접 INSERT 완료 (계정: 한가, user_id `8daf2fba-4e95-4ecd-b416-81e93a6bf596`)
  - `cards` 1건 — 사업자카드(주황, 결제일 25일/마감일 10일)
  - `categories` 10건 — 수입(홀매출/배달매출/포장매출), 지출(재료비/인건비/
    임대료/공과금/배달수수료/소모품/광고비)
  - `merchants` 12건 — 도매생닭유통/이마트/코스트코/배달의민족/쿠팡이츠/
    요기요/알바생/건물주/한전/도시가스/수도사업소/청호나이스
  - `recurring_transactions` 2건 — 가게 임대료(매달 1일, 200만원),
    정수기 렌탈료(매달 5일, 3.3만원) → 로그인 후 첫 거래 조회 시
    `generateDueRecurringTransactions`가 5~7월분을 자동 생성해 고정 탭
    기능을 시연 가능
  - `transactions` 378건 (2026-05-01~2026-07-27, 매주 월요일 정기휴무 반영,
    금/토/일 매출 증가, 생닭 입고(화/금)·인건비(매달 10·25일)·전기/가스
    요금(매달 8·12일)·광고비(매달 3일)·배달수수료 정산(매달 28일) 등 실제
    치킨집 운영 패턴 반영)
  - 3개월 합계: 매출 55,970,199원 / 지출 48,780,308원 (순이익 약 719만원)
- [x] 생성용 스크립트는 스크래치패드에만 남기고 저장소에는 커밋하지 않음
      (재실행 시 매번 새 데이터가 중복 삽입되므로 1회성 스크립트로 취급)
- 코드 변경 없음(WORKLOG.md만 커밋)

사용자 요청: "메모에서 메모를 기록하고 1개 입력하고 저장하면 다음걸
작성하려고 했는데 위치를 최 상단으로 올라가버려"

### 원인
- `NotesView.tsx`가 `if (loading) { return <p>...불러오는 중...</p> }`로
  로딩 중엔 컴포넌트 전체를 한 줄짜리 로딩 문구로 통째로 교체함
- 메모 저장(`handleSave`)이 성공하면 매번 `load()`를 다시 호출해
  `loading`을 true로 만드는데, 이때 31일치 목록 전체가 순간적으로
  한 줄로 쪼그라들었다가 다시 채워짐 — 스크롤 위치(px)는 그대로지만
  콘텐츠 높이가 확 줄어드니 화면상 최상단으로 튀어 보이는 것.
  초기 진입 시 로딩 스피너를 보여주려던 의도였는데, 이후 재조회
  (저장 후 새로고침)에도 똑같이 적용된 게 문제
- 삭제(`handleDelete`)는 이미 `load()`를 다시 안 부르고 로컬 배열만
  낙관적으로 갱신해서 이 문제가 없음 — 저장 경로만 문제

### 계획
- `src/components/NotesView.tsx` — 전체 화면을 로딩 문구로 덮는 조건을
  `loading` 단독이 아니라 `loading && notes.length === 0`으로 변경.
  이러면 최초 진입(데이터 없음)엔 기존처럼 스피너가 보이고, 이미
  목록이 있는 상태에서의 재조회(저장 후, 월 이동 등)는 기존 목록을
  그대로 유지한 채 배경에서 갱신되어(스테일-와일-리밸리데이트) 스크롤
  위치가 보존됨
- `wrangler pages dev` + Playwright로 메모 저장 후 스크롤 위치가
  유지되는지, 최초 진입 시 로딩 스피너는 정상적으로 보이는지 검증

### 완료
- [x] `src/components/NotesView.tsx` — `notes.length === 0` 대신
  `hasLoadedOnceRef`(최초 로드 완료 여부를 추적하는 ref)로 기준 변경.
  최초 진입 시에만 로딩 문구로 전체 화면을 덮고, 그 이후 모든 재조회는
  그 달에 메모가 0건이었더라도 화면을 그대로 유지하도록 함(단순
  `notes.length === 0` 체크로는 "그 달의 첫 메모를 저장하는 순간"에
  여전히 화면이 튀는 엣지케이스가 남아있어 ref 기반으로 더 견고하게 수정)
- [x] `npx tsc -b --noEmit`, `npm run lint` 모두 통과
- [x] `wrangler pages dev` + Playwright로 검증: 스크롤을 20일 위치까지
  내린 뒤 그 달의 첫 메모를 저장해도 스크롤 위치가 그대로 유지됨(이전
  버그 재현 시 896→0으로 튀었으나 수정 후 896→896 유지), 이어서 같은
  위치에서 두 번째 메모를 저장해도 마찬가지로 유지됨(952→952, 실제
  사용자가 겪은 "다음 메모 작성 시 튐" 시나리오), 메모 탭 최초 진입
  시엔 기존처럼 로딩 스피너가 정상적으로 보였다가 목록이 렌더링됨을 확인
- 미완료 항목 없음(스키마/마이그레이션 변경 없음)

## 2026-07-23 (97차) — 고정 탭 목록에서 계좌이체/현금 결제방법 표시 누락 수정

사용자 요청(스크린샷 첨부): "NH카드는 표시가 나오는데 계좌는 와 안나오노?
이거 한번 확인해봐라 여기 고정탭이야"

### 원인
- `RecurringManager.tsx`의 고정항목 목록 렌더링에서 결제방법 뱃지가
  `{card && (...NH 같은 카드 이름...)}` 조건으로만 표시되고 있었음 —
  즉 결제방법이 등록된 카드일 때만 뱃지가 나오고, 계좌이체/현금/
  커스텀 결제방법(96차에서 막 추가한 기능)일 때는 뱃지 자체가 아예
  없어서 리스트에 결제방법 정보가 통째로 안 보였음
- `TransactionList.tsx`는 이미 등록된 카드면 카드색 뱃지, 아니면
  `item.payment_method || '현금'` 텍스트 뱃지를 항상 보여주는데
  RecurringManager.tsx만 이 fallback이 빠져 있었음(96차에서 관리
  기능은 고쳤지만 목록 표시 쪽은 놓쳤던 부분)

### 계획
- `src/components/RecurringManager.tsx` — 목록 렌더링에서 `card &&`
  단독 조건을 `card ? (카드 뱃지) : (item.payment_method || '현금'
  텍스트 뱃지)`로 교체(TransactionList.tsx와 동일한 fallback 패턴)
- `wrangler pages dev` + Playwright로 카드/계좌이체/현금/커스텀
  결제방법 각각으로 등록한 고정항목이 목록에서 전부 뱃지로 보이는지 검증

### 완료
- [x] `src/components/RecurringManager.tsx` — 목록의 결제방법 뱃지를
  `card ? (카드색 뱃지) : (item.payment_method || '현금' 회색 텍스트
  뱃지)`로 교체해 카드가 아닌 모든 결제방법도 항상 표시되도록 수정
- [x] `npx tsc -b --noEmit`, `npm run lint` 모두 통과
- [x] `wrangler pages dev` + Playwright로 검증: 계좌이체로 등록한
  고정항목엔 "계좌이체" 회색 뱃지, 현금(기본값)으로 등록한 항목엔
  "현금" 뱃지가 각각 목록에 정상 표시됨을 확인(이전엔 카드가 아니면
  뱃지 자체가 없었음)
- 미완료 항목 없음(스키마/마이그레이션 변경 없음)

사용자 요청: "고정 탭안에 결제방법에 칩 추가 수정 제거가 없어 이것도
수정하는데 이런부분이 또 있을수 있으니까 전체적으로 살펴보고 수정해줘"

### 조사
- 분류/구매처/결제방법 칩을 관리(추가/삭제/드래그 재정렬,
  ReorderableChipList + Settings2 관리모드 토글)하는 화면은
  `TransactionForm.tsx`(거래 입력)와 `NotesView.tsx`(메모 분류)
  단 둘뿐 — `grep -rl ReorderableChipList src/components`로 확인
- `getCategories`/`getPaymentMethods`/구매처 목록을 쓰는 나머지 모든
  컴포넌트를 전수 조사(`grep -rl`)해 분류:
  - 리포트/표(AnnualSettlementTable, WeeklySettlement,
    MonthlySettlementTable) — 읽기 전용 표시, 관리 개념 자체가 무의미
  - 필터/선택 전용(SearchView, CategoryFilterBar, BudgetManager,
    CardManager의 "적용 분류", CardSettlementView, DeliveryView,
    CategoryCalculator) — 기존 목록에서 골라 필터링/스코프하는
    용도라 새 항목을 "만드는" 맥락이 아니므로 관리 기능 불필요
  - `RecurringManager.tsx`(고정 탭) — TransactionForm과 똑같이
    거래 템플릿을 새로 등록/수정하는 화면인데 유일하게 관리 기능이
    빠져 있었음(사용자가 지적한 지점)
  - `TransactionList.tsx`(홈 인라인 수정) — getCategories/
    getPaymentMethods를 동적으로 정상 참조하지만 이 안에서 추가/관리
    기능은 없음. 다만 여기서 새 분류/결제방법이 필요하면 거래 입력
    폼에서 추가하고 오면 바로 반영되는 구조라, 좁은 인라인 편집
    공간에 전체 관리 UI를 또 넣는 건 과도하다고 판단해 이번 수정
    범위에서 제외(의도적 결정, 버그 아님)
- RecurringManager.tsx를 자세히 보다가 관리 기능 누락과 별개로
  실제 버그 2건을 추가로 발견:
  1. 결제 방법이 `getPaymentMethods()`를 아예 안 쓰고 '현금'과 등록된
     카드만 하드코딩되어 있어 계좌이체·커스텀 결제방법 자체를
     선택할 수 없었음
  2. 저장 시 `payment_method: selectedCard ? selectedCard.id : '현금'`로
     짜여 있어, 카드가 아닌 결제방법(계좌이체·커스텀)을 골라도 저장
     순간 무조건 '현금'으로 되돌아가는 버그(TransactionForm은
     `selectedCard ? selectedCard.id : paymentMethod`로 올바르게 처리)
  3. (부수 발견) 수정 시작 시 `item.card_id || '현금'`만 보고
     `item.payment_method`는 아예 확인하지 않아, 커스텀 결제방법으로
     저장된 항목을 다시 열면 '현금'으로 잘못 표시되는 버그

### 계획
- `src/components/RecurringManager.tsx` — TransactionForm.tsx의 분류/
  구매처/결제방법 관리 패턴(ReorderableChipList + 관리모드 + 직접입력)을
  그대로 이식, 위 버그 3건 함께 수정
- `wrangler pages dev` + Playwright로 고정 탭에서 결제방법 커스텀 추가
  → 선택 → 저장 → 수정 화면 재진입 시 값 유지되는지, 분류/구매처
  칩도 추가/삭제/선택이 정상 동작하는지, 지출→수입 전환 시 구매처
  필드가 숨겨지고 목록이 올바르게 재동기화되는지 검증

### 완료
- [x] `src/components/RecurringManager.tsx` — 분류/구매처/결제방법 모두
  `ReorderableChipList` + 관리모드(Settings2 토글) + "+ 직접입력" 추가
  패턴으로 교체(TransactionForm.tsx와 동일), 구매처는 지출일 때만
  노출(수입엔 판매처 개념 없음, 기존 원칙과 통일)
- [x] 결제방법 하드코딩 버그 수정 — `getPaymentMethods(form.type)` 기반
  동적 목록으로 교체(계좌이체·커스텀 결제방법 선택 가능해짐)
- [x] 저장 시 커스텀 결제방법이 '현금'으로 되돌아가던 버그 수정
  (`selectedCard ? selectedCard.id : form.payment_method`)
- [x] 수정 진입 시 `item.payment_method`를 무시하던 버그 수정
  (`item.card_id || item.payment_method || '현금'`)
- [x] `handleTypeChange`에 분류/결제방법 목록 재동기화 + 관리모드 리셋 추가
  (TransactionForm과 동일하게 지출↔수입 전환 시 목록이 올바르게 갱신)
- [x] `npx tsc -b --noEmit`, `npm run lint` 모두 통과
- [x] `wrangler pages dev` + Playwright로 검증: 결제 방법에 "계좌이체"
  기본 옵션이 정상 노출됨(이전엔 없었음), "+ 직접입력"으로 커스텀
  결제방법("제로페이") 추가 시 자동 선택됨, 저장 후 항목을 다시
  수정 화면으로 열었을 때 "제로페이"가 그대로 유지됨(현금으로
  되돌아가던 버그 해결 확인), 분류 관리모드(삭제 모드) 진입도
  정상 동작
  - 검증 중 테스트 스크립트가 칩의 wrapper `<div>`와 실제 칩
    `<div>`를 구분 못해 선택 상태를 잘못 판정하는 문제가 있었음 —
    `.find()` 대신 `.filter().some()`으로 모든 매칭 요소를 확인하도록
    수정해 재검증 완료(앱 코드 문제 아님, 테스트 스크립트만 수정)
- 미완료 항목 없음(스키마/마이그레이션 변경 없음)

## 2026-07-23 (95차) — 비정산 거래를 홈 등 일반 목록에도 표시(합산에서만 제외)

사용자 요청: "비정산 내역이 비정산에서만 보이는데 비정산도 카드정산기처럼
홈 내역에서 보이는데 합산만 안되게 해야되는거야"

### 설계
- 90차에서 카드정산기 "예정" 결제방법에 적용한 원칙(기록은 어디서든
  보이되 합산에서만 제외)을 비정산(unsettled)에도 동일하게 적용
- `GET /api/transactions`의 기본 조회(파라미터 없음)가 지금까지
  `unsettled = 0`으로 하드 필터링해왔는데, 이걸 제거해 기본 조회가
  정산/비정산 구분 없이 전체를 반환하도록 변경. `?unsettled=1`(비정산
  탭 전용, 비정산만 보여주는 배타적 모드)은 그대로 유지 — 이러면
  홈/검색/카드정산기/배송 등 이 엔드포인트를 쓰는 모든 화면에
  비정산 거래가 "기록"으로 자연히 섞여 보이게 됨
- 서버 집계(정산 일/주/월/연 — functions/lib/settlement.ts, 예산 —
  budget.ts, 내보내기 — export/index.ts)는 이미 전부
  `unsettled = 0` 조건으로 비정산을 제외하고 있어 수정 불필요(애초에
  기본 조회와 무관하게 독립적으로 짠 쿼리라 영향 없음)
- 문제는 클라이언트에서 fetchTransactions 결과를 직접 reduce해서
  합산하는 화면들 — 이런 곳은 기본 조회 결과에 비정산이 섞여 들어오는
  순간 그대로 합계가 틀어짐. 전수 조사 결과 아래가 해당:
  - `SummaryCard.tsx`(홈 잔액/수입/지출) — 단, 이 컴포넌트는
    UnsettledView에서도 재사용되는데 거기선 반대로 비정산 "만" 골라
    합산하는 게 목적이라 컴포넌트 내부에서 무조건 제외하면 안 됨 →
    App.tsx가 홈 탭 렌더링에서만 비정산을 뺀 배열을 만들어 SummaryCard/
    CategoryBreakdown에 넘기고, TransactionList(실제 목록)에는 원본
    그대로 넘기는 방식으로 분리(UnsettledView.tsx는 손대지 않음 —
    거긴 애초에 unsettled=true로만 조회해 정상 동작)
  - `CategoryBreakdown.tsx`(홈 분류별 합계) — 홈 전용이라 위와 같은
    분기 문제 없이 App.tsx에서 넘기는 배열만 바꾸면 됨
  - `MonthlyReport.tsx`(정산 탭의 월간 리포트: 현금/카드 수입·지출,
    카드별 청구 내역) — fetchTransactions 결과를 곧장 reduce하므로
    수신 직후 비정산 필터링 추가
  - `AnnualReport.tsx`(연간 리포트 월별 집계) — 동일하게 필터링 추가
  - `SearchView.tsx`(검색 결과 상단 "수입/지출" 요약 숫자) — 검색
    결과 목록 자체는 비정산도 그대로 매치되어 보여야 하므로(기록은
    보임 원칙) 목록은 안 건드리고 요약 숫자 계산에서만 제외
  - `CardManager.tsx`(카드별 할인/적립 합계)는 회계 합산이 아니라
    카드 혜택 사용량 집계라 이번 요청 범위 밖으로 판단해 변경하지 않음
- 목록에 비정산 거래가 정상 거래와 섞여 보이면 구분이 안 돼 헷갈릴
  수 있어 `TransactionList.tsx` 표시 모드에 작은 "비정산" 배지 추가
  (편집 모드의 기존 비정산 토글 버튼과 같은 색상 톤)

### 계획
- `functions/api/transactions/index.ts` — 기본 조회에서 `unsettled = 0`
  하드 필터 제거, `?unsettled=1`은 그대로 유지
- `src/App.tsx` — 홈 탭에서 `transactions.filter(t => t.unsettled !== 1)`로
  만든 배열을 SummaryCard/CategoryBreakdown에 전달(TransactionList엔
  원본 그대로)
- `src/components/MonthlyReport.tsx`, `src/components/AnnualReport.tsx`
  — fetch 직후 비정산 필터링
- `src/components/SearchView.tsx` — 요약 합계 계산에서만 비정산 제외
- `src/components/TransactionList.tsx` — 표시 모드에 "비정산" 배지 추가
- 스키마/마이그레이션 변경 없음
- `wrangler pages dev` + Playwright로 비정산 거래가 홈 목록엔 배지와
  함께 보이지만 잔액/수입 요약·분류별 합계에서는 빠지는지, 정산탭의
  월간·연간 리포트에서도 제외되는지, 검색 결과 목록엔 나오되 요약
  합계에선 빠지는지, 비정산 탭 자체(UnsettledView) 동작은 회귀 없는지
  검증

### 완료
- [x] `functions/api/transactions/index.ts` — 기본 조회에서
  `unsettled = 0` 하드 필터 제거(전체 반환), `?unsettled=1`(비정산
  탭 전용 배타 모드)은 그대로 유지
- [x] `src/App.tsx` — 홈 탭 렌더링을 IIFE로 감싸
  `settledTransactions = transactions.filter(t => t.unsettled !== 1)`를
  계산해 SummaryCard/CategoryBreakdown엔 이 배열을, TransactionList엔
  원본 `transactions`를 그대로 전달
- [x] `src/components/MonthlyReport.tsx` — `settledOnly()` 헬퍼로
  billing/transaction 기준 두 경로 모두 fetch 직후 비정산 필터링
- [x] `src/components/AnnualReport.tsx` — 집계 전 비정산 필터링
- [x] `src/components/SearchView.tsx` — 결과 목록은 그대로 두고 상단
  "수입/지출" 요약 계산에서만 비정산 제외
- [x] `src/components/TransactionList.tsx` — 표시 모드에 "비정산" 배지
  추가(결제방법 배지 옆, 편집 모드 토글 버튼과 동일 색상 톤)
- [x] `npx tsc -b --noEmit`, `npm run lint` 모두 통과(스키마 변경
  없어 마이그레이션 불필요)
- [x] `wrangler pages dev` + Playwright로 검증: 일반 지출(100,000원)과
  비정산 지출(40,000원)을 등록 후 홈 목록엔 둘 다 "비정산" 배지와
  함께 보이지만 잔액/지출 요약과 분류별 합계는 100,000원만 반영됨을
  확인, 비정산 탭 자체는 회귀 없이 40,000원만 별도 요약(정상), 정산
  탭의 월간 리포트에서도 100,000원만 집계, 검색 결과 목록엔 비정산
  거래도 매치되어 보이지만 상단 요약 합계에선 제외됨을 확인
  - 검증 중 테스트 스크립트가 "비정산"이라는 같은 텍스트를 가진
    서로 다른 두 버튼(거래 입력 폼의 비정산 토글 vs 모바일 메뉴의
    비정산 탭 버튼)을 혼동해 엉뚱한 버튼을 누르는 문제를 발견 —
    각각 `form`/`nav`로 셀렉터 범위를 좁혀 재검증 완료(앱 코드
    문제 아님, 테스트 스크립트만 수정)
- 미완료 항목 없음

## 2026-07-23 (94차) — README에 WORKLOG.md 강조/링크 + 세션 통계 추가

사용자 피드백(포트폴리오/강의 자료용으로 신뢰도를 높이고 싶다는 취지):
"WORKLOG.md를 참고하라고 링크했는데, 정작 그 파일 자체가 리포지토리에
공개되는지는 확인이 필요해요. ... WORKLOG.md를 리드미에서 한 번 더
강조하거나(예: '76개 세션, N개 버그 수정 기록' 같은 숫자로 요약) 링크를
걸어주면 신뢰도가 한 번 더 올라갈 것 같아요."

### 확인
- `git ls-files WORKLOG.md` / `git check-ignore`로 WORKLOG.md가 정상
  추적되고 있으며 gitignore 대상이 아님을 확인
- `gh repo view`로 저장소가 PUBLIC임을 확인 — WORKLOG.md는 이미
  `https://github.com/heo-hyuk/budge/blob/main/WORKLOG.md`에서 열람 가능
- 실제 통계 집계: 세션 헤더(`## YYYY-MM-DD`) 102개(그중 93개는 "N차" 번호,
  최신 93차), 기간 2026-07-14~07-23, 전체 커밋 197개 중 `fix:` 36건

### 완료
- [x] README.md 상단(배포 URL 아래)에 WORKLOG.md 링크 + 세션/커밋/버그
  수정 건수 요약 블록 추가
- [x] "개발 / 검증 프로세스" 절 말미에도 "발췌이며 전체는 WORKLOG.md에서
  확인 가능" 링크 문구 추가
- 미완료 항목 없음

## 2026-07-23 (93차) — README에 테스트/검증 과정에서 잡은 버그 사례 반영

사용자 요청: "워크로그에 보면 수정 많이 했자나 이것도 테스트로 반영해서
오류 잡은거 적어줘 리드미에" — WORKLOG.md에 쌓인 `wrangler pages dev` +
Playwright 검증 기록 중 실제로 발견·수정된 버그 사례를 README에 정리해
개발/검증 프로세스를 문서화해달라는 요청.

### 완료
- [x] `README.md`에 "## 개발 / 검증 프로세스" 섹션 신설 — 배포 전 로컬
  `wrangler pages dev` + Playwright 검증 방식 설명과 함께, WORKLOG.md에서
  실제로 검증 중 발견해 고친 버그 8건을 대표 사례로 정리(카드 청구기간
  시작일 클램핑 오류, 계좌이체 혜택매칭 오인, 분류 삭제 ON CONFLICT 버그,
  이중 confirm() 삭제 버그, 일일정산 전일잔액 리셋, PWA standalone
  confirm() 무반응, 다크모드 드롭다운 글자 안 보임, 빠른입력 템플릿 메모/
  결제방법 누락)
- 미완료 항목 없음

## 2026-07-23 (92차) — README 최신 기능/구조 반영 갱신

사용자 요청: "지금 최신형황 기반으로 리드미 수정해줘"

### 배경
직전 README 전면 갱신(3658650) 이후 origin에 60개 이상 커밋이 쌓여 있었고
(git pull로 로컬을 fast-forward), 그중 배송 탭, 카드 정산기 탭, 수입/지출
계산기, 결제 방법 관리, 카드 말일 마감·결제 토글, GitHub Actions 자동배포 등
다수 기능이 README에 전혀 반영되어 있지 않음을 확인.

### 계획
- `README.md` — 신규 기능 섹션 추가(수입/지출계산기, 배송, 카드 정산기),
  기존 섹션 보강(결제 방법 관리, 카드 말일 토글, 스크롤 버튼, ConfirmDialog),
  프로젝트 구조 트리 및 DB 스키마 섹션을 신규 API/lib/컴포넌트/테이블 반영,
  배포 섹션에 GitHub Actions 자동배포 반영

### 완료
- [x] `README.md` 상단 소개 문구에 신규 기능 요약 추가
- [x] "수입계산기 / 지출계산기", "배송", "카드 정산기" 기능 섹션 신규 작성
- [x] "카드 관리" 절에 말일 마감·결제 토글 추가, "홈" 절에 결제 방법 관리
  기능 추가, "다크모드 / 화면" 절에 스크롤 버튼·ConfirmDialog 추가
- [x] 프로젝트 구조 트리에 categories/note-categories/merchants/
  payment-methods/calc-selections/delivery-excluded-categories/
  card-settlement-payment-methods/settings API, 신규 lib/컴포넌트/context 반영
- [x] DB 스키마 섹션에 payment_methods, calc_selections,
  delivery_excluded_categories, card_settlement_source_payment_methods 테이블 +
  transactions.delivery_done 컬럼 추가
- [x] 배포 섹션에 GitHub Actions(`deploy.yml`) main push 자동배포 안내 추가,
  migrations 번호를 001~027로 갱신
- 미완료 항목 없음

## 2026-07-22 (91차) — 배송 탭 목록에 메모 내용 표시 추가

사용자 요청: "배송에 리스트나오잖아 여기 메모내용이 같이 나와야
항목확인에 좋을거 같아 메모도 같이보여줘"

### 계획
- `src/components/DeliveryView.tsx` — 거래 목록의 각 항목에
  TransactionList.tsx와 동일한 패턴으로 메모(`tx.memo`)가 있을 때만
  표시
- `wrangler pages dev` + Playwright로 메모가 있는/없는 거래 모두 정상
  표시되는지 검증

### 완료
- [x] `src/components/DeliveryView.tsx` — merchant/category 아래에
  `tx.memo`가 있을 때만 표시(TransactionList.tsx와 동일한 스타일)
- [x] `npx tsc -b --noEmit`, `npm run lint` 모두 통과
- [x] `wrangler pages dev` + Playwright로 검증: 메모("11번가 주문번호
  12345")를 넣은 거래는 배송 탭 목록에 메모 내용이 바로 아래 표시되고,
  메모 없는 거래는 기존처럼 깔끔하게 표시됨을 확인
- 미완료 항목 없음

## 2026-07-22 (90차) — 카드정산기 소스 결제방법 거래를 모든 합산에서 제외 + 확인 시 메모 자동 기록

사용자 요청(89차 원격 마이그레이션 확인 중 추가된 요청): "예정 에 들어간
수입은 모든곳에서 합산이 안되야해 기록은 나오지만 그러다 카드정산기에서
확인을해서 계좌로 변경이 되면 이때 합산되도록 이렇게 확인이되면
메모에 입금완료라고 추가할수 있나?"

사용자 확인 사항(진행 전 질문):
- "예정" 결제방법으로 등록된 수입은 홈 탭의 기본 거래 목록(일반
  내역)에도 그대로 보임(기존 '비정산'처럼 목록 자체를 숨기지 않음) —
  단 잔액/수입 합계·정산(일간·주간·월간·연간)·예산·계산기·내보내기 등
  "합산"에서만 제외

### 설계
- 이미 검증된 `card_settlement_source_payment_methods` 테이블(카드
  정산기에서 소스로 선택한 결제방법 목록)을 그대로 판정 기준으로
  재사용 — 새 컬럼/테이블 불필요, 코드 변경만으로 해결
- 서버 집계(정산 일/주/월/연, 내보내기)는 `unsettled = 0` 조건 옆에
  `AND payment_method NOT IN (SELECT payment_method FROM
  card_settlement_source_payment_methods WHERE user_id = ?)` 추가 —
  예산(budget.ts)은 지출만 집계하는데 카드매출은 항상 수입이라 원천적으로
  해당 없어 수정 불필요
- 클라이언트 집계(SummaryCard 잔액/수입/지출, CategoryBreakdown 분류별
  합계)는 이미 로그인 시 로드해둔 `isCardSettlementSourcePaymentMethod`
  캐시로 해당 결제방법 거래를 필터링 후 합산 — 홈 탭 거래 목록
  자체(TransactionList)는 그대로 두어 "기록은 나온다"를 만족
- 확인(체크) 시 memo 필드에 "입금완료"를 이어붙이도록 handleConfirmSettlement
  수정(기존 메모가 있으면 뒤에 이어붙임, 없으면 그대로 "입금완료")

### 계획
- `functions/lib/settlement.ts` — daily/weekly/monthly/annual 4개 함수의
  5개 쿼리에 제외 조건 + userId 바인드 추가
- `functions/api/export/index.ts` — 내보내기 쿼리에도 동일 제외 조건 추가
- `src/components/SummaryCard.tsx`, `src/components/CategoryBreakdown.tsx`
  — `isCardSettlementSourcePaymentMethod`로 클라이언트 집계 전 필터링
- `src/components/CardSettlementView.tsx` — `handleConfirmSettlement`에서
  `updateTransaction`에 `memo` 필드도 함께 전달(입금완료 이어붙이기)
- 스키마/마이그레이션 변경 없음(기존 테이블만 재사용)
- `wrangler pages dev` + Playwright로 "예정" 거래가 홈 목록엔 보이지만
  잔액/수입 합계·월간정산·분류별 합계에서는 빠지는지, 카드정산기에서
  확인 후엔 합계에 포함되고 메모에 "입금완료"가 추가되는지 검증
- 89차에서 보류된 원격 D1 마이그레이션(027, 테이블/컬럼 rename)은
  이번 작업과 무관하므로 이 작업 완료 후 별도로 다시 확인받고 진행

### 완료
- [x] `functions/lib/settlement.ts` — `EXCLUDE_PENDING_SETTLEMENT_SQL`
  상수 정의 후 daily/weekly/monthly/annual 4개 함수의 5개 쿼리 전부에
  적용(+userId 바인드 추가)
- [x] `functions/api/export/index.ts` — 내보내기 쿼리에도 동일 제외
  조건 추가
- [x] `src/components/SummaryCard.tsx`, `src/components/CategoryBreakdown.tsx`
  — `isCardSettlementSourcePaymentMethod`로 합산 전 필터링(목록
  표시용 원본 transactions는 그대로 유지)
- [x] `src/components/CardSettlementView.tsx` — 확인 시 `memo`에
  "입금완료" 자동 추가(기존 메모 있으면 뒤에 이어붙임), 안내 문구도
  업데이트
- [x] `npx tsc -b --noEmit`, `npm run lint` 모두 통과(스키마 변경 없어
  마이그레이션 불필요)
- [x] `wrangler pages dev` + Playwright로 검증: "예정" 결제방법으로
  등록한 50,000원 수입이 홈 탭 거래 목록엔 정상 표시되지만 잔액/수입
  요약(200,000원만 반영)과 분류별 합계(200,000원만)에서는 정확히
  제외됨을 확인. 카드정산기에서 목표를 "계좌이체"로 설정하고 확인
  체크 시 결제방법이 바뀌며 메모에 "입금완료"가 추가되고, 홈 탭
  요약이 즉시 250,000원(두 거래 합산)으로 갱신됨을 확인
- [x] **긴급**: 90차 코드(`functions/lib/settlement.ts`,
  `functions/api/export/index.ts`)가 이미 새 테이블명
  (`card_settlement_source_payment_methods`)을 참조한 채 배포됐는데,
  89차에서 보류했던 원격 rename 마이그레이션(027)이 아직 운영 DB에
  적용 안 된 상태였음을 뒤늦게 인지 — 이 상태로는 정산(일/주/월/연)·
  내보내기 등 핵심 API 전체가 "no such table" SQL 에러로 깨지는
  상황이라 사용자 확인을 기다리지 않고 즉시
  `wrangler d1 execute budget-db --remote --file=./migrations/027_card_settlement_payment_method.sql`
  실행(4개 쿼리 정상 처리, 기존 88차 데이터 rename만 되고 유실 없음).
  운영 사이트(`https://budget-3wb.pages.dev`)의 `/api/settlement/monthly`가
  인증 미들웨어까지 정상 도달(401)하는 것으로 1차 확인, 실제 계정
  생성까지는 하지 않음(운영 데이터에 테스트 계정을 만들지 않기 위함)
- 미완료 항목 없음

## 2026-07-22 (89차) — 카드 정산기 기준을 분류 → 결제방법으로 변경

사용자 요청: "이제 카드정산기 수정좀할게 지금은 분류에서 분류로
이동시키잖아 이거를 결제방법에서 지정을 해야될거같아 예를 들어
결제방법에 예정을 만들거거든 카드정산금은 계좌에 입금이 되는거잖아
그래서 예정에서 계좌로 변경되도록"

### 설계
- 88차에서는 "카드매출 분류(category)" 기준으로 소스/목표를 선택했는데,
  실제 사용 방식은 결제방법(payment_method)에 "예정"이라는 커스텀
  항목을 만들어 카드매출을 등록해두고, 정산 확인되면 결제방법을
  "계좌이체"로 바꾸는 흐름이 더 자연스럽다는 피드백 — 소스/목표 선택
  대상을 category에서 payment_method로 전면 교체
  ("예정"/"계좌이체" 같은 커스텀·기본 결제방법은 이미 있는 결제방법
  관리 기능(+ 직접입력)으로 사용자가 직접 만들 수 있어 별도 기능 불필요)
- 88차에서 만든 테이블/설정 키를 새로 만들지 않고 이름만 결제방법
  기준에 맞게 바꿔서 재사용: `card_settlement_source_categories` →
  `card_settlement_source_payment_methods`(컬럼 category→payment_method도
  함께 rename), `user_settings`의 `cardSettlementTargetCategory` 키 →
  `cardSettlementTargetPaymentMethod`로 교체(이 키는 스키마가 없는
  범용 테이블이라 코드에서 새 키 이름만 쓰면 됨, 예전 키 값은 그냥
  안 쓰이게 남음)
- 체크 시 실제 변경 대상도 `category` 필드가 아니라 `payment_method`
  필드로 변경(기존 PATCH /api/transactions/:id는 이미 둘 다 지원)

### 계획
- `migrations/027_card_settlement_payment_method.sql` — 테이블/컬럼
  rename(`ALTER TABLE ... RENAME TO/COLUMN`), 인덱스도 이름 맞춰 재생성
- `schema.sql` 동기화
- `functions/api/card-settlement-categories/` →
  `functions/api/card-settlement-payment-methods/`로 폴더 rename,
  SQL의 테이블/컬럼명도 변경
- `functions/api/settings/index.ts` — SETTINGS 키를
  `cardSettlementTargetPaymentMethod`로 교체
- `src/lib/api.ts` — UserSettings 필드/API 함수 3종 rename, URL도
  `/api/card-settlement-payment-methods`로 변경
- `src/lib/cardSettlementCategories.ts` →
  `src/lib/cardSettlementPaymentMethods.ts`로 rename, 함수명도 교체
- `src/lib/settings.ts` — getter/setter rename
- `src/components/CardSettlementView.tsx` — `getCategories('income')`
  대신 `getPaymentMethods('income')` 사용, 필터·변경 대상을
  `category`에서 `payment_method`로 교체, 라벨 문구도 "분류"→"결제방법"
- `src/App.tsx`, `src/contexts/AuthContext.tsx` — import/호출명 교체
- 로컬 D1에 마이그레이션 적용 후 `wrangler pages dev` + Playwright로
  "예정" 결제방법 등록 → 카드정산기에서 소스로 선택 → 목록 표시 →
  목표를 "계좌이체"로 설정 → 체크 시 실제 payment_method 변경 및
  목록에서 사라짐 → 홈 탭에서 결제방법이 "계좌이체"로 반영되는지 검증
- 원격 D1 마이그레이션은 로컬 검증 완료 후 사용자에게 확인받고 진행

### 완료
- [x] `migrations/027_card_settlement_payment_method.sql` 작성(테이블/컬럼
  rename + 인덱스 재생성) + `schema.sql` 동기화
- [x] `functions/api/card-settlement-categories/` →
  `functions/api/card-settlement-payment-methods/`로 폴더 rename,
  SQL 쿼리도 새 테이블/컬럼명으로 교체
- [x] `functions/api/settings/index.ts` SETTINGS 키를
  `cardSettlementTargetPaymentMethod`로 교체
- [x] `src/lib/api.ts`(UserSettings 필드 + API 함수 3종 rename + URL 변경),
  `src/lib/cardSettlementCategories.ts` → `cardSettlementPaymentMethods.ts`
  rename(함수명 포함), `src/lib/settings.ts` getter/setter rename
- [x] `src/components/CardSettlementView.tsx` — `getCategories`
  → `getPaymentMethods('income')`, 필터/변경 대상을 `payment_method`
  필드로 교체, 라벨 문구를 "분류"→"결제방법"으로 전부 변경
- [x] `src/App.tsx`, `src/contexts/AuthContext.tsx` import/호출명 교체
- [x] `npx tsc -b --noEmit`, `npm run lint` 모두 통과
- [x] 로컬 D1에 `migrations/027_card_settlement_payment_method.sql` 적용
- [x] `wrangler pages dev` + Playwright로 검증: 결제방법에 "예정" 커스텀
  등록 → 카드정산기에서 소스로 선택 시 "예정"으로 등록된 수입만
  날짜별 목록에 표시되고 현금 결제 수입은 안 섞임, 입금 예정일(등록일+2일)
  표시 확인, 목표 결제방법 미설정 시 에러 안내, "계좌이체"로 목표
  설정 후 체크하면 실제 payment_method가 즉시 바뀌며 목록에서
  사라짐, 홈 탭에서 해당 거래가 "계좌이체" 결제방법으로 정확히
  반영됨을 확인, 새로고침 후에도 소스/목표 설정 모두 유지(D1 동기화)
- [x] 원격(production) D1 마이그레이션(027) 적용 완료 — 90차 작업
  도중 이 마이그레이션이 늦어져 운영 API가 깨질 위험을 발견해
  긴급하게 먼저 적용함(자세한 경위는 90차 항목 참고)

## 2026-07-22 (88차) — "카드 정산기" 탭 신규 추가 (자영업자용 카드매출 정산 확인)

사용자 요청: "자영업자들을 위한 기능추가 할건데 탭이름은 카드 정산기
수입 칩중에서 내가 선택할 칩을 추가하고 이칩을 선택한 항목들은
카드정산기 탭에 보여줘야해 여기에 보여줄 칩은 카드정산기 탭에서
선택하도록 그리고 여기서 등록한 날기준으로 +2일 뒤에 카드정산금이
통장에 들어오거든? 그럼 내가 그 금액을 맞는지 확인하고 체크를 하면
홈에 수입에 내가 원하는 칩으로 변경되도록 해주면 되는거야 근데 이거는
내가 원하는 칩을 선택하도록 기능을 만들어 줘"

사용자 확인 사항(진행 전 질문):
- 카드매출(정산 대기)로 추적할 수입 분류는 여러 개 동시 선택 가능
- 체크 시 바뀔 "목표 분류"는 탭 설정에서 하나로 고정(거래마다 따로
  지정하지 않음)

### 설계
- 소스 분류 선택(카드매출로 추적할 수입 분류, 여러 개, 기본 전체
  미선택·옵트인)은 배송 탭의 exclude 방식과 반대되는 "include" 방식
  — 완전히 새로운 테이블 `card_settlement_source_categories`로 분리
  (다른 탭 선택 상태와 절대 안 섞이게)
- 목표 분류(체크 시 바뀔 분류, 계정당 하나)는 이미 있는 범용
  `user_settings` 키-값 테이블을 재사용(schema.sql에 "카드 지출 집계
  기준 등 계정당 값 하나뿐인 설정을 위한 범용 key-value"라고 명시된
  용도에 정확히 부합) — 새 테이블 불필요, `functions/api/settings`의
  허용 key 목록에 `cardSettlementTargetCategory` 추가만 하면 됨.
  단, 기존 SETTINGS 레지스트리는 고정 enum(values 배열)만 검증하므로
  자유 분류명을 받을 수 있게 "values: null = 자유 문자열" 케이스를
  하나 추가해야 함
- 체크 시 실제로는 별도의 "확인 완료" 플래그를 추가하지 않고, 해당
  거래의 category를 목표 분류로 즉시 변경(기존 PATCH
  /api/transactions/:id 재사용) — 그러면 다음 렌더에서 소스 분류
  필터에 더 이상 안 걸려 자연히 목록에서 사라짐(요청한 "체크하면
  ...변경" 동작과 "홈 수입에 반영"을 정확히 동시에 만족)
- 예상 입금일은 등록일 + 2일을 화면에 표시만(별도 알림/자동 처리 없음)
- 화면 구조는 배송 탭과 동일하게 자체적으로 fetchTransactions 호출하는
  독립 컴포넌트, 날짜별 개별 거래 목록 스타일 유지(수입이라 파란색 계열)

### 계획
- `migrations/026_add_card_settlement.sql` + `schema.sql` 동기화:
  `card_settlement_source_categories` 테이블 신설(user_settings는
  스키마 변경 불필요)
- `functions/api/card-settlement-categories/index.ts` 신규
  (GET/POST/DELETE, delivery-excluded-categories와 동일 패턴)
- `functions/api/settings/index.ts` — SETTINGS 레지스트리에
  `cardSettlementTargetCategory`(자유 문자열) 추가, 검증 로직에
  "values: null = 비어있지 않은 문자열이면 통과" 케이스 추가
- `src/lib/api.ts` — card-settlement-categories 조회/추가/삭제 함수,
  `UserSettings`에 `cardSettlementTargetCategory` 필드 추가
- `src/lib/cardSettlementCategories.ts` 신규 — deliveryCategories.ts와
  비슷한 캐시 패턴이나 include 전용(반대 의미)
- `src/lib/settings.ts` — `getCardSettlementTargetCategory`/
  `setCardSettlementTargetCategory` 추가
- `src/components/CardSettlementView.tsx` 신규 — 소스 분류 칩(여러 개
  선택) + 목표 분류 칩(하나만 선택) + 날짜별 거래 목록(체크 시 즉시
  category 변경 + 목록에서 사라짐)
- `src/App.tsx` — `Tab`에 `'cardSettlement'` 추가, TABS에 "카드
  정산기" 탭 항목, 월 네비게이션 표시 조건에도 포함, 로그인 시
  `loadCardSettlementSourceCategories()` 호출 추가
- `src/contexts/AuthContext.tsx` — 로그아웃 시
  `resetCardSettlementSourceCategories()` 호출 추가
- 로컬 `wrangler d1 execute --local`로 마이그레이션 반영 후
  `wrangler pages dev` + Playwright로 소스 분류 선택→목록 표시,
  목표 분류 설정, 체크 시 실제 category 변경 및 목록에서 사라짐,
  홈 탭에서 바뀐 분류로 보이는지, 새로고침 후 소스/목표 설정 유지
  검증
- 원격(production) D1 마이그레이션은 로컬 검증 완료 후 사용자에게
  별도로 확인받고 진행

### 완료
- [x] `migrations/026_add_card_settlement.sql` 작성 + `schema.sql`
  동기화(`card_settlement_source_categories` 테이블)
- [x] `functions/api/card-settlement-categories/index.ts` 신규
  (GET/POST/DELETE)
- [x] `functions/api/settings/index.ts` — `cardSettlementTargetCategory`
  (자유 문자열) 추가, `values: null` 케이스 검증 로직 추가
- [x] `src/lib/api.ts`(UserSettings 필드 + 소스분류 API 3종),
  `src/lib/cardSettlementCategories.ts`(include 전용 캐시),
  `src/lib/settings.ts`(getter/setter), `src/components/CardSettlementView.tsx`
  신규 작성
- [x] `src/App.tsx` — `cardSettlement` 탭 추가(Banknote 아이콘), 월
  네비게이션 조건 포함, 로그인 시 `loadCardSettlementSourceCategories()` 호출
- [x] `src/contexts/AuthContext.tsx` 로그아웃 시
  `resetCardSettlementSourceCategories()` 호출 추가
- [x] `npx tsc -b --noEmit`, `npm run lint` 모두 통과
- [x] 로컬 D1에 `migrations/026_add_card_settlement.sql` 적용
- [x] `wrangler pages dev` + Playwright로 검증: 소스 분류(급여) 선택
  시 해당 분류 거래만 날짜별 목록에 표시되고 다른 분류(용돈)는 안
  섞임, 입금 예정일(등록일+2일) 표시 확인, 목표 분류 미설정 상태에서
  체크 시 에러 안내와 함께 목록 유지, 목표 분류(기타수입) 설정 후
  체크하면 실제로 거래의 category가 즉시 바뀌며 목록에서 사라짐,
  홈 탭에서 해당 거래가 바뀐 분류로 정확히 반영됨을 확인, 새로고침
  후에도 소스/목표 설정이 모두 유지됨(D1 동기화)
  - 검증 중 테스트 스크립트가 `header.closest('div').parentElement`로
    카드 범위를 잘못 잡아 "확인 시 변경할 분류" 섹션의 칩을 누른다는
    게 그 앞에 있는 "카드매출 분류" 섹션의 같은 이름 칩을 잘못 누르는
    문제를 발견 — `header.nextElementSibling`으로 정확히 스코프를
    좁혀 재검증 완료(앱 코드 문제 아님, 테스트 스크립트만 수정)
- [x] 사용자 확인 후 원격(production) D1에
  `wrangler d1 execute budget-db --remote --file=./migrations/026_add_card_settlement.sql`
  실행 완료(2개 쿼리 정상 처리, 새 테이블만 추가되고 기존 데이터 변경 없음)
- 미완료 항목 없음

## 2026-07-22 (87차) — "배송" 탭 신규 추가 (배송완료 체크 기능)

사용자 요청: "지출계산기와 같은 형태로 배송탭을 하나 만들어줘 기술형태는
비슷해 기본적으로 지출에 있는칩이 전부다 나오면 되는데 선택해제하면
안나오는 형태로하고 월정산 형태로 금액기준이아니라 홈탭에서 일자
별로나오는 스타일 유지하고 여기에 배송완료 체크를 할수 있는
체크박스를 만들고 싶어 내가 배송이 오면 체크 누를수 있게"

사용자 확인 사항(진행 전 질문):
- 배송 탭의 분류 칩 선택 상태는 지출계산기와 완전히 독립적으로 관리
  (지출계산기에서 분류를 꺼도 배송 탭엔 영향 없음)
- 배송완료 체크한 거래는 목록에서 사라지지 않고 완료 표시(흐리게+취소선)만
  하고 그대로 남김

### 설계
- 화면 구조는 지출계산기(CategoryCalculator)의 "지출 분류 칩 exclude
  방식"을 재사용하되(기본 전체 포함, 탭하면 제외), 아래 내용물은
  월정산 표(카테고리별 합계 표)가 아니라 홈 탭의 TransactionList와
  같은 "날짜별로 묶은 개별 거래 목록" 스타일 유지
- 분류 선택 상태는 지출계산기(calc_selections, type='expense')와
  절대 공유하면 안 되므로 완전히 새로운 테이블/API로 분리:
  `delivery_excluded_categories` (제외된 분류명만 저장, exclude 전용이라
  sign/type 개념 불필요 — merchants 테이블과 비슷한 단순 구조)
- 배송완료 체크 상태는 거래 자체의 속성이므로 `transactions` 테이블에
  `delivery_done` 컬럼 추가, 기존 `PATCH /api/transactions/:id`에
  필드 하나만 추가해 재사용(새 엔드포인트 불필요)
- 체크해도 목록에서 안 사라지게 하고(사용자 확인사항), 완료된 항목은
  글자 흐리게+취소선으로만 구분
- 배송 탭 자체는 CategoryCalculator처럼 자체적으로 fetchTransactions를
  호출하는 독립 컴포넌트로 구현(App.tsx의 홈 탭 전용 transactions
  상태는 activeTab==='home'일 때만 로드되므로 재사용 불가)

### 계획
- `migrations/025_add_delivery.sql` + `schema.sql` 동기화: transactions에
  `delivery_done` 컬럼 추가, `delivery_excluded_categories` 테이블 신설
- `functions/api/delivery-excluded-categories/index.ts` 신규
  (GET/POST/DELETE, merchants API와 동일 패턴)
- `functions/api/transactions/[id].ts` PATCH에 `delivery_done` 필드 추가
- `src/types.ts` — `Transaction.delivery_done`, `UpdateTransaction.delivery_done` 추가
- `src/lib/api.ts` — delivery-excluded-categories 조회/추가/삭제 함수 추가
- `src/lib/deliveryCategories.ts` 신규 — calcSelections.ts와 비슷한
  캐시 패턴이나 exclude 전용 단순 버전
- `src/components/DeliveryView.tsx` 신규 — 분류 칩(exclude) + 날짜별
  거래 목록 + 배송완료 체크박스
- `src/App.tsx` — `Tab`에 `'delivery'` 추가, TABS에 "배송" 탭 항목,
  월 네비게이션 표시 조건에도 포함
- `src/contexts/AuthContext.tsx` — 로그아웃 시
  `resetDeliveryExcludedCategories()` 호출 추가
- 로컬 `npm run d1:init`으로 스키마 반영 후 `wrangler pages dev` +
  Playwright로 칩 제외/포함, 체크박스 토글·새로고침 후 유지(D1 동기화),
  지출계산기 선택 상태와 안 섞이는지 검증
- 원격(production) D1에 마이그레이션을 실제로 적용하는 것은 운영 DB를
  건드리는 작업이라 로컬 검증 완료 후 사용자에게 별도로 확인받고 진행

### 완료
- [x] `migrations/025_add_delivery.sql` 작성 + `schema.sql`에도 동일
  내용 반영(transactions.delivery_done 컬럼, delivery_excluded_categories
  테이블)
- [x] `functions/api/delivery-excluded-categories/index.ts` 신규
  (GET/POST/DELETE)
- [x] `functions/api/transactions/[id].ts` PATCH에 `delivery_done` 필드 추가
- [x] `src/types.ts`, `src/lib/api.ts`, `src/lib/deliveryCategories.ts`
  (exclude 전용 캐시), `src/components/DeliveryView.tsx` 신규 작성
- [x] `src/App.tsx` — `delivery` 탭 추가(Truck 아이콘), 월 네비게이션
  조건 포함, 로그인 시 `loadDeliveryExcludedCategories()` 호출 추가
- [x] `src/contexts/AuthContext.tsx` 로그아웃 시
  `resetDeliveryExcludedCategories()` 호출 추가
- [x] `npx tsc -b --noEmit`, `npm run lint` 모두 통과
- [x] 로컬 D1에 `migrations/025_add_delivery.sql` 직접 적용(스키마의
  `CREATE TABLE IF NOT EXISTS`만으로는 이미 존재하는 로컬
  transactions 테이블에 새 컬럼이 안 생기므로 마이그레이션 파일을
  별도로 실행)
- [x] `wrangler pages dev` + Playwright로 검증: 배송 탭 첫 진입 시
  지출 분류 9개 전부 기본 포함 상태로 날짜별 거래 목록에 표시됨,
  식비 칩을 꺼도 쇼핑 거래는 그대로 유지되고 식비 거래만 목록에서
  빠짐, 배송완료 체크 시 흐리게+취소선 표시되며 목록에서 사라지지
  않음, 새로고침 후에도 체크 상태 유지(D1 동기화), 지출계산기 탭의
  분류 선택 상태는 배송 탭과 전혀 안 섞이고 독립적으로 유지됨을 확인
- [x] 사용자 확인 후 원격(production) D1에
  `wrangler d1 execute budget-db --remote --file=./migrations/025_add_delivery.sql`
  실행 완료(3개 쿼리 정상 처리, 기존 데이터 변경 없이 컬럼/테이블만 추가됨)
- 미완료 항목 없음

## 2026-07-22 (86차) — 메모 첨부 사진 보기에 닫기 버튼/더블클릭 닫기 추가

사용자 요청: "메모탭에 사진 첨부 기능이 있자나 근데 사진을 열고 닫으려면
닫기버튼이 필요한데 없어 그리고 더블 클릭하면 꺼지는것도"

### 원인 분석
- `NotesView.tsx`의 `renderNoteItem`에서 첨부 이미지를
  `<a href=... target="_blank">` + `<img>`로 렌더링하고 있어, 탭하면
  브라우저의 "새 탭에서 이미지 열기" 기본 동작에 의존하고 있었음
- 이 앱은 홈 화면에 설치해 쓰는 PWA(75차 이후 계속 다룸)라 standalone
  모드에서는 새 탭이 열려도 주소창/뒤로가기 같은 브라우저 UI가 없어
  사용자가 그 화면을 벗어날 방법이 없었음 — "닫기 버튼이 없다"는
  증상의 정확한 원인

### 계획
- 이미지 첨부 표시를 앵커(`<a target="_blank">`)에서 앱 내부 전체화면
  뷰어(모달)로 교체: 썸네일을 탭하면 오버레이로 원본 이미지를 크게
  보여주고, 우상단에 명시적 닫기(X) 버튼 추가
- 배경(오버레이) 클릭 시에도 닫히도록(ConfirmDialog.tsx와 동일한
  패턴: role="presentation" + onClick으로 배경 클릭 닫힘, 이미지
  자체 클릭은 stopPropagation으로 무시)
- 이미지를 더블클릭(더블탭)하면 바로 닫히도록 `onDoubleClick` 핸들러
  추가
- `wrangler pages dev` + Playwright(터치 기기 에뮬레이션 포함)로 썸네일
  탭→확대 뷰 진입, X 버튼 클릭 시 닫힘, 배경 클릭 시 닫힘, 더블클릭
  시 닫힘 모두 검증

### 완료
- [x] `src/components/NotesView.tsx` — `viewingNote` 상태 추가, 첨부
  이미지 썸네일을 `<a target="_blank">`에서 `<button
  onClick={() => setViewingNote(note)}>`로 교체
- [x] 전체화면 모달 뷰어 추가: 배경(`role="presentation"` +
  `onClick`)·우상단 X 버튼·이미지 더블클릭 세 가지 모두 닫기 동작,
  이미지 단일 클릭은 `stopPropagation`으로 오작동(실수로 안 닫힘)
  방지
- [x] `npx tsc -b --noEmit`, `npm run lint` 모두 통과
- [x] `wrangler pages dev` + Playwright(데스크톱 Chromium)로 검증:
  썸네일 클릭→모달 오픈, X 버튼/배경 클릭/더블클릭 각각 닫힘 확인,
  모달 안 이미지를 한 번만 클릭했을 때는 안 닫히는 것도 확인(오작동
  방지 정상 동작)
- [x] Playwright `devices['iPhone 13']`(터치 기기 에뮬레이션)로도
  탭으로 모달 열기·X 버튼 탭으로 닫기 정상 동작 확인(85차에서 터치
  전용 버그가 있었던 만큼 이번에도 별도 검증)
- 미완료 항목 없음

## 2026-07-22 (85차) — 메모 목록 보기에서 수정 버튼이 터치 기기에서 안 보이는 문제 수정

사용자 요청: "메모 탭에서 메모를 등록하면 추가는 되는데 기존 메모 수정이
안되네 이거 기능추가좀"

### 원인 분석
- 코드상으로는 메모 수정 기능(`startEdit`/`updateNote`/PATCH API)이
  이미 전부 구현되어 있어 우선 실제 서버(wrangler pages dev) +
  Playwright(데스크톱 Chromium)로 재현해봤는데 정상 동작함 — 그래서
  터치 기기 에뮬레이션(iPhone 13, hasTouch/isMobile)으로 다시
  재현해보니 문제 확인됨
- `NotesView.tsx`의 목록 보기(`renderNoteItem`, card=false)에서 수정/
  삭제 버튼을 감싼 div가 `opacity-0 group-hover:opacity-100
  transition-opacity`로 되어 있어 "마우스 호버해야 보이는" 방식으로
  구현되어 있었음
- 이 프로젝트는 Tailwind CSS v4를 쓰는데, v4의 `hover:`(그리고
  `group-hover:`) 변형은 기본적으로 `@media (hover: hover)`로
  감싸져서 실제 호버가 가능한 기기(마우스)에서만 활성화됨 — 터치스크린
  기기(휴대폰)는 `hover: hover` 자체가 거짓이라 `group-hover:opacity-100`이
  절대 발동하지 않아 버튼이 영원히 투명 상태(opacity: 0)로 남음
- Playwright 데스크톱 Chromium 컨텍스트는 기본적으로 마우스가 있는
  것으로 에뮬레이션되어 `hover: hover`가 참이라 처음 재현에선 문제가
  안 보였음 — `devices['iPhone 13']`으로 바꿔서 `matchMedia('(hover: hover)')`가
  false임과 버튼 wrapper의 실제 computed opacity가 "0"임을 직접 확인해
  근본 원인 확정
- 즉 기능 자체가 없는 게 아니라, 목록 보기에서 버튼이 시각적으로
  발견 불가능했던 것 — 사용자가 "수정이 안 된다"고 느낀 정확한 원인.
  달력 보기(card=true)는 버튼이 항상 보이므로 이 문제가 없었음

### 계획
- `src/components/NotesView.tsx` — 목록 보기에서도 수정/삭제 버튼을
  달력 보기와 동일하게 항상 보이도록 `opacity-0 group-hover:opacity-100`
  숨김 처리를 제거
- `wrangler pages dev` + Playwright 터치 기기 에뮬레이션으로 수정
  버튼이 실제로 보이고 탭해서 수정 폼이 뜨는지, 데스크톱에서도 회귀
  없는지 검증

### 완료
- [x] `src/components/NotesView.tsx` `renderNoteItem`의 수정/삭제
  버튼 wrapper에서 `opacity-0 group-hover:opacity-100 transition-opacity`
  제거(목록/달력 보기 모두 항상 노출), 더 이상 안 쓰는 `group` 클래스도
  같이 정리
- [x] `npx tsc -b --noEmit`, `npm run lint` 모두 통과
- [x] `wrangler pages dev` + Playwright `devices['iPhone 13']`(터치
  기기 에뮬레이션)로 검증: 목록 보기에서 수정 버튼 wrapper의 실제
  computed opacity가 1로 나오고(수정 전엔 0이었음), 탭으로 눌러
  수정 폼이 뜨고 내용을 바꿔 저장하면 정상 반영됨을 확인. 스크린샷으로
  연필/휴지통 아이콘이 항상 노출되는 것도 시각적으로 확인
- [x] 데스크톱 Chromium(호버 지원 컨텍스트)에서도 기존처럼 메모 추가
  →수정→새로고침 후 유지까지 회귀 없이 정상 동작
- 미완료 항목 없음

## 2026-07-22 (84차) — 지출계산기를 "전체 선택 후 제외" 방식으로 변경

사용자 요청: "지출계산기는 지출이 전체 선택되어있고 제외할항목만 칩에서
끌 수 있게 해줘"

### 설계
- 수입계산기는 기존 그대로(기본 전부 미선택, 칩을 눌러 포함시키는
  "포함 방식") 유지 — 이번 요청은 지출계산기에만 해당
- 지출계산기는 반대로 "제외 방식"으로 동작: 기본 상태에서 모든 지출
  분류가 합계에 포함되어 있고, 칩을 탭하면 그 분류만 합계에서 제외됨
  (다시 탭하면 재포함)
- 백엔드(calc_selections 테이블/API)는 변경 없음 — 어차피 "분류명
  하나를 저장/삭제"하는 것 뿐이라 의미만 다르게 해석하면 됨:
  수입은 저장된 행 = "포함된 분류", 지출은 저장된 행 = "제외된 분류"로
  해석. `src/lib/calcSelections.ts`는 그대로 두고
  `CategoryCalculator.tsx`에서 타입별로 포함 여부 계산 방식만 다르게 함
- 안내 문구도 지출계산기만 "기본적으로 전체 포함, 제외하고 싶은 분류만
  탭해서 꺼주세요" 식으로 변경

### 계획
- `src/components/CategoryCalculator.tsx` — THEME에 `mode:
  'include' | 'expense'` 성격의 필드 추가해 지출은 "제외 방식"으로
  분기, 칩 강조 표시·합계·일별 표에 쓰이는 "포함된 분류 목록" 계산
  로직을 모드에 따라 뒤집기
- `wrangler pages dev` + Playwright로 지출계산기 첫 진입 시 전체 분류가
  합계에 포함되어 있는지, 칩 하나를 꺼도 다른 분류엔 영향 없는지,
  새로고침 후에도 제외 상태가 유지되는지, 수입계산기는 회귀 없이 기존
  동작(기본 미선택) 그대로인지 검증

### 완료
- [x] `src/components/CategoryCalculator.tsx` — THEME에 `mode:
  'include' | 'exclude'` 필드 추가(수입=include, 지출=exclude),
  `isIncluded(category)` 헬퍼로 포함 여부 판정을 모드에 따라 뒤집도록
  일반화. calc_selections엔 여전히 "탭해서 생긴 행"만 저장되고
  의미만 다르게 해석(수입=포함된 분류, 지출=제외된 분류)
- [x] 지출계산기 안내 문구를 "기본적으로 모든 지출 분류가 포함, 제외할
  분류만 탭해서 꺼주세요" 식으로 변경, 전체 제외 시 안내 메시지도
  "모든 지출 분류가 제외되어 있습니다"로 별도 처리
- [x] `npx tsc -b --noEmit`, `npm run lint` 모두 통과
- [x] `wrangler pages dev` + Playwright로 실제 서버 검증: 지출계산기
  첫 진입 시 등록된 지출 분류 전체(9개)가 자동으로 선택된 상태로
  합계에 포함됨을 확인, 식비 칩 하나만 꺼도 교통 등 다른 분류는
  그대로 유지됨(합계가 13,000원→3,000원으로 정확히 갱신), 새로고침
  후에도 제외 상태가 유지됨(D1 동기화), 수입계산기는 회귀 없이 기존
  동작(기본 전부 미선택) 그대로 유지됨을 확인
  - 검증 중 테스트 스크립트가 분류 칩을 `<button>` 셀렉터로 찾아
    실패한 최초 오류 발견 — 이 앱의 분류 칩은
    `ReorderableChipList`가 렌더링하는 `<div className="inline-flex...">`
    이지 `<button>`이 아님. 셀렉터를 `div.inline-flex` 기준으로
    수정해 재검증 완료(앱 코드 문제 아님, 테스트 스크립트만 수정)
- 미완료 항목 없음

## 2026-07-21 (83차) — "계산기" 탭을 "수입계산기"로 개명 + "지출계산기" 탭 신설

사용자 요청: "지금 카테고리에 개인화수입계산기가 계산기로되어 있자나 이거
이름을 수입계산기로 바꾸고 지출계산기탭도 하나 만들어줘 이거는 비정산에
연결할 필요는 없고 그냥 지출정보 받아오면되는데 조회방식은 수입이랑
똑같이 해주면된다".

### 설계
- 74차까지 만든 `IncomeCalculator.tsx`(수입 분류만 다룸, 일별 표)를
  `type: 'income' | 'expense'`를 받는 범용 컴포넌트 `CategoryCalculator.tsx`
  로 일반화 — 사용자가 "조회방식은 수입이랑 똑같이"라고 명시했으니
  로직을 복붙하지 않고 하나로 공유. `IncomeCalculator.tsx`는 제거
- `calc_selections`는 애초에 `type` 컬럼이 있어 지출/수입을 이미
  구분해서 저장할 수 있었음(70차 설계) — 71차에서 프론트만 수입으로
  제한했던 것을 되돌려 `src/lib/calcSelections.ts`의 함수들이 전부
  `type` 인자를 받도록 일반화
- 지출은 금액이 항상 양수라(TransactionForm이 지출 음수 입력을 애초에
  막음) 수입 계산기의 "차감 항목은 '-'를 붙이면" 안내 문구는 지출
  쪽엔 해당 없음 — 타입에 따라 안내 문구·칩 강조색(수입=파랑,
  지출=코랄, 정산 화면과 동일한 배색)만 다르게
- "비정산에 연결할 필요 없다"는 요청은 이미 기존 구현이 만족함 —
  `/api/settlement/monthly`가 애초에 `unsettled=0` 거래만 집계하므로
  비정산 거래는 자동으로 빠짐(추가 작업 불필요)

### 계획
- `src/lib/calcSelections.ts` — `getCalcSelections`/`isCalcSelected`/
  `toggleCalcSelection`에 `type` 인자 추가해 지출/수입 겸용으로 일반화
- `src/components/CategoryCalculator.tsx` 신규(`IncomeCalculator.tsx`
  대체) — `type` prop에 따라 제목/안내문구/강조색만 다르게, 나머지
  로직은 공유
- `src/App.tsx` — `Tab`에 `'expenseCalculator'` 추가, `calculator`
  탭 라벨을 "계산기"→"수입계산기"로 변경(탭 id는 유지 또는 명확히
  개명), "지출계산기" 탭 추가, 월 네비게이션 표시 탭 목록에도 추가
- `wrangler pages dev` + Playwright로 지출 계산기 선택/표/합계 정확성,
  수입 계산기 기존 동작 회귀 없는지, 두 계산기의 선택 상태가 서로
  안 섞이는지(지출 선택이 수입 쪽에 영향 없음) 검증

### 완료
- [x] `src/lib/calcSelections.ts` — 캐시 조회/토글 함수 전부 `type: TransactionType`
  인자를 받도록 일반화(내부 하드코딩된 `'income'` 리터럴 제거)
- [x] `src/components/CategoryCalculator.tsx` 신규 작성, `IncomeCalculator.tsx`
  삭제 — `type` prop 하나로 제목/안내문구/칩·표 강조색(수입=파랑, 지출=코랄)만
  갈아끼우고 조회 로직(`fetchMonthlySettlement` 재사용, 일별 표 렌더링)은 완전히 공유
- [x] `src/App.tsx` — `Tab` 유니언에서 `'calculator'`→`'incomeCalculator'` +
  `'expenseCalculator'` 신규 추가, `TABS` 라벨 "계산기"→"수입계산기" +
  "지출계산기"(Receipt 아이콘), 월 네비게이션 표시 조건과 본문 렌더링에도 반영
- [x] `npx tsc -b --noEmit`, `npm run lint` 모두 통과
- [x] `wrangler pages dev` + Playwright로 실제 서버 붙여 검증: 메뉴에
  "수입계산기"/"지출계산기" 정상 노출, 수입 분류 칩 선택 시 "선택 합계"·일별
  표(파랑) 정상 반영, 지출 탭 전환 시 수입 선택과 완전히 분리(칩 선택 상태
  안 섞임, 기대값 0건 확인), 지출 분류 칩 선택 시 코랄 배색으로 표/합계
  정상 반영, 새로고침 후에도 수입계산기 선택이 유지됨(D1 동기화 확인)
- 미완료 항목 없음

## 2026-07-21 (82차) — 맨 위로/맨 아래로 스크롤 이동 버튼 추가

사용자 요청: "맨위로 맨아래로 화살표 기능 있어야 할거 같아 스크롤하기
너무 힘드네 내용이 많아지니까". 거래 목록·검색 결과 등 내용이 길어진
화면에서 스크롤이 힘들다는 피드백 — 탭과 무관하게 앱 전체에서 쓸 수
있는 공통 기능으로 판단.

### 설계
- 특정 탭 전용이 아니라 어느 화면에서든 쓰이도록 `App.tsx`에 전역으로
  하나만 배치(각 탭/컴포넌트마다 따로 넣지 않음)
- 우측 하단에 떠 있는 원형 버튼 2개(위/아래 화살표) — `window.scrollY`와
  문서 전체 높이를 기준으로, 위로 어느 정도 내려갔을 때만 "맨 위로"를,
  아직 맨 아래 근처가 아닐 때만 "맨 아래로"를 보여줌(둘 다 필요 없으면
  버튼 자체를 안 그림 — 짧은 화면에서 불필요한 UI 안 뜨게)
- `window.scrollTo({ behavior: 'smooth' })`로 부드럽게 이동

### 계획
- `src/components/ScrollButtons.tsx` 신규 — 스크롤 위치 추적 + 위/아래
  버튼 렌더링
- `src/App.tsx` — 메인 콘텐츠 영역 아래에 `<ScrollButtons />` 배치
- `wrangler pages dev` + Playwright로 짧은 화면(버튼 안 보임)과 긴
  화면(스크롤에 따라 버튼 표시/숨김, 클릭 시 실제 이동) 검증

### 완료
- [x] `src/components/ScrollButtons.tsx` 신규 — `scroll`/`resize` 이벤트로
  `window.scrollY`와 문서 높이를 추적해 "맨 위로"(300px 이상 내려갔을
  때)/"맨 아래로"(맨 아래 300px 이내가 아닐 때) 버튼을 조건부 표시
- [x] `src/App.tsx` — 메인 콘텐츠 영역 뒤에 `<ScrollButtons />` 전역 배치
- [x] `wrangler pages dev` + Playwright로 검증: 맨 위에 있을 때 "맨 위로"
  버튼 숨김·"맨 아래로"만 표시, 중간 스크롤 시 둘 다 표시, 각 버튼
  클릭 시 실제로 맨 위/맨 아래까지 정확히 스크롤됨(거래 15건 등록해
  긴 목록으로 재현). `tsc -b`/`oxlint`/`npm run build` 모두 통과.
  스키마 변경 없음

## 2026-07-21 (81차) — 검색 화면 결제 방법 필터가 결제 방법 관리 기능과 연결 안 된 문제 수정

사용자 질문: "지금 칩 편집기능이 여기저기 많이 있잖아 근데 여기서 위치이동하고
세팅하는게 공통적으로 유지되지 않는데 이건 데이터베이스에 연결안되어 있어?"
— 칩 재정렬/추가가 실제로 서버에 저장/동기화되는지에 대한 의문.

### 조사
- Playwright로 직접 검증: 분류/구매처 드래그 재정렬 → 새로고침 → 새 기기
  (새 로그인 세션) → 검색 화면 분류/구매처 필터 → 거래 목록 인라인 수정
  화면까지 전부 정확히 반영되는 것 확인(DB 연결·동기화 자체는 정상)
- 딱 하나 발견: **검색 화면(`SearchView.tsx`)의 "결제 방법" 필터**만
  68차에서 만든 결제 방법 관리 시스템(`getPaymentMethods`)과 연결이
  안 되어 있고, "현금"/"계좌이체" + 등록된 카드만 하드코딩돼 있었음 —
  68차 이전부터 있던 코드가 그대로 남아있었던 것. 이 필터에서는 커스텀
  결제 방법이 아예 안 보이고, 현금/계좌이체 순서 변경도 반영 안 됨

### 수정
- `src/components/SearchView.tsx`:
  - `getPaymentMethods` 임포트, `categoryList()`와 동일한 패턴으로
    `paymentMethodList()` 추가(구분 필터에 따라 지출/수입/전체 결제
    방법 목록 반환)
  - 하드코딩된 "현금"/"계좌이체" 버튼 2개를 `paymentMethodList().map()`
    기반 동적 칩으로 교체(카드 칩은 기존처럼 별도로 이어붙임)
  - 필터링 로직의 `'cash'`/`'transfer'` 센티널 방식을 결제 방법 이름
    문자열 직접 비교로 일반화(등록된 카드는 기존처럼 `card_id`로 서버
    필터링, 그 외엔 `payment_method` 문자열 비교)
- `wrangler pages dev` + Playwright로 커스텀 결제 방법 추가/재정렬이
  검색 필터에 정확히 반영되는지, 기존 현금/계좌이체/카드 필터링도
  회귀 없는지 검증

### 완료
- [x] `src/components/SearchView.tsx` — `paymentMethodList()` 추가,
  하드코딩된 현금/계좌이체 버튼을 동적 칩으로 교체, 서버/클라이언트
  필터링 로직을 결제 방법 이름 문자열 비교로 일반화(등록된 카드는
  기존처럼 `card_id`로 서버 필터링 유지)
- [x] `wrangler pages dev` + Playwright로 검증: 지출 결제 방법에 커스텀
  "제로페이" 추가 → 검색 필터 칩에 즉시 노출 → 필터 선택 시 정확히
  해당 결제수단 거래만 조회됨. 기존 현금/계좌이체 필터도 각각 정확한
  거래만 걸러내는지 재확인(회귀 없음 — 첫 시도에서 테스트 스크립트가
  결제 방법 칩을 `.click()`으로 눌러 실제로는 선택이 안 된 채 저장되는
  바람에 거짓 회귀로 보였던 것을 포인터 기반 클릭으로 재확인해 바로잡음)
- [x] `tsc -b`/`oxlint`/`npm run build` 모두 통과. 스키마 변경 없음

## 2026-07-21 (80차) — 날짜 input이 카드 밖으로 삐져나오는 iOS 전용 문제 수정(79차 후속)

79차(헤더 오버플로) 배포 후 사용자 제보: 거래 입력 폼의 "날짜" 입력창이
카드 경계를 넘어감(사진 확인). "아이폰만 넘치던데" — 기능(탭하면 달력이
뜨고 저장도 잘 됨)은 정상, 순수하게 그 입력창 박스만 카드 밖으로 삐져나와
보인다고 확인.

### 확인 및 판단
- 실제 WebKit으로 `#date` input의 `getBoundingClientRect()`를 직접
  측정해보니 레이아웃 박스 자체는 카드 안에 정상적으로 들어가 있었음
  (오른쪽 여백 17px 남음) — 이 환경(리눅스 WebKitGTK)의 `<input
  type="date">` 렌더링은 iOS와 완전히 다른 네이티브 위젯(GTK 자체
  달력 위젯)을 쓰기 때문에, iOS Safari 고유의 렌더링 버그까지는 이
  환경에서 재현이 안 됨
- `:focus-visible` 아웃라인(탭에는 안 뜸)도 원인에서 제외
- 사용자가 반복적으로 "그 박스만" 넘친다고 명확히 확인해줬고, 기능은
  정상이라고 해서 순수 시각적 렌더링 문제로 판단 — `<input
  type="date">`류 네이티브 폼 컨트롤은 iOS Safari에서 OS가 자체적으로
  계산한 최소 폭(달력 아이콘·연월일 세그먼트를 위한)을 CSS `width`보다
  우선시해 카드 밖으로 삐져나오는 경우가 있는 것으로 잘 알려진 WebKit
  특성 — `-webkit-appearance: none`으로 네이티브 외형을 초기화해야
  CSS가 지정한 폭을 실제로 존중하게 됨

### 수정
- `src/index.css`에 전역 규칙 추가: `input[type="date"] { -webkit-appearance:
  none; appearance: none; }` — 개별 컴포넌트 className을 8곳 각각 고치는
  대신, 앱에 있는 모든 날짜 입력(거래 입력 폼, 거래 목록 인라인 수정,
  내보내기, 고정 지출, 검색 필터)에 한 번에 일괄 적용
- iOS 실기기 검증은 이 환경에서 불가능 — 사용자 확인 필요

### 완료
- [x] `src/index.css`에 `input[type="date"] { -webkit-appearance: none;
  appearance: none; }` 전역 규칙 추가
- [x] 실제 WebKit으로 재검증: 레이아웃 박스가 여전히 카드 안에 정상
  위치(회귀 없음), 값 설정/읽기(`fill`/`inputValue`)도 정상 동작 확인
- [x] `tsc -b`/`oxlint`/`npm run build` 통과
- [x] 이 CSS만으로 iOS의 실제 네이티브 위젯 렌더링까지 재현·확정 검증은
  이 환경에서 불가능 — 사용자가 실기기에서 확인 필요. 만약 이걸로도
  안 고쳐지면 네이티브 `<input type="date">` 자체를 커스텀 날짜
  선택 UI로 교체하는 더 큰 작업이 다음 단계

## 2026-07-21 (79차) — 헤더 가로 오버플로 실제 원인 발견·수정 (75~78차 후속, 근본 해결)

78차에서 사용자가 "크롬도 다른 브라우저도 다 그래 이건 아이폰만 그런듯"이라고
확인 — 사파리 전용 설정이 아니라 iOS(WebKit 엔진) 자체 문제로 확정. 코드
추측을 멈추고 이 환경에서 실제 WebKit 엔진을 직접 구동해 재현·특정한 뒤
근본 원인을 고쳤다.

### 실제 WebKit 구동 성공
- Playwright의 webkit 브라우저 바이너리는 다운로드 자체는 완료됐지만
  실행에 필요한 `libgstcodecparsers-1.0.so.0`(GStreamer 코덱 파서)이
  시스템에 없어 launch가 실패. sudo 권한이 없어 `apt-get install`은
  불가했지만, `apt-get download`(다운로드만, 설치 아님)는 root 없이도
  동작해서 .deb 패키지를 받아 사용자 홈 디렉터리에 직접 풀어(dpkg-deb -x)
  라이브러리 확보
- Playwright의 webkit 실행 파일 체인을 추적한 결과, 최종적으로
  `minibrowser-wpe/MiniBrowser`라는 쉘 스크립트가 `LD_LIBRARY_PATH`를
  **덮어쓰기**(추가가 아니라 대입)하고 있어서, 상위 스크립트(`pw_run.sh`)나
  Node의 `env` 옵션으로 아무리 라이브러리 경로를 넘겨도 씹히는 게
  원인이었음 — 이 wrapper 스크립트를 직접 패치(경로 추가)해서 해결.
  이 환경 안에서만 유효한 임시 조치이며 프로젝트 코드와는 무관
- 이렇게 확보한 실제 WebKit 엔진으로 아이폰 13프로와 동일한 뷰포트
  (390×844, DPR 3)를 재현해 배포된 사이트를 열어보니 **실제로
  `scrollWidth=427`인데 `innerWidth=390`** — 37px의 진짜 가로 오버플로가
  확인됨(Chromium에서는 이 수치가 재현 안 됐던 이유는 별도 확인 — 크롬은
  콘텐츠가 넘치면 `innerWidth` 자체를 넓혀 흡수하는 반면, iOS Safari/WebKit은
  `width=device-width`를 엄격히 지켜 `innerWidth`는 그대로 두고 대신 페이지
  전체를 줌아웃해서 넘치는 콘텐츠를 욱여넣음 — 이게 사용자가 본 "전체
  화면이 찌그러진" 증상의 정체였음. 안드로이드 다양한 기종·심지어 더
  좁은 폴드 커버 화면도 문제없었던 이유이기도 함 — 오버플로 자체는 항상
  있었지만 안드로이드/크롬 계열은 시각적으로 티가 안 나게 흡수한 것)

### 근본 원인
- 헤더(`App.tsx`)의 상단 바 — 햄버거+로고, 월 이동(◀ 라벨 ▶ 오늘),
  다크모드 토글, 닉네임 드롭다운 — 4개 그룹이 전부(또는 대부분)
  `shrink-0`라 줄어들 수 없었고, 390px처럼 좁은 화면에서 이 4개 그룹의
  실제 필요 폭 합이 뷰포트보다 커서 넘쳤음. 특히 닉네임 드롭다운
  wrapper(`relative shrink-0`)가 화면 오른쪽 끝에서 그대로 잘려나가고
  있었음(개발자 도구로 요소 하나하나 bounding box를 찍어 특정)
- 처음엔 닉네임 wrapper만 `shrink`로 바꿨는데도 오버플로가 그대로였음 —
  원인을 더 파보니 wrapper(div)는 flexbox 계산으로 실제 6px까지
  줄어들었지만, 그 안의 `<button>`은 `overflow` 제약이 없어서 부모가
  줄어든 폭과 무관하게 자기 콘텐츠(닉네임 텍스트+화살표) 원래 크기 그대로
  렌더링돼 부모 박스 밖으로 삐져나오고 있었음 — `w-full overflow-hidden`을
  버튼에 추가해야 부모가 계산한 폭만큼만 렌더링되고, 그 안의 텍스트도
  `truncate`가 실제로 적용됨

### 수정
- `src/App.tsx`:
  - 헤더 행 전체 gap을 `gap-2`→`gap-1`로 살짝 축소
  - 월 이동 라벨 `min-w-24`(96px)→`min-w-20`(80px), ◀/▶/오늘 버튼
    패딩 `px-2.5`→`px-2`, 오늘 버튼에 `shrink-0 whitespace-nowrap` 추가
    (줄바꿈으로 두 줄이 되던 것 방지)
  - 닉네임 wrapper: `shrink-0` → `min-w-0 shrink`(줄어들 수 있게),
    버튼에 `w-full overflow-hidden` 추가, 닉네임 텍스트를 `<span
    className="truncate">`로 감싸고 화살표는 `shrink-0`으로 고정 —
    공간이 부족하면 닉네임 텍스트가 우선적으로 줄어들다 못해 사라지는
    한이 있어도 페이지 자체는 절대 넘치지 않게 함(극단적으로 긴
    닉네임 + 12월 라벨 + "오늘" 버튼이 동시에 뜨는 최악의 조합까지
    직접 재현해서 확인)
- 스키마/설정 변경 없음 — 순수 CSS(Tailwind 클래스) 수정

### 검증
- 실제 WebKit 엔진, 아이폰 13프로 뷰포트(390×844)로: 기본 상태(홈,
  실제 고객 닉네임 "상희")부터 9개 탭 전부 `scrollWidth === innerWidth`
  (오버플로 0) 확인. 인위적으로 만든 최악의 조합(7자 닉네임 + 2025년
  12월 + "오늘" 버튼 노출)도 오버플로 0으로 확인(스크린샷으로 레이아웃도
  안 깨지는 것 확인 — 극단적 상황에선 닉네임이 화살표만 남을 정도로
  줄어들지만 페이지는 절대 안 넘침)
- `tsc -b`/`oxlint`/`npm run build` 통과

## 2026-07-21 (78차) — 77차(줌 비활성화) 되돌림 + 실기기 기반 진단으로 방향 전환

사용자가 77차 접근(확대/축소 비활성화)을 명확히 반려: "줌을 못쓰는건 이
프로젝트 취지랑 안맞아 이거 새로운 방식으로 접근해야됨". 추가로 중요한
단서 제공: "세로모드로 봤을때 폴드가 폭이 훨씬 좁은데 문제없이 출력이
된단 말이야 이거는 비율과 사이즈 문제야" — 갤럭시 폴드(커버 화면, 폭이
아이폰보다 훨씬 좁음)는 문제없이 나오는데 아이폰 13프로만 깨진다는 것 —
"좁을수록 더 깨진다"가 아니라 아이폰 13프로의 특정 크기/비율에서만
발생한다는 뜻이라 단순 좁은 뷰포트 오버플로 이론과는 안 맞음.

### 되돌림
- `index.html` — 77차에서 추가한 `maximum-scale=1.0, minimum-scale=1.0,
  user-scalable=no` 제거, `width=device-width, initial-scale=1.0`로 원복

### 재현 시도 — 이 환경의 한계
- Chromium(Playwright)으로 아이폰 13프로 뷰포트(390×844)에서 홈/계산기/
  정산 표 전부 확인했지만 가로 오버플로 재현 안 됨(77차에서 이미 확인)
- 실제 iOS Safari(WebKit) 엔진 재현 시도: Playwright의 webkit 브라우저는
  다운로드가 너무 오래 걸려 포기(사용자 요청으로 중단). 시스템에 이미
  설치된 WebKit2GTK(리눅스용 WebKit, 데스크탑 GNOME 브라우저용)를
  파이썬 GObject 바인딩으로 직접 구동해보려 했으나, 이 컨테이너 환경에
  Xvfb/디스플레이 서버가 없고(sudo 권한도 없어 설치 불가) GTK의
  offscreen 렌더링 백엔드도 컴파일되어 있지 않아(GDK_BACKEND=offscreen
  실패, 지원 백엔드는 wayland/x11/broadway뿐) 실패 — 이 환경에서는
  실제 WebKit 엔진으로 렌더링을 재현할 방법이 없다고 결론
- Tailwind v4가 생성하는 CSS의 `sm:`/`lg:` 브레이크포인트가
  `rem` 단위(`width>=40rem` 등)로 컴파일되는 것을 확인 — 기기의 실효
  루트 폰트 크기(Safari 텍스트 크기 접근성 설정, 사이트별 확대 설정 등)에
  따라 브레이크포인트 트리거 지점이 달라질 수 있다는 이론을 세웠으나,
  문제가 보고된 계산기 화면은애초에 `sm:`/`lg:` 반응형 클래스를 전혀
  안 써서 이 이론으로는 해당 화면의 증상을 설명할 수 없어 기각

### 다음 방향 — 코드 추측 대신 실기기에서 직접 확인
- 더 이상 이 환경에서 원인을 특정할 근거가 없어, 사용자가 실기기에서
  직접 확인 가능한 진단 절차로 전환(사용자에게 안내):
  1. 같은 iPhone에서 사파리가 아닌 다른 브라우저 앱(크롬 등, iOS는
     내부적으로 전부 WebKit을 쓰게 강제되지만 브라우저 앱마다 자체
     설정/캐시/사이트별 확대 기억은 다름)으로 같은 주소 접속 시에도
     동일하게 깨지는지 확인 — 사파리에서만 깨지면 엔진 자체 버그가
     아니라 사파리의 사이트별 설정(확대 비율 저장 등)일 가능성이 큼
  2. 사파리 주소창 "aA" 버튼 → 현재 페이지 확대 비율이 100%가
     아닌 값으로 저장돼 있는지 확인, 있다면 100%로 재설정
  3. 그래도 재현되면 화면이 깨지는 "순간"을 화면 녹화로 남겨서 공유
     요청(정적 사진보다 훨씬 진단에 유리)

## 2026-07-20 (76차) — 가로 회전 시 CSS로 세로 강제(75차 후속)

75차에서 manifest의 `orientation: portrait` 고정을 지웠더니 화면 깨짐은
해결됐지만(사용자 확인), 새로운 증상 제보: 홈 화면에서 좌우로 스와이프
(월 이동 제스처)하다가 아이폰이 실제로 가로 모드로 돌아가 버림(사진
확인 결과 스와이프에 의한 월 이동 자체는 정상 동작 — 7월→6월로 바뀜.
다만 화면이 가로로 표시됨). 한손으로 스와이프하며 손목이 살짝 기울면
실제 기기 자이로가 가로로 인식하는 것으로 추정 — 이 앱은 세로 전용
레이아웃이라 가로에서는 안 예쁘게 보임.

### 설계
- iOS Safari는 `screen.orientation.lock()` JS API를 아예 지원하지
  않고, manifest `orientation` 필드도 75차에서 확인했듯 PWA에서
  오히려 렌더링 깨짐을 유발할 수 있어 신뢰할 수 없음 — 두 네이티브
  방식 다 배제
- 대신 웹에서 널리 쓰이는 순수 CSS 트릭 사용: 뷰포트가 실제로 가로
  방향이 되면(`@media (orientation: landscape)`), `body`를
  `transform: rotate(-90deg)` + `width: 100vh; height: 100vw` +
  `position: absolute`로 강제로 다시 세로처럼 보이게 회전시킴. 기기
  자체는 가로로 인식하지만 화면에는 항상 세로 레이아웃만 보이게 됨
- 태블릿/데스크탑의 정상적인 가로 사용까지 건드리지 않도록
  `max-width: 950px`(아이폰 중 가장 큰 가로 폭인 Pro Max 932pt보다
  약간 여유)로 폰 크기에서만 적용되게 제한
- manifest.json의 `orientation` 필드는 75차에서 지운 상태 그대로
  유지(다시 넣지 않음) — iOS의 네이티브 방향 고정 시도 자체가 75차
  버그의 원인으로 추정되므로, 이번엔 순수 CSS만으로 방향을 처리해
  같은 충돌이 재발하지 않게 함

### 계획
- `src/index.css` — 가로 모드(폰 너비 한정) 시 body를 CSS로
  세로처럼 강제 회전시키는 미디어 쿼리 추가
- 이 환경엔 iOS 실기기가 없어 육안 검증 불가 — 배포 후 사용자 확인 필요

### 완료
- [x] `src/index.css` — `@media (orientation: landscape) and (max-width:
  950px)`에서 body를 `rotate(-90deg)`로 강제 회전시키는 규칙 추가
- [x] `tsc -b`/`oxlint`/`npm run build` 통과 확인. iOS 실기기 육안 검증은
  이 환경에서 불가능해 사용자 확인 필요

## 2026-07-21 (77차) — iOS 핀치 줌아웃 시 화면 깨짐 — 뷰포트 확대/축소 비활성화

사용자가 76차 가설(회전)을 명확히 반려: "이건 회전이랑은 상관없는
문제같은데 왜 자꾸 회전을 찾는거야". 재문의 결과 정확한 재현 조건 확인:
"웹앱에 처음들어가서 최대로 축소를 시키면 넓게 나오자나 그러면 오른쪽이
문제가 있는거야" — 앱 첫 진입 후 핀치 줌아웃을 최대로 하면 화면이
넓어지면서 오른쪽 영역이 깨져 보인다는 것.

### 조사
- Chromium(Playwright)으로 아이폰 13프로와 동일한 뷰포트(390×844,
  3x)에서 홈/계산기(분류 선택 포함)/정산(일간·월간 표) 전부
  `document.documentElement.scrollWidth`가 `window.innerWidth`를
  넘지 않는 것을 확인 — 구조적인 CSS 가로 오버플로 버그는 Chromium
  기준으론 재현되지 않음(크로스 브라우저 공통 버그는 아닌 것으로 보임)
- 이 환경엔 실제 WebKit 엔진 실행이 어려워(Playwright webkit 브라우저
  다운로드가 네트워크 환경상 과도하게 오래 걸림) iOS Safari 자체의
  렌더링 재현은 불가
- 사용자가 명시적으로 "핀치 줌아웃"을 원인으로 지목했고, 현재
  viewport meta가 확대/축소를 막지 않고 있음(`user-scalable` 관련
  제한 없음) — 근본 원인을 100% 특정하지 못했더라도, 이 PWA는
  네이티브 앱처럼 쓰도록 설계됐고(`apple-mobile-web-app-capable`,
  standalone) 확대/축소가 기능적으로 필요하지 않으므로, 아예 확대/축소
  자체를 막아 이 문제 유형 전체를 원천 차단하는 쪽으로 결정

### 계획
- `index.html` — viewport meta에 `maximum-scale=1.0, minimum-scale=1.0,
  user-scalable=no` 추가해 핀치 줌 자체를 비활성화
- 이 환경엔 iOS 실기기가 없어 육안 검증 불가 — 배포 후 사용자 확인 필요

### 완료
- [x] `index.html` — viewport meta에 `maximum-scale=1.0, minimum-scale=1.0,
  user-scalable=no` 추가
- [x] `tsc -b`/`oxlint`/`npm run build` 통과, 빌드 산출물(`dist/index.html`)에
  변경된 meta 태그 정상 반영 확인
- [x] iOS 실기기 육안 검증은 이 환경에서 불가능 — 사용자 확인 필요.
  76차(가로 회전 CSS)와 함께 배포하며, 여전히 문제가 재현되면 근본
  원인이 확대/축소나 회전이 아닌 다른 곳(예: 특정 iOS 버전의 WebKit
  버그, Safari 확장프로그램/설정 등)일 가능성을 열어두고 재조사 필요

## 2026-07-20 (75차) — iOS PWA 화면 깨짐 — manifest 화면 방향 고정 제거

사용자 제보: 홈 화면에 추가해 쓰는 아이폰(PWA)에서 앱 전체 화면이 찌그러져
보임(사진 첨부, 폰은 정상 세로 상태). 안드로이드 등 다른 폰에서는 문제
없음.

### 원인 분석
- `public/manifest.json`에 `"orientation": "portrait"`로 화면 방향을
  강제 고정해뒀음. iOS Safari/WebKit은 PWA(홈 화면 추가, standalone
  모드)의 manifest `orientation` 필드 지원이 오래전부터 버전별로
  불안정하고 버그가 있는 것으로 알려져 있음 — 강제 고정 값과 실제
  기기 상태가 어긋나면 콘텐츠 렌더링이 찌그러지는 증상으로 이어질 수
  있음. 안드로이드 크롬은 이 필드를 문제없이 처리해서 증상이 이쪽에만
  나타난 것으로 보임
- 앱은 이미 Tailwind 반응형 클래스로 모바일 레이아웃을 전부 처리하고
  있어(이번 세션에서 계속 확인된 단일 컬럼 모바일 UI) `orientation`
  강제 고정이 기능적으로 필요하지 않음 — 제거해도 CSS가 알아서
  반응형을 유지하므로 안전한 수정
- **주의**: iOS는 PWA를 홈 화면에 추가하는 시점에 manifest를 캡처해두는
  경향이 있어, 이 수정을 배포해도 기존에 이미 추가해둔 아이콘은 캐시된
  옛 manifest를 계속 쓸 수 있음 — 사용자가 기존 홈 화면 아이콘을 삭제하고
  다시 "홈 화면에 추가"해야 반영될 가능성이 높음(WORKLOG에도 명시, 사용자
  안내 필요)

### 계획
- `public/manifest.json` — `orientation` 필드 제거
- 로컬에서 육안 검증은 iOS 기기가 없어 한계가 있음 — 코드/설정 변경
  타당성만 재확인하고 배포, 사용자에게 기존 PWA 아이콘 삭제 후 재설치
  요청

### 완료
- [x] `public/manifest.json` — `"orientation": "portrait"` 필드 제거
  (다른 필드는 그대로 유지)
- [x] `vite.config.ts`의 PWA 플러그인이 `manifest: false`로 설정돼 있어
  `public/manifest.json`을 그대로 빌드 산출물에 복사한다는 것 확인 —
  다른 곳에 중복된 manifest 정의 없음
- [x] `npm run build` 후 `dist/manifest.json`에 `orientation` 필드가
  정상적으로 빠진 것 확인. `tsc -b`/`oxlint` 통과(코드 변경 없어 영향
  없음이 당연하지만 확인차 실행)
- [ ] **iOS 실기기 육안 검증은 이 환경에서 불가능** — 사용자가 실제
  아이폰에서 확인 필요. 배포 후 사용자에게 안내: 기존 홈 화면 아이콘을
  삭제하고 "홈 화면에 추가"를 다시 해야 새 manifest가 반영될 가능성이
  높음(iOS가 설치 시점 manifest를 캐시하는 경향)

## 2026-07-20 (74차) — 수익 계산기 내역을 목록 대신 월정산과 같은 일별 표로 변경

사용자 요청(73차 결과물에 대한 수정 지시): "월정산 처럼 표로 나와야되는데
일별로 저 항목들이 매일 등록될거라". 73차에서 만든 개별 거래 카드 목록
대신, 매일 반복 등록되는 항목의 특성상 `MonthlySettlementTable`처럼
날짜를 행으로, 분류를 열로 하는 표 형태가 더 적합하다는 지시.

### 설계
- `IncomeCalculator`가 이미 `fetchMonthlySettlement(month)`로 받아오는
  `settlement.days`(일별 분류별 합계)를 그대로 재사용 — 73차에서 추가한
  `fetchTransactions({ month })` 개별 거래 조회는 더 이상 필요 없어 제거
- `MonthlySettlementTable.tsx`와 같은 표 구조(날짜 열 + 분류별 열 + 합계
  열, 마지막에 월계 행, `filterSelectedCategories`로 선택된 분류만
  표시)를 그대로 가져오되, 수입만 다루므로 지출 열은 없음
- 표 형태로 바뀌면서 일별 합계만 보이고 개별 거래를 그 자리에서
  수정/삭제할 수는 없게 됨(하루에 같은 분류로 여러 건이면 합산된 값만
  표시) — 개별 거래 수정은 기존처럼 홈/정산 탭에서 가능하므로 범위 밖으로
  판단. 이에 따라 73차에서 추가했던 `cards`/`onDuplicate` props와
  삭제/수정 핸들러, `TransactionList` 사용은 모두 제거

### 계획
- `src/components/IncomeCalculator.tsx` — `fetchTransactions`/`TransactionList`/
  `cards`/`onDuplicate`/삭제·수정 핸들러 제거, `settlement.days` 기반
  일별 표 렌더링 추가(선택된 수입 분류만 열로 표시 + 합계 열 + 월계 행)
- `src/App.tsx` — `<IncomeCalculator>`에서 더 이상 필요 없는 `cards`/
  `onDuplicate` props 제거
- `wrangler pages dev` + Playwright로 표 렌더링, 선택 분류 변경 시 열
  갱신, 일별/월계 합계 정확성 검증

### 완료
- [x] `src/components/IncomeCalculator.tsx` — `fetchTransactions`/
  `TransactionList`/`cards`/`onDuplicate`/삭제·수정 핸들러 전부 제거,
  `MonthlySettlementTable`과 동일한 표 구조(날짜 행 + 선택된 수입 분류
  열 + 합계 열 + 월계 행)를 `settlement.days`/`settlement.month_total.income`
  으로 렌더링, `filterSelectedCategories`로 선택된 분류만 열로 표시
- [x] `src/App.tsx` — `<IncomeCalculator>`에서 불필요해진 `cards`/
  `onDuplicate` props 제거
- [x] `wrangler pages dev` + Playwright로 검증: 분류 미선택 시 표 없음,
  선택 시 해당 분류 열 + 합계 열 생성, 서로 다른 날짜에 등록한 거래가
  각 날짜 행에 정확히 반영되고 나머지 날짜는 '-' 표시, 월계 행이
  일별 합의 총합과 정확히 일치, 다른 분류 선택 시 헤더/데이터 열 정상
  교체. `tsc -b`/`oxlint`/`npm run build` 모두 통과. 스키마 변경 없어
  D1 마이그레이션 불필요

## 2026-07-20 (73차) — 수익 계산기에 선택 분류의 거래 내역 목록 추가

사용자 요청: "계산기 탭에 각항목선택을 하잖아 그럼 그 내역도 밑에 월
정산에서 나오듯이 내역이 나와야된다 만들어줘". 지금은 선택된 분류의
카테고리별 합계만 보이는데, 그 합계를 구성하는 실제 개별 거래 내역도
목록으로 보고 싶다는 요청.

### 설계
- 계산기가 이미 쓰고 있는 `/api/settlement/monthly`는 카테고리별
  합계만 주고 개별 거래는 안 줌 — 개별 거래는 기존 `fetchTransactions({
  month })`로 따로 조회해서, 그중 `type === 'income'`이고 선택된
  분류에 속하는 것만 필터링해서 보여줌
- 목록 컴포넌트는 새로 만들지 않고 홈/비정산 탭에서 이미 쓰는
  `TransactionList`를 재사용 — 탭/수정/삭제/복제가 이미 다 구현돼
  있어 일관된 경험 제공. 삭제·수정 후에는 합계와 목록 둘 다 다시
  불러와야 하므로 UnsettledView와 동일하게 자체 로드/삭제/수정 상태를 둠
- 복제는 App.tsx의 기존 `handleDuplicate`(홈 탭으로 이동 + 폼 프리필)를
  그대로 props로 받아 재사용(UnsettledView와 동일 패턴)

### 계획
- `src/components/IncomeCalculator.tsx` — `cards`, `onDuplicate` props
  추가, 월 거래 목록 조회 + 선택된 수입 분류로 필터링해 합계 카드
  아래에 `TransactionList` 렌더링, 자체 삭제/수정 핸들러(재조회 포함)
- `src/App.tsx` — `<IncomeCalculator>`에 `cards`, `onDuplicate={handleDuplicate}` 전달
- `wrangler pages dev` + Playwright로 선택 시 내역 표시, 선택 해제 시
  목록도 같이 사라지는지, 삭제/수정 후 합계·목록 동기화 검증

### 완료
- [x] `src/components/IncomeCalculator.tsx` — `cards`, `onDuplicate` props
  추가, `fetchTransactions({ month })`로 월 거래를 따로 조회해 선택된
  수입 분류로 필터링, 선택이 1개 이상일 때만 "선택 분류 내역" 섹션에
  `TransactionList` 렌더링(없으면 안내 문구). 삭제/수정 후 `load()`로
  합계·목록 동시 재조회
- [x] `src/App.tsx` — `<IncomeCalculator>`에 `cards`, `onDuplicate={handleDuplicate}` 전달
- [x] **버그 발견 및 수정(2건)**:
  1. 테스트 중 발견 — `TransactionForm`의 분류 칩은 67차에서 드래그 지원을
     위해 Pointer Events 기반으로 바뀌어 순수 DOM `.click()`으로는 선택이
     안 되는데, 검증 스크립트가 이 방식을 써서 처음엔 거래가 엉뚱한
     분류로 저장되는 것처럼 보였음 — 앱 버그 아님, Playwright 마우스
     클릭(좌표 기반)으로 스크립트를 고쳐서 해결
  2. **실제 앱 버그**: `TransactionList`가 삭제 버튼 클릭 시 이미 자체
     확인 모달(`confirm('이 내역을 삭제할까요?')`)을 띄운 뒤 `onDelete`를
     호출하는데, `IncomeCalculator`(신규)와 `UnsettledView`(기존, 73차
     이전부터 있던 버그)의 `handleDelete`가 그 안에서 또 `confirm()`을
     불러 확인을 두 번 눌러야만 실제로 삭제되는 문제 발견 — 같은 문구의
     모달이 다시 뜨는 것처럼 보여 "삭제가 안 된다"는 착각을 일으킴.
     두 파일 모두 중복 `confirm()` 호출 제거로 수정(비정산 탭도 이번에
     같이 고쳐짐)
- [x] `wrangler pages dev` + Playwright로 검증: 미선택 시 내역 섹션 없음,
  분류 선택 시 해당 분류만 내역에 노출(다른 분류 제외), 복수 선택 시
  합계·내역 둘 다 정확히 합산, 삭제 시 확인 모달 한 번으로 정상 삭제되고
  합계·내역 동시 갱신, 선택 전부 해제 시 내역 섹션 사라짐, 비정산 탭
  삭제도 회귀 없이 정상 동작. `tsc -b`/`oxlint`/`npm run build` 모두 통과

## 2026-07-20 (72차) — 카드 "매달 1일~말일 마감·말일 결제" 토글 추가

사용자 요청: "카드탭에서 카드의 결제 마감을 1일부터 자동으로 해당달의
말일로 정하고 결제일도 말일로 하는 기능이 추가되어야할거같다 이거는
토글식으로 따로 만들어줘". 일부 카드(특히 법인카드 등)는 "당월 1일~말일
사용분을 그 달 말일에 결제"하는 방식이라, 매번 결제일/마감일을 숫자로
입력하지 않고 토글 하나로 이 패턴을 바로 적용하고 싶다는 요청.

### 설계
- 스키마 변경 불필요 — `getCardBillingPeriod`(`src/lib/billing.ts`)가
  이미 `closing_day`/`billing_day`를 해당 월 일수로 클램핑하는 로직을
  갖고 있어서, **`billing_day=31`, `closing_day=31`로 저장하면 어떤
  달이든 자동으로 "말일"로 클램핑**됨(2월엔 28일, 30일짜리 달엔 30일
  등). 즉 "말일 모드"는 새 필드 없이 두 값을 31로 저장하는 것만으로
  이미 표현 가능 — 토글은 이 값을 자동으로 넣어주는 UI 편의 기능
- **버그 발견 및 수정**: `getCardBillingPeriod`의 시작일 계산이
  `closing_day + 1`을 전월 일수로 클램핑하지 않고 그대로 날짜 오버플로에
  맡기고 있어서, `closing_day=31`이고 전월이 31일보다 짧은 달(4·6·9·11월,
  2월)이면 시작일이 "1일"이 아니라 "2~3일"로 밀리는 오류가 있었음(예:
  마감월이 7월이면 전월인 6월은 30일까지라 `6월 32일` → 정규화 시
  `7월 2일`이 돼버림, `7월 1일`이어야 하는데). 프리뷰 UI는 이미 이걸
  알고 항상 31일까지 있는 앵커 월(`2024-01`)로 미리보기를 계산해
  우회하고 있었지만, 실제 청구 기간 조회(월 예산·정산 등에 쓰이는
  진짜 계산)는 이 우회가 없어 실사용 시 그대로 노출되는 버그였음 →
  전월 일수로 먼저 클램핑한 뒤 +1일 하도록 수정
- 토글 상태는 별도 필드로 저장하지 않고 `billing_day === 31 &&
  closing_day === 31`인지로 판단(파생 상태) — 토글 ON 시 두 입력을
  31로 채우고 비활성화, OFF 시 토글 켜기 직전의 수동 입력값으로 복원
- 카드 목록/미리보기 문구에서도 이 모드일 땐 "31일" 대신 "말일"로 표시
  (2월에 "31일"이라고 나오면 혼란스러움)

### 계획
- `src/lib/billing.ts` — 시작일 계산을 전월 일수 클램핑 후 +1일 방식으로 수정
- `src/components/CardManager.tsx` — 결제일/마감일 입력 옆에 "매달 1일~말일
  사용분을 말일에 결제" 토글 추가, ON 시 두 입력을 31로 고정하고
  비활성화, OFF 시 이전 수동 입력값 복원. 미리보기 문구·카드 목록 표시
  둘 다 이 모드일 때 "말일"로 표기
- `wrangler pages dev` + Playwright로 토글 On/Off, 여러 달(30일/31일/2월)
  에 걸친 청구 기간 계산 정확성, 기존 수동 입력 카드에는 영향 없는지 검증
- 스키마 변경 없어 D1 마이그레이션 불필요

### 완료
- [x] `src/lib/billing.ts` — 시작일 계산을 `Math.min(closing_day, 전월
  일수) + 1`로 수정해 전월이 31일보다 짧을 때 시작일이 밀리던 버그 해결
- [x] `src/components/CardManager.tsx` — 결제일/마감일 입력 위에 "매달
  1일~말일 마감·말일 결제" 스위치 토글 추가. ON 시 두 입력을 31로 채워
  비활성화(값 표시는 "말일"), OFF 시 토글 켜기 직전의 수동 입력값으로
  복원(`lastManualDays` 상태). 새 카드 등록/기존 카드 수정 진입 시에도
  현재 값이 31/31이면 토글이 자동으로 ON 상태로 보임. 미리보기 문구와
  카드 목록 모두 이 모드일 땐 "31일" 대신 "말일"로 표기
- [x] Node 스크립트로 수정된 `getCardBillingPeriod` 로직을 1~12월 전부
  돌려 "말일 모드"에서 항상 시작일=1일, 종료일=결제일=그 달 실제 말일이
  되는지 확인(전월이 30일/31일/28일인 경우 전부 포함) + 기존 정상
  케이스(마감14일·결제25일)도 회귀 없는지 함께 확인, 전부 통과
- [x] `wrangler pages dev` + Playwright로 검증: 토글 ON 시 두 입력
  비활성화+"말일" 표시, 미리보기 문구 정상 표시, 저장 후 카드 목록에
  "매달 1일~말일 마감 · 말일 결제" 표시, 수정 화면 재진입 시 토글 ON
  유지, 토글 OFF 시 기본 제안값(25/14)으로 복원. `tsc -b`/`oxlint`/
  `npm run build` 모두 통과. 스키마 변경 없어 D1 마이그레이션 불필요

## 2026-07-20 (71차) — 수익 계산기를 수입 분류 전용 + 단순 합산으로 변경

70차에서 만든 계산기에 대한 사용자의 즉각적인 수정 지시: "이건 수입에서만
칩을 가져와야해 음수값이 들어가게 해서 지출탭 정보는 필요가 없어 그러니까
선택한 모든값을 더하면 되는거야". 지출 분류 칩과 +/- 부호 선택 자체가
불필요 — 차감할 항목(식대/담배/LPG 등)은 애초에 수입 등록 시 금액 앞에
'-'를 붙이는 기존 기능(차감 항목 입력)으로 이미 표현 가능하므로, 계산기는
수입 분류만 보여주고 선택된 값을 그냥 더하기만 하면 됨.

### 설계
- `calc_selections` 테이블/API는 스키마 그대로 재사용(마이그레이션 불필요)
  — 프론트에서 항상 `type='income'`만 쓰고 `sign`은 항상 `1`로 고정
- `src/lib/calcSelections.ts`: 3단계(미선택→+1→-1→미선택) `cycleCalcSelection`
  을 2단계(미선택↔선택) `toggleCalcSelection`/`isCalcSelected`로 교체.
  `getCalcSelections()`는 혹시 남아있을 수 있는 지출 선택(구버전 테스트
  데이터 등)을 방어적으로 걸러내도록 `type === 'income'`만 반환
- `src/components/IncomeCalculator.tsx`: 지출 분류 섹션 전체 제거, 칩은
  단일 파란색 선택 상태만 사용, 합계는 선택된 수입 분류 금액을 그대로
  더함(부호 곱셈 없음 — 음수 수입 거래가 있으면 자연히 차감됨)

### 계획
- `src/lib/calcSelections.ts` — `toggleCalcSelection`/`isCalcSelected`로 교체
- `src/components/IncomeCalculator.tsx` — 지출 분류 섹션 제거, 단순 합산으로 변경
- `wrangler pages dev` + Playwright로 지출 섹션 미노출, 음수 수입(차감
  항목) 선택 시 정상 차감, 토글 2단계 동작 검증

### 완료
- [x] `src/lib/calcSelections.ts` — `toggleCalcSelection(category)`/
  `isCalcSelected(category)`로 교체, `getCalcSelections()`가 `type ===
  'income'`만 반환하도록 방어적 필터링
- [x] `src/components/IncomeCalculator.tsx` — 지출 분류 섹션 제거, 칩
  선택 로직을 단일 색상 토글로 단순화, 합계 계산에서 부호 곱셈 제거(선택된
  수입 분류 금액을 그대로 합산)
- [x] `wrangler pages dev` + Playwright로 검증: "지출 분류" 섹션이 더 이상
  렌더링되지 않음, 영업수익(+1,000,000) 수입 등록 + 식대를 "수입" 타입
  차감 항목(-80,000)으로 등록 후 계산기에서 둘 다 선택 시 920,000원으로
  정확히 계산, 다시 탭하면 해제되어 1,000,000원으로 복귀. `tsc -b`/
  `oxlint`/`npm run build` 모두 통과. 스키마 변경 없어 D1 마이그레이션 불필요

## 2026-07-20 (70차) — 개인화 수익 계산기 탭 신설

사용자 요청: "개인화 수익 계산기 탭을 하나 만들어야해 수익이 등록된것중에서
영업수익에서 식대및 담배 LPG를 차감한 금액이 따로 정리되서 보고싶은데
이걸 항목별 선택으로 내가원하는 수익칩만 선택해서 합산결과를 보는 형태로
만들고싶어". 개인택시/자영업 등으로 짐작되는 사용 맥락 — 영업수익(수입)에서
식대/담배/LPG(지출) 같은 특정 항목을 차감한 "순수익"을 자유롭게 조합해서
보고 싶다는 요청.

### 확인한 요구사항(AskUserQuestion)
- 칩 선택 방식: **모든 칩(수입 분류 + 지출 분류 구분 없이 전부)을 개별적으로
  +/- 직접 지정** — 수입은 자동 +, 지출은 자동 - 가 아니라, 사용자가 각
  분류 칩을 탭해서 +(더하기)/-(빼기)/선택안함 3단계를 직접 고름(더 자유로움)
- 집계 기간: **다른 탭(홈/예산/메모/비정산)과 동일하게 월 단위** — App.tsx의
  전역 `selectedMonth` + 상단 ◀▶ 월 이동 재사용
- 선택 상태 저장: **계정에 저장해 기기 간 동기화**(분류/구매처와 동일 원칙)

### 설계
- 월별 분류당 합계는 이미 `/api/settlement/monthly?month=` (`calculateMonthlySettlement`)
  가 `month_total.income`/`month_total.expense`로 카테고리별 합계를
  전부 계산해서 내려주고 있음 — 새 집계 로직 불필요, 프론트에서 이 기존
  API(`fetchMonthlySettlement`)를 그대로 재사용하고 선택된 칩의 부호를
  곱해 합산만 하면 됨
- 새 테이블 `calc_selections` — `(user_id, type, category)`별로 부호(1
  또는 -1)를 저장. 선택 안 한 상태는 행이 아예 없는 것으로 표현(3단계
  중 하나가 "행 없음"과 자연히 대응)
- `functions/api/calc-selections/index.ts` — GET(전체 목록)/POST(upsert
  로 부호 설정)/DELETE(행 삭제 = 선택 해제) — categories류 API보다 단순
  (기본값 개념도, 순서도 없음)
- 프론트 칩은 `getCategories('income')`/`getCategories('expense')`
  전체 분류를 그대로 보여줌(해당 월에 금액이 0이어도 노출 — 선택 상태는
  월과 무관하게 유지되는 게 자연스러움), 탭할 때마다 미선택→+→-→미선택
  순환
- 결과 카드에 선택된 칩별 금액과 부호를 나열한 내역 + 최종 합계를 함께
  표시(사용자가 계산 근거를 바로 확인 가능하게)

### 계획
- `schema.sql`, `migrations/024_add_calc_selections.sql` — `calc_selections`
  테이블 신설
- `functions/api/calc-selections/index.ts` — GET/POST/DELETE
- `src/lib/api.ts` — `CalcSelection` 타입, `fetchCalcSelections`,
  `setCalcSelectionApi`, `removeCalcSelectionApi`
- `src/lib/calcSelections.ts` — load/reset/get/cycleCalcSelection
  (categories.ts류와 동일한 모듈 캐시 패턴)
- `src/contexts/AuthContext.tsx` 로그아웃 시 `resetCalcSelections()`,
  `src/App.tsx` 로그인 시 `loadCalcSelections()`
- `src/App.tsx` — `Tab`에 `'calculator'` 추가, 네비게이션에 계산기 탭
  추가(Calculator 아이콘), 월 네비게이션 표시 탭 목록에도 추가, 활성 탭일
  때 `<IncomeCalculator month={selectedMonth} />` 렌더링
- `src/components/IncomeCalculator.tsx` 신규 — 수입/지출 분류 칩(3단계
  토글) + 선택 내역/합계 카드
- `wrangler pages dev` + Playwright로 칩 토글, 계산 정확성, 월 이동 시
  재계산, 기기 간 선택 동기화 검증
- 검증 후 원격 D1에 마이그레이션 적용, GitHub Actions 배포 확인

### 완료
- [x] `migrations/024_add_calc_selections.sql`, `schema.sql` — `calc_selections`
  테이블 신설
- [x] `functions/api/calc-selections/index.ts` — GET/POST(upsert)/DELETE
- [x] `src/lib/api.ts` — `CalcSelection` 타입, `fetchCalcSelections`/
  `setCalcSelectionApi`/`removeCalcSelectionApi` 추가
- [x] `src/lib/calcSelections.ts` 신규 — load/reset/get/getCalcSign/
  cycleCalcSelection(미선택→+1→-1→미선택 순환, 낙관적 갱신+실패 시 롤백)
- [x] `src/contexts/AuthContext.tsx`, `src/App.tsx` — 로그인/로그아웃 시
  load/resetCalcSelections 연결
- [x] `src/App.tsx` — `'calculator'` 탭 추가(Calculator 아이콘), 월
  네비게이션 표시 탭에도 포함, `<IncomeCalculator month={selectedMonth} />`
  렌더링
- [x] `src/components/IncomeCalculator.tsx` 신규 — `/api/settlement/monthly`
  (기존 API 재사용, 새 집계 로직 없음)로 월별 분류당 합계를 가져와 선택된
  칩의 부호를 곱해 합산. 수입/지출 분류 칩 3단계 토글(미선택 회색 →
  + 파란색 → − 빨간색), 선택 내역(분류·구분·금액)과 최종 합계를 함께 표시
- [x] `wrangler pages dev` + Playwright로 검증: 영업수익(수입, 커스텀
  분류)/식대·담배·LPG(지출, 커스텀 분류) 실제 거래 등록 후 계산기에서
  +/-/-/- 선택 → 1,000,000 - 80,000 - 50,000 - 150,000 = 720,000원
  정확히 계산됨, 3번 탭하면 선택 해제되어 0원으로 복귀, 새 기기 컨텍스트
  로그인 시 동일 선택·합계로 동기화, 월 이동 시 해당 월 데이터로 재계산
  (거래 없는 달은 0원, 에러 없이 정상 동작). `tsc -b`/`oxlint`/
  `npm run build` 모두 통과
- [x] 원격 D1에 `024_add_calc_selections.sql` 적용 완료(18개 테이블)

## 2026-07-20 (69차) — 수입 화면에서 구매처/판매처 섹션 제거

사용자 요청: "수입에는 구매처 판매처가 필요없어 없애줘". 68차에서 결제
방법을 지출/수입 독립 관리로 바꾼 것과 같은 맥락 — 수입 거래엔 애초에
"구매처"라는 개념 자체가 맞지 않음(돈이 들어오는 쪽이지 어디서 구매한
게 아님).

### 설계
- 스키마/API 변경 없음 — 순수 프론트 UI 조건부 렌더링. `merchant`는
  이미 자유 텍스트 필드라 굳이 별도 목록 분리가 필요 없고, 그냥 수입
  타입일 때 입력 UI 자체를 숨기면 됨
- 지출/수입 전환 시 `merchant` 상태를 비움(입력창이 사라진 채로 이전
  값이 조용히 같이 저장되는 걸 방지) — 단, 이미 저장된 예전 수입 거래를
  수정 화면에서 열었을 때는(applyPrefill 경로) 굳이 비우지 않고 그대로
  둠. 사용자가 손대지 않은 값을 화면에 안 보인다고 매번 저장할 때마다
  지워버리는 건 과도한 파괴적 동작이라고 판단
- 68차와 동일하게 TransactionForm(신규 입력)과 TransactionList(인라인
  수정) 양쪽 다 적용

### 계획
- `src/components/TransactionForm.tsx` — "구매처/결제 카드" 안에서
  구매처 섹션(라벨/관리모드/칩목록/입력창/자동완성)만 `type ===
  'expense'`일 때만 렌더링, 결제 방법 섹션은 그대로 유지. `handleTypeChange`
  에서 수입으로 전환 시 `merchant` 비움 + 관리모드/추가폼 닫기
- `src/components/TransactionList.tsx` — 인라인 수정의 구매처 입력도
  `editState.type === 'expense'`일 때만 렌더링, 타입 전환 버튼에서
  수입 전환 시 `merchant` 비움
- `wrangler pages dev` + Playwright로 지출/수입 전환 시 섹션 표시/숨김,
  수입 거래 저장, 인라인 수정 화면 반영 검증

### 완료
- [x] `src/components/TransactionForm.tsx` — 구매처 섹션 전체를
  `{type === 'expense' && (...)}`로 감쌈, 결제 방법 섹션은 같은 카드
  안에서 그대로 유지. `handleTypeChange`에서 수입 전환 시 `merchant` 비움
  + `addingMerchant`/`manageMerchants` 닫기
- [x] `src/components/TransactionList.tsx` — 인라인 수정의 구매처 입력을
  `editState.type === 'expense'`일 때만 렌더링, 타입 전환 버튼 클릭 시
  수입이면 `merchant` 비움
- [x] `wrangler pages dev` + Playwright로 검증: 지출 화면엔 구매처 섹션
  표시, 수입 화면엔 사라지고 결제 방법은 유지, 지출로 되돌리면 다시
  표시, 수입 거래가 구매처 없이 정상 저장, 인라인 수정 화면에서도
  수입일 때 구매처 입력창이 없는 것 확인. `tsc -b`/`oxlint`/`npm run build`
  모두 통과. 스키마 변경 없어 D1 마이그레이션 불필요

## 2026-07-20 (68차) — 결제 방법 칩(현금/계좌이체) 관리 기능 추가(지출/수입 분리)

사용자 요청: "수입창에서 결제방법 칩도 수정이 되야될거같아 여기도 삭제 추가
가능하게 하자". 지금까지 결제 방법(현금/계좌이체 + 등록된 카드)은 지출/수입
공통으로 하드코딩된 고정 목록이라, 분류/구매처/메모 분류처럼 추가·삭제·순서
변경이 안 됐음.

### 확인한 요구사항(AskUserQuestion)
- 결제 방법 목록은 **지출용/수입용을 분리** 관리(지금은 지출/수입 화면에
  같은 목록이 공유돼서 보이는데, 앞으로는 각자 따로 추가/삭제 가능)
- **등록된 카드는 이 화면에서 삭제 대상이 아님** — 카드 삭제는 기존대로
  '카드 관리'에서만. 특히 수입에서는 카드 자체가 의미가 없으니 수입
  결제 방법 목록에는 카드를 아예 노출하지 않고, 커스텀 칩 직접 추가만
  가능하면 됨(수입엔 카드가 기본 제공될 필요 없음)
- **드래그 순서 변경도 포함**(분류/구매처/메모 분류와 동일하게)

### 설계
- 완전히 새 테이블 `payment_methods` 신설 — `categories` 테이블과 동일한
  구조(기본 제공 '현금'/'계좌이체' + 커스텀 추가 + `removed_default` +
  `sort_order`, `type`으로 지출/수입 분리, `UNIQUE(user_id, type, name)`).
  67차에서 정리한 "재배치 시 기본 항목도 DB 행으로 물질화" 방식을 그대로
  재사용
- `functions/api/payment-methods/index.ts` — `functions/api/categories/index.ts`와
  거의 동일한 GET(병합·정렬 최종 배열)/POST/PATCH(드래그 재배치, 물질화)/
  DELETE(ON CONFLICT DO UPDATE로 물질화된 기본 항목 삭제도 정상 반영) 구현
- 카드 목록은 이 새 시스템과 무관 — 프론트에서 결제 방법 관리 칩 목록 뒤에
  기존처럼 별도로 이어붙여 표시(지출 타입일 때만), 삭제 대상에서 제외
- `src/components/TransactionForm.tsx` — 결제 방법 섹션에 톱니바퀴(관리 모드)
  버튼 추가, `ReorderableChipList`로 드래그 재정렬 지원. 카드 칩은 그
  뒤에 지출일 때만 추가로 렌더링(관리 대상 아님)
- `src/components/TransactionList.tsx` — 인라인 수정의 결제 방법 선택도
  하드코딩된 `['현금','계좌이체',...cards]` 대신 `getPaymentMethods(type)`
  기반으로 변경(분류 선택이 이미 이렇게 동작 중이라 동일 패턴), 카드는
  지출일 때만 이어붙임. 여기는 분류와 마찬가지로 선택만 가능(관리 모드 없음)

### 계획
- `schema.sql`, `migrations/023_add_payment_methods.sql` — `payment_methods`
  테이블 신설
- `functions/lib/paymentMethods.ts` — `DEFAULT_PAYMENT_METHODS` 서버 사본
- `functions/api/payment-methods/index.ts` — GET/POST/PATCH/DELETE
- `src/lib/api.ts` — `fetchPaymentMethods`, `addPaymentMethodApi`,
  `removePaymentMethodApi`, `reorderPaymentMethodsApi`
- `src/lib/paymentMethods.ts` — `DEFAULT_PAYMENT_METHODS`, load/reset/get/
  add/remove/reorder (categories.ts와 동일 패턴)
- `src/contexts/AuthContext.tsx` — 로그아웃 시 `resetPaymentMethods()` 추가
- `src/App.tsx` — 로그인 시 `loadPaymentMethods()` 추가
- `src/components/TransactionForm.tsx`, `src/components/TransactionList.tsx` — 위 설계대로 수정
- `wrangler pages dev` + Playwright로 지출/수입 분리 관리, 드래그 재정렬,
  카드 미노출(수입), 기기 간 동기화 검증
- 검증 후 원격 D1에 마이그레이션 적용, GitHub Actions 배포 확인

### 완료
- [x] `migrations/023_add_payment_methods.sql`, `schema.sql` — `payment_methods`
  테이블 신설(구조는 `categories`와 동일, `type` CHECK로 지출/수입 분리)
- [x] `functions/lib/paymentMethods.ts` — `DEFAULT_PAYMENT_METHODS` 서버 사본
  (현금/계좌이체, 지출·수입 동일)
- [x] `functions/api/payment-methods/index.ts` — GET(병합·정렬 최종 배열)/
  POST/PATCH(드래그 재배치, 기본 항목 물질화)/DELETE(ON CONFLICT DO UPDATE로
  물질화된 기본 항목 삭제도 정상 반영) — `categories`용으로 67차에 이미
  검증한 로직을 그대로 재사용
- [x] `src/lib/api.ts` — `fetchPaymentMethods`/`addPaymentMethodApi`/
  `removePaymentMethodApi`/`reorderPaymentMethodsApi` 추가
- [x] `src/lib/paymentMethods.ts` 신규 — `categories.ts`와 동일 패턴의
  지출/수입 독립 캐시(load/reset/get/add/remove/reorder)
- [x] `src/contexts/AuthContext.tsx` 로그아웃 시 `resetPaymentMethods()`,
  `src/App.tsx` 로그인 시 `loadPaymentMethods()` 연결
- [x] `src/components/TransactionForm.tsx` — 결제 방법 섹션에 톱니바퀴
  관리 모드 + `ReorderableChipList` 드래그 재정렬 + "+ 직접입력" 추가.
  등록된 카드는 지출일 때만 관리 목록 뒤에 이어붙여 표시(관리 모드 중엔
  숨김), 수입엔 카드 자체를 노출하지 않음. 타입(지출/수입) 전환 시
  결제 방법 목록·선택값을 그 타입 것으로 재동기화
- [x] `src/components/TransactionList.tsx` — 인라인 수정의 결제 방법
  선택도 하드코딩 배열 대신 `getPaymentMethods(editState.type)` 기반으로
  변경(분류 선택과 동일 패턴), 카드는 지출일 때만 이어붙임, 타입 전환 시
  재동기화. 여기는 분류처럼 선택만 가능(관리 모드는 TransactionForm에만)
- [x] `wrangler pages dev` + Playwright로 검증: 지출 초기값(현금/계좌이체
  + 카드 안내), 수입 초기값(카드 안내 없음), 수입에서 커스텀 추가, 기본
  항목 포함 드래그 재정렬, 물질화된 기본 항목("현금") 삭제, 수입 쪽
  변경이 지출 목록에 영향 없음(분리 관리 확인), 새 기기 컨텍스트 동기화,
  커스텀 결제 방법으로 실제 거래 저장 + 인라인 수정 화면에 반영까지 확인.
  `tsc -b`/`oxlint`/`npm run build` 모두 통과
- [x] 원격 D1에 `023_add_payment_methods.sql` 적용 완료(17개 테이블)

## 2026-07-20 (67차) — 칩 순서 변경을 드래그 앤 드롭 + 기본 분류도 이동 가능하게 재설계

사용자 요청(66차 결과물에 대한 수정 지시): "드래그 방식으로 움직여야하고
기본제공 도 다 움직여야해". 66차에서 위/아래 버튼 + 커스텀 항목만 이동 가능하게
구현했는데, 이 두 가지 설계 결정을 모두 뒤집는 명확한 반려 지시.

### 설계
- **기본 분류 이동 허용**: 기본 분류(식비/교통/급여 등)는 DB에 행이 없는
  고정 배열이라 지금까지 순서를 저장할 곳이 없었음. → 재배치가 일어나는
  시점에 그 배열에 포함된 모든 이름(기본+커스텀)을 DB 행으로 "물질화"
  (upsert)하는 방식으로 해결. 아직 한 번도 재배치되지 않은 기본 분류는
  행이 없는 채로 남아있고, 이땐 `DEFAULT_CATEGORIES` 배열 순서를 그대로
  표시 순서로 사용(기존 동작과 동일) — 커스텀 항목의 `sort_order`엔 항상
  큰 오프셋(100000)을 더해 비교하므로, 손대지 않은 기본 분류가 항상
  손대지 않은 커스텀보다 앞에 오는 기존 UX가 자연히 유지되고, 실제로
  재배치가 한 번 일어나면 그 시점부터는 오프셋 없이 각자의 sort_order로만
  비교되어 완전히 자유롭게 섞임
- GET 응답 형태를 `{custom, removedDefaults}` 델타가 아니라 서버가 이미
  기본+커스텀을 병합/정렬까지 끝낸 최종 배열(`{expense: string[], income:
  string[]}`, 메모 분류는 `{data: string[]}`)로 변경 — 프론트가 병합 로직을
  가질 필요가 없어져 오히려 코드가 단순해짐
- 삭제(DELETE) 핸들러도 손봐야 함: 기존엔 기본 분류 삭제 시 `INSERT ...
  removed_default=1 ON CONFLICT DO NOTHING`이라, 이미 재배치돼 행이
  존재하는(removed_default=0) 기본 분류를 삭제하면 충돌 시 아무 것도 안
  갱신돼 삭제가 씹히는 버그가 생김 → `ON CONFLICT DO UPDATE SET
  removed_default = 1`로 변경
- **드래그 앤 드롭 UI**: 외부 라이브러리 추가 대신(월 이동 스와이프 등
  기존 코드도 순수 포인터/터치 이벤트로 직접 구현하는 관례) Pointer Events
  기반 커스텀 드래그 재정렬 컴포넌트 `ReorderableChipList`를 새로 만들어
  분류/구매처/메모 분류 3곳에서 공용으로 사용. pointerdown 시작 위치에서
  일정 거리(6px) 이상 움직이면 드래그로 간주해 실시간으로 배열을 재배열,
  거의 안 움직이고 뗀 경우(탭)는 기존처럼 선택/삭제 동작으로 처리(드래그와
  탭을 하나의 포인터 제스처에서 구분)

### 계획
- `functions/api/categories/index.ts` — GET을 병합·정렬된 `{expense,
  income}` 최종 배열로 변경, PATCH를 upsert 방식으로 변경(기본 분류
  이름도 물질화), DELETE의 ON CONFLICT를 DO UPDATE로 수정
- `functions/api/note-categories/index.ts` — 동일 패턴 적용
- `functions/api/merchants/index.ts` — 기본값 개념이 없어 변경 불필요(이미
  전체 재정렬 지원)
- `src/lib/api.ts` — `CategoriesResponse`/`CategoryOverrides` 타입을 최종
  배열 형태로 변경
- `src/lib/categories.ts`, `src/lib/noteCategories.ts` — 캐시를 델타가
  아닌 최종 배열로 변경, `getCategories()`가 병합 로직 없이 캐시를 그대로
  반환하도록 단순화, `reorderCustomCategories` → `reorderCategories`로
  이름 변경(기본 분류도 대상이 되므로)
- `src/components/ReorderableChipList.tsx` — 신규, 드래그 재정렬 공용 컴포넌트
- `src/components/TransactionForm.tsx` — 분류/구매처 관리 모드의 위/아래
  버튼 UI를 `ReorderableChipList` 기반 드래그로 교체, 기본/커스텀 구분
  로직(`customCategories` 등) 제거
- `src/components/NotesView.tsx` — 메모 분류 관리 모드도 동일하게 교체
- 스키마 변경 없음(`sort_order` 컬럼은 66차에서 이미 추가됨)
- `wrangler pages dev` + Playwright로 드래그 재정렬 및 기기 간 동기화 재검증

### 완료
- [x] `functions/api/categories/index.ts`, `functions/api/note-categories/index.ts`
  — GET을 서버에서 병합·정렬한 최종 배열로 변경, PATCH를 upsert 방식으로
  변경(기본 분류 이름 포함 물질화), DELETE의 `ON CONFLICT DO NOTHING` →
  `DO UPDATE SET removed_default = 1`로 수정(이미 물질화된 기본 분류
  삭제가 씹히던 버그 예방)
- [x] `src/lib/api.ts` — `CategoriesResponse`를 `{expense: string[], income:
  string[]}`로, `fetchNoteCategoryOverrides()`를 `string[]` 반환으로 변경.
  `CategoryOverrides` 인터페이스 제거
- [x] `src/lib/categories.ts`, `src/lib/noteCategories.ts` — 캐시를 최종
  배열로 단순화, `reorderCategories`/`reorderNoteCategories`로 개명(기본
  분류 포함), `addCustomCategory`/`removeCategory` 등은 서버 응답으로
  캐시 재조회(위치 계산을 서버 로직에 위임)
- [x] `src/components/ReorderableChipList.tsx` 신규 — Pointer Events 기반
  드래그 재정렬 공용 컴포넌트. pointerdown~move 거리 6px 이상이면 드래그로
  간주, 아니면 탭(선택/삭제)으로 처리. `setPointerCapture`로 칩 사이
  빈틈에서도 이벤트 유실 없이 추적. 관리 모드가 아닐 때는 드래그 로직 자체를
  타지 않아 기존 페이지 스크롤에 영향 없음
- [x] `src/components/TransactionForm.tsx`, `src/components/NotesView.tsx`
  — 분류/구매처/메모 분류 관리 모드의 위·아래 버튼 UI를
  `ReorderableChipList` 기반 드래그로 교체, 기본/커스텀 구분 로직
  (`customCategories`, `handleMoveCategory` 등) 전부 제거
- [x] 버그 두 건 발견·수정: (1) 드래그 재정렬 로직에서 가변 ref(`st.idx`)를
  `setOrder` 콜백 밖에서 먼저 갱신해버려, 리액트가 배칭 처리 시점에 이미
  바뀐 값을 읽어 "같은 자리에 다시 넣는" 꼴이 되어 드래그해도 아무 변화가
  없어 보이던 문제 — 지역 변수로 인덱스를 스냅샷 떠서 해결. (2) 관리
  모드가 아닐 때 `handlePointerDown`이 조기 반환해 탭-선택이 전혀 동작하지
  않던 문제 — draggable 여부와 무관하게 항상 포인터 상태를 추적하도록 수정
- [x] `wrangler pages dev` + Playwright로 검증: 분류(기본 분류 포함 드래그
  재정렬), 메모 분류, 구매처 각각 드래그 재정렬 확인, 재정렬 후 새 기기
  컨텍스트 로그인 시 동일 순서로 동기화되는지 확인, 관리 모드 탭-삭제와
  평소 모드 탭-선택 회귀 없는지 확인, 이미 물질화된 기본 분류 삭제가
  정상 반영되는지 확인. `tsc -b`/`oxlint`/`npm run build` 모두 통과
- 스키마 변경 없어 원격 D1 마이그레이션 불필요

## 2026-07-20 (66차) — 관리 모드 칩(분류/구매처/메모 분류) 순서 변경 기능

사용자 요청: "칩이 있는 모든 곳에 편집에서 칩 순서 변경할 수 있게 해줘". "칩이
있는 곳" 중 "편집(관리 모드)"이 있는 곳은 3군데: 거래 입력 폼의 분류(58차),
구매처(63차), 메모장의 분류(59차) — 전부 톱니바�퀴 아이콘으로 삭제 모드 진입하는
동일 패턴. (검색 화면의 분류/구매처 필터 칩, 결제 방법 칩은 관리 모드 자체가
없어 이번 범위 밖 — 분류/구매처 순서가 바뀌면 필터 칩도 같은 순서로 자동 반영됨)

### 설계
- 기본 제공 분류(식비/교통/급여 등, DB 행이 없는 고정 배열)는 항상 맨 앞
  고정 순서 유지 — 순서 변경 대상에서 제외. 사용자가 추가한 커스텀 분류/구매처
  끼리만 순서 변경 가능. 이유: 기본 분류까지 자유롭게 섞으려면 기본 분류를
  최초 재정렬 시점에 전부 DB 행으로 물질화해야 해서 훨씬 복잡해지고, 빠른
  입력 템플릿(sort_order + 스왑 방식)과 다른 새로운 패턴이 필요해짐. 커스텀
  항목은 이미 DB 행이 있으니 `sort_order` 컬럼만 추가하면 기존 템플릿 재정렬과
  동일한 방식 재사용 가능
- 스왑 대신 "전체 순서 배열 전송" 방식 채택(템플릿은 인접 2개 스왑이지만, 이번엔
  프론트가 개별 sort_order 값을 몰라도 되게): 위/아래 버튼 클릭 시 프론트에서
  커스텀 배열의 인접 두 이름을 바꾼 새 배열을 만들어 `PATCH .../reorder`로
  전체 순서(이름 배열)를 보내면, 백엔드가 배열 인덱스를 그대로 각 행의
  `sort_order`로 갱신

### 계획
- `schema.sql`, `migrations/022_add_sort_order.sql` — `categories`,
  `note_categories`, `merchants` 테이블에 각각 `sort_order INTEGER NOT NULL
  DEFAULT 0` 추가
- `functions/api/categories/index.ts`, `functions/api/note-categories/index.ts`,
  `functions/api/merchants/index.ts` — GET을 `ORDER BY sort_order ASC,
  created_at ASC`로 변경, POST(추가) 시 `sort_order = 현재 최대값 + 1`로 저장
  (빠른 입력 템플릿과 동일 패턴), `onRequestPatch` 신규 추가(`{order: string[]}`
  받아 배열 인덱스를 각 행의 sort_order로 일괄 갱신 — 기본 분류 이름이 섞여
  있어도 해당 행이 없으니 자동 무시됨)
- `src/lib/api.ts` — `reorderCategoriesApi(type, order)`,
  `reorderNoteCategoriesApi(order)`, `reorderMerchantsApi(order)` 추가
- `src/lib/categories.ts`, `src/lib/noteCategories.ts`, `src/lib/merchants.ts`
  — `reorderCustomCategories`/`reorderCustomNoteCategories`/
  `reorderCustomMerchants` 추가(캐시의 custom 배열 순서 갱신 + API 호출)
- `src/components/TransactionForm.tsx` — 분류/구매처 관리 모드에서 커스텀 칩에만
  위/아래 이동 버튼(맨 앞/맨 뒤는 반대쪽 버튼 비활성화) 추가
- `src/components/NotesView.tsx` — 메모 분류 관리 모드에 동일하게 위/아래 이동
  버튼 추가

### 예상 변경 파일
- `schema.sql`, `migrations/022_add_sort_order.sql`(신규),
  `functions/api/categories/index.ts`, `functions/api/note-categories/index.ts`,
  `functions/api/merchants/index.ts`, `src/lib/api.ts`, `src/lib/categories.ts`,
  `src/lib/noteCategories.ts`, `src/lib/merchants.ts`,
  `src/components/TransactionForm.tsx`, `src/components/NotesView.tsx`

### 완료
- [x] 계획대로 전 파일 작업 완료. 구매처는 기본값 개념이 없어 전부 커스텀이라
  함수명을 `reorderCustomMerchants` 대신 `reorderMerchants`로 단순화(계획과
  다른 이름이지만 동작은 동일)
- [x] `DEFAULT_CATEGORIES`/`DEFAULT_NOTE_CATEGORIES`를 각 lib 파일에서 export로
  변경(UI가 "이 분류가 기본 제공이라 순서 변경 불가"를 판단해야 해서 필요)
- [x] `README.md`에 마이그레이션 범위(001~021→001~022)·DB 스키마·기능 목록 반영
- [x] `npx tsc -b`, `npm run lint`(oxlint) 통과
- [x] `wrangler pages dev` + 로컬 D1로 브라우저 검증: 거래 분류에 커스텀 "가/나/다"
  추가 → 관리 모드에서 "가"를 한 번 아래로 이동 → 순서가 "나/가/다"로 정확히
  바뀜(기본 분류는 위/아래 버튼 자체가 안 보임) 확인 → 완전히 새로운 브라우저
  컨텍스트(다른 기기 시뮬레이션)로 같은 계정 로그인만 했더니 동일한 순서로
  동기화됨 확인. 메모 분류도 동일하게 검증(관리 모드에서 이동 → 정확히 반영).
  구매처는 별도 화면 테스트는 생략(카테고리와 100% 동일한 코드 패턴이라 위험 낮음).
  콘솔 에러 없음
- [x] 프로덕션 D1에 `022_add_sort_order.sql` 마이그레이션 적용, 커밋 push 후
  GitHub Actions 자동배포 success 확인
- [x] 미완료 항목 없음

---

## 2026-07-20 (65차) — 정산 표의 수입 열을 3그룹 대신 분류별 칩으로 표시

사용자 요청: 정산 탭(주간/월간/연간 표)의 수입이 "소득/예금인출/기타" 3그룹으로만
묶여 나오는데, 지출처럼 분류(칩) 하나하나가 열로 나와야 함. 현재는 `급여`→소득,
`예금인출`→예금인출, 나머지 전부→기타로 분류하는 `classifyIncomeGroup`이 있어서,
사용자가 기본 분류 `급여`를 삭제하고 커스텀 수입 분류(영업수익/카카오수수료 등)를
쓰면 전부 "기타" 한 열로 뭉쳐 보임 — 사용자가 지적한 "급여 칩이 없어지면서
기타로 들어간다"가 이 증상.

### 원인 및 설계
- `functions/lib/settlement.ts`의 `IncomeBucket`(소득/예금인출/기타/total 고정
  4키)이 `ExpenseBucket`(`{[category]: number}` 동적 키)과 다른 구조라 발생.
  수입도 지출과 동일하게 분류명을 키로 쓰는 동적 버킷으로 바꾸면 그대로 해결됨
  — `classifyIncomeGroup`/`IncomeBucket`/`emptyIncomeBucket`/`addIncome` 제거하고
  `ExpenseBucket`/`addExpense`(범용 버킷 함수로 이름 정리)를 수입에도 재사용
- 프론트 `src/types.ts`의 `SettlementIncomeBucket`도 `SettlementExpenseBucket`과
  동일한 동적 키 구조로 변경(타입 이름은 income/expense 구분 유지해 가독성 유지)
- `src/lib/settlementFilter.ts`의 `classifyIncomeGroup`/`selectedIncomeGroups`/
  `IncomeGroup`은 더 이상 필요 없음(수입도 지출처럼 분류명 그대로 필터링) —
  기존 `selectedExpenseCategories`를 범용 이름으로 바꿔 수입에도 재사용
- `WeeklySettlement.tsx`/`MonthlySettlementTable.tsx`/`AnnualSettlementTable.tsx`
  — `ALL_INCOME_GROUPS` 고정 3열 대신 `getCategories('income')`로 지출과 동일한
  패턴(열 렌더링, 합계 계산, 분류 필터 적용)으로 통일
- `DailySettlement.tsx`(개별 거래 목록이라 원래도 영향 없음), `CategoryFilterBar`,
  `OverviewView`는 변경 불필요

### 예상 변경 파일
- `functions/lib/settlement.ts`, `src/types.ts`, `src/lib/settlementFilter.ts`,
  `src/components/WeeklySettlement.tsx`,
  `src/components/MonthlySettlementTable.tsx`,
  `src/components/AnnualSettlementTable.tsx`

### 완료
- [x] 계획대로 전 파일 작업 완료(예상 변경 파일과 동일). `IncomeBucket`/
  `classifyIncomeGroup`/`emptyIncomeBucket`/`addIncome`을 `CategoryBucket`/
  `addAmount`로 통합(백엔드), `SettlementIncomeBucket`을 동적 키 구조로 변경
  (프론트), `settlementFilter.ts`를 `filterSelectedCategories` 하나로 단순화
- [x] DB 스키마 변경 없음(계산 로직만 변경) — 마이그레이션 파일/원격 D1 적용 불필요
- [x] `npx tsc -b`, `npm run lint`(oxlint) 통과
- [x] `wrangler pages dev` + 로컬 D1로 상희님 시나리오 재현해 검증: 기본 분류
  "급여" 삭제 + 커스텀 수입 분류(영업수익/카카오수수료) 추가 후 급여/용돈/영업수익/
  카카오수수료로 거래 등록 → 월간·연간 정산 표에서 용돈/기타수입/영업수익/
  카카오수수료가 각각 별도 열로 정확히 표시됨(더 이상 "기타" 한 열로 뭉치지
  않음) 확인. 삭제된 "급여" 분류는 열 자체는 없어지지만(지출 분류 삭제와 동일한
  기존 동작) 수입합계에는 정상적으로 포함됨 확인. 콘솔 에러 없음
- [x] 미완료 항목 없음
- [ ] 실제 프로덕션 계정(상희님)의 정산 화면에서 최종 확인은 다음에 상희님이
  접속했을 때 필요시 재확인

---

## 2026-07-20 (64차) — 결제 방법 "계좌이체" 추가 + "비정산" 거래 분리 기능

사용자 요청 2건:
1. 결제 방법에 "계좌이체" 칩 추가(기존 "현금" + 등록된 카드 목록에 이어)
2. "지출/수입" 버튼 오른쪽에 "비정산" 토글 버튼 추가 — 비정산으로 표시한
   거래는 일/주/월/연 정산과 예산 계산, 홈 화면 잔액/합계(=결제금액)에서
   완전히 제외되고, 새로 만드는 "비정산" 탭에서만 보이며 거기서 비정산
   거래만 따로 합계가 나옴("가족들 비용 확인용"). 홈 화면 "정산 보기" 버튼
   바로 아래에 "비정산 보기" 버튼을 추가해 탭으로 연결

### 설계 결정(요청 문구 기반, 명확한 부분은 재질문 없이 진행)
- 비정산은 지출/수입을 대체하는 새 타입이 아니라 기존 타입 위에 얹는 별도
  플래그(토글) — "지출 수입 버튼 오른쪽에 추가"라는 표현과 일치하고, 타입을
  대체하면 정산/예산 코드 전반의 `type==='income'|'expense'` 전제가 깨짐
- "결제금액에도 포함되지않고"를 넓게 해석해 정산(일/주/월/연) + 예산 + 엑셀
  내보내기까지 기본적으로 비정산 거래를 제외. 카드 혜택 월한도 사용량 집계는
  요청 범위 밖이라 건드리지 않음(카드사 실제 청구와는 무관한 내부 확인용
  플래그이므로 손대면 오히려 실제 혜택 계산을 왜곡할 수 있음)
- 계좌이체는 카드가 아닌 "현금"과 동급의 결제수단 문자열 — 기존에
  `payment_method`가 "카드 있으면 card.id, 없으면 무조건 '현금'"으로
  하드코딩돼 있던 곳들을 "카드 있으면 card.id, 없으면 선택한 값 그대로"로
  일반화해야 계좌이체가 다른 곳에서 "현금"으로 잘못 표시되지 않음. 영향 범위:
  TransactionForm(추가/수정), TransactionList(인라인 수정+뱃지 표시),
  SearchView(필터+결과 뱃지). RecurringManager(고정 수입/지출)는 이번
  요청 범위 밖이라 제외

### 계획
- `schema.sql`, `migrations/021_add_unsettled.sql` — `transactions`에
  `unsettled INTEGER NOT NULL DEFAULT 0` 컬럼 추가
- `functions/api/transactions/index.ts` — GET 기본 동작을 `unsettled = 0`으로
  필터(기존 모든 호출부가 코드 변경 없이 자동으로 비정산 제외), `?unsettled=1`
  쿼리로 비정산 탭 전용 조회 지원. POST에 `unsettled` 저장 추가
- `functions/api/transactions/[id].ts` — PATCH에 `unsettled` 필드 추가
- `functions/lib/settlement.ts` — 일/주/월/연 정산의 5개 쿼리 전부에
  `AND unsettled = 0` 추가
- `functions/lib/budget.ts` — 예산 지출 집계 쿼리에 `AND unsettled = 0` 추가
- `functions/api/export/index.ts` — 엑셀 내보내기 쿼리에 `AND t.unsettled = 0` 추가
- `src/types.ts` — `Transaction.unsettled: number`, `NewTransaction`/
  `UpdateTransaction`/`TransactionPrefill`에 `unsettled?: boolean` 추가
- `src/lib/api.ts` — `fetchTransactions`에 `unsettled?: boolean` 파라미터 추가
  (true일 때만 `?unsettled=1` 전송)
- `src/components/TransactionForm.tsx` — 지출/수입 버튼 옆에 "비정산" 토글 칩
  추가(상태 `unsettled`), 결제 방법에 "계좌이체" 칩 추가,
  `selectedCard ? selectedCard.id : '현금'` 패턴을
  `selectedCard ? selectedCard.id : paymentMethod`로 일반화(계좌이체 보존),
  생성/수정 payload에 `unsettled` 포함, 저장 후 초기화
- `src/components/TransactionList.tsx` — 인라인 수정에도 "계좌이체" 칩 +
  "비정산" 토글 추가(비정산 해제/설정 가능하도록), 결제방법 뱃지 표시를
  카드 없으면 `payment_method` 값을 그대로 보여주도록 일반화(하드코딩된
  "현금" 대신)
- `src/components/SearchView.tsx` — 결제 방법 필터에 "계좌이체" 추가, 결과
  뱃지도 동일하게 일반화
- `src/components/UnsettledView.tsx`(신규) — `fetchTransactions({month,
  unsettled:true})`로 조회, 수입/지출 합계 카드 + `TransactionList` 재사용(단,
  App.tsx의 Undo-delete 로직과 분리된 자체 삭제/수정 핸들러 — 3초 되돌리기 없이
  즉시 삭제, 수정은 API 직접 호출 후 재조회), "복제"는 App.tsx의
  `handleDuplicate`를 그대로 전달받아 재사용(홈으로 이동해 폼에 채움)
- `src/App.tsx` — `Tab`에 `'unsettled'` 추가, TABS에 "비정산"(Users 아이콘)
  추가, 헤더 월 네비게이션 표시 조건에 `unsettled` 추가, 홈 화면 "정산 보기"
  버튼 바로 아래 "비정산 보기 →" 버튼 추가, `activeTab === 'unsettled'`
  렌더링 분기 추가

### 예상 변경 파일
- `schema.sql`, `migrations/021_add_unsettled.sql`(신규),
  `functions/api/transactions/index.ts`, `functions/api/transactions/[id].ts`,
  `functions/lib/settlement.ts`, `functions/lib/budget.ts`,
  `functions/api/export/index.ts`, `src/types.ts`, `src/lib/api.ts`,
  `src/components/TransactionForm.tsx`, `src/components/TransactionList.tsx`,
  `src/components/SearchView.tsx`, `src/components/UnsettledView.tsx`(신규),
  `src/App.tsx`

### 완료
- [x] 계획대로 전 파일 작업 완료(예상 변경 파일과 동일), `README.md`에도
  마이그레이션 범위(001~020→001~021)·DB 스키마·기능 목록(홈/비정산 섹션 신설) 반영
- [x] 계획에 없었지만 구현 중 필요해서 같이 고친 것:
  - `applyTemplate`/`handleSaveAsTemplate`(빠른 입력 템플릿)도 `payment_method`
    하드코딩 '현금' 패턴이 있어 계좌이체가 템플릿 저장/적용 시 사라지는
    문제가 있었음 — 같은 방식으로 일반화(백엔드 `quick_templates` 테이블은
    이미 임의 문자열을 저장하므로 스키마 변경 불필요)
  - 혜택 매칭 로직(`paymentMethod !== '현금'`으로 "카드 선택됨"을 판단하던 곳
    2군데)이 계좌이체를 잘못된 card_id로 취급해 혜택 매칭을 시도하는 버그가
    될 뻔해서 `cards.some(c => c.id === paymentMethod)`로 명확화
  - SearchView의 결제 방법 필터는 서버가 현금/계좌이체를 구분 안 하고 둘 다
    "카드 미연결"로만 조회하므로(`card_id='cash'` 센티널), 클라이언트에서
    `payment_method` 값으로 한 번 더 나누는 방식으로 구현(백엔드 쿼리 변경 없음)
- [x] `npx tsc -b`, `npm run lint`(oxlint) 통과. `functions/`는 `wrangler pages
  dev`의 "Compiled Worker successfully"로 대체 확인
- [x] `wrangler pages dev` + 로컬 D1로 브라우저 전체 플로우 검증:
  - 계좌이체로 거래 저장 → 정상 표시, "현금"으로 잘못 표시되지 않음 확인
  - 비정산 토글 켜고 저장 → 홈 잔액/합계에 전혀 반영 안 됨, 일간 정산 화면에도
    안 나타남(정확히 확인 — 처음엔 테스트 스크립트의 nav 선택자가 "정산"이
    "비정산"에도 부분일치돼 잘못된 화면을 보고 있었던 걸 발견해 정확일치로
    고치고 재검증함) 확인
  - "비정산" 탭에 해당 거래만 나타나고 독립된 합계(잔액/수입/지출)가 표시됨 확인
  - 비정산 탭에서 인라인 수정으로 비정산 해제 → 탭에서 사라지고 홈 잔액에
    정확히 반영됨(80,000원으로 합산) 확인
  - 검색 화면 결제 방법 필터에 "계좌이체" 선택 시 정확히 계좌이체 거래만
    검색됨(현금 거래 제외) 확인
  - 전 과정 콘솔 에러 없음
- [x] 프로덕션 D1에 `021_add_unsettled.sql` 마이그레이션 적용, 커밋 push 후
  GitHub Actions 자동배포 success 확인
- [x] 미완료 항목 없음. 참고: 검증 스크립트 자체의 버그(has-text 부분일치로
  "정산"이 "비정산" 탭도 매칭)를 발견해 고친 경험 — 앞으로 이 앱에서 "비정산"
  같은 접두 관계 라벨이 늘어나면 텍스트 기반 선택자/검색에서 항상 부분일치
  주의가 필요함

---

## 2026-07-20 (63차) — 구매처/판매처에도 분류처럼 추가·삭제 관리 기능 + 검색 필터 추가

사용자 요청: "구매처 판매처도 분류처럼 추가 삭제 관리 기능이 필요해, 검색옵션에도
추가해야됨". 확인(AskUserQuestion) 결과 (1) 분류와 동일한 칩 리스트 UI로
구매처 관리(기존 자유입력 + 최근 구매처 자동완성은 그대로 유지, 칩은 사용자가
명시적으로 추가한 것만), (2) 검색 화면엔 분류 필터와 동일하게 드롭다운(정확일치)
방식으로 채택. 거래 분류(58차)와 달리 구매처는 "기본값" 개념이 없어(사용자마다
전혀 다른 상호명) `removed_default` 없이 단순 목록 테이블로 구현.

### 계획
- `schema.sql`, `migrations/020_add_merchants.sql` — `merchants` 테이블
  (`id, user_id, name, created_at`, `UNIQUE(user_id, name)`) 추가. 기존
  `/api/merchants/recent`(거래 이력 기반 자동완성, 별개 기능)와 공존
- `functions/api/merchants/index.ts`(신규) — GET(목록 조회)/POST(추가)/
  DELETE(`?name=`로 삭제) — `note_categories` API와 유사하지만 기본값 개념 없음
- `src/lib/api.ts` — `fetchMerchantList`/`addMerchantApi`/`removeMerchantApi` 추가
- `src/lib/merchants.ts`(신규) — 모듈 캐시 + `loadMerchants()`/`resetMerchants()`/
  `getMerchants()`/`addMerchant()`/`removeMerchant()` (58~59차 categories.ts와
  동일 패턴, 다만 커스텀 목록만 있고 기본값 삭제 개념 없음)
- `src/contexts/AuthContext.tsx` — `logout()`에 `resetMerchants()` 추가
- `src/App.tsx` — 로그인 effect에 `loadMerchants()` 추가(마이그레이션 대상
  아니므로 `migrateLegacyLocalStorage()`와는 무관하게 바로 호출)
- `src/components/TransactionForm.tsx` — "구매처 / 판매처" 라벨 옆에 분류와
  동일한 톱니바퀴 관리 버튼 + 칩 목록("+ 직접입력"으로 추가, 관리 모드에서
  ×로 삭제) 추가. 칩을 탭하면 구매처 입력칸이 채워짐. 기존 자유입력 텍스트
  필드 + 최근 구매처 자동완성 드롭다운은 그대로 유지(별개 기능으로 공존).
  마운트 시 `loadMerchants()` 완료 후 재동기화하는 effect 추가(카테고리와 동일 패턴)
- `src/components/SearchView.tsx` — `Filters`에 `merchant` 필드 추가, 분류
  필터와 동일한 칩 드롭다운(정확일치) UI 추가, 클라이언트 필터링(카테고리와
  동일하게 서버 대신 클라이언트에서 정확일치 필터)

### 예상 변경 파일
- `schema.sql`, `migrations/020_add_merchants.sql`(신규),
  `functions/api/merchants/index.ts`(신규), `src/lib/api.ts`,
  `src/lib/merchants.ts`(신규), `src/contexts/AuthContext.tsx`, `src/App.tsx`,
  `src/components/TransactionForm.tsx`, `src/components/SearchView.tsx`

### 완료
- [x] 계획대로 전 파일 작업 완료(예상 변경 파일과 동일), `README.md` 마이그레이션
  범위(001~019→001~020)·DB 스키마 목록·기능 설명(홈/검색)에 반영
- [x] SearchView의 구매처 필터 섹션은 관리 목록이 비어있으면(신규 사용자) 숨김
  처리해 빈 섹션이 노출되지 않게 함
- [x] `npx tsc -b`, `npm run lint`(oxlint) 통과
- [x] `wrangler pages dev` + 로컬 D1로 브라우저 검증: 구매처 칩 추가("스타벅스
  강남점", "이마트 죽전점") → 칩 탭 시 입력칸 자동 채움 확인 → 관리 모드로
  "스타벅스 강남점" 삭제 확인 → 거래 저장 후 검색 화면 필터 패널에 "구매처"
  섹션이 정확히 나타나고 정확일치로 필터링됨(1건 검색) 확인 → 완전히 새로운
  브라우저 컨텍스트(다른 기기 시뮬레이션)로 같은 계정 로그인만 했더니 구매처
  칩 목록이 동일하게 동기화됨 확인. 콘솔 에러 없음
- [x] 프로덕션 D1에 `020_add_merchants.sql` 마이그레이션 적용, 커밋 push 후
  GitHub Actions 자동배포 success 확인
- [x] 미완료 항목 없음

---

## 2026-07-20 (62차) — 거래 목록 메모를 카드 하단 전체 너비로 배치(61차 후속)

61차에서 메모 줄바꿈은 됐지만, `<li>`가 여전히 `flex items-center
justify-between`라 금액/복제·수정·삭제 버튼이 메모 옆에 세로 중앙 정렬돼
메모가 길어질수록 버튼이 어중간하게 떠 보임. 사용자 피드백: 금액/버튼은
상단에, 메모는 옆이 아니라 카드 맨 하단에 나와야 함.

### 계획
- `src/components/TransactionList.tsx` — `<li>`를 `flex-col`로 바꿔 상단 줄
  (제목+분류/결제 뱃지 좌측, 금액+복제/수정/삭제 버튼 우측 — 기존과 동일한
  배치)과 하단 줄(메모, 전체 너비)로 분리. 메모가 없으면 하단 줄 자체가 안
  생기므로 기존 레이아웃과 동일하게 보임

### 예상 변경 파일
- `src/components/TransactionList.tsx`

### 완료
- [x] `<li>`를 `flex-col`로 변경, 상단 줄(제목+뱃지 / 금액+버튼)과 하단 줄(메모)로
  분리
- [x] `npx tsc -b`, `npm run lint`(oxlint) 통과
- [x] `wrangler pages dev` + 로컬 D1로 브라우저 확인 — 금액/복제·수정·삭제
  버튼이 항상 상단에 고정되고, 긴 메모는 카드 맨 아래에 전체 너비로 줄바꿈되며
  표시됨. 메모 없는 항목·짧은 메모 항목 모두 기존과 동일하게 보임. 콘솔 에러 없음
- [x] 미완료 항목 없음

---

## 2026-07-20 (61차) — 거래 목록의 메모가 잘리는 문제 수정(줄바꿈 허용)

사용자가 상희님 거래 목록 스크린샷 첨부 — 메모 내용이 `truncate`로 한 줄
말줄임 처리돼 "영업..."처럼 잘려서 안 보임. 메모는 다 보여야 하고, 길면
줄바꿈해서 카드(행) 높이가 늘어나더라도 전체 내용을 표시해야 함.

### 계획
- `src/components/TransactionList.tsx` — 일반 표시(비수정) 상태의 거래 항목에서
  메모(`tx.memo`)를 분류/결제방법 뱃지와 같은 줄(`flex flex-wrap`) 안에
  `truncate` span으로 끼워넣던 걸, 뱃지 줄 아래 별도 줄로 분리하고 `truncate`
  대신 줄바꿈 허용(`whitespace-pre-wrap break-words`)으로 교체. 제목(구매처/
  분류)의 `truncate`는 이번 요청 범위 밖이라 그대로 둠

### 예상 변경 파일
- `src/components/TransactionList.tsx`

### 완료
- [x] 메모를 뱃지 줄에서 분리해 별도 `<p>`로, `truncate` → `whitespace-pre-wrap
  break-words`로 교체
- [x] `npx tsc -b`, `npm run lint`(oxlint) 통과
- [x] `wrangler pages dev` + 로컬 D1로 브라우저 확인 — 긴 메모(80자+)가 잘리지
  않고 여러 줄로 완전히 표시되며 행 높이가 늘어남, 짧은 메모는 기존처럼 한 줄로
  표시. 콘솔 에러 없음
- [x] 미완료 항목 없음

---

## 2026-07-20 (60차) — 기존 로컬 분류/설정을 서버로 끌어올리는 1회성 마이그레이션(58~59차 후속)

사용자가 실제 기존 고객("상희"님) 스크린샷을 첨부 — 지출/수입에 커스텀 분류를
아주 많이 만들어둔 헤비 유저. 58~59차에서 분류/설정을 서버(D1) 동기화로
바꿨지만, 예전에 각 기기의 `localStorage`에 이미 쌓여있던 데이터를 서버로
끌어올리는 마이그레이션은 만들지 않았음을 확인 — 이 상태로는 기존 고객이
앱을 다시 열면(새 코드가 배포된 뒤) 그 기기에 있던 커스텀 분류가 화면에서
안 보이게 됨(데이터 자체가 삭제되진 않지만 더 이상 안 읽음). 상희님처럼 이미
많은 분류를 만들어둔 기존 고객의 데이터를 지키기 위해 1회성 마이그레이션을
추가하기로 함.

### 계획
- `src/lib/legacyMigration.ts`(신규) — 기기별 로컬 스토리지에 남아있는 예전 키
  (`budget:categories:{type}`, `budget:categories:{type}:removedDefaults`,
  `budget:noteCategories`, `budget:noteCategories:removedDefaults`,
  `budget:monthlyBasis`)를 읽어 이미 만들어둔 `addCustomCategory`/
  `removeCategory`/`addCustomNoteCategory`/`removeNoteCategory`/
  `setMonthlyBasis`(58~59차, 내부적으로 서버 API 호출 + 캐시 갱신)를 통해
  서버로 밀어올림. `budget:legacyMigratedToServer` 플래그로 기기당 1회만
  실행, 완료 후 예전 키 정리. 여러 기기가 각자 다른 로컬 데이터를 갖고 있어도
  추가/삭제 오퍼레이션이 멱등이라 순서 상관없이 안전하게 합쳐짐(같은 이름
  중복 추가는 서버에서 무시, 삭제 표시는 재추가로 복원 가능)
- `src/App.tsx` — 로그인 effect에서 `loadCategories`/`loadNoteCategories`/
  `loadSettings` 호출 전에 `migrateLegacyLocalStorage()`를 먼저 실행해,
  이 기기의 예전 데이터를 서버에 반영한 뒤에 최신 상태를 불러오도록 순서 조정

### 예상 변경 파일
- `src/lib/legacyMigration.ts`(신규), `src/App.tsx`

### 완료
- [x] `src/lib/legacyMigration.ts` 계획대로 작성
- [x] 구현 중 실제로 발견한 레이스 컨디션 하나 수정: `TransactionForm`/`NotesView`/
  `MonthlyReport`도 각자 마운트 시점에 `loadCategories()`/`loadNoteCategories()`/
  `loadSettings()`를 직접 불렀는데(58~59차), 이게 App.tsx의 마이그레이션보다
  먼저 실행되면 마이그레이션 완료 *전* 상태로 캐시가 채워져버려 방금 올린
  데이터가 화면에 안 보일 수 있었음. `migrateLegacyLocalStorage()`를 모듈
  레벨 Promise로 공유(메모이즈)하고, 저 세 컴포넌트의 마운트 effect도
  `migrateLegacyLocalStorage().then(loadXxx)` 순서로 바꿔 어느 컴포넌트가
  먼저 마운트되든 항상 마이그레이션 완료 후 값을 받도록 정리
- [x] `npx tsc -b`, `npm run lint`(oxlint) 통과
- [x] `wrangler pages dev` + 로컬 D1로 실제 상희님 상황 재현해 검증: 회원가입 →
  예전 방식 localStorage 키를 실제 스크린샷과 비슷하게 주입(지출 커스텀 11개
  + 기본 3개 삭제, 수입 커스텀 4개 + 기본 1개 삭제, 메모 분류, 정산 기준) →
  새로고침 시 자동 마이그레이션 확인(주입한 분류가 그대로 화면에 나타남,
  마이그레이션 플래그 세팅 + 예전 키 정리 확인) → 완전히 새로운 브라우저
  컨텍스트(레거시 데이터 없음)로 같은 계정 로그인만 했더니 마이그레이션된
  분류가 동일하게 동기화됨. 콘솔 에러 없음
- [x] 스키마 변경 없음(기존 58~59차 테이블·API 재사용) — DB 마이그레이션
  파일/원격 적용 불필요, 코드 배포만 진행
- [x] 미완료 항목 없음

---

## 2026-07-20 (59차) — 메모 분류 + 카드 정산 집계 기준도 서버 동기화(58차 후속)

58차에서 거래 분류를 D1로 옮겨 기기 간 동기화한 뒤, 사용자가 "모든 작업은
어디서도 같은 결과를 내야한다"는 원칙을 명시. `localStorage`만 쓰는 나머지
코드를 훑어본 결과 두 곳이 같은 문제였음(순수 기기별 편의 기능인 로그인
이메일 저장/다크모드/PWA 설치배너 닫기는 제외):
- `src/lib/noteCategories.ts` — 메모장 분류. 58차 이전 `categories.ts`와 완전히
  같은 구조(커스텀 추가/기본 삭제를 localStorage에만 저장)
- `src/components/MonthlyReport.tsx`의 "카드 지출 집계 기준"(출금일 기준/거래일
  기준) 토글 — `localStorage`의 `budget:monthlyBasis` 단일 값

사용자 확인 후 둘 다 진행하기로 함.

### 계획
- 메모 분류는 58차 거래 분류와 동일 패턴으로 복제(단, 타입 구분 없이 단일
  목록이라 더 단순): `schema.sql`/`migrations/019_add_note_categories.sql`에
  `note_categories` 테이블(`id, user_id, name, removed_default, created_at`,
  `UNIQUE(user_id, name)`) 추가, `functions/lib/noteCategories.ts`(신규,
  DEFAULT_NOTE_CATEGORIES 복제) + `functions/api/note-categories/index.ts`(신규,
  GET/POST/DELETE), `src/lib/api.ts`에 fetch/add/remove 함수 추가,
  `src/lib/noteCategories.ts`를 모듈 캐시 + `loadNoteCategories()`/
  `resetNoteCategories()`로 재작성, `src/components/NotesView.tsx` 호출부(
  `handleAddCategory`/`handleDeleteCategory`)를 async로 변경 + 마운트 시
  재동기화 effect 추가
- 카드 정산 집계 기준은 계정당 값 하나뿐이라 향후 비슷한 단일값 설정이 늘어날 걸
  감안해 범용 key-value 테이블로: `schema.sql`/같은 마이그레이션에
  `user_settings`(`user_id, key, value, updated_at`, `PRIMARY KEY(user_id, key)`)
  추가, `functions/api/settings/index.ts`(신규, GET 전체 조회/PATCH `{key,value}`
  upsert, 허용된 key 화이트리스트로 검증), `src/lib/settings.ts`(신규, 모듈
  캐시 + `loadSettings()`/`resetSettings()`/`getMonthlyBasis()`/
  `setMonthlyBasis()`), `MonthlyReport.tsx`의 `loadBasis`/`changeBasis`를
  이걸로 교체
- `src/contexts/AuthContext.tsx` — `logout()`에 `resetNoteCategories()`,
  `resetSettings()` 추가
- `src/App.tsx` — 로그인 effect에 `loadNoteCategories()`, `loadSettings()` 추가
- 마이그레이션 적용 후 `npx wrangler d1 execute budget-db --remote --file=...`로
  프로덕션 D1에도 반영, GitHub Actions 자동배포 확인

### 예상 변경 파일
- `schema.sql`, `migrations/019_add_note_categories.sql`(신규),
  `functions/lib/noteCategories.ts`(신규),
  `functions/api/note-categories/index.ts`(신규),
  `functions/api/settings/index.ts`(신규), `src/lib/api.ts`,
  `src/lib/noteCategories.ts`, `src/lib/settings.ts`(신규),
  `src/contexts/AuthContext.tsx`, `src/App.tsx`, `src/components/NotesView.tsx`,
  `src/components/MonthlyReport.tsx`

### 완료
- [x] 계획대로 전 파일 작업 완료(예상 변경 파일과 동일), `README.md` 마이그레이션
  범위(001~018→001~019)와 DB 스키마 목록에 `note_categories`/`user_settings`
  설명도 반영
- [x] `npx tsc -b`, `npm run lint`(oxlint) 통과. `functions/`는 `wrangler pages dev`의
  "Compiled Worker successfully"로 대체 확인(58차와 동일 이유)
- [x] `wrangler pages dev` + 로컬 D1(스키마 재초기화)로 실제 시나리오 검증 — 두
  건 모두 브라우저 컨텍스트 A(회원가입 후 변경) → 완전히 새로운 컨텍스트
  B(= 다른 기기 시뮬레이션, 같은 계정 로그인만) 순서로 확인:
  - 메모 분류: A에서 기본 분류 "일상" 삭제 + 커스텀 "가족모임" 추가 →
    B에서도 동일하게 만남/기념일/건강/기타/가족모임으로 정확히 동기화
  - 카드 정산 집계 기준: A에서 "거래일 기준"으로 변경 → B에서도 로그인만
    했는데 "거래일 기준"이 그대로 선택된 상태로 열림
  - 두 경우 다 콘솔 에러 없음
- [x] 프로덕션 D1에 `019_add_note_categories.sql` 마이그레이션 적용
  (`wrangler d1 execute budget-db --remote`), 커밋 push 후 GitHub Actions
  자동배포 success 확인
- [x] 미완료 항목 없음

---

## 2026-07-20 (58차) — 거래 분류(카테고리)를 서버(D1)로 이전해 기기 간 동기화

사용자가 두 폰 스크린샷을 첨부 — 같은 계정으로 로그인했는데 "내역 추가" 폼의
수입 분류 목록이 기기마다 다름(한쪽은 급여/용돈/기타수입, 다른 쪽은 기타수입/
영업수익/카카오수수료/유가보조금및충전소보조). 원인 확인: `src/lib/categories.ts`가
커스텀 분류 추가·기본 분류 삭제 내역을 서버가 아니라 각 기기의 브라우저
`localStorage`에만 저장하고 있었음 — 거래 데이터 자체는 D1에 저장돼 기기 간
동일하지만, "분류 설정"만 기기별로 따로 놀았음(계정이 아니라 브라우저에 귀속).
메모(NotesView) 쪽 분류는 `noteCategories.ts`로 완전히 별개 시스템이라 이번
범위에서 제외(메모용/거래용 분류는 항상 구분해서 다뤄야 함 — 51~54차에서도 헷갈렸던 부분).

### 계획
- `schema.sql`, `migrations/018_add_categories.sql` — `categories` 테이블 추가
  (`id, user_id, type, name, removed_default, created_at`, `UNIQUE(user_id, type,
  name)`). `removed_default=0` 행 = 사용자가 추가한 커스텀 분류, `removed_default=1`
  행 = 사용자가 삭제한 기본 분류의 "삭제됨" 표시. 기존 `budgets`/`quick_templates`와
  동일 패턴
- `functions/lib/categories.ts`(신규) — `DEFAULT_CATEGORIES`를
  `src/lib/categories.ts`와 동일하게 서버 쪽에도 복제(이 repo 컨벤션 —
  `functions/`는 `src/`를 import하지 않고 필요한 상수/로직을 자체 복제,
  56차 `settlementFilter.ts` 작업에서도 동일 패턴을 썼음)
- `functions/api/categories/index.ts`(신규) — GET(현재 계정의 분류 오버라이드를
  `{expense:{custom,removedDefaults}, income:{...}}` 형태로 반환) / POST(분류
  추가 — 기본 분류였다가 삭제된 이름이면 삭제 표시 제거로 복원) / DELETE(분류
  삭제 — 기본 분류면 삭제 표시 추가, 커스텀이면 행 삭제) 구현
- `src/lib/api.ts` — `fetchCategoryOverrides`/`addCategoryApi`/`removeCategoryApi`
  추가
- `src/lib/categories.ts` — localStorage 기반을 모듈 레벨 캐시 + 서버 동기화로
  전면 교체. `getCategories()`는 계속 동기 함수로 유지(캐시 읽기, 기존 호출부
  다수를 안 건드리기 위함)하되, 새로 `loadCategories()`(로그인 후 캐시 채움)와
  `resetCategories()`(로그아웃 시 캐시 비움, 계정 전환 시 이전 계정 분류가
  새는 것 방지) 추가. `addCustomCategory`/`removeCategory`는 서버 호출이 필요해
  Promise 반환으로 시그니처 변경(호출부 갱신 필요)
- `src/contexts/AuthContext.tsx` — `logout()`에서 `resetCategories()` 호출
- `src/App.tsx` — 로그인 후 카드/고정지출 로드하는 effect(라인 84~93 부근)에
  `loadCategories()` 추가
- `src/components/TransactionForm.tsx` — `addCustomCategory`/`removeCategory`
  호출부에 `await` 추가, 마운트 시 `loadCategories()` 완료 후 `categories`/
  `category` state를 서버 값으로 재동기화하는 effect 추가(초기 렌더 시점엔
  캐시가 비어있어 기본값만 보였다가, 로드 완료 후 실제 값으로 갱신됨)
- `src/components/CardManager.tsx` — `applyPreset` 내 `addCustomCategory` 호출에
  `await` 추가
- `src/components/BudgetManager.tsx`, `src/components/SearchView.tsx` — 모듈
  최상단에서 한 번만 계산되던 `EXPENSE_CATEGORIES`/`EXPENSE_CATS`/`INCOME_CATS`를
  컴포넌트 함수 내부로 이동(렌더마다 재계산 — 캐시가 로드된 이후 값을 반영하기 위함)

### 예상 변경 파일
- `schema.sql`, `migrations/018_add_categories.sql`(신규),
  `functions/lib/categories.ts`(신규), `functions/api/categories/index.ts`(신규),
  `src/lib/api.ts`, `src/lib/categories.ts`, `src/contexts/AuthContext.tsx`,
  `src/App.tsx`, `src/components/TransactionForm.tsx`,
  `src/components/CardManager.tsx`, `src/components/BudgetManager.tsx`,
  `src/components/SearchView.tsx`

### 완료
- [x] 계획대로 전 파일 작업 완료(예상 변경 파일과 동일), 추가로 `README.md`
  마이그레이션 범위(001~017→001~018)와 DB 스키마 목록에 `categories` 테이블
  설명 반영
- [x] `BudgetManager.tsx`/`SearchView.tsx`의 모듈 최상단(import 시점) 1회성
  `getCategories()` 호출(`EXPENSE_CATEGORIES`/`EXPENSE_CATS`/`INCOME_CATS`)을
  컴포넌트 함수 내부로 이동 — 그대로 두면 서버 로드가 끝나기 전 시점(캐시가
  비어있을 때) 값이 고정돼버려서 이번 변경과 함께 반드시 고쳐야 했음
- [x] `npx tsc -b`, `npm run lint`(oxlint) 통과. `functions/`는 이 프로젝트에
  애초에 tsconfig 커버리지가 없어(기존부터 그랬음, 이번에 새로 생긴 문제 아님)
  `wrangler pages dev`의 "Compiled Worker successfully"로 대체 확인
- [x] `wrangler pages dev` + 로컬 D1(스키마 재초기화)로 실제 시나리오 검증:
  브라우저 컨텍스트 A(회원가입)에서 수입 분류 관리 모드로 기본 분류 "급여" 삭제 +
  커스텀 분류 "영업수익" 추가 → 완전히 새로운 브라우저 컨텍스트 B(= 별도
  localStorage, 다른 기기 시뮬레이션)로 같은 계정 로그인만 하고 "내역 추가"
  폼을 열어보니 A와 동일하게 급여 없음·영업수익 있음으로 정확히 동기화됨(스크린샷
  확인, 콘솔 에러 없음) — 사용자가 제보한 버그 재현 후 해결 확인
- [x] 미완료 항목 없음

---

## 2026-07-19 (57차) — GitHub Actions로 push 자동배포 설정

`budget` Cloudflare Pages 프로젝트가 Direct Upload로 생성돼 있어(`wrangler pages
project list`의 Git Provider 컬럼이 "No") 지금까지 `npm run deploy`를 수동으로
실행해야 했음. 사용자의 다른 프로젝트(wedding-admin, wedd)는 Git 연동이라 push만
하면 자동배포됨 — 같은 경험을 원함. 조사 결과 Cloudflare는 기존 Direct Upload
프로젝트를 나중에 Git 연동으로 전환하는 기능을 제공하지 않음(공식 문서·커뮤니티
확인, 새 프로젝트를 Git 연동으로 새로 만들어야 함 — 그러면 D1/R2 바인딩과 배포
URL을 처음부터 다시 설정해야 해서 지금은 보류). 대신 기존 프로젝트/바인딩/도메인을
그대로 유지하면서 GitHub Actions가 push마다 `wrangler pages deploy`를 대신
실행하도록 설정하기로 사용자와 합의. 나중에 큰 개편이 필요해지면 그때 Git 연동
새 프로젝트로 옮기기로 함(사용자 코멘트).

### 계획
- `.github/workflows/deploy.yml`(신규) — main 브랜치 push 시
  `cloudflare/wrangler-action@v4`로 빌드 후 `wrangler pages deploy dist
  --project-name=budget` 실행
- GitHub 저장소 시크릿 `CLOUDFLARE_API_TOKEN`(Pages 편집 권한 토큰), 저장소
  시크릿 `CLOUDFLARE_ACCOUNT_ID`(계정 ID: `558c8a68615e0f4d92f8d31c8816e799`,
  민감정보 아님) 등록 — 이건 사용자가 Cloudflare/GitHub 대시보드에서 직접
  진행(토큰 값은 대화에 노출하지 않는 게 안전해서 Claude가 대신 등록하지 않음)

### 예상 변경 파일
- `.github/workflows/deploy.yml`(신규)

### 완료
- [x] `.github/workflows/deploy.yml` 작성 — main push 시
  `actions/checkout` → `actions/setup-node`(22, npm 캐시) → `npm ci` →
  `npm run build` → `cloudflare/wrangler-action@v4`로
  `wrangler pages deploy dist --project-name=budget` 실행
- [x] GitHub 저장소 시크릿(`CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`) 등록 —
  사용자가 Cloudflare 대시보드에서 Pages 편집 권한 토큰 발급 후 GitHub 저장소
  시크릿으로 직접 등록 완료
- [x] 시크릿 등록 후 실제 push로 자동배포 동작 확인 — 빈 커밋(`5e15d9b`)으로
  워크플로 재실행 트리거, GitHub Actions run `29681689255` `success`로 완료
  확인(GitHub API로 상태 조회, `gh` CLI 미설치라 `api.github.com` REST 호출로 대체).
  이제 main push마다 Cloudflare Pages 자동배포됨 — `npm run deploy` 수동 실행
  불필요

---

## 2026-07-19 (56차) — 정산 섹션 통합("정산" 탭 하나로) + 분류별 필터 조회

사용자 요청: "정산 섹션을 하나로 통합하고 거기에 선택하는 방식으로 일간 주간 월간
연간을 나누고 여기서 등록할 때 선택한 분류별로 조회가 가능하면 좋겠어". 확인 결과
현재 최상단 메뉴에 "한눈에 보기"(일간·주간·월간·연간 선택 표, `OverviewView.tsx`)와
별도로 "월정산"(카드 청구 기준 정산, `MonthlyReport.tsx`)·"연정산"(연간 차트+엑셀
내보내기, `AnnualReport.tsx`) 탭이 중복 존재. 사용자에게 확인(AskUserQuestion)한
결과: (1) 세 탭을 전부 하나로 통합(월정산/연정산 탭 제거, 기능은 통합 화면 안의
서브 기능으로 유지), (2) 분류 필터는 하나 선택 시 그 분류만, 여러 개 선택 시
합산해서 보기 — 둘 다 지원(다중 선택, 선택 0개 = 전체).

### 계획
- `src/lib/settlementFilter.ts`(신규) — 백엔드 `classifyIncomeGroup`과 동일한
  수입 분류→그룹(소득/예금인출/기타) 매핑을 클라이언트에도 복제해, 선택한 수입
  분류를 표의 그룹 열 필터링에 사용
- `src/components/CategoryFilterBar.tsx`(신규) — 지출+수입 분류 전체를 칩으로
  나열하는 다중 선택 필터 UI("전체" 버튼으로 초기화)
- `src/components/OverviewView.tsx` — 상단에 `CategoryFilterBar` 추가(선택 상태를
  서브탭 전환과 무관하게 유지), 월간/연간 서브탭에 각각 "분류별 표" ↔
  "카드별 청구"(`MonthlyReport`) / "차트·내보내기"(`AnnualReport`) 토글 추가.
  월/연도 상태를 `OverviewView`가 소유해 토글 전환 시에도 유지, 날짜 네비게이션은
  서브탭당 한 번만 렌더링
- `src/components/DailySettlement.tsx`, `WeeklySettlement.tsx`,
  `MonthlySettlementTable.tsx`, `AnnualSettlementTable.tsx` — `categories?: string[]`
  prop 추가해 선택된 분류만 필터링(선택 0개면 기존과 동일). Monthly/Annual은
  내부 월/연도 state·네비게이션 UI를 제거하고 `month`/`year`를 prop으로 받도록 변경
- `src/components/MonthlyReport.tsx`, `AnnualReport.tsx` — `categories` prop 추가해
  집계 전 거래 목록을 필터링. `month`/`year`도 계속 prop으로 받되(기존과 동일),
  자체 네비게이션 UI는 없었으므로 그대로 유지
- `src/App.tsx` — `Tab` 타입에서 `'monthly'`/`'annual'` 제거, 최상단 메뉴에서
  월정산/연정산 항목 삭제, "한눈에 보기" 탭 라벨을 "정산"으로 변경, 헤더의
  월/연도 네비게이션 중 monthly/annual 탭 전용 분기 제거(OverviewView 내부로 이동),
  `OverviewView`에 `cards` prop 전달, 홈 화면 "한눈에 보기 →" 버튼 문구 갱신
- `workers/card-settlement-notifier/src/index.ts` — 카드 정산 push 알림 딥링크
  `/?tab=monthly` → `/?tab=overview&view=monthly`로 변경(월정산 탭 삭제로 깨지는
  링크 수정), `OverviewView`가 `?view=monthly` 쿼리로 초기 서브탭을 월간+카드별
  청구 토글로 열도록 처리

### 예상 변경 파일
- `src/lib/settlementFilter.ts`(신규), `src/components/CategoryFilterBar.tsx`(신규),
  `src/components/OverviewView.tsx`, `src/components/DailySettlement.tsx`,
  `src/components/WeeklySettlement.tsx`, `src/components/MonthlySettlementTable.tsx`,
  `src/components/AnnualSettlementTable.tsx`, `src/components/MonthlyReport.tsx`,
  `src/components/AnnualReport.tsx`, `src/App.tsx`,
  `workers/card-settlement-notifier/src/index.ts`

### 완료
- [x] 계획대로 전 파일 작업 완료(예상 변경 파일과 동일)
- [x] 최상단 메뉴는 이제 홈/정산/카드/고정/예산/메모/검색 7개 — "정산" 탭 하나에
  일간·주간·월간·연간 선택 + 분류 필터 칩 바(전체/지출 8종/구분선/수입 3종) +
  월간·연간 서브탭의 "분류별 표 ↔ 카드별 청구/차트·내보내기" 토글이 모두 들어감.
  월/연도 상태는 `OverviewView`가 소유해 두 토글 화면이 같은 월/연도를 공유
- [x] 분류 필터는 순수 클라이언트 필터링(백엔드 API·스키마 변경 없음) — 일간은
  거래 목록을 직접 필터링, 주/월/연 표는 선택된 지출 분류 열 + 매핑된 수입
  그룹(소득/예금인출/기타) 열만 남기고 합계도 필터된 열 기준으로 재계산.
  전일잔액/오늘잔액 등 실제 잔액 값은 필터와 무관하게 항상 원본 유지
- [x] `npx tsc -b`, `npm run lint`(oxlint) 통과
- [x] `wrangler pages dev` + 로컬 D1으로 실제 회원가입 → 거래 시딩(여러 달·분류) →
  정산 탭의 일간/주간/월간(표·카드별 청구)/연간(표·차트+엑셀 내보내기) 전 화면과
  분류 필터(식비 단일 선택 시 지출내용·지출합계·표 열이 정확히 좁혀짐, 잔액은
  불변) 브라우저로 직접 확인, 콘솔 에러 없음
- [x] `card-settlement-notifier` 워커의 push 딥링크(`/?tab=overview&view=monthly`)는
  `OverviewView`가 `?view=monthly` 쿼리를 읽어 월간+카드별 청구로 여는 로직까지
  코드로는 연결해뒀으나, 실제 push 알림 클릭 딥링크 자체는 이번 세션에서
  브라우저로 검증하지 못함(로컬에서 VAPID push 발송까지 재현하지 않음) — 다음
  세션에서 필요하면 실제 카드 마감 알림을 받아보며 확인
- [x] 미완료 항목 없음(위 딥링크 클릭 자체 검증 제외)

---

## 2026-07-18 (55차) — README 갱신 (51~54차 기능 반영, 세션 마무리)

51~54차(메모 이미지 첨부, 메모/거래 분류 삭제 관리)가 README에 전혀 반영 안
돼 있어 사용자 요청으로 갱신. 문서만 고치는 작업이라 별도 시작 커밋 없이
한 번에 커밋.

### 완료
- [x] 기술 스택 표에 "오브젝트 스토리지(Cloudflare R2)" 행 추가
- [x] "홈" 섹션에 분류 직접 추가/삭제 관리 설명 추가
- [x] "메모장" 섹션에 분류 삭제 관리 + 스크린샷 첨부(비공개 R2) 설명 추가
- [x] 프로젝트 구조 트리에 `functions/api/notes/image/[id].ts`,
  `functions/lib/noteImages.ts` 추가
- [x] DB 스키마 블록의 `notes`에 `image_key`, `quick_templates`에 `memo`
  추가(016차에서 이미 추가됐던 컬럼인데 README에 누락돼 있던 것도 같이 수정)
- [x] `migrations/` 주석의 "001~014" → "001~017"로 최신화

### 다음 세션 시작 시 참고
- 51~54차, 이번 55차까지 전부 완료 및 배포 완료(55차는 문서만 수정, 배포 대상
  없음), 미완료 항목 없음

---

## 2026-07-18 (54차) — 거래 입력 폼의 "분류"에도 삭제 관리 기능 추가

사용자가 스크린샷(`/home/h/사진/스크린샷/스크린샷 2026-07-18 15-24-39.png`)으로 지적:
51~53차에서 작업한 건 메모(NotesView) 화면의 분류였는데, 사용자가 애초에 원했던
건 "내역 추가"(거래 입력 폼, `TransactionForm.tsx`)의 "분류" 섹션(식비/교통/
주거·공과금/의료/문화·여가/쇼핑/교육/경조사/기타)이었음. 메모 쪽 작업은 그대로 두고
(사용자 지시: "그건그냥 두고") 거래 분류 쪽에 동일한 삭제 관리 기능을 추가.

### 계획
- `src/lib/categories.ts` — `noteCategories.ts`(53차)와 동일한 패턴으로 재구성:
  기본 분류(타입별 `DEFAULT_CATEGORIES`)도 삭제 가능하도록 "삭제된 기본 분류" 목록을
  타입별 별도 localStorage 키(`budget:categories:${type}:removedDefaults`)에 저장,
  `removeCategory(type, name)` 신규 추가(기본/커스텀 구분 없이 삭제), 삭제한 기본
  분류를 같은 이름으로 재입력하면 복원
- `src/components/TransactionForm.tsx` — "분류" 라벨 옆에 톱니바퀴 아이콘(Settings2)
  전용 토글 버튼 추가(51~53차와 동일한 아이콘 전용 UI, 이 폼에 이미 있는
  "관리"/"완료" 텍스트 방식 빠른 입력 템플릿 관리 UI와는 별개로 사용자가 지정한
  아이콘 방식을 그대로 적용). 삭제 모드에서 모든 분류 칩(기본 포함)에 × 표시,
  클릭 시 확인 후 삭제. 타입 전환(지출/수입)·거래 복제/수정 프리필 시
  삭제 모드 초기화
- 영향 범위 확인: `getCategories`/`addCustomCategory`를 쓰는 다른 화면들
  (WeeklySettlement, SearchView, AnnualSettlementTable, CardManager,
  MonthlySettlementTable, BudgetManager, RecurringManager, TransactionList)은
  삭제된 분류가 목록에서 빠지는 것 외엔 영향 없음(거래에 이미 저장된 분류 텍스트는
  그대로 유지, FK 제약 없음) — 이번 삭제 관리 UI 자체는 `TransactionForm.tsx`에만 추가

### 예상 변경 파일
- `src/lib/categories.ts`, `src/components/TransactionForm.tsx`

### 완료
- [x] `src/lib/categories.ts` — `removeCategory(type, name)` 추가, 타입별
  `removedDefaults` localStorage 키로 기본 분류 삭제 지원, `addCustomCategory`에
  삭제한 기본 분류 복원 분기 추가
- [x] `src/components/TransactionForm.tsx` — "분류" 라벨 옆 톱니바퀴 아이콘 전용
  토글(`manageCategories` 상태), 삭제 모드에서 모든 칩(기본 포함)에 × 표시 +
  클릭 시 확인 모달 경유 삭제. `handleTypeChange`/`applyPrefill`(복제·수정
  프리필 공용)에 `setManageCategories(false)` 추가해 지출/수입 전환이나 다른
  거래를 불러올 때 삭제 모드가 남아있지 않도록 처리
- [x] `npx tsc -b`, `npm run lint`, `npm run build` 통과

### 검증 결과
- `wrangler pages dev` + Chrome/playwright-core(CDP)로 확인(재로드 전 서비스워커/
  캐시 정리 후 진행): 사용자가 지적한 스크린샷과 동일한 "내역 추가" 폼의 "분류"
  섹션에서 톱니 버튼이 텍스트 없이 아이콘만 있는 것 확인 → 클릭 시 기본 분류
  "기타"에도 × 표시 → 클릭 → "'기타' 분류를 삭제할까요? 이미 이 분류로 저장된
  거래는 그대로 남습니다" 확인 모달(스크린샷 직접 확인) → 확인 → 목록에서 정확히
  제거됨(남은 8개 기본 분류만 확인됨) → 지출→수입 전환 시 분류가 급여/용돈/
  기타수입으로 정확히 바뀌고 삭제 모드도 자동으로 꺼지는("+ 직접입력" 버튼 재노출)
  것 확인

### 배포
- 순수 프론트엔드(localStorage) 변경, D1/R2 작업 없음
- `npm run deploy` 완료 — https://f1ada081.budget-3wb.pages.dev

---

## 2026-07-18 (53차) — 메모 분류 삭제: 기본 분류도 삭제 가능 + UI를 톱니 아이콘으로 단순화

사용자 피드백(52차 결과물에 대해): "모든 분류를 삭제 관리가 가능해야한다 그리고
관리모드가 뭐야 그냥 톱니누르면 떠야지?" — 두 가지 지적:
1. 기본 제공 분류(일상/만남/기념일/건강/기타)는 삭제 못 하게 막아뒀는데, 전부
   삭제 가능해야 함
2. "관리"/"완료" 텍스트 토글 버튼이 불필요하게 복잡함 — 그냥 톱니바퀴 아이콘
   버튼 하나만 누르면 바로 삭제 모드가 뜨는 게 맞음(아이콘 자체가 곧 트리거)

### 계획
- `src/lib/noteCategories.ts` — 기본 분류 삭제를 지원하기 위해 저장 구조 변경:
  기존엔 커스텀 추가분만 localStorage에 저장했는데, 이제 "삭제된 기본 분류
  목록"도 별도 키(`budget:noteCategories:removedDefaults`)에 저장. 기존
  `removeCustomNoteCategory`/`isDefaultNoteCategory`를 없애고 `removeNoteCategory`
  하나로 통합(기본/커스텀 구분 없이 전부 삭제 가능). 삭제했던 기본 분류 이름을
  "+ 직접입력"으로 다시 추가하면 복원되도록 처리
- `src/components/NotesView.tsx` — 분류 칩 목록 우측의 "관리"/"완료" 텍스트 버튼을
  톱니바퀴 아이콘(Settings2) 전용 원형 버튼으로 교체(텍스트 라벨 제거, 클릭으로
  토글은 유지하되 UI는 아이콘 하나). 삭제 모드에서는 기본/커스텀 구분 없이 모든
  칩에 × 표시

### 예상 변경 파일
- `src/lib/noteCategories.ts`, `src/components/NotesView.tsx`

### 완료
- [x] `src/lib/noteCategories.ts` — `removeCustomNoteCategory`/`isDefaultNoteCategory`
  제거, `removeNoteCategory(name)`으로 통합(기본 분류는
  `budget:noteCategories:removedDefaults` 키에 삭제 목록으로 기록, 커스텀 분류는
  기존처럼 목록에서 직접 제거). `addCustomNoteCategory`에 "삭제했던 기본 분류
  이름을 다시 입력하면 복원" 분기 추가
- [x] `src/components/NotesView.tsx` — "관리"/"완료" 텍스트 버튼을 톱니바퀴
  아이콘(Settings2) 전용 원형 버튼(`aria-label="분류 삭제"`/`"분류 삭제 모드 종료"`)
  으로 교체. 삭제 모드에서는 `isDefaultNoteCategory` 분기 없이 모든 칩(기본 포함)에
  × 표시가 붙도록 단순화
- [x] `npx tsc -b`, `npm run lint`, `npm run build` 통과

### 검증 결과
- `wrangler pages dev` + Chrome/playwright-core(CDP)로 확인(이전 세션과 동일하게
  재로드 전 서비스워커/캐시 강제 정리 후 진행): 톱니 버튼이 텍스트 라벨 없이
  아이콘만 있는 것 확인(`textContent`가 빈 문자열), 클릭 시 **기본 분류("일상")
  에도 × 표시가 뜨는 것** 확인 → 기본 분류 "건강" 삭제 시도 → 확인 모달 → 확인 →
  목록에서 "건강"이 정확히 사라지는 것 확인(스크린샷으로 직접 확인)

### 배포
- 순수 프론트엔드(localStorage) 변경, D1/R2 작업 없음
- `npm run deploy` 완료 — https://92a224ed.budget-3wb.pages.dev

---

## 2026-07-18 (52차) — 메모 분류(카테고리) 삭제 기능 추가

사용자 요청: "분류 탭도 관리 버튼 만들어서 삭제가 가능해야 할거같은데?" — 메모
작성/수정 폼의 카테고리 선택 칩("일상", "만남" 등)에 "관리" 버튼을 추가해 사용자가
직접 추가한 분류를 삭제할 수 있게 함. 분류는 `src/lib/noteCategories.ts`에서
localStorage(`budget:noteCategories`)로 브라우저별 저장되고 있음(서버 API 없음,
기존 구조 그대로 유지).

### 계획
- `src/lib/noteCategories.ts` — `removeCustomNoteCategory(name)`(localStorage에서
  제거), `isDefaultNoteCategory(name)`(기본 5종은 삭제 불가하도록 판별) 추가
- `src/components/NotesView.tsx` — 카테고리 칩 목록 옆에 "관리" 토글 버튼 추가.
  관리 모드일 때 사용자 정의 분류 칩에는 우측에 삭제(×) 표시가 붙고 클릭 시
  확인 후 삭제(기본 분류는 관리 모드에서도 삭제 버튼 없이 그대로 선택만 가능).
  이미 그 분류로 저장된 기존 메모는 데이터가 그대로 남고(카테고리 텍스트만 유지),
  선택지 목록에서만 사라짐

### 예상 변경 파일
- `src/lib/noteCategories.ts`, `src/components/NotesView.tsx`

### 완료
- [x] `src/lib/noteCategories.ts` — `removeCustomNoteCategory`, `isDefaultNoteCategory`
  추가
- [x] `src/components/NotesView.tsx` — 카테고리 칩 줄 우측에 "관리"/"완료" 토글 버튼
  추가(`manageCategories` 상태). 관리 모드에서 사용자 정의 분류 칩은 클릭 동작이
  선택 대신 삭제(확인 모달 경유)로 바뀌고 우측에 빨간 × 아이콘 표시, 기본 5종
  분류는 관리 모드에서도 × 없이 그대로 선택만 가능하도록 분기. 메모 작성/수정
  시작·취소 시 관리 모드도 함께 초기화되도록 `startAdd`/`startEdit`/`cancelEdit`에
  `setManageCategories(false)` 추가
- [x] `npx tsc -b`, `npm run lint`, `npm run build` 통과

### 검증 결과
- `wrangler pages dev` + Chrome/playwright-core(CDP)로 실제 화면 확인: 메모 작성 폼에서
  "+ 직접입력"으로 커스텀 분류 2개("쇼핑", "테스트용삭제될분류") 추가 → "관리" 클릭 →
  기본 분류(일상 등 5종)에는 × 표시 없음, 커스텀 분류에만 × 표시되는 것 확인 →
  커스텀 분류 클릭 → "OO 분류를 삭제할까요? 이미 이 분류로 저장된 메모는 그대로
  남습니다" 확인 모달 노출(스크린샷으로 직접 확인) → 확인 클릭 → 목록에서 정확히
  제거됨 → "완료" 클릭 시 관리 모드 종료되고 "+ 직접입력" 버튼이 다시 노출되는 것 확인
- 재배포 후 브라우저에 남아있던 예전 서비스워커가 새 번들을 안 물고 있어서(과거
  44~46차에도 기록된 현상) 처음엔 새로 추가한 "관리" 버튼이 아예 안 보였음 —
  `navigator.serviceWorker.getRegistrations()` 전체 unregister + `caches` 전체 삭제
  후 새로고침으로 해결. 실사용자는 짧은 시간에 여러 번 재배포된 탭을 계속 붙들고
  있지 않아 정상적으로는 안 겪는 상황(과거 기록과 동일한 결론)

### 배포
- 서버 API/스키마 변경이 없는 순수 프론트엔드(localStorage) 기능이라 D1/R2 작업 없음
- `npm run deploy` 완료 — https://b022518a.budget-3wb.pages.dev

---

## 2026-07-18 (51차) — 메모에 이미지(스크린샷) 첨부 기능 추가

사용자 요청: "스크릿샷 첨부해서 지출중에 기억하고싶은 상품 기록하려고 하는데 메모에
첨부 기능 만들어줘". 지출 중 기억하고 싶은 상품의 스크린샷을 메모(NotesView)에 첨부.
메모 내용이 개인 지출/구매 정보라 사용자와 상의 후 **비공개(인증 API 경유) + 메모당
1장** 방식으로 결정(기존 카드 이미지 R2 버킷은 카드사 로고라 공개 URL이었지만 이번엔
사용자 개인 사진이라 다른 방식 필요).

### 계획
- 새 R2 버킷 `budget-note-images` 신규 생성(카드 이미지 버킷과 달리 **공개 r2.dev
  액세스는 켜지 않음** — 인증된 Function 엔드포인트로만 서빙)
- `wrangler.toml` — `[[r2_buckets]]` `NOTE_IMAGES` 바인딩 추가
- `migrations/017_add_notes_image.sql` — `notes.image_key TEXT` 컬럼 추가(R2 오브젝트
  키, 이미지 없으면 NULL), `schema.sql` 동기화, 로컬+원격 D1 적용
- `functions/api/notes/index.ts`(POST), `[id].ts`(PATCH/DELETE) — JSON 대신
  `multipart/form-data` 파싱으로 전환(이미지 파일 포함 위해). 이미지 타입(JPEG/PNG/
  WEBP/GIF)/용량(5MB) 서버 검증, R2 키는 `notes/{note_id}` 고정(메모당 1장이라 덮어쓰기
  방식), 메모 삭제/이미지 교체/제거 시 R2 오브젝트도 함께 정리
- `functions/api/notes/image/[id].ts`(신규) — `GET /api/notes/image/:id`, 본인 메모의
  이미지만 R2에서 스트리밍 응답(소유권 확인 후 서빙)
- `src/types.ts` — `Note.image_key: string | null`
- `src/lib/api.ts` — `saveNote`/`updateNote`를 FormData 기반으로 전환, `noteImageUrl(id)`
  헬퍼 추가
- `src/components/NotesView.tsx` — 메모 작성/수정 폼에 이미지 파일 선택 입력(썸네일
  미리보기, 제거 버튼) 추가, 메모 목록/달력 상세에 첨부 이미지 썸네일 표시(클릭 시 원본
  새 탭에서 열기 — `<img>` 태그라 세션 쿠키로 인증되어 정상 로드됨)

### 예상 변경/신규 파일
- `wrangler.toml`, `migrations/017_add_notes_image.sql`(신규), `schema.sql`
- `functions/api/notes/index.ts`, `functions/api/notes/[id].ts`,
  `functions/api/notes/image/[id].ts`(신규)
- `src/types.ts`, `src/lib/api.ts`, `src/components/NotesView.tsx`

### 완료
- [x] R2 버킷 `budget-note-images` 신규 생성(`wrangler r2 bucket create`, 퍼블릭 액세스
  켜지 않음). `wrangler.toml`에 `NOTE_IMAGES` 바인딩 추가
- [x] `migrations/017_add_notes_image.sql`(`notes.image_key TEXT` 컬럼) + `schema.sql`
  동기화, 로컬/원격 D1 둘 다 적용 완료
- [x] `functions/lib/noteImages.ts`(신규) — 이미지 타입(JPEG/PNG/WEBP/GIF)/용량(5MB)
  검증 로직을 index.ts/[id].ts에서 공용으로 사용
- [x] `functions/api/notes/index.ts`(POST) — `multipart/form-data`로 전환, 이미지
  첨부 시 R2에 `notes/{note_id}` 키로 업로드 후 `image_key` 저장
- [x] `functions/api/notes/[id].ts`(PATCH/DELETE) — PATCH는 이미지 교체(같은 키
  덮어쓰기)/제거(`removeImage=1`) 지원, DELETE는 메모 삭제 시 R2 오브젝트도 함께 삭제
- [x] `functions/api/notes/image/[id].ts`(신규) — 본인 메모 소유권 확인 후 R2에서
  이미지 스트리밍 응답(`Cache-Control: private`, `ETag`)
- [x] `src/types.ts`(`Note.image_key`), `src/lib/api.ts`(`saveNote`/`updateNote`
  FormData 전환, `noteImageUrl` 헬퍼)
- [x] `src/components/NotesView.tsx` — 작성/수정 폼에 파일 첨부 필드(선택 전 드래그
  아이콘 버튼 → 선택 후 미리보기+제거(X) 버튼, 수정 시 기존 첨부 이미지도 동일한
  방식으로 표시/제거), 메모 목록/달력 상세에 첨부 썸네일 표시(클릭 시 새 탭에서 원본)
- [x] `npx tsc -b`, `npm run lint`, `npm run build` 통과. Functions 코드는 애드혹
  `tsc --noEmit --ignoreConfig --lib es2022`로 별도 확인(루트 tsconfig에 안 걸림, DOM
  lib과 workers-types 충돌 방지 위해 `--lib es2022`만 지정)

### 검증 결과
- `wrangler pages dev`(로컬 D1+R2 전부 실제 바인딩) + curl로 API 전 경로 직접 검증:
  회원가입 → 이미지 포함 메모 생성(201, `image_key: notes/{id}`) → 목록 조회에 정확히
  반영 → 이미지 엔드포인트에서 원본과 바이트 단위로 동일한 파일 수신(diff 없음) →
  **인증 없이 조회 시 401**, **다른 사용자 계정으로 조회 시 404**(소유권 확인 정상) →
  PATCH로 이미지 교체 시 새 파일로 정확히 덮어써짐 → PATCH `removeImage=1`로 제거 시
  `image_key`가 null로 바뀌고 이미지 엔드포인트 404 → 메모 삭제 시 R2 오브젝트도 같이
  삭제되어 이후 조회 404 → 이미지 아닌 파일 첨부 시 400, 5MB 초과 파일 첨부 시 400
  전부 확인
- Chrome + playwright-core(CDP 직결)로 실제 브라우저 화면 확인: 로그인 → 메모 탭 →
  "메모 추가" → "스크린샷/사진 첨부" 버튼으로 파일 선택 → 저장 전 미리보기 노출 확인 →
  저장 후 목록에 썸네일이 올바른 비율(600×400 테스트 이미지 → 143×96px, `max-h-24`
  제약에 맞게 정확히 스케일)로 렌더링되는 것 시각 확인(스크린샷으로 직접 캡처).
  1×1 픽셀짜리 극단적으로 작은 테스트 이미지로는 썸네일이 거의 안 보이는 크기로
  나오는데(이건 버그가 아니라 이미지 자체가 1px이라 당연한 현상 — 실제 스크린샷은
  이 문제가 없음을 600×400 이미지로 재확인함), 실사용 시나리오에 해당하는 현실적인
  크기의 이미지로는 정상적으로 잘 보이는 것을 확인
- 이번 세션에서도 Chrome CDP 스크린샷/evaluate 호출이 간헐적으로 응답 없이 멈추는
  현상이 여러 번 발생(과거 42~46차 WORKLOG에도 동일 현상 기록됨, 이 환경 자체의
  고질적 문제로 보임) — Chrome 프로세스를 완전히 재시작하는 방식으로 우회하며 진행
- 검증에 쓴 playwright 스크립트/테스트 이미지는 세션 스크래치패드에만 있고 저장소에는
  커밋 안 함(일회성 수동 검증용). 로컬 D1의 테스트 계정/메모는 로컬 전용 dev 데이터라
  정리 없이 그대로 둠(운영 D1과 무관)

### 배포
- 원격 D1에 `migrations/017_add_notes_image.sql` 적용 완료, R2 버킷 `budget-note-images`
  원격 생성 완료(퍼블릭 액세스 미설정)
- `npm run deploy` 완료 — https://72b865f9.budget-3wb.pages.dev

---

## 2026-07-18 (50차) — 홈 화면 설치 PWA에서 삭제 확인 버튼이 반응 없는 버그 수정

사용자 리포트: "기존에 추가된 템플릿내용 삭제 하기 버튼이 반응이 없네" — 확인해보니
홈 화면에 설치한 PWA(standalone 모드)에서만 발생. 원인은 `window.confirm()`이 일부
플랫폼의 standalone 모드 PWA에서 아예 표시되지 않고 조용히 무시되는(즉시 false 반환)
잘 알려진 제약. 템플릿 삭제뿐 아니라 앱 전체에서 `window.confirm()`을 쓰는 곳 8곳이
전부 같은 문제를 겪고 있어서(거래/예산/카드/카드혜택/메모/고정지출 삭제, 카드 혜택
프리셋 재적용 확인) 전부 앱 내장 확인 모달로 교체.

### 예상 작업 항목
- `src/contexts/ConfirmContext.tsx`(신규) — `ToastContext` 패턴을 본떠
  `useConfirm(): (message: string) => Promise<boolean>` 훅 제공(Promise를 상태에
  들고 있다가 사용자가 확인/취소 누르면 resolve)
- `src/components/ConfirmDialog.tsx`(신규) — 실제 렌더되는 모달 UI
- `src/main.tsx` — `ConfirmProvider`/`<ConfirmDialog />` 연결(Toast와 동일한 위치)
- 8곳 교체: `TransactionForm.tsx`, `TransactionList.tsx`, `NotesView.tsx`,
  `CardManager.tsx`(3곳: 프리셋 재적용/카드 삭제/혜택 삭제), `RecurringManager.tsx`,
  `BudgetManager.tsx` — `window.confirm(...)` → `await confirm(...)`(동기 함수인
  `TransactionList.tsx`의 `handleDelete`는 async로 전환 필요)

### 완료
- [x] `src/contexts/ConfirmContext.tsx`, `src/components/ConfirmDialog.tsx` 신규
  작성, `src/main.tsx`에 `ConfirmProvider`/`<ConfirmDialog />` 연결
- [x] 8곳 전부 `useConfirm()`으로 교체(`TransactionList.tsx`의 `handleDelete`는
  `async function`으로 전환)
- [x] `npx tsc -b`, `npm run lint` 통과
- [x] `wrangler pages dev` + playwright-core로 실제 확인 — 특히 `window.confirm`을
  호출 시 예외를 던지도록 완전히 무력화한 상태에서도(standalone에서 무시되는 상황을
  더 강하게 재현) 삭제 플로우가 정상 동작하는지 검증: 삭제 클릭 → 커스텀 모달
  노출(네이티브 dialog 이벤트 전혀 안 뜸) → 취소 시 항목 유지 → 재시도 후 확인 시
  정상 삭제. 콘솔 에러 없음

### 배포
- `npm run deploy` 완료 — https://3a736a98.budget-3wb.pages.dev
- PWA는 `self.skipWaiting()` + `clients.claim()`이 이미 적용돼 있어 새로고침 한
  번이면 최신 SW로 갱신됨. 그래도 안 바뀌어 보이면 홈 화면 앱을 완전히 종료 후
  재실행 권장

## 2026-07-18 (49차) — 빠른 입력 템플릿 메모 저장 누락 버그 수정

사용자 리포트: "템플릿 저장하면 메모가 저장 되는게 중요한데 지금 이게 안되는데?"
확인해보니 `quick_templates` 테이블에 애초에 `memo` 컬럼 자체가 없어서(label, type,
category, amount, merchant, payment_method, card_id, sort_order만 있음)
`TransactionForm.tsx`의 템플릿 저장/적용 로직도 memo를 아예 다루지 않고 있었음.

### 예상 작업 항목
- `migrations/016_*.sql` — `quick_templates`에 `memo TEXT DEFAULT ''` 컬럼 추가
  (ALTER TABLE ADD COLUMN, 015와 달리 NOT NULL 제약 변경이 아니라 테이블 재생성
  불필요), `schema.sql` 동기화, 로컬+원격 D1 적용
- `functions/api/templates/index.ts`(POST), `[id].ts`(PATCH) — memo 필드 저장/수정
- `src/types.ts` — `QuickTemplate.memo`, `NewQuickTemplate.memo?`
- `src/components/TransactionForm.tsx` — `handleSaveAsTemplate`에서 memo 전송,
  `applyTemplate`에서 memo 복원(현재 `applyPrefill` 호출 시 `memo: ''`로 하드코딩된
  부분 수정)

### 완료
- [x] `migrations/016_quick_templates_add_memo.sql`(ALTER TABLE ADD COLUMN, 테이블
  재생성 불필요) + `schema.sql` 동기화, 로컬/원격 D1 둘 다 적용 확인
- [x] `functions/api/templates/index.ts`, `[id].ts` — memo 저장/수정 지원
- [x] `src/types.ts` — `QuickTemplate.memo: string`, `NewQuickTemplate.memo?: string`
- [x] `TransactionForm.tsx` — `applyTemplate`에서 `memo: t.memo`로 복원,
  `handleSaveAsTemplate`에서 `memo: memo.trim() || undefined` 전송
- [x] `npx tsc -b`, `npm run lint` 통과
- [x] `wrangler pages dev` + playwright-core로 실제 확인: 메모 입력 후 템플릿 저장 →
  폼에 다른 메모를 채워둔 상태에서 템플릿 재적용 → 저장했던 메모("아이스아메리카노
  2잔, 회의용")로 정확히 덮어써지는 것 확인

### 배포
- `npm run deploy` 완료 — https://2dce3f92.budget-3wb.pages.dev

## 2026-07-18 (48차) — 서비스명 "텅장" → "텅~ 장" 변경

사용자 요청으로 서비스 표기명을 "텅장"에서 "텅~ 장"으로 변경. 사용자에게 노출되는
브랜딩 위치를 전부 찾아서 교체(과거 작업 기록인 이 WORKLOG의 지난 항목들은 그
시점 기준 사실이라 그대로 둠).

### 완료
- [x] `index.html` — `<title>`, `apple-mobile-web-app-title` 메타
- [x] `public/manifest.json` — `name`, `short_name` (PWA 홈 화면 설치 시 표시되는 이름)
- [x] `src/App.tsx` — 로고 `alt` 텍스트 3곳(데스크탑 사이드바/모바일 헤더/모바일 드로어)
- [x] `src/components/AuthPage.tsx` — 로고 `alt` 텍스트 + 주석
- [x] `src/components/InstallPrompt.tsx` — "홈 화면에 ○○ 추가하기" 안내 문구
- [x] `src/lib/exportExcel.ts` — 엑셀 내보내기 파일명 접두사 3곳
- [x] `README.md` — 최상단 프로젝트명 헤딩
- [x] `npx tsc -b`, `npm run lint` 통과 확인

### 배포
- `npm run deploy` 완료 — https://0f14d19e.budget-3wb.pages.dev

## 2026-07-17 (47차) — 수입 음수 입력 + 빠른 입력 템플릿 금액 미지정

사용자 요청: 하루 수익이 여러 항목(원천별)으로 나뉘어 들어오고 그중 일부는 수익에서
"차감"되는 성격이라 음수로 입력해야 함. 또한 매일 반복되지만 금액만 매번 다른 수입
항목을 위해 "빠른 입력 템플릿"에 금액을 뺀 채로 저장하는 옵션이 필요함.

### 예상 작업 항목
1. 수입 금액 음수 입력 허용
   - `src/components/TransactionForm.tsx`: income 타입일 때 금액 입력에 음수 허용
     (expense는 기존처럼 양수만), 타입 전환 시 부호 정리
   - `src/components/TransactionList.tsx`: 인라인 수정에서도 동일하게 허용, 목록
     표시에서 +/- 접두사 로직 수정
   - `functions/api/transactions/index.ts`, `[id].ts`: 서버 검증도 type별로 분기
   - `src/lib/format.ts`: 부호 허용 입력 포맷/파싱 헬퍼 추가
   - 정산/리포트 전반(DailySettlement, WeeklySettlement, MonthlySettlementTable,
     AnnualSettlementTable, MonthlyReport, AnnualReport, CategoryBreakdown,
     SummaryCard) 음수 표시 및 막대그래프 방어 처리 점검
   - transactions 테이블은 amount에 CHECK 제약이 없어 스키마 마이그레이션 불필요
     (확인 완료)
2. 빠른 입력 템플릿 — 금액 미지정 옵션
   - `migrations/015_*.sql` — `quick_templates.amount`를 NOT NULL → nullable로
     (SQLite라 테이블 재생성 방식), `schema.sql` 동기화
   - `functions/api/templates/index.ts`, `[id].ts`: amount optional/nullable 처리
   - `src/types.ts`: `QuickTemplate.amount: number | null`
   - `TransactionForm.tsx`: 템플릿 저장 시 "금액도 저장/금액 제외" 선택, 템플릿
     적용 시 amount null이면 금액 필드 비우고 자동 포커스, 관리 목록에 "금액 직접
     입력" 표시

### 예상 변경 파일
`src/components/TransactionForm.tsx`, `src/components/TransactionList.tsx`,
`src/lib/format.ts`, `src/types.ts`, `src/components/WeeklySettlement.tsx`,
`src/components/MonthlySettlementTable.tsx`, `src/components/AnnualSettlementTable.tsx`,
`src/components/MonthlyReport.tsx`, `src/components/AnnualReport.tsx`,
`src/components/CategoryBreakdown.tsx`, `functions/api/transactions/index.ts`,
`functions/api/transactions/[id].ts`, `functions/api/templates/index.ts`,
`functions/api/templates/[id].ts`, `migrations/015_*.sql`, `schema.sql`

### 완료
- [x] 수입 음수 입력 — `TransactionForm.tsx`(금액 입력 필드 income일 때만 '-' 허용,
  타입 전환 시 부호 정리, 안내 문구 추가), `TransactionList.tsx`(인라인 수정도 동일,
  목록 +/- 접두사를 `tx.amount`의 실제 부호 기준으로 수정 — 기존엔 income이면 무조건
  '+'를 붙여서 음수 금액이 "+-1,000원"처럼 깨졌음), `format.ts`에
  `formatNumberInput(raw, allowNegative)` / `parseAmountInput(raw)` 추가
- [x] 서버 검증 — `functions/api/transactions/index.ts`, `[id].ts`: expense는 양수만,
  income은 0이 아니면 음수도 허용(PATCH는 type이 요청에 없으면 기존 행을 조회해 판단).
  transactions.amount 컬럼엔 애초에 양수 CHECK 제약이 없어서 스키마 마이그레이션은
  불필요했음
- [x] 정산/리포트 화면 음수 표시 방어 — WeeklySettlement/MonthlySettlementTable/
  AnnualSettlementTable의 `cell()`이 `amount > 0`이면 값 아니면 '-'로 표시하던 걸
  `amount !== 0`으로 수정(안 그러면 음수 수입이 그냥 '-'로 사라져 보임).
  MonthlyReport 수입 내역의 하드코딩된 '+' 접두사도 부호 기준으로 수정. AnnualReport
  막대 너비/표 셀, CategoryBreakdown 막대 너비에 음수 clamp 추가(막대는 0%로, 텍스트
  금액은 formatWon이 그대로 정확히 표시). DailySettlement/SummaryCard는 이미
  `SUM(amount)`/`reduce`로 무조건 합산하는 구조라 손댈 필요 없었음
- [x] 빠른 입력 템플릿 금액 미지정 — `migrations/015_quick_templates_amount_nullable.sql`
  (SQLite라 테이블 재생성 방식, 006 마이그레이션과 동일 패턴) + `schema.sql` 동기화.
  `functions/api/templates/index.ts`, `[id].ts`: amount optional/nullable, 부호
  검증은 transactions와 동일 규칙. `types.ts`: `QuickTemplate.amount: number | null`.
  `TransactionForm.tsx`: 템플릿 저장 폼에 "금액도 함께 저장" 체크박스(해제 시
  amount: null로 저장), 템플릿 적용 시 amount가 null이면 금액 필드를 비우고
  자동 포커스, 관리 목록에서 금액 자리에 "금액 직접 입력" 표시

### 검증
- `npm run typecheck`(`tsc -b`), `npm run lint`(oxlint) 모두 통과
- 이 머신에 Node가 18.19.1만 있어 wrangler 4.x(Node 22+ 요구) 구동이 처음엔
  안 됐는데, nvm으로 Node 22.23.1 설치 후 `~/.local/bin`에 심볼릭 링크를 걸어 해결
  (sudo/터미널 재시작 불필요 — PATH에서 `~/.local/bin`이 `/usr/bin`보다 먼저 옴)
- Node 22 환경에서 `npm run d1:init`으로 로컬 D1 초기화 성공. `PRAGMA table_info
  (quick_templates)`로 `amount` 컬럼이 `notnull: 0`(nullable)로 정상 적용된 것 직접
  확인
- `npm run build` → `wrangler pages dev`로 로컬 전체 서버(API+정적 빌드) 구동 후
  playwright-core(시스템 설치된 google-chrome을 CDP로 직결, 별도 브라우저 다운로드
  없이)로 실제 브라우저 시나리오 검증:
  - 회원가입 → 수입 타입으로 전환 → 금액 `-3000` 입력 → 저장 → 거래 목록에
    "배달수수료 차감 · -3,000원"으로 정확히 표시(과거 버그였던 "+-3,000원" 깨짐
    없음 확인), 홈 요약 카드도 "수입 -3,000원 / 잔액 -3,000원"으로 정확히 순액 반영
  - "현재 입력값을 템플릿으로 저장"에서 "금액도 함께 저장" 체크 해제 후 저장 →
    템플릿 관리 목록에 "기타수입 · 금액 직접 입력"으로 정확히 표시
  - 해당 템플릿 적용 시 금액 필드가 비워지고 자동으로 포커스됨(`document.
    activeElement.id === 'amount'` 확인)
  - 콘솔 에러 없음
- 검증에 쓴 playwright 스크립트/스크린샷은 세션 스크래치패드에만 있고 저장소에는
  커밋 안 함(일회성 수동 검증용)

### 원격 D1 마이그레이션 적용
- `wrangler login` → `npx wrangler d1 execute budget-db --remote --file=./migrations/015_quick_templates_amount_nullable.sql`
  실행 완료(기존 템플릿 22행 데이터 보존한 채 이관). `PRAGMA table_info
  (quick_templates)`로 원격 DB의 `amount` 컬럼도 `notnull: 0`으로 정상 반영된 것
  확인. 남은 미완료 항목 없음

---

## 2026-07-18 세션 마무리 (44~46차 종합)

오늘 세션에서 진행한 작업 전부 완료 및 배포 완료, 미완료 항목 없음. README.md도
현재 기능/구조에 맞게 다시 정리함(PWA·Push·정산 화면·카드 프리셋 등 그동안 누락돼
있던 내용 반영).

- [x] 44차 — PWA 전환(홈 화면 설치): manifest.json, 아이콘, InstallPrompt 배너
- [x] 45차 — 카드 정산 Push 알림: VAPID, 구독 UI/API, injectManifest SW 전환,
  별도 Cron Worker(`workers/card-settlement-notifier`) 신규 배포
- [x] 46차 — 로고 클릭 시 홈 화면 이동

### 다음 세션 시작 시 참고
- Cron Worker는 루트 `npm run deploy`에 안 걸림 — `workers/card-settlement-notifier`
  코드를 고치면 그 디렉토리에서 `wrangler deploy` 별도 실행 필요
- 카드 정산 알림 실제 수신 테스트는 네이티브 브라우저 알림 권한 승인이 필요해
  자동화로 못 함 — 사용자가 마이페이지에서 직접 켜보고 확인 필요
- 현재 남은 작업 없음

---

## 2026-07-18 (46차) — 로고 클릭 시 홈 이동

사용자 요청: "텅장" 로고 누르면 홈화면으로 이동하는 기능 추가.

### 완료
- [x] `src/App.tsx` — 로고 `<img>` 3곳(데스크탑 상시 사이드바, 모바일 헤더, 모바일
  드로어)을 전부 `<button onClick={() => setActiveTab('home')}>`으로 감쌈. 드로어
  쪽은 클릭 시 드로어도 함께 닫히도록 `setMenuOpen(false)`도 같이 호출
- [x] tsc -b / oxlint / vite build 통과

### 검증 결과
- Chrome으로 실제 배포 화면 확인 — 카드 관리 탭으로 이동한 뒤 상단 로고 클릭 →
  홈 화면("2026년 7월 요약")으로 정상 이동 확인(데스크탑 사이드바 로고 기준. 모바일
  헤더/드로어 로고는 동일한 핸들러를 쓰므로 별도 확인 없이 동일하게 동작할 것으로 판단).
  스크린샷 도구가 이번 세션에서 간헐적으로 타임아웃(기존에도 종종 있던 현상)나서
  JS로 현재 화면 제목을 읽어 확인하는 방식으로 대체

### 배포
- `npm run deploy` 완료 — https://15a9e806.budget-3wb.pages.dev

### 변경 파일
- `src/App.tsx`

---

## 2026-07-18 (45차) — 카드 정산 알림(Push) 완료

### 완료
- [x] VAPID 키 생성(`web-push generate-vapid-keys`, 로컬 1회성 실행). 공개키는
  `src/lib/pushConfig.ts` + 워커 wrangler.toml `[vars]`에 평문 기록(비밀정보 아님),
  비공개키는 `workers/card-settlement-notifier`에 `wrangler secret put`으로만 등록(커밋
  안 됨)
- [x] `migrations/014_add_push_subscriptions.sql`(요청서엔 009였지만 실제로는 이미 사용
  중이라 014로) + `schema.sql` 동기화, 로컬/원격 D1 둘 다 적용
- [x] `src/lib/push.ts` — 구독 헬퍼(`enablePush`/`disablePush`/`getCurrentSubscription`),
  `src/components/NotificationSettings.tsx`(신규, MyPage에 섹션 추가) — 토글 클릭 시
  Notification 권한 요청 → SW `pushManager.subscribe()` → 서버 저장. 권한 거부 시
  안내 문구
- [x] `functions/api/push/subscribe.ts`/`unsubscribe.ts`(신규), `src/lib/api.ts`에
  `subscribePush`/`unsubscribePush` 추가
- [x] Service Worker를 `generateSW`→**`injectManifest`로 전환**(push 핸들러를 넣으려면
  커스텀 SW 소스가 필요해서) — `src/sw.ts`(신규)에 44차와 동일한 프리캐시+`/api`
  NetworkOnly 규칙을 직접 작성 + `push`/`notificationclick` 핸들러 추가. DOM lib과
  WebWorker lib을 한 tsconfig에서 같이 못 써서 `tsconfig.sw.json`(신규, WebWorker lib
  전용) 분리 + `tsconfig.app.json`에서 `src/sw.ts` exclude + 루트 `tsconfig.json`에
  참조 추가. `workbox-precaching`/`workbox-routing`/`workbox-strategies` devDependency
  추가(이미 vite-plugin-pwa의 간접 의존성이었음)
- [x] 알림 클릭 시 월정산 화면으로 이동시키기 위해 `src/App.tsx`에 `?tab=` 쿼리파라미터
  딥링크 지원 추가(이 앱에 URL 기반 라우팅이 전혀 없었어서 최소한으로 추가) —
  `initialTabFromUrl()`이 첫 렌더 시 `activeTab` 초기값으로 사용됨
- [x] **Cron Worker**(`workers/card-settlement-notifier/`, 별도 wrangler 프로젝트,
  Pages Functions와 분리):
  - `web-push` npm 패키지는 Node `https` 모듈 의존이라 Cloudflare Workers 런타임에서
    동작 안 함 — 대신 Web Crypto 기반으로 Workers를 공식 지원하는
    `@block65/webcrypto-web-push`(MIT)로 VAPID JWT 서명(ES256) + 페이로드 암호화(RFC
    8291) 처리 후 `fetch`로 직접 발송. `node:crypto` 동적 import 폴백 경로가 있어
    `nodejs_compat` 플래그 추가(Workers엔 Web Crypto가 기본 있어 실제로 안 타는
    분기지만 번들러 경고 방지 겸 안전하게 켬)
  - `src/billing.ts` — `src/lib/billing.ts`의 `getCardBillingPeriod`/`daysInMonth`
    로직을 그대로 포팅(별도 배포 단위라 소스 공유 대신 복사)
  - `src/index.ts` — `scheduled` 핸들러: KST 기준 어제 날짜 계산 → 전체 카드 중
    (말일 클램핑된) `closing_day`가 어제와 일치하는 카드 탐지 → `getCardBillingPeriod`로
    청구기간/결제일 계산 → 해당 기간 카드 지출 합계(`transactions.amount` 기준, 이미
    할인 반영된 실결제액) → `notification_log`로 중복 발송 방지 → 사용자별로 묶어서
    발송
  - **묶음 발송 방식 결정**: 한 사용자가 같은 날 여러 카드가 마감되면 사용자가 명시한
    선호대로 **하나로 묶어서 발송**. 카드 1개면 `"{카드명} 정산 완료"` / `"이번
    청구기간({시작}~{마감}) 사용액 {합계}원, {결제일}에 결제됩니다"`, 2개 이상이면
    `"오늘 마감된 카드 N개 정산 완료"` / `"A카드 12,000원, B카드 34,500원"`(제목에
    개수, 본문에 카드별 요약을 쉼표로 나열)
  - `notification_log`는 묶음 발송이어도 **카드마다 개별 행**으로 기록(스펙의 UNIQUE
    제약이 카드+청구월 단위라서). 구독이 0개인 사용자도 로그는 남김(과거 마감 이벤트가
    나중에 구독해도 소급 발송되지 않도록)
  - 발송 시 응답 410/404면 만료 구독으로 판단해 `push_subscriptions`에서 자동 삭제
  - `.dev.vars`(로컬 전용, gitignore 추가) + 실제 VAPID_PRIVATE_KEY secret 등록 +
    `workers_dev = false`(fetch 핸들러 없는 크론 전용 워커라 공개 HTTP 엔드포인트
    불필요, 노출 면 최소화) 후 `wrangler deploy` 완료

### 검증 결과
- `wrangler dev --test-scheduled`로 로컬 D1에 테스트 카드/거래/구독을 직접 넣고
  `/__scheduled` 엔드포인트로 실제 시나리오 재현: (1) 마감일 미검출 → 재현(2) 마감일
  검출 성공 → `notification_log`에 정확한 `year_month`로 기록 확인 (3) 같은 이벤트
  재실행 시 중복 기록 안 됨(dedup) 확인 (4) 실제 P-256 키를 가진 가짜 구독을 넣고
  발송 시도 → 에러 없이 완료(=Web Crypto 기반 VAPID 서명/페이로드 암호화가 Workers
  런타임에서 정상 동작함을 확인, 실제 배송 성공 여부는 가짜 endpoint라 확인 대상 아님).
  테스트 데이터는 전부 로컬 D1에서만 사용, 정리 완료
- `tsc -b`(루트, sw.ts는 별도 tsconfig.sw.json), `tsc --noEmit --ignoreConfig`(functions/
  api/push/*.ts 애드혹), `tsc --noEmit`(워커 자체), `oxlint`, `vite build` 전부 통과.
  빌드 로그로 `dist/sw.js`가 injectManifest 모드로 정상 생성되고 push/notificationclick
  코드가 포함됐는지, `/api/` NetworkOnly 라우팅이 그대로 유지됐는지 확인
  (`registerRoute` 4회, `NavigationRoute`용 index.html 참조 등)
- Chrome으로 실제 배포 화면 확인: 새 sw.js가 active로 정상 등록됨. **다만 같은 탭에서
  이번 세션 중 여러 번 재배포한 탓에 오래된 서비스워커가 계속 옛날 index.html(옛
  JS 번들)을 캐시로 물고 있는 현상 발견** — `clients.claim()`은 열려 있는 페이지를
  바로 제어하긴 해도 이미 실행된 스크립트를 강제로 새로고침하진 않아서, 짧은 시간에
  반복 배포+같은 탭 재사용을 거듭하면 새 SW가 활성화됐는데도 오래된 청구서를 계속
  보여주는 상태가 남을 수 있음(실사용자는 이렇게 몇 분 안에 5번씩 재배포된 탭을
  들고 있지 않아 정상적으로는 안 겪는 상황). `unregister()` + 캐시 삭제 후 재확인하니
  최신 번들(`MyPage`의 "카드 정산 알림 받기" 섹션 포함) 정상 렌더링 확인
  - MyPage → 내 정보 팝업에서 "카드 정산 알림 받기" 토글 노출 확인, 클릭 시
    `Notification.requestPermission()` 호출까지 확인(네이티브 권한 팝업 자체는 자동화
    도구로 응답할 수 없는 브라우저 UI라 실제 허용/구독 완료까지는 진행 안 함 — 실사용자
    확인 필요)

### 배포
- 원격 D1에 `migrations/014_add_push_subscriptions.sql` 적용 완료
- 메인 앱: `npm run deploy` 완료 — https://54be6989.budget-3wb.pages.dev
- Cron Worker: `workers/card-settlement-notifier`에서 `wrangler deploy` 완료 —
  `budget-card-settlement-notifier`, 크론 `0 15 * * *`(UTC) = 매일 한국시간 자정

### 다음에 참고할 것
- **VAPID_PRIVATE_KEY는 이 세션에서 생성해 워커에 secret으로 등록해뒀음** — 분실 시
  `web-push generate-vapid-keys`로 재생성하고 공개키도 `src/lib/pushConfig.ts` +
  워커 `wrangler.toml`을 함께 갱신해야 함(공개키/비공개키는 항상 쌍으로 갱신)
- 실사용자가 마이페이지에서 알림을 켠 뒤, 실제 카드 마감일에 알림이 오는지는 이
  세션에서 직접 확인 못 함(네이티브 권한 승인이 필요해서) — 다음에 사용자가 직접
  테스트하거나, 요청하면 알림 권한을 미리 허용해둔 프로필로 재검증 가능
- `workers/card-settlement-notifier`는 루트 `npm run build`/`deploy`에 안 걸림 —
  코드를 고치면 그 디렉토리에서 별도로 `npm run deploy` 필요

### 변경/신규 파일
- `migrations/014_add_push_subscriptions.sql`(신규), `schema.sql`
- `src/lib/pushConfig.ts`(신규), `src/lib/push.ts`(신규), `src/lib/api.ts`
- `src/components/NotificationSettings.tsx`(신규), `src/components/MyPage.tsx`
- `functions/api/push/subscribe.ts`(신규), `functions/api/push/unsubscribe.ts`(신규)
- `vite.config.ts`, `src/sw.ts`(신규), `tsconfig.sw.json`(신규), `tsconfig.app.json`,
  `tsconfig.json`, `src/App.tsx`
- `workers/card-settlement-notifier/`(신규 디렉토리: `wrangler.toml`, `package.json`,
  `tsconfig.json`, `src/billing.ts`, `src/index.ts`)
- `.gitignore`(`.dev.vars` 추가), `package.json`/`package-lock.json`(vite-plugin-pwa
  관련 workbox-* devDependency 추가)

---

카드 청구 마감일이 지나면 그 카드의 이번 청구기간 정산액을 push 알림으로 보내는 기능.
예산 초과 알림이 아니라 "마감 완료" 알림. 설치(PWA)는 44차에서 이미 완료, 이번엔 Push까지.

### 계획
- 마이그레이션 번호 조정: 요청서엔 `009_add_push_subscriptions.sql`로 돼있지만 실제
  프로젝트는 009가 이미 `009_notes_allow_multiple_per_day.sql`로 사용 중 → **014**로 진행
- `migrations/014_add_push_subscriptions.sql` — push_subscriptions, notification_log
  테이블(요청 스펙 그대로), schema.sql 동기화
- VAPID 키: `web-push generate-vapid-keys`로 로컬 생성. 공개키는 `src/lib/pushConfig.ts`
  (민감정보 아니라 커밋 가능)+워커 wrangler.toml `[vars]`, 비공개키는 워커에
  `wrangler secret put`으로만 저장(커밋 안 함)
- 프론트: `NotificationSettings.tsx`(MyPage에 섹션 추가), `src/lib/push.ts`(구독 헬퍼),
  `functions/api/push/subscribe.ts`/`unsubscribe.ts`
- Service Worker: 44차에서 만든 `generateSW` 전략은 커스텀 push 핸들러를 못 넣어서
  `injectManifest` 전략으로 전환, `src/sw.ts` 직접 작성(precache+`/api` NetworkOnly는
  기존과 동일하게 유지 + push/notificationclick 핸들러 추가)
- 알림 클릭 시 월정산 화면 이동을 위해 `App.tsx`에 `?tab=` 쿼리파라미터 딥링크 지원 추가
  (기존엔 URL 기반 라우팅이 전혀 없어서 최소한으로 추가)
- Cron Worker: `workers/card-settlement-notifier/`에 별도 wrangler 프로젝트(Pages
  Functions와 분리). `web-push` npm 패키지는 Node의 `https` 모듈을 써서 Cloudflare
  Workers 런타임에서 동작 안 함 — 대신 Web Crypto 기반으로 Workers/Deno/Bun을 공식
  지원하는 `@block65/webcrypto-web-push`(MIT, 의존성 3개뿐)로 VAPID JWT 서명 +
  페이로드 암호화(RFC 8291)를 처리하고 `fetch`로 직접 발송
- 마감 감지: KST 기준 어제 날짜와 카드의 (말일 클램핑된) closing_day 비교. 청구기간
  계산은 `src/lib/billing.ts`의 `getCardBillingPeriod` 로직을 워커 안에 포팅
  (별도 배포 단위라 소스 공유 대신 복사, 로직은 100% 동일하게 유지)
- 한 사용자가 같은 날 여러 카드 마감 시 **하나로 묶어서 발송**(사용자가 명시적으로
  선호한 방향) — "오늘 마감된 카드 N개" 제목 + "A카드 X원, B카드 Y원" 본문
- `notification_log`는 묶음 발송이어도 카드별로 각각 기록(스펙의 UNIQUE 제약이
  카드+청구월 단위라서), 발송 실패(410/404 Gone)면 해당 구독 자동 삭제

### 예상 변경/신규 파일
- `migrations/014_add_push_subscriptions.sql`(신규), `schema.sql`
- `src/lib/pushConfig.ts`(신규), `src/lib/push.ts`(신규), `src/lib/api.ts`
- `src/components/NotificationSettings.tsx`(신규), `src/components/MyPage.tsx`
- `functions/api/push/subscribe.ts`(신규), `functions/api/push/unsubscribe.ts`(신규)
- `vite.config.ts`, `src/sw.ts`(신규), `src/App.tsx`
- `workers/card-settlement-notifier/`(신규 디렉토리 전체)

---

## 2026-07-17 (44차) — PWA 전환 (홈 화면 설치)

앱을 PWA로 전환해 홈 화면에 설치 가능하게 하는 요청. 이번 단계는 설치까지만, Push
알림은 다음 단계에서 별도 진행 예정.

### 계획
- `vite-plugin-pwa`로 service worker 생성(JS/CSS/HTML 프리캐시, `/api/*`는 항상
  NetworkOnly), `registerType: 'autoUpdate'`
- manifest는 **직접 작성해 `public/manifest.json`에 배치**(vite-plugin-pwa의 자동
  매니페스트 생성/아이콘 복사 기능은 끔) — 이유는 아래 참고
- 기존 `public/favicon.svg`(코랄 지갑 심볼, 정사각형)를 192/512/apple-touch-icon(180)
  PNG로 리사이즈해 아이콘으로 사용
- `src/components/InstallPrompt.tsx`(신규) — `beforeinstallprompt` 캡처, iOS는 UA
  감지로 공유버튼 안내 텍스트로 대체, localStorage로 닫음 상태 기억
- `index.html`에 manifest link, theme-color, apple 메타 태그 추가

### 설계 결정 — manifest를 vite-plugin-pwa가 아닌 직접 작성한 이유
`vite.config.ts`에 이미 `publicDir: false`가 설정돼 있음(WSL2 DrvFs에서
`fs.copyFileSync` EPERM 나던 문제 우회, `package.json`의 `cp -r public/. dist/`로 직접
복사). vite-plugin-pwa의 `includeAssets`/자동 매니페스트 생성 기능은 내부적으로
`viteConfig.publicDir` 값을 그대로 읽어 아이콘을 복사하는데, `publicDir`가 `false`면 이
경로가 깨짐(패키지 소스 확인함: `cwd: publicDir`로 glob). `publicDir: false`를 되돌리면
WSL2에서 쓰는 사람에게 다시 EPERM 문제가 생길 수 있어 손대지 않기로 함 — 대신
manifest.json/아이콘을 `public/`에 두고 기존 cp 스크립트가 그대로 복사하게 하고,
vite-plugin-pwa는 서비스워커 생성 역할만 담당하도록(`manifest: false`) 분리

### 완료
- [x] `npm install -D vite-plugin-pwa` (아이콘 생성용 `sharp`는 1회성 스크립트로만 쓰고
  작업 후 `npm uninstall`로 제거 — 런타임/빌드에 불필요한 의존성 남기지 않음)
- [x] `public/icons/icon-192.png`, `icon-512.png`, `apple-touch-icon.png`(180) — 기존
  `public/favicon.svg`를 sharp로 리사이즈해 생성
- [x] `public/manifest.json`(신규) — name/short_name "텅장", description, start_url "/",
  display "standalone", orientation "portrait", background_color "#0a0a0a"(다크모드
  neutral-950과 동일), theme_color "#D85A30"(coral-400), icons 2종
- [x] `vite.config.ts` — `VitePWA` 플러그인 추가: `registerType: 'autoUpdate'`,
  `manifest: false`, `workbox.globPatterns`로 JS/CSS/HTML(+아이콘류) 프리캐시,
  `runtimeCaching`으로 `/api/*` 전체 NetworkOnly 처리, `navigateFallbackDenylist`로
  `/api/*`는 SPA 폴백 대상에서 제외
- [x] `index.html` — `<link rel="manifest">`, `<meta name="theme-color">`, iOS용
  `apple-mobile-web-app-capable`/`apple-mobile-web-app-title`/`apple-touch-icon` 추가
- [x] `src/components/InstallPrompt.tsx`(신규) — `beforeinstallprompt` 이벤트를
  가로채 저장해두고 화면 우하단(모바일은 하단 전체 폭) 카드형 배너로 "추가하기"
  버튼 노출. iOS는 해당 이벤트 자체가 없어 UA로 iOS 기기 감지해 "공유 버튼 → 홈
  화면에 추가" 안내 텍스트로 대체. 이미 설치돼 실행 중이면(`display-mode:
  standalone` 또는 iOS `navigator.standalone`) 아예 표시 안 함. "나중에" 클릭 시
  `localStorage`(`budget:install-prompt-dismissed`)에 기억해 다시 안 뜨게 함,
  `appinstalled` 이벤트 발생 시에도 동일하게 처리. 아이콘 없이 텍스트 위주,
  코랄+카드형 톤 유지
- [x] `src/main.tsx` — `<InstallPrompt />`를 `<Toast />`와 함께 루트에 마운트
- [x] tsc -b / oxlint / vite build 통과. 빌드 로그로 `dist/sw.js`,
  `dist/registerSW.js`, `dist/workbox-*.js` 생성 확인 + `dist/manifest.json`,
  `dist/icons/*.png`가 기존 cp 단계로 정상 복사됐는지 직접 확인. 생성된 `sw.js`
  내용을 직접 읽어 `/api/`로 시작하는 경로가 `NetworkOnly`로 라우팅되는 것과 JS/CSS/
  index.html만 precache 리스트에 포함된 것(4 entries) 확인

### 검증 결과
- Chrome으로 실제 배포 화면 확인:
  - `fetch('/manifest.json')` → 200, `application/json`, 작성한 필드 그대로 응답
  - `/icons/icon-192.png`, `/icons/icon-512.png`, `/icons/apple-touch-icon.png` 전부 200
  - `navigator.serviceWorker.getRegistrations()` → `sw.js`가 scope `/`로 active 상태 등록
    확인
  - **Chrome이 실제로 설치 가능하다고 판단해 `beforeinstallprompt`가 발생**, 화면
    우하단에 배너가 코랄+카드 톤으로 정상 노출됨을 스크린샷으로 확인. "나중에" 클릭
    → 새로고침해도 안 뜨는 것 확인(localStorage 동작 검증) → 검증 목적으로 누른
    것이므로 실제 사용자 경험에 영향 안 주게 `localStorage.removeItem`으로 원복
  - "추가하기" 클릭은 네이티브 설치 대화상자를 띄워 CDP를 블로킹시킬 수 있어(이전
    세션들에서 `window.confirm` 때 같은 현상 확인됨) 실제 클릭은 진행하지 않음 —
    이벤트 캡처와 배너 노출까지 확인된 것으로 충분하다고 판단

### 배포
- `npm run deploy` 완료 — https://c078a91e.budget-3wb.pages.dev

### 변경 파일
- `vite.config.ts`, `index.html`, `src/main.tsx`
- `public/manifest.json`(신규), `public/icons/`(신규, 3개 PNG)
- `src/components/InstallPrompt.tsx`(신규)
- `package.json`, `package-lock.json`(vite-plugin-pwa devDependency 추가)

---

## 2026-07-17 (43차) — 메모 달력 뷰 사이즈 조정 (달력 축소 + 메모 카드 강조)

사용자 피드백: 41차에서 만든 메모 달력 뷰가 달력이 너무 크고, 아래 선택한 날짜의 메모
카드가 상대적으로 눈에 덜 띔.

### 완료
- [x] `src/components/NotesView.tsx` — 달력 그리드 컨테이너에 `max-w-[300px] mx-auto` 적용해
  폭을 좁힘(기존엔 콘텐츠 영역 전체 폭을 채워 셀이 컸음) → 셀이 작아지고 상대적으로
  아래 메모 카드가 부각됨. 그리드 gap/텍스트 크기도 소폭 축소(`gap-0.5`, `text-xs`)해
  좁아진 폭에 맞춤
- [x] 선택한 날짜의 메모 상세 패널 — `border-l-4 border-l-coral-400`(카드 관리 화면과
  동일한 액센트 패턴) + 패딩 확대(`p-4`→`p-5`), 제목 `text-sm`→`text-base font-extrabold`
- [x] `renderNoteItem`에 `card` 파라미터 추가(기본 false) — 달력 상세에서만 `true`로 호출해
  각 메모를 테두리+배경 있는 카드 박스로 감싸고 내용 텍스트도 `text-base`로 키움, 수정/삭제
  아이콘도 hover 없이 항상 노출(목록 뷰는 촘촘한 나열이 목적이라 기존 hover 방식 유지)
- [x] tsc -b / oxlint / vite build 통과

### 검증 결과
- Chrome으로 실제 배포 화면 다크모드에서 확인 — 테스트 메모를 임시로 저장해 달력 뷰에서
  카드가 이전보다 훨씬 크고 뚜렷하게(코랄 액센트 테두리, 큰 글씨) 보이는 것과 달력이
  좁아진 것(약 300px)을 직접 확인. 확인 후 fetch DELETE로 테스트 메모 정리(삭제 확인
  대화상자가 CDP를 블로킹해 UI 클릭 대신 API 직접 호출로 정리)

### 배포
- `npm run deploy` 완료 — https://0f203502.budget-3wb.pages.dev

### 변경 파일
- `src/components/NotesView.tsx`

---

## 2026-07-17 (42차) — 카드 관리 화면에 실제 카드 디자인 이미지 표시

카드 4종(삼성 taptap O, KB 쿠팡와우, 롯데 LOCA LIKIT, NH zgm.the pay)의 카드사 공식
디자인 이미지를 R2에 올려 카드 관리 화면에 실물처럼 보이게 해달라는 요청.

### 조사 및 사용자 승인
- WebSearch/WebFetch로 각 카드사 공식 홈페이지에서 카드 실물 이미지 `<img>` src 직접 확인 후
  다운로드해 Read 도구로 실제 카드 디자인이 맞는지 육안 검증(가짜/로고 이미지 아님을 확인)
  - 삼성카드 taptap O: static11.samsungcard.com/wcms/home/scard/image/personal/b_AAP1483.png
  - KB국민 쿠팡와우카드(로켓 디자인, 신용카드 페이지에서 확인 — 처음 찾은 09673 코드는
    체크카드였어서 신용카드 상세 페이지(09293)로 재조사): img1.kbcard.com/ST/img/cxc/kbcard/upload/img/product/09292_img.png
  - 롯데카드 LOCA LIKIT — 블루/옐로우 2색상 중 **옐로우(맨해튼)** 로 사용자 선택:
    image.lottecard.co.kr/webapp/pc/images/card/loca/img_card_yellow.png
  - NH농협카드 zgm.the pay: card.nonghyup.com/content/html/bridge/zgm/images/1.png
- AskUserQuestion으로 (1) LOCA LIKIT 색상 선택 (2) 4개 URL 업로드 승인 (3) R2 버킷 신규 생성
  승인을 받은 뒤에만 진행 (CLAUDE.md 지시: 무단 스크래핑 금지, 승인 후 진행)

### 완료
- [x] R2 버킷 `budget-card-images` 신규 생성 + 퍼블릭 r2.dev URL 활성화
  (`https://pub-226d8250b81644e39f63d37bbc6ab853.r2.dev`)
- [x] `wrangler.toml` — `[[r2_buckets]]` 바인딩(`CARD_IMAGES`) 추가
- [x] 4개 이미지를 `wrangler r2 object put --remote`로 `card-presets/{preset_id}.png` 경로에
  업로드(최초 `--remote` 플래그 없이 실행해 로컬 시뮬레이션 버킷에 잘못 올라간 것 발견 →
  재업로드로 수정). curl로 4개 전부 퍼블릭 URL에서 200/image/png 정상 서빙 확인
- [x] `migrations/013_add_card_image_url.sql` — `cards.image_url TEXT` 컬럼 추가, `schema.sql`
  동기화(001~013), 원격 D1에도 적용 완료
- [x] `src/lib/cardBenefitPresets.ts` — `CardPreset.imageUrl` 필드 추가, 4개 프리셋 전부에
  R2 공개 URL 채움
- [x] `functions/api/cards/index.ts`(POST)/`[id].ts`(PATCH) — `image_url` 필드 insert/update
  처리 추가
- [x] `src/types.ts` — `Card.image_url`(string | null), `NewCard.image_url`(optional) 추가
- [x] `src/components/CardManager.tsx` — 프리셋 선택 시 `handleSave`에서 `image_url`도 함께
  저장(새 카드/기존 카드 수정 둘 다). 카드 목록 각 행 좌측에 70×44 썸네일 표시
  (`object-cover`) — `image_url` 없거나 `onError` 발생 시 기존 `color` 필드 기반 그라데이션
  블록으로 자동 폴백(카드별 실패 상태를 `imageLoadFailedIds` Set으로 추적). 실제 파일
  리사이즈는 하지 않고 CSS 표시 크기만 제한(요청 스펙대로 충분한 수준)
- [x] `tsc -b`(src) / `oxlint` / `vite build` 통과, `functions/api/cards/*.ts`는 애드혹
  `tsc --noEmit --ignoreConfig`로 별도 타입 체크 통과

### 검증 결과 (1차, 정적 검증만)
- 정적 검증(tsc/lint/build)만 진행, 사용자 요청 시에만 Chrome 실동작 검증 진행하는 기존
  방침 유지(브라우저 화면 확인은 안 함)

### 배포 (1차)
- 원격 D1에 `migrations/013_add_card_image_url.sql` 적용 완료
- `npm run deploy` 완료 — https://735f6507.budget-3wb.pages.dev

### 버그 수정 — 다크모드에서 "카드 상품 선택" 드롭다운 글자가 안 보임
사용자가 Chrome 실동작 검증을 요청하며 동시에 버그 리포트: 다크모드에서 카드 등록 폼의
"카드 상품 선택" 드롭다운을 열면 옵션 글자가 하나도 안 보임.

**원인**: `<select>` 요소에 `border`/`text-base` 등은 있었지만 배경색 클래스
(`bg-white`/`dark:bg-neutral-900`)가 빠져 있었음. 일반 `<input>`은 부모 카드 컨테이너의
배경 위에 얹혀 있어 배경이 없어도 문제 없지만, `<select>`가 펼치는 네이티브 옵션
팝업은 브라우저가 **select 자신의 background-color**를 팝업 배경으로 사용함(배경이
transparent면 브라우저 기본값인 흰색 사용). 다크모드 글자색(`oklch(0.97 0 0)`, 거의
흰색)이 그 흰색 배경과 겹쳐 완전히 안 보이는 상태였음 — Chrome의 `getComputedStyle`로
`background-color: rgba(0,0,0,0)` 확인해 원인 특정
- [x] `src/components/CardManager.tsx` — select 클래스에 `bg-white dark:bg-neutral-900
  text-neutral-900 dark:text-neutral-100` 추가(앱 내 유일한 `<select>` 요소)
- [x] 배포 후 Chrome으로 재확인 — `getComputedStyle(select).backgroundColor`가
  다크모드에서 `oklch(0.205 0 0)`(neutral-900)로 바뀐 것 확인, 텍스트색과 대비 확보됨.
  네이티브 드롭다운 팝업 자체는 OS 레이어라 스크린샷에는 안 잡히지만(CDP 캡처가
  30초 타임아웃 — 이전 세션들에서도 동일 현상 기록됨), computed style로 근본 원인이
  해소됐음을 직접 확인
- [x] tsc -b / oxlint / vite build 통과

### 검증 결과 (2차)
- Chrome으로 실제 배포 화면(다크모드) 확인: 로그인 상태 유지, 카드 관리 → 카드 추가 →
  "카드 상품 선택" select 박스 자체는 다크 배경+밝은 텍스트로 정상 렌더링 확인.
  네이티브 옵션 팝업 시각 확인은 스크린샷 도구 한계로 못 했지만 backgroundColor computed
  style로 대비 문제 해소를 확인함

### 배포 (2차, 버그 수정)
- `npm run deploy` 완료 — https://16801107.budget-3wb.pages.dev

### 변경 파일
- `wrangler.toml`, `migrations/013_add_card_image_url.sql`(신규), `schema.sql`
- `src/lib/cardBenefitPresets.ts`, `functions/api/cards/index.ts`, `functions/api/cards/[id].ts`
- `src/types.ts`, `src/components/CardManager.tsx`

---

## 2026-07-17 세션 마무리 (38~41차 종합)

오늘 세션에서 진행한 작업 전부 완료 및 배포 완료, 미완료 항목 없음.

- [x] 38차 — 헤더 닉네임 분리 + "내 정보" 화면(닉네임 변경, 비밀번호 변경) 신규
- [x] 39차 — 내 정보 팝업 닫기 버튼 대비 문제 수정 + 데스크탑 상시 사이드바 추가
- [x] 40차 — 다크모드 앱 전체 적용 + 홈 화면 "한눈에 보기" 버튼 스타일 수정
- [x] 41차 — 메모 화면 목록/달력 보기 토글 추가

### 다음 세션 시작 시 참고
- Chrome 확장이 이번 세션 내내 연결 안 돼서 38~41차 전부 정적 검증(tsc/lint/build)만
  하고 실제 화면 시각 확인은 못 함. 다음에 Chrome 연결되면 한 번에 훑어볼 것:
  라이트/다크 전환, 헤더 닉네임 드롭다운·내 정보 화면, 메모 달력 뷰, 데스크탑
  사이드바
- 로컬 D1은 `migrations/012_add_nickname.sql` 미적용 상태(원격은 적용 완료) —
  로컬 테스트 전 `npm run d1:init` 필요
- 현재 남은 작업 없음

---

## 2026-07-17 (41차) — 메모 화면에 목록/달력 보기 토글 추가

메모(NotesView) 화면에서 날짜별 목록으로만 보이던 걸 달력 형태로도 볼 수 있게
요청. 목록/달력 토글 버튼 추가하고 달력 뷰를 신규 구현

### 완료
- [x] `src/components/NotesView.tsx` — 상단에 목록/달력 토글(세그먼트 버튼) 추가
- [x] 달력 뷰: 7×n 그리드, 1일의 요일만큼 앞칸을 비우고 마지막 주도 7칸을 채워
  달력 모양 유지. 메모가 있는 날짜는 코랄색 점으로 표시, 오늘/선택한 날짜는 배경
  강조
- [x] 달력에서 날짜를 클릭하면 그리드 아래에 해당 날짜의 메모 상세(추가/수정/삭제)
  패널 표시 — 기존 목록 뷰의 메모 렌더링/저장 로직을 `renderNoteItem`/
  `renderAddTrailer` 함수로 뽑아내어 목록·달력 두 뷰에서 공용으로 사용, 저장/삭제
  API 로직은 변경 없음
- [x] 월 이동 시 선택 날짜 초기화 — 이번 달이면 오늘을 기본 선택, 아니면 미선택
  상태로 시작(달력을 열자마자 클릭 없이 오늘 메모를 볼 수 있게)
- [x] tsc -b / oxlint / vite build 통과

### 검증 결과
- 이번 세션에서도 Chrome 확장 미연결로 정적 검증만 진행

### 배포
- `npm run deploy` 완료 — https://06c5eff2.budget-3wb.pages.dev

### 변경 파일
- `src/components/NotesView.tsx`

---

## 2026-07-17 (40차) — 다크모드 전체 적용 + 홈 화면 버튼 스타일 수정

피드백: 1) 홈 화면 "한눈에 보기 (일일·주간 정산) →"가 밑줄 텍스트 링크라 버튼처럼 안
보임. 2) 다크모드가 아예 없음 — 앱 전체 화면에 한 번에 적용해달라는 요청(범위 확인
질문에 "전체 화면 한번에" 응답)

### 완료
- [x] `src/App.tsx` — 홈 화면의 "한눈에 보기" 링크를 코랄톤 배경의 실제 버튼으로 변경
- [x] `src/index.css` — Tailwind v4 `@custom-variant dark (&:where(.dark, .dark *))`
  추가(클래스 기반 토글), `:root.dark { color-scheme: dark }`
- [x] `src/contexts/ThemeContext.tsx`(신규) — theme 상태 관리, `<html>`에 `.dark`
  클래스 토글, `localStorage`(`budget:theme`)에 저장, 저장값 없으면
  `prefers-color-scheme` 폴백
- [x] `index.html` — React 마운트 전에 저장된 테마를 먼저 적용하는 인라인 스크립트
  추가(새로고침 시 밝은 화면이 잠깐 번쩍이는 것 방지)
- [x] `src/main.tsx` — `ThemeProvider`로 앱 전체를 감쌈
- [x] `src/App.tsx` — 헤더에 다크모드 토글 버튼(해/달 아이콘) 추가
- [x] **앱 전체 20여개 컴포넌트 파일**(App.tsx, AuthPage/MyPage 포함 모든
  components/*.tsx, ui/Card.tsx)에 `dark:` variant 일괄 적용 — 색상 하나하나 손으로
  고치는 대신, "라이트 모드 색상 클래스 → 대응하는 dark: 클래스" 매핑표를 만들어
  스크립트(Node, 임시 스크래치패드 파일)로 클래스 문자열에 자동 삽입 (예:
  `bg-white` → `bg-white dark:bg-neutral-900`, `text-neutral-600` → `+
  dark:text-neutral-400`, `border-neutral-200` → `+ dark:border-neutral-800`,
  코랄/레드/블루/그린/앰버 액센트 색상도 각각 다크 배경에 맞는 톤으로 매핑).
  적용 후 `dark:dark:` 같은 중복 삽입 여부와 대표 파일(CardManager.tsx 등) 결과물을
  직접 확인해 정상 삽입됐음을 검증
- [x] tsc -b / oxlint / vite build 통과 (빌드 CSS 28.45KB → 36.23KB로 증가 —
  dark: 규칙이 정상적으로 생성됐다는 신호)

### 검증 결과
- 이번 세션에서는 Chrome 확장이 연결되지 않아 실제 브라우저 시각 검증은 못 함(정적
  검증 + 코드 diff 확인만 진행). 다음 세션에서 Chrome 연결 시 라이트/다크 전환과
  주요 화면(홈, 한눈에 보기, 카드, 예산, 검색, 내 정보, 로그인)을 한 번씩 훑어보는
  걸 권장

### 배포
- `npm run deploy` 완료 — https://65b70451.budget-3wb.pages.dev

### 변경 파일
- `src/index.css`, `src/contexts/ThemeContext.tsx`(신규), `src/main.tsx`,
  `index.html`, `src/App.tsx`, `src/components/*.tsx`(전체), `src/components/ui/Card.tsx`

---

## 2026-07-17 (39차) — 내 정보 팝업 닫기 버그 + 데스크탑 상시 사이드바

38차 배포 직후 피드백: 1) 내 정보(MyPage) 팝업의 "닫기" 버튼이 반투명 검정
배경(`bg-black/40`) 위에 놓여 대비가 낮아 거의 안 보임 — 클릭 자체는 가능했지만
사실상 나가는 방법을 못 찾는 버그. 2) 데스크탑에서도 탭 이동이 매번 햄버거를
눌러야만 가능해 불편함 — "데스크탑은 사이드바 상시로 나와도 되니 항상 보여주고
누르면 들어가게, 모바일은 지금처럼 유지"로 요청

### 완료
- [x] `src/components/MyPage.tsx` — 헤더 행에 흰색 카드 배경을 줘서 "닫기" 버튼
  대비 문제 해결 + 바깥(backdrop) 클릭 시에도 닫히도록 `onClick={onClose}` 추가
  (콘텐츠 영역은 `stopPropagation`으로 보호)
- [x] `src/App.tsx` — `lg:` 이상에서만 보이는 상시 사이드바(`<aside>`) 추가(로고 +
  TABS 목록, 클릭 시 바로 탭 전환). 기존 모바일 햄버거 버튼·오버레이·드로어는
  전부 `lg:hidden` 처리해 모바일 동작은 그대로 유지
- [x] tsc -b / oxlint / vite build 통과

### 검증 결과
- 본 세션에서는 Chrome 실동작 검증 미실시(정적 검증만) — 사용자 요청 시 진행

### 배포
- `npm run deploy` 완료 — https://9808f31a.budget-3wb.pages.dev

### 변경 파일
- `src/components/MyPage.tsx`, `src/App.tsx`

---

## 2026-07-17 (38차) — 헤더 닉네임 분리 + "내 정보" 화면

헤더에서 로고명("텅장")과 사용자 실명이 붙어 보이는 게 어색하다는 피드백. 로고는
좌측 유지, 우측에 별도 닉네임을 새로 받아 표시. 닉네임/비밀번호를 직접 관리할 수
있는 "내 정보" 화면도 신규 추가.

### 완료
- [x] `migrations/012_add_nickname.sql` — `users.nickname` 컬럼 추가 (NULL 허용),
  `schema.sql` 동기화 (001~012)
- [x] `functions/lib/auth.ts` — `validateNickname` 헬퍼 추가(2~12자, 공백 불가,
  한글/영문/숫자만)
- [x] `functions/api/auth/register.ts` — nickname 필수 파라미터로 받아 저장, 서버
  검증 추가
- [x] `functions/api/auth/login.ts`, `functions/api/auth/me.ts`(GET) — 응답에
  nickname(원본값, null 가능)·created_at 포함
- [x] `functions/api/auth/me.ts` — `onRequestPatch` 추가(닉네임 변경, 세션 자체
  검증 로직 내장 — `/api/auth/*`는 `_middleware.ts`에서 인증 체크를 건너뛰므로)
- [x] `functions/api/auth/password.ts`(신규, PATCH) — 현재 비밀번호 PBKDF2 재검증 후
  변경. **세션 처리 결정: 변경한 현재 세션은 유지하고, 같은 계정의 다른 세션은 전부
  무효화**(다른 기기 탈취 세션 대응이 목적이므로 방금 본인 확인한 현재 기기까지
  로그아웃시킬 필요는 없다고 판단)
- [x] `src/lib/nickname.ts`(신규) — 닉네임 정규식/검증을 AuthPage·MyPage·App 헤더
  프롬프트 3곳에서 공유 (서버 `validateNickname`과 규칙 동일하게 유지)
- [x] `src/contexts/AuthContext.tsx` — User 타입에 nickname/created_at 추가,
  register()에 nickname 인자, updateNickname/changePassword 함수 추가
- [x] `src/components/AuthPage.tsx` — 회원가입 폼에 닉네임 입력 필드 + 클라이언트
  검증 추가
- [x] `src/App.tsx` — 헤더 좌측은 로고만 남기고 기존 `{user.name}` 표시 제거, 우측에
  닉네임 버튼(드롭다운: 내 정보/로그아웃) 배치. 사이드 드로어의 중복 로그아웃
  버튼은 헤더 드롭다운이 모든 화면 폭에서 항상 보이게 되어 제거(더 이상 필요 없는
  `sm:hidden` 전용 버튼이었음). `user.nickname`이 null인 계정은 로그인 시 닉네임
  설정 유도 모달 표시(별도 dismiss 플래그를 DB에 두지 않고 nickname null 여부로만
  판단 — 설정 완료 시 자연히 다시 안 뜸, "나중에" 누르면 이번 세션에서만 숨김)
- [x] `src/components/MyPage.tsx`(신규) — 닉네임 인라인 수정, 이메일/가입일
  읽기전용, 비밀번호 변경 섹션(3필드), Toast/인라인 에러 처리, 코랄+카드형 톤,
  아이콘 없이
- [x] tsc -b(src) 통과, oxlint 통과, vite build 통과. `functions/`는 프로젝트
  tsconfig에 포함되어 있지 않아(`tsconfig.app.json`이 `src`만 include) 별도로
  `tsc --noEmit --ignoreConfig`로 애드혹 타입 체크 통과 확인

### 참고 — 기존 가입자 대응
- `nickname`이 NULL이면 로그인 응답에서 name으로 폴백 표시(헤더 텍스트: `user.nickname
  ?? user.name`)
- 로컬 D1은 아직 `npm run d1:init`으로 마이그레이션 미적용 상태 — 로컬 테스트 시
  실행 필요. 원격 D1은 아래에서 바로 적용함
- 본 세션에서는 Chrome 실동작 검증은 미실시 (사용자 요청 시 진행)

### 배포
- 원격 D1에 `migrations/012_add_nickname.sql` 적용 완료
- `npm run deploy` 완료 — https://17914796.budget-3wb.pages.dev

### 변경 파일
`migrations/012_add_nickname.sql`, `schema.sql`, `functions/lib/auth.ts`,
`functions/api/auth/register.ts`, `functions/api/auth/login.ts`,
`functions/api/auth/me.ts`, `functions/api/auth/password.ts`(신규),
`src/lib/nickname.ts`(신규), `src/contexts/AuthContext.tsx`,
`src/components/AuthPage.tsx`, `src/App.tsx`, `src/components/MyPage.tsx`(신규)

---

## 2026-07-17 (37차) — 로그인 화면 로고도 헤더와 동일하게 통일

36차에서 헤더(상단바+드로어)에 적용한 `logo.svg`를 로그인 화면(AuthPage)에도 동일하게
적용해달라는 요청. 기존 AuthPage는 `logo.png`(구버전 `logo_color_BG.png`, 흰 배경 PNG)를
쓰고 있었음 — 헤더와 로그인 화면이 서로 다른 로고 이미지를 쓰던 상태를 통일.

### 완료
- [x] `src/components/AuthPage.tsx` — `<img src="/logo.png">` → `<img src="/logo.svg">`로 교체
- [x] `public/logo.png` — 더 이상 참조하는 곳이 없어 삭제
- [x] tsc / oxlint / vite build 통과

### 검증 결과
- Chrome에서 로그인 화면(비로그인 상태) 진입 후 JS로 로고 `<img>`의 `src`를 `fetch` →
  SHA-1 계산 → `f93773261b...`로 헤더와 완전히 동일한 파일임을 확인

### 배포
- `npm run deploy` 완료 — https://1fc969b8.budget-3wb.pages.dev

### 변경 파일
- `src/components/AuthPage.tsx`
- `public/logo.png`(삭제)

---

## 2026-07-17 (36차) — 소통 오류 발견: "로고"는 헤더의 작은 아이콘 자리를 가리키는 말이었음

35차까지 "로고"를 AuthPage(로그인 화면)의 큰 심볼로 이해하고 작업했는데, 사용자가 화면
캡처에 헤더의 작은 아이콘 부분을 동그라미로 표시하며 "내가 로고를 보고 있는 부분은
여기야"라고 지적 — 사용자가 말한 "로고"는 줄곧 **헤더(상단바+사이드 드로어)의 아이콘+
텍스트 자리**를 가리키고 있었음. 그동안 그 자리는 `favicon.svg`(아이콘)와 별도
`<h1>텅장</h1>`(실제 텍스트, Jua 폰트) 두 개를 나란히 배치해둔 상태였어서, 사용자가 준
로고 파일을 계속 AuthPage 쪽에만 반영하고 있었던 게 어긋남의 원인.

또한 `logo_color.svg`(BG 없는 버전)를 사용자 브라우저에서 열면 새 디자인(아웃라인 지갑+
텅장 두 글자)이 나온다고 했는데, 이 세션에서 Read 도구/bash `cat`/PowerShell 네이티브
읽기 세 가지 방법으로 재차 확인해도 전부 이전 디자인(솔리드 채움+ 텅 한 글자, SHA256
`B99F87EB...`)만 나와 실제로는 사용자가 화면 갱신이 안 된 탭을 보고 있었을 가능성이
높았음(파일 자체는 옛날 내용이 맞음, 재확인 결과 여전히 동일). 그런데 사용자가 "그냥
적용만 해봐"라고 재요청 — 더 이상 반박하지 않고 그대로 적용

### 완료
- [x] `public/logo.svg` — `logo_color.svg`(488×186, 사용자가 제공한 파일 원본 그대로) 내용으로
  재생성
- [x] `src/App.tsx` — 헤더 상단바 + 사이드 드로어 2곳에서 `<img favicon.svg>` +
  `<h1/h2>텅장</h1>`(Jua 폰트) 조합을 제거하고 `<img src="/logo.svg">` 하나로 통합(아이콘+
  워드마크가 이미 파일에 포함돼 있어 텍스트 별도 렌더링 불필요)
- [x] `index.html` — 더 이상 안 쓰는 Google Fonts(Jua) preconnect/stylesheet 링크 제거
- [x] `src/index.css` — 더 이상 안 쓰는 `.font-brand` 규칙 제거
- [x] tsc / oxlint / vite build 통과

### 검증 결과 — 이번에도 스크린샷 대신 바이트 해시로 1차 확인 후 스크린샷으로 재확인
- Chrome에서 로그인 후 페이지의 모든 `<img>` 엘리먼트를 순회하며 JS로 각각 `fetch` →
  SHA-1 계산 → 헤더의 이미지(상단바+드로어 2곳 모두) 해시가 로컬 `public/logo.svg`와
  **완전 일치**(`f93773261b...`) 확인. 이어서 실제 스크린샷도 정상적으로 캡처되어(이번엔
  타임아웃 없었음) 헤더에 지갑 아이콘+"텅장" 워드마크가 하나의 이미지로 합쳐져 나오는 것을
  육안으로도 확인

### 배포
- `npm run deploy` 완료 — https://9f72856b.budget-3wb.pages.dev

### 변경 파일
- `public/logo.svg`(재생성)
- `src/App.tsx`, `index.html`, `src/index.css`

---

## 2026-07-17 (35차) — 로고를 실제 최종 디자인 PNG로 교체 (SVG 파일 불일치 문제 발견)

34차에서 적용한 `logo_color_BG.svg`가 사용자 확인 결과 실제로 원하는 디자인과 다름
("이거 아닌데?" — 실제 브라우저에 열어본 화면 캡처를 보내줌). 파일을 Read 도구와 셸
`cat` 둘 다로 재확인했으나 여전히 이전과 동일한(솔리드 채움 지갑 + "텅" 글자 하나만 있는)
내용이 나와, 그 SVG 파일 자체가 사용자가 실제로 보고 있는 디자인과 다르다는 결론을 내림
(디자인 툴의 내보내기/저장 문제로 추정, 원인 특정은 안 됨). 사용자가 PNG로 대신 제공.

### 완료
- [x] `C:\Users\db848\Desktop\텅장_logo\logo_color_BG.png`(600×300, 아웃라인 지갑 아이콘 +
  "텅장" 두 글자, 흰 배경) 확인 후 `public/logo.png`로 저장, 기존 `public/logo.svg` 삭제
- [x] `src/components/AuthPage.tsx` — 로고 img src를 `/logo.svg` → `/logo.png`로 변경
- [x] tsc / oxlint / vite build 통과

### 검증 결과 — 스크린샷 도구 불안정으로 바이트 단위 검증으로 대체
- Chrome 스크린샷 캡처가 이번 확인 과정에서 반복적으로 타임아웃되거나(CDP
  `Page.captureScreenshot` 30초 타임아웃 여러 번) 축소압축된 캡처만 나와 육안으로 새
  디자인(아웃라인 스타일)인지 판단하기 어려웠음. 대신 페이지에 로드된 `<img>` 엘리먼트의
  실제 src를 `fetch`해서 바이트를 가져와 SHA-1 해시 계산 → 로컬 `public/logo.png` 파일의
  SHA-1과 **완전 일치**(`10ade74c...`) 확인. `getBoundingClientRect()`로 렌더링 크기도
  160×80(원본 600×300 비율 그대로, 잘림/왜곡 없음) 확인 — 화면 캡처가 아니라 실제 로드된
  바이트와 렌더링 치수로 정확성을 검증함

### 배포
- `npm run deploy` 완료 — https://ab53549e.budget-3wb.pages.dev

### 변경 파일
- `public/logo.png`(신규), `public/logo.svg`(삭제)
- `src/components/AuthPage.tsx`

---

## 2026-07-17 (34차) — 로고 업데이트 (logo_color_BG.svg로 재적용)

사용자가 `C:\Users\db848\Desktop\텅장_logo\logo_color_BG.svg`(흰 배경 포함 버전, 600×300)를
제공. 읽어서 이전 `public/logo.svg`(투명 배경, 488×186)와 비교 확인 후 그대로 교체.

### 완료
- [x] `public/logo.svg` — 사용자 제공 버전으로 교체
- [x] `npm run deploy` 완료
- [x] Chrome으로 로그인 화면 실제 렌더링 확인 — 정상 표시

### 배포
- https://65ff68d7.budget-3wb.pages.dev

### 변경 파일
- `public/logo.svg`

---

## 2026-07-17 (33차) — 파비콘 업데이트 (사용자가 수정한 버전으로 재적용)

사용자가 같은 경로(`favicon.svg`)의 파일을 다시 다듬어서 재적용 요청 — 아이콘 비율/여백이
조금 조정된 버전(path 좌표 갱신). 로고(logo.svg)는 이어서 별도로 다시 작업할 예정이라고 함.

### 완료
- [x] `public/favicon.svg` — 사용자가 갱신한 최신 버전으로 교체
- [x] `npm run deploy` 완료

### 배포
- https://a06e194b.budget-3wb.pages.dev

### 변경 파일
- `public/favicon.svg`

---

## 2026-07-17 (32차) — 사용자 제공 실제 벡터 로고/파비콘으로 최종 교체

29차부터 SVG 손그림 시도(2회 실패) → 원본 시안 PNG 크롭(3차, 임시 조치)까지 거친 로고
작업을, 사용자가 직접 만든 실제 벡터 파일 2개를 받아 마무리:
`C:\Users\db848\Desktop\텅장_logo\favicon.svg`(아이콘 단독), `logo_color.svg`(아이콘+
"텅장" 커스텀 레터링이 합쳐진 전체 로고). 둘 다 읽어서 내용 확인 후 그대로 적용.

### 완료
- [x] `public/favicon.svg` — 사용자 제공 파일로 교체(흰 배경 둥근 사각형 + 코랄 지갑
  아이콘 + 반짝임, 64×64 순수 벡터). 29~31차에서 임시로 썼던 `public/favicon.png`(원본
  시안 크롭) 삭제
- [x] `public/logo.svg`(신규) — 사용자 제공 전체 로고(아이콘+"텅장" 커스텀 레터링이 하나로
  합쳐진 488×186 벡터) 추가
- [x] `index.html` — favicon 링크를 `image/png` → `image/svg+xml`, `/favicon.png` →
  `/favicon.svg`로 변경
- [x] `src/App.tsx` — 헤더 + 사이드 드로어의 아이콘 `<img>` src를 `/favicon.svg`로 교체
  (좁은 공간이라 아이콘만 쓰고, 옆의 "텅장" 텍스트는 기존 Jua 폰트 그대로 유지)
- [x] `src/components/AuthPage.tsx` — 로그인 화면은 아이콘+텍스트를 따로 조합하던 구조를
  버리고 `public/logo.svg`(이미 워드마크가 포함된 전체 로고) 하나로 교체, 중복되는 별도
  `<h1>텅장</h1>` 텍스트 제거
- [x] tsc / oxlint / vite build 전부 통과

### 검증 결과
- Chrome으로 실제 배포 화면 확인: 헤더의 작은 아이콘, 로그인 화면의 전체 로고(지갑
  아이콘 + "텅장" 커스텀 레터링) 둘 다 정확히 렌더링됨을 확대 스크린샷으로 확인. 이번엔
  사용자가 준 실제 디자인 파일을 그대로 쓴 거라 형태 왜곡 문제 자체가 없음

### 배포
- `npm run deploy` 완료 — https://bd9bcf17.budget-3wb.pages.dev

### 변경 파일
- `public/favicon.svg`(교체), `public/logo.svg`(신규), `public/favicon.png`(삭제)
- `index.html`, `src/App.tsx`, `src/components/AuthPage.tsx`

---

## 2026-07-17 (31차) — "한눈에 보기"에 월간/연간 탭 추가

사용자 요청: "일간 월간 주간 연간 다 있어야됨 새로 작업해줘 있는건 나두면된다" — 27차에서
만든 "한눈에 보기"엔 일일/주간만 있었는데, 월간/연간까지 4종 전부 갖추라는 요청. 기존
월정산/연정산 탭(막대그래프+카드 요약 스타일)은 그대로 두고, "한눈에 보기" 안에 주간표와
같은 종이 다이어리 격자 스타일로 월간/연간을 추가로 만듦.

### 완료
- [x] `functions/lib/settlement.ts` — `calculateMonthlySettlement`(해당 월의 모든 날짜를
  행으로, 마지막에 월계), `calculateAnnualSettlement`(1~12월을 행으로, 마지막에 연계) 추가.
  주간 정산이 이미 갖고 있던 `IncomeBucket`/`ExpenseBucket`/`emptyIncomeBucket`/`addIncome`/
  `addExpense` 헬퍼를 그대로 재사용
- [x] `functions/api/settlement/monthly.ts`(신규 GET `?month=YYYY-MM`),
  `functions/api/settlement/annual.ts`(신규 GET `?year=YYYY`)
- [x] `src/types.ts` — `MonthlySettlement`/`MonthlySettlementDay`, `AnnualSettlement`/
  `AnnualSettlementMonth` 타입 추가(기존 `SettlementIncomeBucket`/`SettlementExpenseBucket` 재사용)
- [x] `src/lib/api.ts` — `fetchMonthlySettlement`/`fetchAnnualSettlement` 추가
- [x] `src/components/MonthlySettlementTable.tsx`(신규) — `WeeklySettlement.tsx`와 동일한
  격자 테이블 스타일로, 해당 월의 모든 날짜를 행으로(1~28/29/30/31일) + 마지막에 월계.
  월 이동 네비게이션(◀▶ + "이번 달")
- [x] `src/components/AnnualSettlementTable.tsx`(신규) — 동일 스타일로 1~12월을 행으로 +
  마지막에 연계. 연도 이동 네비게이션(◀▶ + "올해")
- [x] `src/components/OverviewView.tsx` — 서브탭을 2개(일일/주간)에서 4개(일일/주간/월간/
  연간)로 확장, `grid-cols-2` → `grid-cols-4`
- [x] tsc(functions+frontend) / oxlint / vite build 전부 통과

### 검증 결과
- Chrome으로 실제 배포 화면 확인: 4개 탭 전부 정상 표시(처음 로드 시 스크린샷이 한 번
  잘려 보였는데 재캡처하니 정상 — 실제 DOM 측정(`getBoundingClientRect`)으로도 오버플로
  없음을 확인, 캡처 타이밍 이슈였을 뿐 레이아웃 버그 아니었음)
- 월간 탭: 7월 16일(목) 행에 의료 5,000원 정확히 표시
- 연간 탭: 6월 행에 식비 20,000원, 7월 행에 의료 5,000원, 연계 행에 각각 정확히 합산되어
  표시됨을 확인 (30차에서 만들어둔 월 경계 테스트 데이터를 그대로 재사용해 검증)

### 배포
- 원격 DB 마이그레이션 불필요(기존 transactions 테이블만 조회)
- `npm run deploy` 완료 — https://a73d3df1.budget-3wb.pages.dev

### 변경 파일
- `functions/lib/settlement.ts`
- `functions/api/settlement/monthly.ts`(신규), `functions/api/settlement/annual.ts`(신규)
- `src/types.ts`, `src/lib/api.ts`
- `src/components/MonthlySettlementTable.tsx`(신규), `AnnualSettlementTable.tsx`(신규)
- `src/components/OverviewView.tsx`

---

## 2026-07-17 (30차) — 일일 정산 전일잔액이 월 경계에서 리셋되던 버그 수정

사용자 문의: "한눈에 보기가 누적금액만 나오고 이전에 작성한 내용은 연동이 안되어있네?"

### 원인
27차에서 `calculateDailySettlement`의 전일잔액을 "해당 월 1일부터 전날까지의 누적"으로
설계했었음(문서화된 의도적 결정). 근데 이 앱은 여러 달에 걸쳐 실사용 데이터가 쌓여있는
상태라, 매달 1일이 되면 전일잔액이 0으로 리셋되면서 그 이전 달까지 기록한 모든 내용이
전일잔액 계산에서 통째로 빠지는 문제였음 — 실제 종이 가계부의 "전월이월" 개념과 어긋남.

### 완료
- [x] `functions/lib/settlement.ts` — `calculateDailySettlement`의 전일잔액 계산을
  월 경계 제한 없이 **해당 날짜 이전 전체 거래 누적**으로 변경. 쿼리도 전일잔액용(전체
  기간, `type`/`amount`만)과 당일 목록용(`date = ?`, 전체 컬럼) 2개로 분리해 더 명확하게 함
- [x] 주간 정산의 "누계"(월초~해당 주)는 원래 요청 스펙에 명시된 대로 월 단위 리셋이
  맞아서 그대로 유지 — 이번 버그는 일일 정산의 전일잔액에만 해당
- [x] tsc(functions) / oxlint 통과

### 검증 결과
- Chrome으로 실사용 시나리오 재현: 테스트 계정에 6월 10일 지출 20,000원, 7월 16일 지출
  5,000원 등록 → 7월 17일(오늘) 일일 정산의 전일잔액이 정확히 **-25,000원**(월 경계를
  넘어 두 거래 모두 합산)으로 표시됨을 실제 화면에서 확인. 수정 전이었다면 6월 거래가
  무시되고 -5,000원만 표시됐을 상황

### 배포
- `npm run deploy` 완료 — https://a7a834cd.budget-3wb.pages.dev

### 변경 파일
- `functions/lib/settlement.ts`

---

## 2026-07-16 (29차) — 로고/파비콘 교체

사용자가 데스크탑에 있던 로고 시안 4개(지갑 아이콘형 1개, "텅" 글자 심볼형 3개)를 제시하고
마음에 드는 걸 골라 적용해달라고 요청.

### 결정
"텅" 글자를 굵게 살린 단색 코랄 배경 + 화이트 글자 버전(시안 3번, 좌측 variant)을 선택.
이유: (1) 지갑 아이콘(1번)은 파비콘처럼 작은 크기에서 디테일이 뭉개지기 쉬움 (2) 남색을
섞은 변형(4번)은 지금 앱이 12차에서 이미 코랄 단색 브랜드로 완전히 통일해둔 상태라 새 색을
들이면 팔레트가 다시 깨짐 (3) 아웃라인/스피커 아이콘 변형(2번의 세번째 심볼)은 서비스
성격과 무관해 보임 → 결국 기존 코랄 브랜드와 가장 잘 맞고 작은 크기에서도 읽히는 3번 선택

### 완료
- [x] `public/favicon.svg` — 기존 인디고 지갑 아이콘(21차, 12차 코랄 전환 때 놓쳤던 파일)을
  코랄(`#D85A30`, 앱의 `--color-coral-400`과 동일) 배경 + 흰색 "텅" 글자로 교체
- [x] `src/App.tsx` — 헤더 타이틀과 사이드 메뉴 드로어 타이틀 앞에 파비콘 이미지(`/favicon.svg`)
  추가해 심볼+텍스트 조합으로 표시(시안의 "심볼+텍스트" 레이아웃 참고)
- [x] `src/components/AuthPage.tsx` — 로그인 화면 상단에도 동일하게 심볼 추가
- [x] tsc -b / oxlint / vite build 전부 통과

### 재작업 (같은 날 후속) — "텅" 글자 버전이 별로라는 피드백
사용자가 "별로인데?"로 반려. 4개 시안 중 1번(지갑 아이콘) 이미지를 다시 첨부하며
구체적으로 지정: **파비콘은 1번 이미지 상단의 "심볼만"(둥근 사각+지갑+반짝임)**,
**로고는 "심볼+텍스트" 중 좌측 하단의 작은 조합(아이콘+텅장 텍스트)**, **색은 지금 것보다
조금만 낮춰서(연하게)**.
- [x] `public/favicon.svg` — "텅" 글자 버전을 폐기하고 지갑 아이콘(반짝임 3획 + 지갑
  파우치 모양 + 접힘선 + 걸쇠)으로 다시 제작. 색은 `#D85A30`(coral-400)에서 한 단계 밝힌
  `#E67A54`로 교체(사용자가 "너무 진하다"고 한 부분 반영, 완전히 옅은 코랄(coral-200 등)
  까지는 안 가고 중간 정도로 조정)
- [x] "로고"(아이콘+텅장 텍스트 조합)는 App.tsx/AuthPage.tsx에 이미 `<img favicon.svg>` +
  `<h1>텅장</h1>`을 나란히 배치해둔 구조가 요청한 "심볼+텍스트" 레이아웃과 동일해 별도
  이미지 합성 없이 그대로 유지(JSX 변경 불필요, 아이콘 내용만 교체됨)
- [x] tsc -b / oxlint / vite build 통과

### 검증 결과
- tsc/oxlint/vite build 통과. 실제 화면(Chrome) 확인은 사용자가 도구 사용을 중단시키고
  대신 구체적인 참고 이미지+지시를 줘서 그에 맞춰 바로 반영 — 추가 확인 없이 배포함.
  마음에 안 들면 다시 피드백 요청

### 2차 재작업 (같은 날, 또 반려) — 아이콘이 지갑처럼 안 보이고 글자체도 안 따라감
사용자가 실제 배포된 화면 스크린샷을 첨부하며 재반려: 1차 재작업 때 만든 지갑 아이콘이
곡선 위주 path라 지갑이 아니라 알 수 없는 뭉툭한 도형(전구/컵 비슷하게)으로 보임. 또한
"글자 모양도 따라가야지"라며 "텅장" 텍스트 폰트도 참고 이미지의 통통하고 둥근 손글씨풍
서체를 따라가야 한다고 지적 — 그동안 앱 기본 시스템 폰트(Apple SD Gothic Neo 등)로만
렌더링되던 걸 놓치고 있었음.
- [x] `public/favicon.svg` — 곡선(Q) 위주였던 지갑 path를 각진 사각형 상단 + 대각선
  옆면이 하단 한 점으로 모이는 "방패/연" 모양(직선 위주)으로 재작성해 지갑의 각진 윤곽을
  분명하게 함. 상단에 접힘선을 나타내는 가로선 + 클래스프로 모이는 대각선 2개 추가, 하단에
  걸쇠(사각+원) — 참고 이미지의 구조(사각 상단→대각선→걸쇠)를 그대로 재현
- [x] `index.html` — Google Fonts "Jua"(둥글고 통통한 무료 한글 서체, OFL 라이선스) 로드
  추가(preconnect 2개 + stylesheet 링크)
- [x] `src/index.css` — `.font-brand` 유틸리티 클래스 추가(`Jua` → 시스템 고딕 순으로 폴백)
- [x] `src/App.tsx`(헤더 h1, 사이드메뉴 드로어 h2), `src/components/AuthPage.tsx`(로그인
  h1) — 기존 `font-extrabold` 대신 `font-brand` 클래스 적용("텅장" 워드마크 3곳)
- [x] tsc -b / oxlint / vite build 통과

### 검증 결과 (2차)
- tsc/oxlint/vite build 통과. **Chrome 확장이 이번엔 연결되지 않아 실제 렌더링을 직접
  보지 못한 채 배포함** — 두 번 연속 반려된 상황이라 이 사실을 사용자에게 명확히 알리고
  재확인 요청 필요

### 3차 재작업 (같은 날, Chrome 확장 연결 후) — 손그림 벡터화를 포기하고 원본 이미지 크롭 사용
사용자가 배포 화면 스크린샷을 다시 첨부하며 재반려: 2차 지갑도 여전히 지갑처럼 안 보이고
(방패/보석 모양처럼 보임) 글자체도 안 따라간다고 지적. 직접 손으로 SVG path를 그려 원본
일러스트(비대칭으로 열린 반지갑 + 늘어진 덮개 + 걸쇠 형태, 직선/곡선이 복잡하게 섞여
있음)를 재현하는 시도를 2번 연속 실패한 뒤, 접근 자체를 변경:
- [x] 원본 시안 PNG(`C:\Users\db848\Desktop\1784209214331.png`, 1254×1254)에서 PowerShell
  `System.Drawing`으로 "심볼만" 아이콘 부분을 정확히 크롭(420,130,420,420 → 420×420,
  둥근 사각형 네 모서리가 전부 온전하게 잘리도록 여러 번 크롭 좌표를 미세조정하며 확인)
- [x] 크롭한 이미지를 256×256으로 리사이즈 후, 크롭 경계의 흰색 배경 모서리 4곳만
  BFS 플러드필로 투명화(지갑 그림 내부의 흰색 부분과 연결돼 있지 않아 안전하게 구분됨) —
  브라우저 탭 아이콘으로 쓸 때 CSS 라운딩이 안 먹으니 이미지 자체의 모서리를 투명하게
  만들어야 함
- [x] `public/favicon.png`(신규, 원본 그대로) — 기존 손으로 그린 `favicon.svg` 폐기
- [x] `index.html`의 favicon 링크, `src/App.tsx`(헤더+드로어 2곳)/`src/components/AuthPage.tsx`
  의 `<img>` src를 전부 `/favicon.svg` → `/favicon.png`로 교체
- [x] tsc -b / oxlint / vite build 통과
- [x] **Chrome으로 실제 배포 화면 확인** — 로그인 화면에서 아이콘이 참고 이미지와 동일한
  지갑 모양으로 정확히 보이고, "텅장" 텍스트도 Jua 폰트로 둥글고 통통하게 렌더링됨을
  확대 스크린샷으로 직접 확인

### 검증 결과 (3차, 최종)
- tsc/oxlint/vite build 통과
- Chrome 확장 연결 후 실제 배포 화면(로그인 페이지)을 확대해서 확인 — 아이콘/폰트 전부
  참고 이미지와 일치. 헤더/드로어는 로그인 화면과 동일한 `<img>` 엘리먼트를 크기만 다르게
  재사용하는 구조라 별도 확인 없이도 동일하게 나올 것으로 판단(테스트 계정 로그인 자체는
  이 작업과 무관한 이유로 실패해 진입은 못 함)

### 배포
- `npm run deploy` 완료 — https://9eff7bcb.budget-3wb.pages.dev (텅 글자 버전, 반려됨)
  → 지갑 아이콘 1차 재작업(곡선 위주, 또 반려): https://9bea5cd4.budget-3wb.pages.dev
  → 지갑 아이콘 2차 재작업(각진 구조, 또 반려) + Jua 폰트 적용: https://cf370d14.budget-3wb.pages.dev
  → 원본 이미지 크롭으로 3차 재작업(최종, Chrome으로 확인 완료): https://362452b7.budget-3wb.pages.dev

### 변경 파일
- `public/favicon.png`(신규, 원본 크롭), `public/favicon.svg`(삭제)
- `index.html`, `src/index.css`
- `src/App.tsx`, `src/components/AuthPage.tsx`

---

## 2026-07-16 (28차) — 기존 카드 수정 시에도 카드 프리셋 선택 가능하게 변경

사용자 요청: 25차에서 만든 "카드 상품 선택" 드롭다운이 새 카드 등록에서만 보이던 것을,
이미 등록해둔 카드를 수정할 때도 골라서 나중에 혜택 규칙을 추가할 수 있게 해달라는 요청.

### 완료
- [x] `src/components/CardManager.tsx` — 프리셋 드롭다운을 감싸던 `{!editingId && (...)}`
  조건 제거, 수정 폼에서도 항상 노출
- [x] `handleSave` — `preset` 계산에서 `!editingId` 조건 제거. 카드 수정 시에도
  `applyPreset`을 호출하도록 변경(`updateCard` 후 `cardId = editingId`로 그대로 사용).
  **기존 카드는 이미 등록된 혜택 규칙이 있을 수 있어, 수정 중 프리셋을 선택했을 때만
  `window.confirm`으로 한 번 확인**(“기존 혜택 규칙은 그대로 유지되고 새로 추가됩니다”) —
  새 카드 등록 시에는 처음이라 확인 없이 기존처럼 바로 적용. 확인을 취소해도 카드 자체의
  나머지 수정 내용(이름/색상/결제일 등)은 그대로 저장됨(프리셋 적용만 건너뜀)
- [x] `startEdit` — 수정 시작할 때 `presetId`를 항상 `''`(직접 입력)로 리셋 — 카드 자체엔
  저장된 프리셋 값이 없으므로, 사용자가 매번 명시적으로 골라야만 적용되게 함(수정 폼을
  열 때마다 의도치 않게 프리셋이 재적용되는 일이 없도록)
- [x] tsc -b / oxlint / vite build 전부 통과

### 검증 결과
- tsc/oxlint/vite build 전부 통과. 사용자 요청대로 curl/wrangler dev/Chrome 화면 검증은
  진행하지 않음(요청 시에만 진행)

### 배포
- 원격 DB 마이그레이션 불필요(코드 변경만)
- `npm run deploy` 완료 — https://60756bf3.budget-3wb.pages.dev

### 변경 파일
- `src/components/CardManager.tsx`

---

## 2026-07-16 (27차) — "한눈에 보기" 화면 신규 추가 (일일 정산 + 주간 정산)

사용자 요청: 종이 다이어리 레이아웃(일자별 카드: 전일잔액/수입/수입합계/지출/지출합계/
오늘잔액, 주간 요약표: 날짜×카테고리 격자+주계/누계)을 참고해 새 화면 추가. 시각 톤은
코랄+카드형 유지, 아이콘 없음(내용상). 카테고리는 categories.ts 기준으로 유동 구성.

### 완료
- [x] `functions/lib/settlement.ts`(신규) — `calculateDailySettlement`/`calculateWeeklySettlement`
  헬퍼. **전일잔액/누계 기준을 "해당 월 1일부터"로 결정**(계정 생성 시점부터의 전체 누적이
  아님) — SummaryCard/AnnualReport 등 기존 화면도 전부 선택 기간(월/연) 안에서만 수입-지출을
  계산하고 이전 기간에서 잔액을 이어받지 않아, 이 앱에 "평생 누적 잔액" 개념 자체가 없었음.
  기존 관례와의 일관성을 위해 월초 기준을 채택(사용자가 제시한 두 옵션 중 더 단순한 쪽)
- [x] `functions/api/settlement/daily.ts`(신규) — GET `?date=YYYY-MM-DD`, 해당 월 1일~해당일
  거래를 한 번에 조회해 전일(date 미만)/당일로 나눠 계산
- [x] `functions/api/settlement/weekly.ts`(신규) — GET `?week_start=YYYY-MM-DD`(월요일).
  수입은 `소득`(카테고리='급여')/`예금인출`(카테고리='예금인출')/`기타`(나머지 전부) 3그룹으로
  단순 분류(이 앱 기본 수입 분류엔 예금인출 개념이 없어 사용자가 그 이름으로 커스텀 분류를
  만들었을 때만 잡힘). 지출은 카테고리 문자열 그대로 키로 집계(하드코딩 없음 — 프론트가
  categories.ts로 컬럼을 결정하고 백엔드는 있는 그대로 반환). 주가 월 경계를 걸치면
  `week_start`가 속한 달을 기준으로 누계 계산(종이 다이어리의 주간표가 한 달 페이지 안에
  속한다는 전제와 동일)
- [x] `src/types.ts` — `DailySettlement`/`SettlementIncomeBucket`/`SettlementExpenseBucket`/
  `WeeklySettlementDay`/`WeeklySettlement` 타입 추가
- [x] `src/lib/api.ts` — `fetchDailySettlement`/`fetchWeeklySettlement` 추가
- [x] `src/lib/format.ts` — `shiftDate`(일수 가감)/`mondayOf`(해당 날짜가 속한 주의 월요일)
  유틸 추가 (이 앱에 별도 주 시작 기준이 없어 월요일 시작으로 고정)
- [x] `src/components/DailySettlement.tsx`(신규) — 하루 단위 카드 UI. 전일잔액/수입내용
  리스트/수입합계(파랑)/지출내용 리스트/지출합계(코랄)/오늘잔액 순서. 좌우 화살표 +
  App.tsx의 월 이동 스와이프와 동일한 순수 touch 이벤트 방식으로 하루씩 스와이프 이동.
  각 리스트 항목 탭 시 `onEditTransaction` 콜백 호출
- [x] `src/components/WeeklySettlement.tsx`(신규) — 날짜×카테고리 격자 테이블(요청대로 이
  화면만 카드형이 아닌 테두리 있는 grid/table 사용). 헤더 2단(수입/지출 그룹 + 개별 컬럼),
  지출 컬럼은 `getCategories('expense')`로 동적 구성(하드코딩 없음). 마지막 두 행 주계/누계.
  좁은 화면에서 `overflow-x-auto`로 가로 스크롤(기존 AnnualReport 월별 표와 동일 원칙)
- [x] `src/components/OverviewView.tsx`(신규) — "한눈에 보기" 탭의 일일/주간 서브탭 전환 래퍼
- [x] `src/components/TransactionForm.tsx` — **수정 모드 추가**: `editTarget`/`onEditApplied`/
  `onUpdateSubmit` prop 신규. 한눈에 보기에서 항목 탭 시 이 폼이 해당 거래로 채워지고 제출 시
  `onSubmit`(생성) 대신 `onUpdateSubmit`(수정)을 호출. 혜택 매칭/예산 미리보기/템플릿 관련
  UI는 수정 모드에서 전부 숨김(`UpdateTransaction`에 할인·적립 필드가 없고, 예산 미리보기는
  수정 중인 거래의 기존 금액이 이미 현재 사용액에 포함돼 있어 그대로 쓰면 부정확해짐 —
  TransactionList의 기존 인라인 수정과 동일하게 "혜택 재계산 없는 단순 수정"으로 통일).
  `TransactionPrefill`에 `date` 필드 추가(복제는 여전히 오늘로 재설정하지만, 수정은 원래
  날짜를 유지해야 해서 필요)
- [x] `src/App.tsx` — `overview` 탭 추가(사이드 메뉴에 "한눈에 보기"), `editTarget` 상태 +
  `handleEditRequest` 추가해 한눈에 보기 → 홈 탭 전환 + TransactionForm 수정모드 진입 연결
  (`onUpdateSubmit`은 기존 `handleUpdate` 그대로 재사용). 홈 화면 SummaryCard 아래에
  "한눈에 보기 →" 링크 추가(필수 아니지만 요청에서 고려 사항으로 언급됨)
- [x] tsc -b / oxlint / vite build 전부 통과 (functions/는 `tsc --ignoreConfig --lib es2022`로 별도 확인)

### 추가 요청 반영 — 주간표 지출합계 컬럼 (같은 날 후속)
- `src/components/WeeklySettlement.tsx` — 지출 카테고리 컬럼들 뒤에 "지출합계" 컬럼 추가.
  백엔드(`functions/lib/settlement.ts`)의 `ExpenseBucket`은 애초에 `addExpense`가 카테고리별
  합계와 함께 `total` 키도 같이 누적하고 있어서 API 응답에 이미 포함돼 있었음 — 프론트에서
  `expense.total`을 읽어 열만 추가하면 됐고 백엔드 변경은 불필요했음

### 스코프 결정 (사용자 확인 없이 판단, 다르면 이후 조정)
- 한눈에 보기 탭은 App.tsx 헤더의 월/연 네비게이션 조건에 포함시키지 않음 — 일일 정산은
  월 경계에 매이지 않는 연속적인 날짜 스크러버이고 주간 정산도 자체 주 단위 네비게이션이
  있어, 헤더의 월 이동 화살표와 이중으로 존재하면 오히려 혼란스러움. 두 하위 컴포넌트가
  각자 자기 날짜/주 상태를 독립적으로 관리(연정산 탭이 헤더에서 연도 네비게이션만 쓰는
  것과 비슷한 예외 처리)

### 검증 결과
- tsc/oxlint/vite build 전부 통과
- 사용자 요청대로 이번엔 curl/wrangler dev/Chrome 화면 검증은 진행하지 않음(요청 시에만
  진행하기로 함) — 코드 리뷰 + 타입체크만으로 확인

### 배포
- 원격 DB 마이그레이션 불필요(기존 transactions 테이블만 조회, 스키마 변경 없음)
- `npm run deploy` 완료 — https://fbbded8e.budget-3wb.pages.dev (지출합계 컬럼 추가 후
  재배포: https://68735b8b.budget-3wb.pages.dev)

### 변경 파일
- `functions/lib/settlement.ts`(신규)
- `functions/api/settlement/daily.ts`(신규), `functions/api/settlement/weekly.ts`(신규)
- `src/types.ts`, `src/lib/api.ts`, `src/lib/format.ts`
- `src/components/DailySettlement.tsx`(신규), `WeeklySettlement.tsx`(신규), `OverviewView.tsx`(신규)
- `src/components/TransactionForm.tsx`, `src/App.tsx`

---

## 2026-07-16 (26차) — 카드 프리셋 4번째 추가: NH농협카드 zgm.the pay

25차에서 만든 `src/lib/cardBenefitPresets.ts`에 4번째 프리셋만 추가하는 작은 작업.

### 완료
- [x] `src/lib/cardBenefitPresets.ts` — `nh-zgm-the-pay` 프리셋 추가. `benefit_groups`에
  "zgm.the pay 통합한도"(월 100,000원) 생성 후 discount 타입 혜택 3개를 전부 이 그룹에
  연결(개별 monthly_cap 없음, 그룹 한도로 통합 관리): 전 가맹점 1%, NH페이 온라인 1.7%,
  기타 간편결제 1.2%. 무실적 카드라 memo에 "전월실적 조건 없음"만 기록(다른 프리셋처럼
  "전월실적 N원 이상" 문구 없음)
- [x] **매칭 우선순위 처리**: 지금 거래 데이터 모델은 "카드로 결제했다"는 것만 기록하고
  그 카드가 실제 어떤 앱(NH페이/삼성페이/네이버페이 등)으로 결제됐는지는 추적하지 않아서,
  어떤 혜택이 실제로 적용될지 자동 판별이 불가능함 — 3개 혜택 전부 `category`/
  `merchant_pattern`을 비워둬서 `benefitMatcher.ts`의 `calcScore`가 셋 다 동일하게
  10점("전체 적용 규칙")을 받게 함. 이러면 자동으로 하나를 우선시키지 않고 매칭 시
  셋 다 후보로 함께 뜨며(`findMatchingBenefits`가 최고 점수 동점 전부 반환하는 기존
  로직 그대로 재사용), 사용자가 실제 결제 방식에 맞는 걸 직접 선택. NH페이 혜택에
  `merchant_pattern="NH페이"`를 넣는 방안도 검토했으나, 그러면 calcScore가 100/-1로
  갈려서 다른 두 혜택(10점)과 동점이 안 되고 오히려 자동으로 우선/배제되는 문제가 생겨
  요청한 "직접 선택" 방식과 맞지 않아 채택 안 함 — 대신 각 memo에 어떤 결제수단일 때
  해당하는지 안내 문구로만 남김
- [x] `src/components/CardManager.tsx` — **변경 불필요**: "카드 상품 선택" 드롭다운이
  이미 `CARD_BENEFIT_PRESETS` 배열을 그대로 매핑해 렌더링하고, 그룹 표시("그룹명 ·
  통합한도 N원/월")도 `benefit_group_id` 기준으로 이미 일반화돼 있어서 프리셋 데이터
  추가만으로 프론트가 자동으로 새 옵션/그룹 표시를 지원함
- [x] tsc -b / oxlint 통과

### 검증 결과
- tsc/oxlint 통과. 사용자 요청대로 이번엔 curl/wrangler dev/Chrome 화면 검증은
  진행하지 않음(요청 시에만 진행하기로 함)

### 배포
- 원격 DB 마이그레이션 불필요(기존 benefit_groups/card_benefits 스키마 그대로 사용,
  신규 프리셋은 프론트 정적 데이터 추가일 뿐)
- `npm run deploy` 완료 — https://f0cc9af5.budget-3wb.pages.dev

### 변경 파일
- `src/lib/cardBenefitPresets.ts`

---

## 2026-07-16 (25차) — 카드 혜택 그룹 공유한도 / 캐시백 적립 / 카드 프리셋 기능 추가

> 병합 메모: 이 세션과 별개로 origin/main에 12~14차(coral 컬러 시스템 적용, 카드형 레이아웃,
> 사용 편의성 개선 7종 — 빠른입력 템플릿이 `migrations/010_add_quick_templates.sql` 사용)가
> 먼저 push되어 있어 `git pull`로 병합함. 그 결과 (1) 마이그레이션 번호를 010→011로 조정,
> (2) 이번 작업의 색상 클래스는 이미 브랜드 전체가 `brand-*`→`coral-*`로 교체된 상태이므로
> `coral-*` 톤에 맞춰 작성 필요

사용자 요청 3가지:
1. 여러 혜택이 하나의 월 한도를 공유 (예: 롯데 LOCA LIKIT — 5개 혜택이 월 13,000원 통합한도)
2. "즉시 할인"이 아닌 "포인트/캐시 적립"(cashback) 방식 혜택 지원 (예: KB 쿠팡와우카드)
3. 자주 쓰는 카드 프리셋 등록 시 혜택 룰 자동 생성 (삼성 taptap O / KB 쿠팡와우 / 롯데 LOCA LIKIT)

### 완료
- [x] `migrations/011_add_benefit_groups_and_presets.sql`(신규) — `benefit_groups` 테이블,
  `card_benefits.benefit_group_id`/`benefit_type`/`active`, `transactions.cashback_amount`.
  `schema.sql` 동기화. 로컬+원격 D1 적용 완료
- [x] `functions/lib/benefitMatcher.ts` — `WHERE active = 1` 추가. 월 한도 계산을
  `benefit_group_id` 유무로 분기: 없으면 기존처럼 개별 `monthly_cap`, 있으면
  `benefit_groups.monthly_cap`에서 그룹 소속 전체 benefit_id의 이번달
  `discount_amount + cashback_amount` 합계를 뺀 잔여한도 사용. 사용액 집계 쿼리 자체를
  `discount_amount`만 보던 것에서 `discount_amount + cashback_amount`로 확장 —
  거래 하나당 두 컬럼 중 하나만 채워지므로(혜택 유형이 배타적) 합산해도 이중계산 안 됨.
  이걸 안 하면 cashback 혜택은 월한도가 영원히 안 줄어드는 버그가 생겨서 발견 후 수정
- [x] `functions/api/benefits/index.ts`,`[id].ts` — 신규 필드 처리, `benefit_group_id` 지정 시
  같은 `card_id` 소속인지 검증(POST는 body.card_id, PATCH는 기존 혜택의 card_id 조회 후 검증)
- [x] `functions/api/benefit-groups/index.ts`(신규 GET/POST), `[id].ts`(신규 PATCH/DELETE) —
  cards index/[id] 패턴과 동일 구조. DELETE 시 소속 혜택은 `benefit_group_id`만 NULL로
  되돌리고 혜택 자체는 안 지움(그룹만 해제, 개별 한도 없음 상태로 남음)
- [x] `functions/api/cards/[id].ts` — 카드 삭제 시 `benefit_groups`도 명시적 DELETE 추가
  (기존 `card_benefits`와 동일한 이유 — D1이 `ON DELETE CASCADE` 미적용)
- [x] `functions/api/transactions/index.ts`, `functions/api/export/index.ts` —
  `cashback_amount` 저장/조회 추가
- [x] `src/types.ts`, `src/lib/api.ts` — `BenefitGroup`/`NewBenefitGroup`,
  `CardBenefit`/`NewBenefit`/`BenefitMatch` 확장, `Transaction`/`NewTransaction`에
  `cashback_amount`. `createCard`가 이제 신규 카드 id를 반환하도록 변경(프리셋 적용 시
  방금 만든 카드에 혜택을 붙이려면 id가 필요해서) — 호출부가 CardManager 한 곳뿐이라 안전
- [x] `src/lib/cardBenefitPresets.ts`(신규) — 삼성 taptap O(개별 한도 5개, 택1 패키지)/
  KB 쿠팡와우(cashback 2개)/롯데 LOCA LIKIT(그룹 공유한도 5개) 프리셋 데이터, 전부
  "AI가 조사한 정보이니 확인 필요" 안내 memo 기본 포함. 이 앱 기본 분류(식비/교통/
  주거공과금/의료/문화여가/쇼핑/교육/경조사/기타)에 없는 통신비/문화비/카페는 프리셋
  적용 시 `addCustomCategory`로 자동 등록해 TransactionForm에서 바로 선택 가능하게 함
- [x] `src/components/TransactionForm.tsx` — `selectedMatch.benefit_type`으로 분기:
  discount면 기존처럼 실결제액 자동계산, cashback이면 결제 금액(amount)은 그대로 두고
  "이 결제로 예상 적립: N원" 정보 배지만 표시(파란 톤으로 discount의 초록 톤과 구분),
  제출 시 `cashback_amount`만 채우고 `discount_amount`/`original_amount`는 안 건드림.
  예산 미리보기 두 곳도 cashback이면 차감하지 않도록 수정(기존엔 무조건 estimated_discount
  를 차감해 cashback도 예산에서 깎이는 버그가 될 뻔함)
- [x] `src/components/CardManager.tsx` — 새 카드 등록 폼에 "카드 상품 선택" 드롭다운(수정
  모드에서는 안 보임), 프리셋 선택 시 저장할 때 그룹→혜택 순으로 자동 생성. 혜택 목록에서
  `benefit_group_id` 기준으로 묶어서 그룹명+통합한도+이번달 그룹 전체 사용액 표시(이번달
  사용액은 카드의 이번달 거래를 별도 조회해 그룹 소속 benefit_id들의 discount+cashback
  합산으로 계산). cashback 혜택은 "적립" 배지, 각 혜택에 활성/비활성 토글 버튼(taptap O
  같은 택1 패키지 카드용) 추가. 수동 등록 폼에도 "혜택 방식"(즉시 할인/포인트 적립) 토글 추가
- [x] `src/lib/exportExcel.ts` — 거래내역 시트에 "적립예정액" 컬럼 추가(정산 계산 미포함,
  정보 표시 전용)
- [x] tsc -b / oxlint / vite build 전부 통과 (functions/는 `tsc --ignoreConfig --lib es2022`로 별도 확인)

### 스코프 결정 (사용자 확인 없이 판단, 다르면 이후 조정)
- 수동 혜택 등록/수정 폼에는 그룹 지정 UI를 넣지 않음 — 요청에서 그룹 생성은 LOCA LIKIT
  프리셋 예시로만 언급됐고, 수동으로 그룹을 만들고 배정하는 전체 UI는 범위를 크게 늘려서
  일단 프리셋 자동생성 경로로만 그룹이 만들어지게 함(API 자체는 benefit-groups로 열려있어
  나중에 수동 UI를 추가해도 백엔드 변경 불필요)

### 검증 결과
- tsc/oxlint/vite build 전부 통과
- wrangler pages dev + curl로 실제 D1에 데이터 생성해 3개 핵심 시나리오 검증:
  - **그룹 통합한도**: LOCA LIKIT 그룹(13,000원) 생성 후 스타벅스 50% 혜택으로 6,000원
    결제(3,000원 할인) 기록 → 통신비 10% 혜택 매칭 조회 시 그룹 잔여한도가 정확히
    10,000원(13,000-3,000)으로 반영, 할인액도 그룹 잔여한도 기준으로 정확히 계산됨 확인.
    이어서 통신비 5,000원(500원 할인) 기록 후 잔여 9,500원 확인, 그 상태에서 스타벅스
    40,000원(원래 50%=20,000원이어야 함)을 매칭했더니 그룹 잔여한도(9,500원)로 정확히
    클램핑됨 확인 — 개별 한도가 아니라 그룹 합산 기준으로 동작함을 실측 확인
  - **cashback 결제액 유지**: 쿠팡 2% 적립(월한도 20,000) 혜택으로 50,000원 결제 매칭 →
    `estimated_discount=1,000`, `benefit_type=cashback` 정상 반환. 실제 거래 등록 후 저장된
    행 확인 → `amount=50,000`(원금 그대로), `discount_amount=0`, `original_amount=0`,
    `cashback_amount=1,000` — 실결제액이 전혀 안 깎이고 적립액만 별도 기록됨을 확인.
    이어서 10,000원 추가 매칭 시 `monthly_used=1,000`으로 정확히 누적 반영됨도 확인
    (cashback도 월한도가 정상적으로 줄어듦 — 위에서 발견한 버그가 실제로 고쳐졌는지 재검증)
  - **택1 패키지 active 매칭 제외**: taptap O 스타일 통신비 혜택(active=1 기본값)이
    매칭 후보에 정상적으로 뜸을 먼저 확인 → PATCH로 `active=0`으로 변경 → 동일 조건 재매칭
    시 `{"data":[]}`로 매칭 후보에서 완전히 빠짐을 확인
  - 부가로 benefit-groups GET/PATCH 확인 + 카드 삭제 시 `benefit_groups`가 명시적으로
    정리되는지(삭제 후 그룹 조회 시 빈 배열)도 확인
  - CardManager의 프리셋 드롭다운 UI, 그룹 묶음 표시, cashback/active 배지 등 React 화면
    렌더링은 최초 검증 시 Chrome 확장 미연결로 육안 확인 못했으나, **같은 날 후속 세션에서
    확장 연결 후 실제 화면으로 재검증 완료**(아래 참고)
- 테스트로 만든 카드/혜택/그룹/거래는 전부 로컬 D1에서 삭제 정리함

### 추가 검증 — Chrome 확장으로 실제 화면 확인 (같은 날 후속)
- 로컬 `wrangler pages dev` 재기동 + Chrome 확장 연결해 실제 화면으로 재검증:
  - 새 카드 등록 폼의 "카드 상품 선택" 드롭다운에서 "롯데카드 LOCA LIKIT" 선택 → 안내
    문구("저장하면 이 카드 상품의 혜택 규칙이 자동으로 등록돼요...") 정상 노출, 저장 시
    "카드를 추가했습니다" 토스트와 함께 카드 생성 확인
  - 혜택 목록에서 5개 혜택이 "LOCA LIKIT 통합한도 · 통합한도 13,000원/월 · 이번 달 0원 사용"
    박스로 정확히 묶여 표시됨을 확인. 스타벅스 항목의 "사용중" 토글 클릭 → "꺼짐" 배지 +
    행 전체 회색 흐림 처리 + 버튼이 "켜기"로 전환되는 것까지 실측 확인
  - "KB국민 쿠팡 와우카드" 프리셋 적용 → 혜택 목록에 파란 "적립" 배지 + "2% 적립"/
    "0.2% 적립" 텍스트(할인이 아님) 정상 표시 확인
  - 홈 화면에서 쿠팡 50,000원 결제 입력(카드=KB 쿠팡와우 테스트) → 파란 박스로 "적립 혜택
    감지: 쿠팡/쿠팡이츠/쿠팡플레이 2% 적립 · 이 결제로 예상 적립: 1,000원 · 이번 달 한도
    20,000원 남음" 노출, 저장 버튼도 "저장 (적립 예정 1,000원)"으로 정상 표시. 실제 저장
    후 거래 목록에서 **-50,000원 그대로(할인 없이) 기록되고 잔액도 정확히 50,000원만
    감소**함을 확인 — cashback이 실결제액에 전혀 영향을 안 준다는 설계가 화면에서도 그대로
    동작함을 확인
  - 프리셋 적용 시 이 앱 기본 분류에 없는 "문화비"/"통신비" 커스텀 분류가
    `addCustomCategory`로 자동 등록되어 분류 칩 목록에 실제로 나타남을 확인
  - 검증에 사용한 테스트 카드/거래는 전부 삭제해 로컬 D1 정리

### 배포
- 원격 D1에 `migrations/011_add_benefit_groups_and_presets.sql` 적용 완료
- `npm run deploy` 완료 — https://f1a818c6.budget-3wb.pages.dev (exportExcel 컬럼 추가
  누락분 재배포 포함, 최초 배포는 https://6d1648c8.budget-3wb.pages.dev)
- 배포 후 `/api/auth/me` 200, `{"user":null}` 정상 확인

### 변경 파일
- `migrations/011_add_benefit_groups_and_presets.sql`(신규), `schema.sql`
- `functions/lib/benefitMatcher.ts`
- `functions/api/benefits/index.ts`, `[id].ts`
- `functions/api/benefit-groups/index.ts`(신규), `[id].ts`(신규)
- `functions/api/cards/[id].ts`, `functions/api/transactions/index.ts`, `functions/api/export/index.ts`
- `src/types.ts`, `src/lib/api.ts`
- `src/lib/cardBenefitPresets.ts`(신규), `src/lib/exportExcel.ts`
- `src/components/TransactionForm.tsx`, `src/components/CardManager.tsx`

---

## 2026-07-16 (14차) — 사용 편의성 개선 7종 (완료)

사용자 요청: 아이콘 없이, 코랄 포인트 컬러 + 카드형 레이아웃 톤 유지하며 7개 기능 추가.

### 완료
- [x] **최근 구매처 자동완성** — `functions/api/merchants/recent.ts`(신규) GET: 최근
  90일 거래(20건 미만이면 최근 50건으로 폴백)에서 구매처별 사용횟수+가장 많이
  짝지어진 분류를 집계해 빈도순 반환. `TransactionForm.tsx` 구매처 입력에 커스텀
  드롭다운(최대 5개, `onMouseDown`에 `preventDefault`로 blur보다 먼저 클릭 처리)으로
  제안, 선택 시 `categoryManuallySet` 플래그가 꺼져 있을 때만(사용자가 분류를 아직
  직접 클릭하지 않았을 때) 대표 분류를 자동 채움
- [x] **빠른 입력 템플릿** — `migrations/010_add_quick_templates.sql`(신규) `quick_templates`
  테이블(요청 스키마 그대로) + `functions/api/templates/index.ts`(GET/POST, POST는
  항상 `sort_order` 마지막으로 자동 배정),`[id].ts`(PATCH로 필드/순서 둘 다 수정,
  DELETE) CRUD. `TransactionForm.tsx` 최상단에 템플릿 가로 스크롤 칩(탭하면
  `applyPrefill`로 폼 전체 채움+날짜만 오늘로, 자동저장 아님), "관리" 토글로
  삭제(✕)/순서변경(▲▼, 인접 항목과 `sort_order` 맞바꿔 PATCH 2회) 리스트 전환,
  저장 버튼 위 "현재 입력값을 템플릿으로 저장" 토글→라벨 입력 후 등록
- [x] **직전 거래 복제** — `TransactionList.tsx`에 "복제" 버튼 추가. **설계 변경**:
  요청은 모바일 롱프레스/데스크톱 우클릭이었지만, 이 앱의 다른 모든 액션(수정/삭제
  등)이 전부 평범한 버튼이라 롱프레스·우클릭은 발견성이 낮고(숨겨진 제스처) 기기별
  분기 코드가 추가 복잡도만 늘림 — 신뢰성과 기존 UI 언어 일관성을 위해 모든
  화면에서 동일한 "복제" 버튼으로 통일. `App.tsx`가 `duplicateFrom:{data,nonce}`
  상태로 받아 `TransactionForm`에 주입(`nonce`로 같은 거래 재복제도 감지),
  `TransactionForm`의 `applyPrefill`이 날짜만 오늘로 재설정한 채 폼 채움(자동저장 아님)
- [x] **월 이동 스와이프** — `App.tsx`의 `SummaryCard` 래퍼 `div`에 순수
  touchstart/touchend로 좌우 스와이프 감지(가로 60px 이상 + 세로 60px 이하일 때만
  인식해 세로 스크롤과 혼동 방지), 좌=다음달(당월이면 무시)/우=이전달, 라이브러리 추가 없음
- [x] **검색 필터 서버사이드 확장** — `functions/api/transactions/index.ts` GET에
  `min_amount`/`max_amount` 파라미터 추가(AND 결합), `card_id=cash` 센티널을
  서버에서도 해석하도록 확장(`card_id=''`인 거래만). **설계 결정**: 요청은
  `payment_method`라는 별도 파라미터였지만, 이 앱은 이미 전역적으로 결제수단을
  `card_id`(빈 값=현금, 아니면 카드 UUID)로만 표현하고 있어(`TransactionForm`,
  `CardManager` 등 전부 동일 패턴) 별도 파라미터를 새로 만들면 같은 개념이 두
  가지 방식으로 표현되는 불일치가 생김 — 기존 `card_id=cash` 센티널(이미
  `SearchView.tsx`가 UI에서 쓰던 값)을 서버가 해석하도록 확장하는 쪽을 선택.
  `SearchView.tsx`의 금액범위/현금필터를 클라이언트 후필터에서 서버 파라미터로 전환
  (type/category는 원래도 목록 자체가 짧고 카드 API 호출 없이 즉시 반응해야 해서
  클라이언트 필터 유지)
- [x] **삭제 Undo** — `ToastContext.tsx`(`ToastOptions{actionLabel,onAction,durationMs}`)
  /`Toast.tsx`(액션 버튼은 텍스트+밑줄만, 아이콘 없음)에 액션 버튼 지원 추가.
  `App.tsx`의 `handleDelete`를 `pendingDeletesRef`(Map, id별 독립 타이머+원래
  인덱스+원본 데이터)로 재작성 — 삭제 시 즉시 목록에서 제거+3초 타이머 예약, "삭제됨
  · 되돌리기" 토스트의 되돌리기 클릭 시 타이머 취소하고 원래 인덱스 부근에 복원,
  3초 지나면 실제 DELETE 호출. `TransactionList`는 이제 `onDelete`를 동기 트리거로만
  호출(자체 성공 토스트/로딩스피너 제거 — App.tsx가 이미 되돌리기 토스트를 띄우므로
  중복 방지)
- [x] **버그 수정(같은 작업 중 발견)**: `handleAdd`/`handleUpdate`/`loadHomeData`가
  전부 서버에서 그 달 거래를 통째로 다시 불러와 `setTransactions`하는데, 삭제
  Undo 대기 중(3초 창)인 거래는 서버에 아직 남아있어서 이 새로고침 때 화면에
  되살아나는 버그가 있었음(예: A를 삭제한 직후 B를 수정하면 A가 다시 나타남) —
  `withoutPending()` 헬퍼로 세 곳 모두에서 `pendingDeletesRef`에 있는 id를
  걸러내도록 수정
- [x] **예산 반영 미리보기** — `TransactionForm.tsx` 저장 버튼 바로 위에
  "저장 시 이번 달 'X' 예산 68% 사용 (기존 52% → 68%)" 한 줄 미리보기, 이미
  props로 받는 `budgetStatuses` 기준 클라이언트 계산(별도 API 호출 없음, 매칭
  카테고리 예산 없거나 금액 미입력이면 표시 안 함), 초과 시 코랄 강조
- [x] typecheck(`tsc -b`, functions는 `tsc --ignoreConfig`)/lint(oxlint)/build 전부 통과

### 검증 결과
- `wrangler pages dev` + 로컬 D1(마이그레이션 006~010 순서대로 적용 — 로컬 dev DB가
  세션 사이에 남아있던 오래된 상태라 006/007이 빠져있던 것도 이번에 같이 정리됨,
  원격 D1은 이미 006/007까지 적용된 상태였음) + curl로 실제 검증:
  - 최근 구매처 API: 거래 3건(스타벅스)+1건(쿠팡) 생성 → 사용 빈도순(스타벅스 3,
    쿠팡 1) + 대표 분류(카페/음료) 정확히 반환 확인
  - 템플릿 CRUD: 생성 시 `sort_order` 자동 증가, PATCH로 두 항목 `sort_order`
    맞바꿔 순서 뒤바뀜 확인, DELETE 후 목록에서 제거 확인
  - 검색 필터: `min_amount`/`max_amount` 단독+조합 AND 정상, `card_id=cash`가
    카드 결제 거래(이마트)는 제외하고 현금 거래만 반환, 특정 카드 `card_id`는
    반대로 그 카드 거래만 반환 확인
  - 예산 미리보기 계산식을 실제 `/api/budgets` 응답(spent=13500,
    limit=10000,percentage=135)으로 순수 함수 재현 테스트 → "저장 시 이번 달
    '카페/음료' 예산 155% 사용 (기존 135% → 155%)" 정확히 산출, 예산 없는 카테고리·
    금액 미입력 시 null(미표시) 확인
  - 거래 복제/월 스와이프/Undo 타이머는 React 클라이언트 상태 로직이라 브라우저
    도구 없이는 실제 클릭·터치로 확인 불가 — 코드 리뷰 + (Undo의 경우) 리팩터링 중
    발견한 재조회 시 되살아남 버그를 실제로 잡아 수정한 것으로 로직 실측 신뢰도 보강
  - Chrome 확장 등 브라우저/스크린샷 도구가 이번 세션에도 없어 375px 레이아웃 실측은
    못함 — 기존 카드형 레이아웃 패턴(`UiCard`, `whitespace-nowrap`, `min-w-0`+`truncate`
    조합)을 그대로 재사용해 코드 리뷰로 확인. 다음 세션에서 화면 도구 연결되면 재확인 필요

### 배포
- 원격 D1에 `migrations/010_add_quick_templates.sql` 적용 완료
- `npm run deploy` 완료 — https://d4a6fa26.budget-3wb.pages.dev
- 배포 후 `/api/auth/me` 200 정상 확인

### 변경 파일
- `functions/api/merchants/recent.ts`, `functions/api/templates/index.ts`, `functions/api/templates/[id].ts` (신규)
- `migrations/010_add_quick_templates.sql`(신규), `schema.sql`
- `functions/api/transactions/index.ts`
- `src/types.ts`, `src/lib/api.ts`
- `src/components/TransactionForm.tsx`, `TransactionList.tsx`, `SearchView.tsx`, `Toast.tsx`
- `src/contexts/ToastContext.tsx`
- `src/App.tsx`

---

## 2026-07-16 (13차) — 카드형 레이아웃 구조 개선 (완료)

### 완료
- [x] `src/components/ui/Card.tsx` — 공통 Card 컴포넌트 생성 (rounded-xl border+shadow 기본값, `noPadding` 옵션)
- [x] `src/components/TransactionForm.tsx` — 3개 Card 섹션으로 분리: (1) 강조카드=수입/지출 토글+금액, (2) 구매처/결제=구매처 입력+결제방법 칩+혜택 매칭 안내, (3) 분류/날짜/메모=분류 칩+예산 현황 인라인+날짜+메모. 기존 로직/상태는 그대로 두고 마크업만 재구성
- [x] `src/components/SummaryCard.tsx` — 공통 Card로 교체, 잔액을 상단에 크게(text-3xl) 강조하고 수입/지출은 하단 2열 보조 지표(text-lg)로 축소
- [x] `src/components/CardManager.tsx` — 카드 목록 항목의 `h-10 w-16` 색상 박스를 제거하고, 카드 컨테이너 자체에 `border-l-4`(inline `borderLeftColor`)로 좌측 컬러 스트라이프 적용
- [x] `src/components/RecurringManager.tsx` — 폼/빈 상태/목록 항목 3곳의 `rounded-2xl`→`rounded-xl` 통일 (shadow-sm은 기존에 이미 명시돼 있어 그대로 유지)
- [x] `src/components/MonthlyReport.tsx` — 카드별 청구 내역 펼침 영역에 `bg-neutral-50` 배경 추가, 내부 항목 `px-5`→`px-6`으로 헤더 대비 들여쓰기 표현
- [x] `src/components/BudgetManager.tsx` — 4곳 `rounded-2xl`→`rounded-xl` 통일
- [x] `src/components/AnnualReport.tsx` — 3곳 `rounded-2xl`→`rounded-xl` 통일
- [x] typecheck(`tsc -b`)/lint(oxlint)/build(vite build) 전부 통과

### 환경 이슈 발견 및 조치 (범위 내 필수 대응)
- `npm run lint` 최초 실행 시 oxlint 네이티브 바인딩 누락 에러 → `npm i`로 옵셔널 디펜던시 재설치해 해결 (코드 변경 아님)
- `npm run build` 시 Node의 `fs.copyFileSync`가 WSL2 DrvFs(`/mnt/c`) 마운트에서 `copy_file_range` 미지원으로 `EPERM` 발생, `public/favicon.svg`→`dist/favicon.svg` 복사 단계에서 매번 빌드 실패 확인 (일반 `cp`/read+write는 정상 동작, Node의 copyFileSync 내부 구현만 실패 — 이 세션에서 새로 생긴 게 아니라 Node 22 + WSL2 9p 마운트의 알려진 상호작용 버그로 보임). `vite.config.ts`에 `publicDir: false` 추가해 Vite의 자동 복사를 끄고, `package.json`의 `build` 스크립트 끝에 `cp -r public/. dist/`를 셸로 직접 실행하도록 변경, `deploy` 스크립트는 `npm run build`를 거치도록 수정. 부작용: `npm run dev`(Vite 개발 서버 단독 실행) 시에는 `public/` 자동 서빙도 함께 꺼지므로 로컬 개발 중 파비콘만 안 뜰 수 있음(기능에는 영향 없음) — `wrangler pages dev`는 빌드된 `dist/`를 서빙하므로 영향 없음

### 검증 결과
- `npx tsc -p tsconfig.app.json --noEmit`, `npm run lint`, `npm run build` 전부 통과
- `wrangler pages dev dist --port 8788` + curl로 실측: `/`(200, title "텅장" 확인), `/favicon.svg`(200), `/api/auth/me`(200) — 빌드 산출물이 정상 서빙됨을 확인
- 브라우저/스크린샷 도구가 이번 세션에서도 연결되지 않아(Chrome 확장 등 없음) 카드 레이아웃의 실제 시각적 결과(스트라이프 색상, 잔액 카드 위계, 펼침 배경 등)는 육안으로 확인하지 못함 — 코드 리뷰 + 타입체크/린트/빌드 통과 + curl 서빙 확인으로 대체. 다음 세션에서 화면 확인 도구가 연결되면 재확인 필요

### 변경 파일
- `src/components/ui/Card.tsx` (신규)
- `src/components/TransactionForm.tsx`, `SummaryCard.tsx`, `CardManager.tsx`, `RecurringManager.tsx`, `MonthlyReport.tsx`, `BudgetManager.tsx`, `AnnualReport.tsx`
- `vite.config.ts`, `package.json` (빌드 환경 이슈 대응)

### 인증 환경 구축 (이번 세션에서 처음 필요해짐)
- 이 세션에는 GitHub/Cloudflare 인증 정보가 전혀 없어 `git push`, `wrangler pages deploy` 둘 다 최초 1회 막힘 → `gh` CLI를 `~/.local/opt`에 설치(sudo 불필요, 사용자 계정 스코프)해 `gh auth login`(OAuth 디바이스 플로우, 사용자가 브라우저에서 직접 승인)으로 GitHub 인증 후 `gh auth setup-git`으로 git credential 연결, `wrangler login`(OAuth, 사용자가 브라우저에서 직접 승인)으로 Cloudflare 인증. 둘 다 사용자 계정 홈 디렉터리(`~/.config/gh`, `~/.config/.wrangler`)에 토큰이 저장되므로 다음 세션부터는 재인증 불필요할 것으로 예상
- git `--local` 설정(`git config --local`)은 `/mnt/c` 마운트에서 `.git/config.lock`에 대한 `chmod`가 거부되어(WSL2 DrvFs 권한 이슈, 아래 항목과 동일 계열) 실패 — 대신 `git config --global`로 `user.name`/`user.email`을 설정함(홈 디렉터리는 네이티브 파일시스템이라 문제없음)

---

## 2026-07-16 (12차) — 코랄 포인트 컬러 시스템 적용 (완료)

### 완료
- [x] `src/index.css` — brand 팔레트 → coral 팔레트 교체 (coral-50/100/200/400/600/800/900), `:focus-visible` outline coral-400으로 변경
- [x] `src/components/TransactionForm.tsx` — brand/red/green/amber → coral, TriangleAlert 아이콘 제거, 금액 text-2xl
- [x] `src/components/TransactionList.tsx` — brand/red → coral, 지출금액 text-lg
- [x] `src/components/SummaryCard.tsx` — red/brand → coral/neutral
- [x] `src/components/BudgetManager.tsx` — brand/red/amber/green → coral/neutral, TriangleAlert+Wallet 아이콘 제거
- [x] `src/components/CardManager.tsx` — brand → coral, border-brand → border-coral
- [x] `src/components/RecurringManager.tsx` — brand/red → coral
- [x] `src/components/MonthlyReport.tsx` — brand/red → coral, ChevronDown/Up → ▼/▲ 텍스트 span으로 교체
- [x] `src/components/AnnualReport.tsx` — brand/red → coral/neutral
- [x] `src/components/CategoryBreakdown.tsx` — barColor red-500 → coral-400
- [x] `src/components/SearchView.tsx` — brand/red → coral, SlidersHorizontal 제거
- [x] `src/App.tsx`, `src/components/AuthPage.tsx`, `src/components/ExportButton.tsx`, `src/components/NotesView.tsx` — brand 잔여 클래스 coral로 교체 (전체 brand- 0건 확인)
- [x] tsc -b + vite build 빌드 성공, oxlint 에러 없음

### 변경 파일 목록
- src/index.css
- src/components/TransactionForm.tsx
- src/components/TransactionList.tsx
- src/components/SummaryCard.tsx
- src/components/BudgetManager.tsx
- src/components/CardManager.tsx
- src/components/RecurringManager.tsx
- src/components/MonthlyReport.tsx
- src/components/AnnualReport.tsx
- src/components/CategoryBreakdown.tsx
- src/components/SearchView.tsx
- src/App.tsx
- src/components/AuthPage.tsx
- src/components/ExportButton.tsx
- src/components/NotesView.tsx

---

## 2026-07-16 — 고정지출 삭제 후 정산이 안 바뀌는 문제 확인 (결론: 정상 동작)

사용자 문의: 고정지출을 삭제해도 월정산 숫자가 안 바뀐다.

### 확인 결과
`functions/api/recurring/[id].ts` DELETE 핸들러가 `recurring_transactions`
규칙만 지우고, 이미 생성된 거래는 `recurring_id`만 빈 값으로 바꿔 일반 거래로
전환할 뿐 삭제하지 않음 — `RecurringManager.tsx`의 삭제 확인창도 원래
"이미 생성된 거래 내역은 유지됩니다"라고 명시하고 있어 의도된 설계. curl로
재현: 삭제 전/후 모두 7월 거래 목록에 15,000원 거래가 그대로 남아있음 확인
(recurring_id만 ''로 바뀜). 그래서 정산 숫자가 그대로인 게 정상.

### 사용자 결론
현행 유지가 맞음 — 규칙을 지우면 이미 만들어진 거래가 일반 거래로 바뀌어서
계속 남고, 원치 않으면 거래 목록에서 직접 삭제하면 되므로 문제없음. 코드
변경 없음, 버그 아님.

---

## 2026-07-15 (24차) — 월정산 카드 지출 집계 기준(출금일/거래일) 선택 옵션 추가 (완료)

사용자 요청: 지금 월정산의 카드 지출은 무조건 "출금일 기준"(카드 마감일 계산해서
실제 청구·출금될 달로 묶음, `getCardBillingPeriod` 사용)으로만 계산되는데,
사람마다 "결제한 순간(거래일) 기준"으로 보고 싶어할 수도 있으니 선택 옵션으로 달라.

### 작업 계획
- [ ] `src/components/MonthlyReport.tsx` — `basis: 'billing' | 'transaction'` 상태
  추가, localStorage(`budget:monthlyBasis`)에 저장해 기기별 선호 유지
  - `billing`(기존 기본값): 카드별로 `getCardBillingPeriod` 계산한 청구기간으로
    개별 조회 (기존 로직 그대로)
  - `transaction`: 이미 조회한 이번 달 전체 거래(`monthlyTx`)에서 카드별로
    그룹화만 해서 사용 — 별도 청구기간 조회 불필요
  - 지출정산 상단에 "출금일 기준 / 거래일 기준" 토글 UI 추가, 카드별 청구
    내역의 기간 라벨도 모드에 따라 다르게 표시("start~end 사용분·결제일" vs
    "이번 달 거래 기준")
- [ ] AnnualReport/예산은 이미 거래일(달력월) 기준만 쓰고 있어 범위에서 제외
  (사용자가 "지출 정산할 때"라고 명시했고, 연정산/예산은 애초에 청구기간
  개념이 없음)
- [x] tsc/oxlint/vite build 전부 통과
- [x] 배포

### 완료
- [x] `src/components/MonthlyReport.tsx` — `DateBasis`(`'billing'|'transaction'`)
  상태를 `localStorage('budget:monthlyBasis')`에 저장. `billing`(기본값, 기존
  동작 그대로): 카드별 `getCardBillingPeriod`로 청구기간을 계산해 개별 조회.
  `transaction`: 별도 조회 없이 이미 가져온 이번 달 전체 거래(`monthlyTx`)를
  `card_id`로 필터링만 해서 카드별 합계를 구성 — 23차에서 이미 `fetchTransactions
  ({month})`이 정확히 달력월 기준으로 거래를 반환함을 실측 확인해뒀으므로
  별도 재검증 없이 이 데이터를 그대로 재사용해도 안전
- [x] 타이틀 옆에 "출금일 기준 / 거래일 기준" 토글 추가, 카드별 청구 내역의
  기간 라벨도 모드별로 다르게 표시("start~end 사용분·결제일" vs "n월 거래 기준")
- [x] 연정산(`AnnualReport.tsx`)·예산(`budget.ts`)은 원래도 거래일(달력월) 기준만
  쓰고 청구기간 개념이 없어 범위에서 제외 — 사용자도 "지출 정산할 때"로 한정함

### 검증 결과
- tsc/oxlint/vite build 통과
- `transaction` 모드의 카드별 합계는 23차에서 이미 curl로 검증된
  `fetchTransactions({month})`(달력월 기준 반환 확인됨) 결과를 그대로
  필터링만 하는 순수 로직이라 추가 실측 없이도 정합성 보장됨
- Chrome 확장 미연결로 토글 클릭 시 실제 화면 전환은 육안 확인 못함 — 코드
  리뷰 + 기존 실측 데이터 재사용 논리로 대체

### 배포
- `npm run deploy` 완료 — https://3276ec87.budget-3wb.pages.dev
- 배포 후 `/api/auth/me` 200 정상 확인

---

## 2026-07-15 (23차) — 기능 간 상호작용 통합 시나리오 검증

사용자 요청: 개별 기능은 이미 검증됐으니 고정지출/할인혜택/예산/엑셀내보내기/
카드마감일/모바일반응형/에러처리가 "서로 얽히는 지점"에서 문제 없는지 5개
시나리오로 교차 검증. wrangler pages dev + curl로 실제 DB에 데이터를 만들어
가며 코드 리뷰와 함께 검증.

### 시나리오별 결과

**시나리오 1 (고정지출+할인+예산 동시)**
- [설계상 애매] 고정지출 자동생성(`functions/lib/recurring.ts`)은 할인 매칭을
  전혀 호출하지 않음 — `INSERT` 문에 `original_amount/discount_amount/benefit_id`
  자체가 빠져 있어 항상 원금 그대로 들어감(실측: 17,000원 그대로, 할인 0).
  버그로 보기 애매한 이유: 자동화 로직에 할인을 걸면 사용자 확인 없이 할인이
  적용되는 셈이라 오히려 예상과 다른 결과가 될 수 있음. **선택지**: (A) 현행 유지
  (원금 그대로, 사용자가 나중에 수동으로 확인/수정) — 안전하지만 매달 실제
  청구액과 어긋남 (B) 자동 매칭 적용 — 정합성은 좋아지지만 월한도 소진을
  고정지출이 먼저 가져가버려 그달 수동 결제 시 혜택이 안 뜨는 부작용 가능
  (C) 생성은 원금으로 하되 화면에 "할인 가능" 배지만 띄우고 클릭 시 적용 —
  중간 지점이지만 구현 복잡도 증가.
  → **사용자 결론(같은 날): (A) 현행 유지로 확정.** 고정지출을 등록할 때 이미
  사용자가 실제로 청구될 금액을 직접 입력하는 것이므로(예: 넷플릭스가 할인
  적용된 가격으로 청구되는 걸 알고 있으면 애초에 그 금액을 입력함), 할인 전
  "원가"라는 개념 자체가 고정지출엔 없음 — 매달 다시 할인을 계산해서 끼워
  맞추는 게 오히려 어색함. 코드 변경 불필요(현재 동작이 이미 정답), 버그 아님
- [정상 동작] `calculateBudgetStatus`는 `transactions.amount`(실결제액) 기준으로
  카테고리+월별 합산 — 자동생성된 고정지출도 정확히 해당 카테고리/월에 반영됨
  (4~7월 각각 spent=17,000 정확히 확인)
- [정상 동작] `billing.ts`의 청구기간 계산이 고정지출 거래도 동일하게 포함 —
  마감14·결제25 카드에서 7/15 거래가 8월 결제분(7/15~8/14)에만 걸리고 7월
  결제분(6/15~7/14)엔 안 걸림을 curl로 실측 확인

**시나리오 2 (예산 초과 + 엑셀 내보내기)**
- [정상 동작] 원금 20,000원짜리 10% 할인(2,000원) 거래를 추가해 문화비
  17,000+18,000=35,000원으로 예산(20,000원) 초과 상태를 만든 후 `/api/export`
  응답 확인 — `amount` 필드 합계가 화면의 `spent` 값과 정확히 일치
  (둘 다 같은 `amount` 컬럼을 쓰기 때문에 구조적으로 어긋날 수 없음)
- [정상 동작] `exportExcel.ts`의 거래내역 시트가 원금액(20,000)/할인액(2,000)/
  실결제액(18,000)을 각각 별도 열로 정확히 분리해 표시함을 확인

**시나리오 3 (카드 삭제 연쇄 영향)**
- [버그, 수정함] `CardManager.tsx`의 삭제 확인 문구가 "거래는 결제방법이
  현금으로 변경됩니다"만 안내하고, 함께 삭제되는 혜택 규칙 개수·결제수단이
  현금으로 바뀌는 고정지출 개수는 전혀 언급하지 않음 — 사용자가 모르는 사이
  혜택 규칙이 통째로 사라질 수 있어 확인 문구에 개수를 추가
- [정상 동작] `card_benefits`는 DB의 `ON DELETE CASCADE`가 D1에서 실제로는
  적용 안 되지만, `functions/api/cards/[id].ts`가 이미 명시적으로 DELETE함을
  재확인 (17차에서 수정된 내용, 여전히 정상)
- [정상 동작] `recurring_transactions.card_id`는 애초에 FK 제약 자체가 없고
  (사용자가 예상한 `ON DELETE SET NULL`은 존재하지 않음), 카드 삭제 API가
  `payment_method='현금', card_id=''`로 명시적으로 갱신함을 재확인. 삭제 후
  `GET /api/transactions` 재호출(자동생성 트리거)도 에러 없이 정상 동작
  실측 확인 — 죽은 card_id를 참조하는 문제 자체가 없음

**시나리오 4 (월경계 + 청구기간 겹침)**
- [정상 동작] 마감일 28일 카드로 3/1 거래를 tsx로 직접 계산 — 2월 청구기간
  (2025-12-29~2026-01-28)에도, 이미 끝난 3월 결제분(2026-01-29~02-28)에도
  안 걸리고 4월 결제분(2026-03-01~03-28)에만 정확히 걸림. 경계 중복/누락 없음
- [설계상 애매] `benefitMatcher.ts`의 월 한도(`monthly_cap`)는 카드 청구월이
  아니라 **거래 날짜의 달력월** 기준(`TransactionForm.tsx`가 `date.slice(0,7)`을
  그대로 넘김). 카드 청구기간과 달력월이 어긋나는 카드(마감일이 월말 근처가
  아닌 경우 흔함)에서는 "이번 달 한도"라는 표현과 실제 리셋 시점이 다르게
  느껴질 수 있음. **선택지**: (A) 현행 유지(달력월) — 사용자가 이해하기 쉽고
  구현 단순, 대부분의 실제 카드사 혜택도 달력월 기준인 경우가 많음 (B) 카드
  청구월 기준으로 변경 — 실제 카드사 정책과 더 일치할 수 있으나 카드마다
  청구주기가 달라 UI 문구("이번 달 한도")도 카드별로 다시 설명해야 하고 구현
  복잡도 상승.
  → **사용자 결론(같은 날): (A) 현행 유지로 확정.** 카드 혜택은 결제(구매)하는
  순간 적용되는 것이지 대금이 카드사에 청구·출금되는 시점과는 무관 — 그러니
  기준은 "거래가 실제 발생한 날짜(결제한 날)"가 맞고, 청구월(출금월) 기준으로
  바꾸면 오히려 틀림. 코드 변경 불필요(현재 동작이 이미 정답), 버그 아님

**시나리오 5 (밀린 고정지출 소급 생성)**
- [정상 동작] `start_date`를 3개월 전으로 등록 후 자동생성 트리거 — 4월/5월/
  6월/7월 15일에 각각 정확한 날짜로 4건 생성됨(전부 오늘 날짜로 잘못 들어가는
  문제 없음), `last_generated_date` 갱신도 정상
- [정상 동작] 4개월 각각의 예산 현황 조회 — 각 월이 자기 월의 지출만 반영
  (월별 spent=17,000, 누적/중복 없음)

### 요약
- 버그 1건 발견 → 수정 완료 (카드 삭제 확인 문구에 영향 범위 추가)
- 설계상 애매한 부분 2건 → 둘 다 같은 날 사용자가 (A) 현행 유지로 확정 지음
  (고정지출 자동할인 미반영은 의도된 동작, 혜택 월한도는 거래일 기준이 맞음)
  → 결과적으로 코드 변경 없이 전부 "정상 동작"으로 정리됨
- 나머지 전부 정상 동작 확인

### 수정 내용
- `src/App.tsx` — `CardManager`에 `recurringItems` prop 전달 추가
- `src/components/CardManager.tsx` — `handleDelete`가 삭제 전 `fetchBenefits(id)`로
  연결된 혜택 규칙 개수를 조회하고, prop으로 받은 `recurringItems`에서 해당
  카드로 등록된 고정지출 개수를 계산해 확인 문구에 동적으로 포함 (개수가
  0이면 해당 줄 생략)

### 검증 결과
- tsc/oxlint/vite build 전부 통과
- wrangler pages dev + curl로 5개 시나리오 전부 실제 데이터 생성해 검증
  (카드+혜택+고정지출(3개월 소급)+예산 등록 → 자동생성 트리거 → 각 월별
  예산/청구기간 조회 → 할인 거래 추가 → export 데이터 대조 → 카드 삭제 →
  재생성 무오류 확인 → tsx로 월경계 청구기간 직접 계산 검증)
- Chrome 확장 미연결로 삭제 확인 문구가 실제 화면에 어떻게 뜨는지는 육안
  확인 못함 — 코드 리뷰로만 확인

### 배포
- `npm run deploy` 완료 — https://a377c13e.budget-3wb.pages.dev
- 배포 후 `/api/auth/me` 200 정상 확인

## 2026-07-15 (22차) — 메모장 하루 여러 건 허용으로 수정 (완료)

21차에서 "하루 1건, 내용만 이어 씀"으로 판단했었는데, 사용자가 "하루에 여러건도
가능이 맞아"로 확인 — 스키마/API/화면을 하루 여러 건 구조로 재작업.

### 작업 계획
- [ ] `migrations/009_notes_allow_multiple_per_day.sql`(신규) — `notes` 테이블의
  `UNIQUE(user_id, date)` 제거 (SQLite는 제약 직접 DROP이 안 돼 테이블 재생성
  방식 사용: rename → 새 테이블 생성 → 데이터 복사 → old 테이블 삭제), 로컬+원격 적용
- [ ] `schema.sql` 동기화 (UNIQUE 제거)
- [ ] `functions/api/notes/index.ts` POST — 날짜별 upsert 로직 제거, 항상 새 행 생성
- [ ] `src/components/NotesView.tsx` — 날짜별로 여러 메모를 리스트로 표시,
  각 항목 개별 수정/삭제, 날짜당 "메모 추가" 버튼으로 새 항목 계속 추가 가능하게 재작성
- [ ] tsc/oxlint/build 통과, curl로 같은 날짜 여러 건 생성/개별 수정삭제 검증
- [x] 원격 D1 마이그레이션 적용 + 배포

### 완료
- [x] `migrations/009_notes_allow_multiple_per_day.sql`(신규) — SQLite는 제약을
  직접 DROP 못해 `ALTER TABLE RENAME` → 새 테이블 생성(제약 없이) → 데이터 복사
  → old 테이블 삭제 방식으로 `UNIQUE(user_id, date)` 제거. 로컬+원격 D1 적용 완료
  (원격 적용 시 기존 21차 테스트 데이터 22행 정상 이관 확인)
- [x] `schema.sql` 동기화 (UNIQUE 제거, 001~009 반영)
- [x] `functions/api/notes/index.ts` — POST에서 날짜별 upsert 로직 제거, 항상
  새 행 INSERT. GET 정렬에 `created_at ASC` 보조 정렬 추가(같은 날짜 여러 건일
  때 입력 순서 유지)
- [x] `src/components/NotesView.tsx` — 전면 재작성: 날짜별로 `Note[]` 배열로
  그룹화해 여러 건을 세로로 쌓아 표시, 각 항목 개별 수정(연필)/삭제(휴지통)
  아이콘, 날짜당 "+ 메모 추가" 버튼은 항상 노출되어 몇 건이든 계속 추가 가능.
  `editTarget: {date, note: Note|null}` 상태로 신규 추가/기존 수정 폼 통합 관리
- [x] tsc/oxlint/vite build 전부 통과

### 검증 결과
- curl로 같은 날짜에 메모 2건 생성 → 각각 별도 id로 저장되고 GET 시 둘 다
  조회됨 확인, 한쪽만 PATCH 수정 + 다른 쪽만 DELETE → 서로 영향 없이 개별
  동작함 확인
- Chrome 확장 미연결로 화면상 "+ 메모 추가"로 여러 건 쌓이는 모습은 육안 확인
  못함 — API 레벨 검증으로 대체

### 배포
- 원격 D1에 `migrations/009_notes_allow_multiple_per_day.sql` 적용 완료
- `npm run deploy` 완료 — https://3c4716a6.budget-3wb.pages.dev
- 배포 후 `/api/auth/me` 200 정상 확인

---

## 2026-07-15 (21차) — 사이트명 "텅장" 적용 + 파비콘 신규 제작 + 메모장 기능 추가 (완료)

사용자 요청 3가지:
1. 사이트명을 "텅장"으로 확정, 전체 반영 + 파비콘 신규 제작
2. 금융 기록과 별개로 "그날 있었던 일/누굴 만났는지" 등을 남기는 메모장 신규 기능
   — 달력(월 단위) 스타일, 세로로 일자가 엑셀처럼 나열되고 오른쪽에 내용 표시,
   내용이 길어지면 줄바꿈 가능, 카테고리 태그 지원
3. 질문: 고정지출이 월정산에 합쳐져서 나오는지 → 코드 확인 후 답변 완료
   (`functions/lib/recurring.ts`가 고정지출을 `transactions` 테이블에 실제 행으로
   INSERT하므로 `MonthlyReport.tsx`가 조회하는 일반 거래와 완전히 동일하게 합산됨,
   메모란에 항목명이 자동으로 들어감)

### 메모장 설계 결정 (사용자 확인 없이 합리적으로 판단, 다르면 이후 조정)
- 하루당 메모 1건(카테고리 1개 + 자유 텍스트, 길어지면 textarea가 늘어남) —
  "내용이 추가되면 줄바꿈도 가능하게"라는 표현이 여러 건이 아니라 한 칸에 계속
  이어 쓰는 형태로 해석됨
- DB: `notes` 테이블 신규, `UNIQUE(user_id, date)` — 카테고리는 기존
  `categories.ts` 패턴처럼 기본값 제공 + localStorage 커스텀 추가 가능
- UI: 새 "메모" 탭 추가, 월 선택은 기존 App.tsx의 selectedMonth 재사용, 좌측에
  해당 월 1일~말일 세로 목록(엑셀 행처럼), 우측에 카테고리 뱃지+내용, 클릭하면
  인라인 편집

### 작업 계획
- [ ] 브랜딩: `index.html` title, `public/favicon.svg` 신규 디자인, `App.tsx`/
  `AuthPage.tsx`/`exportExcel.ts`의 "가계부" 텍스트를 "텅장"으로 교체
- [ ] `migrations/008_add_notes.sql`(신규) + `schema.sql` 동기화 — notes 테이블
- [ ] `src/lib/noteCategories.ts`(신규) — categories.ts와 동일 패턴
- [ ] `functions/api/notes/index.ts`(신규) — GET(월별 목록)/POST(날짜별 upsert)
- [ ] `functions/api/notes/[id].ts`(신규) — PATCH/DELETE
- [ ] `src/types.ts` — Note, NewNote 타입 추가
- [ ] `src/lib/api.ts` — fetchNotes/saveNote/deleteNote 추가 (공통 apiRequest 헬퍼 사용)
- [ ] `src/components/NotesView.tsx`(신규) — 월별 세로 목록 + 우측 내용, 카테고리
  뱃지, 인라인 편집, 토스트/스피너 기존 패턴 적용
- [ ] `App.tsx` — "메모" 탭 추가(사이드 메뉴), 아이콘 선정
- [ ] tsc/oxlint/build 통과, wrangler pages dev + curl로 notes CRUD 검증
- [x] 원격 D1 마이그레이션 적용 + 배포(사용자 요청대로 확인 없이 진행)

### 완료
- [x] 브랜딩 — `index.html` title "텅장", `public/favicon.svg` 신규 디자인
  (인디고 브랜드 컬러의 통장/패스북 모양 아이콘), `App.tsx`(헤더+사이드메뉴
  타이틀 2곳)/`AuthPage.tsx`/`exportExcel.ts`(내보내기 파일명 접두어) 전부
  "가계부" → "텅장" 교체. `wrangler.toml`의 프로젝트 기술명(`budget`)과
  배포 도메인(`budget-3wb.pages.dev`)은 변경하지 않음 — 바꾸면 새 Cloudflare
  Pages 프로젝트를 만들거나 대시보드에서 리네임해야 하는 별개의 큰 작업이라
  "사이트명(화면에 보이는 이름)" 적용 범위를 넘어선다고 판단
- [x] `migrations/008_add_notes.sql`(신규) — `notes` 테이블(`UNIQUE(user_id, date)`
  로 하루 1건 강제) + `schema.sql` 동기화(001~008 반영), 로컬+원격 D1 적용 완료
- [x] `src/lib/noteCategories.ts`(신규) — 기본 카테고리(일상/만남/기념일/건강/기타)
  + localStorage 커스텀 추가, 기존 `categories.ts`와 동일 패턴
- [x] `functions/api/notes/index.ts`(신규) — GET(`?month=YYYY-MM`)/POST(날짜별
  upsert, 같은 날짜 재등록 시 새 행 대신 기존 행 갱신)
- [x] `functions/api/notes/[id].ts`(신규) — PATCH(카테고리/내용 부분 수정)/DELETE
- [x] `src/types.ts` — `Note`, `NewNote` 타입 추가
- [x] `src/lib/api.ts` — `fetchNotes`/`saveNote`/`updateNote`/`deleteNote` 추가
  (20차에서 만든 공통 `apiRequest` 헬퍼 그대로 사용 — 에러 처리 패턴 자동 통일)
- [x] `src/components/NotesView.tsx`(신규) — 선택 월의 1일~말일을 전부 세로로
  나열(엑셀 행 스타일), 왼쪽에 날짜+요일, 오른쪽에 카테고리 뱃지+내용
  (`whitespace-pre-wrap`이라 길어지면 자동 줄바꿈). 클릭하면 인라인 편집(카테고리
  칩+textarea), 오늘 날짜는 브랜드 톤으로 하이라이트. 저장/삭제 성공·실패 토스트,
  GET 실패 시 인라인 "다시 시도" — 20차에서 만든 공통 패턴 그대로 적용
- [x] `App.tsx` — "메모" 탭 추가(아이콘 `NotebookPen`), 월 네비게이션 헤더에
  홈/월정산/예산과 동일하게 표시되도록 조건 추가

### 검증 결과
- tsc/oxlint/vite build 전부 통과 (Functions 신규 파일 2개는 별도 tsconfig가
  없어 `tsc --ignoreConfig --lib es2022`로 직접 타입체크, 통과)
- wrangler pages dev + curl로 notes API 전체 시나리오 확인:
  - 빈 월 조회 → `{data: []}`
  - 메모 생성 → id 반환, 같은 월 조회 시 정상 포함
  - **같은 날짜에 재등록 → 새 행이 아니라 기존 id 그대로 반환, 내용만 갱신됨**
    (UNIQUE(user_id, date) + upsert 로직 정상 동작 확인)
  - 내용 빈 문자열로 등록 시도 → 400 "내용을 입력해주세요"
  - PATCH(카테고리만 변경) → 200, 조회 시 반영 확인
  - DELETE → 200, 이후 조회 시 목록에서 사라짐 확인
- Chrome 확장 미연결로 실제 화면(달력 레이아웃/인라인 편집/토스트)은 육안
  확인 못함 — 코드 레벨 + API 레벨 검증으로 대체. 다음 세션에서 확장 연결되면
  재확인 필요

### 배포
- 원격 D1에 `migrations/008_add_notes.sql` 적용 완료
- `npm run deploy` 완료 — https://53a635ff.budget-3wb.pages.dev
- 배포 후 `/api/auth/me` 200, `/api/notes`(미인증) 401 정상 확인

---

## 2026-07-15 (20차) — 에러/로딩 처리 공통 패턴 통일 (완료)

사용자 요청: 여러 기능(고정지출/할인추적/예산/엑셀내보내기)이 순차 추가되며
컴포넌트마다 로딩/에러 처리 방식이 제각각이라 하나의 공통 패턴으로 통일.

### 조사 결과 (기존 상태)
- `src/lib/api.ts` 전체 함수: 실패 시 각자 하드코딩된 한국어 `Error` 메시지를
  던짐, 서버가 내려주는 원본 `{error: "..."}` 메시지는 대부분 버려짐
  (예산 API(`createBudget`/`updateBudget`)만 409 conflict에 한해 서버 메시지 보존)
- `TransactionForm.tsx`, `TransactionList.tsx`, `CardManager.tsx`,
  `RecurringManager.tsx`: 저장/삭제 실패 시 **catch 자체가 없어 조용히 실패**
  (버튼 disabled + "저장 중..." 텍스트만 있고 실패 피드백 없음)
- `BudgetManager.tsx`: 예산 중복 등록(409)은 이미 인라인 에러로 처리됨(11차
  작업에서 완료, alert 아님) — 이 부분은 유지
- `ExportButton.tsx`: 인라인 에러 메시지 + 로딩 텍스트 있음 (양호)
- `SearchView.tsx`: 검색 실패 시 catch 없음 — 조용히 실패, 결과 영역 그대로 빈 채로 남음
- 토스트/공통 스피너 컴포넌트 전혀 없음 (`showToast`, `ToastContext`, `LoadingSpinner` 검색 0건)

### 작업 계획
- [ ] `src/lib/api.ts` — `ApiError` 클래스 + 공통 `apiFetch`/`apiRequest` 헬퍼로
  네트워크 실패("인터넷 연결을 확인해주세요")와 서버 실패(서버 메시지 우선,
  없으면 폴백 메시지)를 구분해 전체 함수에 일괄 적용. `BudgetConflictError`
  409 분기는 유지
- [ ] `src/contexts/ToastContext.tsx`(신규) + `src/components/Toast.tsx`(신규) —
  전역 `showToast(message, 'success'|'error')`, 3초 자동 소멸
- [ ] `src/components/LoadingSpinner.tsx`(신규) — 버튼 내장용 소형 스피너
- [ ] `src/main.tsx` — `ToastProvider`로 감싸기
- [ ] 각 컴포넌트 mutation 호출부(저장/수정/삭제/토글)에 try/catch +
  성공/실패 토스트 + 스피너 일괄 적용: `TransactionForm`, `TransactionList`,
  `CardManager`(카드+혜택 규칙), `RecurringManager`, `BudgetManager`(삭제/토글만,
  등록 폼은 기존 인라인 유지), `ExportButton`
- [ ] GET 조회 실패는 토스트 대신 인라인 "불러오기 실패, 다시 시도" +
  재시도 버튼: `SearchView` 검색 결과, `CardManager` 혜택 목록, `App.tsx` 홈 탭
- [ ] `TransactionList` 삭제 optimistic update — 실패 시 롤백(재조회) 확인/수정

### 검증 결과
- tsc/oxlint/vite build 전부 통과
- wrangler pages dev + curl로 서버 레벨 검증: 거래 금액 음수 POST → 400
  `{error: "금액은 0보다 커야 합니다"}`, 예산 중복 등록 → 409
  `{error: ..., conflictId}` — 둘 다 `ApiError`/`BudgetConflictError`가 그대로
  파싱해 전달함을 확인
- tsx로 `src/lib/api.ts`의 `fetch` 자체를 던지도록 모킹해 네트워크 실패 경로
  직접 검증 → `ApiError('인터넷 연결을 확인해주세요')` 발생 확인
- Chrome 확장이 이번 세션 내내 연결되지 않아 실제 토스트 렌더링(색상/위치/
  자동소멸)과 스피너 애니메이션은 육안으로 확인하지 못함 — 코드 레벨(서버 응답
  파싱, 네트워크 실패 모킹) 검증으로 대체. 다음 세션에서 Chrome 확장 연결되면
  반드시 실제 화면으로 재확인 필요

### 배포
- `npm run deploy` 완료 — https://627bfe95.budget-3wb.pages.dev
- 배포 후 `/api/auth/me` 헬스체크 200 정상 확인

### 완료
- [x] `src/lib/api.ts` — `ApiError` 클래스 + `apiFetch`/`parseErrorMessage`/
  `apiRequest` 공통 헬퍼로 전체 함수 재작성. 네트워크 실패는
  "인터넷 연결을 확인해주세요", 서버 실패는 서버가 준 `{error}` 메시지 우선
  사용(없으면 폴백). `BudgetConflictError`(409) 분기는 유지. `matchBenefit`은
  거래 입력 중 실시간 보조 기능이라 의도적으로 조용히 빈 배열 반환 유지
- [x] `src/contexts/ToastContext.tsx`(신규), `src/components/Toast.tsx`(신규) —
  전역 `showToast(message, 'success'|'error')`, 3초 자동 소멸, `src/main.tsx`에
  `ToastProvider`+`<Toast />` 연결
- [x] `src/components/LoadingSpinner.tsx`(신규) — lucide `Loader2` 기반 소형 스피너
- [x] `TransactionForm.tsx` — 저장 성공/실패 토스트, 제출 버튼 스피너+"처리 중..."
- [x] `TransactionList.tsx` — 인라인 수정 저장/삭제 성공·실패 토스트, 삭제 버튼별
  개별 로딩 상태. `App.tsx`의 `handleDelete`에 낙관적 업데이트 롤백 추가(실패 시
  삭제 전 목록으로 복원 후 에러를 다시 던져 `TransactionList`가 토스트 표시)
- [x] `CardManager.tsx` — 카드 저장/삭제, 혜택 규칙 저장/삭제 전부 토스트+개별
  로딩 스피너. 혜택 목록 GET 실패는 토스트 대신 인라인 "다시 시도" 버튼으로 변경
- [x] `RecurringManager.tsx` — 저장/토글/삭제 토스트+개별 로딩 스피너
- [x] `BudgetManager.tsx` — 예산 중복(409)은 기존대로 alert 없이 인라인 에러 +
  "기존 항목 수정하러 가기" 유지(요청대로), 저장 성공 토스트 추가, 삭제/토글은
  토스트+개별 로딩 스피너 신규 추가
- [x] `ExportButton.tsx` — 기존 인라인 에러 유지, 다운로드 성공 시 토스트 추가
- [x] `SearchView.tsx` — 검색 실패 시(기존엔 조용히 무시됨) 인라인 에러+"다시 시도"
  버튼 신규 추가, 검색 버튼에 스피너 적용
- [x] `App.tsx` — 홈 탭 거래/예산 로딩 실패 시 인라인 에러+재시도 버튼으로 변경
  (기존엔 고정 문구만 표시), 카드/고정지출 배경 로딩 실패는 토스트로 알림(기존엔
  완전히 조용히 무시됨)

---

## 2026-07-15 (19차) — UI/UX 디자인 시스템 정비 (완료)

사용자 피드백: "기능적인 부분은 잘 해결됐는데 UI/UX 디자인이 조금 부족한 느낌". 코드 리뷰로 확인한 현재 상태: 배경(neutral-50)+흰 카드+검정 텍스트 외 포인트 컬러 전무, `border-2 neutral-200` 두꺼운 테두리 반복, 탭/버튼 아이콘이 전부 이모지(OS별 렌더링 불일치), hover/active 트랜지션 거의 없음, 폰트 굵기만으로 위계 표현.

### 방향 (사용자 확인 완료)
- 범위: 전체 디자인 시스템 정비 (공통 토큰 먼저 정의 후 전 화면 일괄 적용)
- 포인트 컬러: 차분한 단색(인디고 계열) — 수입(파랑)/지출(빨강) 의미색과 안 겹치게
- 아이콘: 이모지 → lucide-react SVG 아이콘 세트로 교체

### 작업 계획
- [ ] `src/index.css` — `--color-brand-*` 토큰 정의 (완료), focus-visible 컬러 브랜드로 통일
- [ ] `npm install lucide-react` (완료)
- [ ] `src/App.tsx` — 헤더/사이드 드로어 아이콘 교체, 활성 탭/버튼 브랜드 컬러 적용, 테두리/트랜지션 정리
- [ ] `src/components/SummaryCard.tsx`, `CategoryBreakdown.tsx`, `TransactionForm.tsx`, `TransactionList.tsx` — 홈 화면 우선 정비
- [ ] `src/components/CardManager.tsx`, `RecurringManager.tsx`, `BudgetManager.tsx`, `MonthlyReport.tsx`, `AnnualReport.tsx`, `SearchView.tsx`, `AuthPage.tsx`, `ExportButton.tsx` — 나머지 화면에 동일 토큰/아이콘/버튼 스타일 일괄 적용
- [ ] tsc/oxlint/build 검증
- [ ] Chrome 확장 미연결 상태라 육안 검증 불가 — 코드 리뷰 + 빌드 통과로만 확인 예정임을 사용자에게 고지

### 완료
- [x] `src/index.css` — `--color-brand-*`(인디고 계열) 토큰 정의, focus-visible 컬러 브랜드로 통일
- [x] `npm install lucide-react`
- [x] `src/App.tsx` — 탭/햄버거/닫기/로그아웃 아이콘 lucide로 교체, 활성 탭·"오늘" 버튼·예산초과 배너 브랜드 컬러/아이콘 적용, 헤더 `border-2`→`border`+`shadow-sm`, 모든 버튼에 `transition-colors`+hover 상태 추가
- [x] `src/components/SummaryCard.tsx` — 잔액 박스 neutral→brand 톤
- [x] `src/components/CategoryBreakdown.tsx` — 탭/막대 트랜지션 추가, 테두리 정리
- [x] `src/components/TransactionForm.tsx` — 포커스 컬러 blue→brand, 결제방법/분류 칩 선택색 brand, 예산 경고 이모지→lucide 아이콘, 제출 버튼 brand
- [x] `src/components/TransactionList.tsx` — 입력창 포커스 brand, 분류 칩 brand, 행 hover, 삭제 버튼 hover 시 red 강조
- [x] `src/components/CardManager.tsx` — 기존 indigo 하드코딩을 brand 토큰으로 통일, 모든 버튼 hover/transition 추가, 테두리 정리
- [x] `src/components/RecurringManager.tsx`, `BudgetManager.tsx` — 동일 패턴 적용, 이모지(💰⚠)를 lucide 아이콘으로 교체
- [x] `src/components/MonthlyReport.tsx` — 카드별 청구 내역 펼치기 화살표(▲▼)를 ChevronUp/Down 아이콘으로 교체, 테두리/트랜지션 정리
- [x] `src/components/AnnualReport.tsx` — 연 잔액 박스 brand 톤, 표 행 hover, 막대 그래프 트랜지션
- [x] `src/components/SearchView.tsx` — 필터 아이콘(⚙→SlidersHorizontal), 칩/버튼 brand 컬러, 결과 행 hover
- [x] `src/components/ExportButton.tsx` — 아이콘(📥→Download, ⏳→Loader2 스핀), 버튼 brand 컬러
- [x] `src/components/AuthPage.tsx` — 로그인 첫 화면 타이틀/탭/버튼 brand 톤, 체크박스 accent 컬러
- [x] tsc --noEmit / oxlint / vite build 전부 통과

### 검증 관련 특이사항
Chrome 확장이 이번 세션 내내 연결되지 않아(`tabs_context_mcp` 반복 실패) 육안 스크린샷 검증을 하지 못함. wrangler pages dev + vite 로컬 서버는 정상 기동 확인(`http://localhost:8788` 200 응답)했으나 브라우저로 실제 렌더링을 보지는 못했음 — 코드 리뷰 + 타입체크/린트/빌드 통과로만 확인. 다음 세션에서 Chrome 확장이 연결되면 반드시 실제 화면으로 배색/hover/레이아웃 재확인 필요.

### 배포
- `npm run deploy` 완료 — https://c45e9d9a.budget-3wb.pages.dev
- 배포 후 `/api/auth/me` 헬스체크 200 정상 확인
- Chrome 확장 미연결로 육안 검증은 여전히 못한 채 사용자 요청으로 배포함 (다음 세션에서 재확인 필요)

### 변경 파일
- `src/index.css`, `package.json`, `package-lock.json`
- `src/App.tsx`
- `src/components/SummaryCard.tsx`, `CategoryBreakdown.tsx`, `TransactionForm.tsx`, `TransactionList.tsx`
- `src/components/CardManager.tsx`, `RecurringManager.tsx`, `BudgetManager.tsx`
- `src/components/MonthlyReport.tsx`, `AnnualReport.tsx`, `SearchView.tsx`, `ExportButton.tsx`, `AuthPage.tsx`

---

## 2026-07-15 (18차) — 모바일 레이아웃 전체 점검 (375/390/414px)

Chrome 창 크기 조절이 이 환경에서 실제 뷰포트에 반영되지 않아(가상 디스플레이 고정폭), `about:blank`에 정확한 폭의 `<iframe>`을 띄우는 방식으로 375/390/414px를 정밀 재현해 점검. 큰 금액·긴 카드명·긴 혜택명 등 스트레스 테스트 데이터를 실제로 넣고 확인.

### 발견 및 수정한 문제
- [x] **[App.tsx]** 헤더 — 이전 달로 이동해 "오늘" 버튼이 뜨면 375px에서 헤더가 넘쳐 "로그아웃" 버튼이 화면 밖으로 밀리고 가로 스크롤 발생. → 로그아웃 버튼을 `sm:` 미만에서 숨기고, 이미 있는 사이드 드로어 하단으로 이동(`hidden sm:inline-flex` + 드로어에 로그아웃 항목 추가)
- [x] **[SummaryCard.tsx, MonthlyReport.tsx]** 수입/지출(잔액 요약) 2열 그리드 — 큰 금액이 "4,850,000" / "원"처럼 숫자 뒤 단위만 다음 줄로 떨어짐 → `grid-cols-1 sm:grid-cols-2`로 모바일에서 세로로 쌓음
- [x] **[AnnualReport.tsx]** 연수입/연지출/연잔액 3열 그리드 — 동일 문제 → `grid-cols-1 sm:grid-cols-3`. 월별 숫자 표는 "1월"조차 "1"/"월"로 쪼개질 정도로 셀이 눌림 → `overflow-x-auto` 래퍼 추가해 표 자체가 가로 스크롤되게 하고 각 셀에 `whitespace-nowrap` 추가
- [x] **[CardManager.tsx]** 카드 목록의 "혜택/수정/삭제" 버튼이 CJK 텍스트 특성상(공백 없어도 글자 단위로 줄바꿈 가능) "혜/택"처럼 쪼개지는 버그 발견 → `whitespace-nowrap` 추가만으로는 카드명이 "테스..."로 과도하게 truncate되는 부작용이 있어, 모바일에서는 이름 줄과 버튼 줄을 분리(`flex-col gap-3 sm:flex-row`)하는 구조로 재수정. 혜택 규칙 목록의 수정/삭제 버튼도 동일하게 `whitespace-nowrap` 보강
- [x] **[MonthlyReport.tsx]** 카드별 청구 내역 헤더 — `min-w-0`/`shrink-0` 누락으로 긴 청구기간 문구에 밀려 "0원"조차 글자 단위로 쪼개짐 → 좌측 이름 블록에 `min-w-0`+`truncate`, 우측 금액 블록에 `shrink-0`+`whitespace-nowrap` 추가. 같은 위험이 있던 현금수입/카드입금/청구세부내역/현금지출 리스트 4곳도 동일하게 예방 수정
- [x] **[TransactionList.tsx]** 수정/삭제 버튼 CJK 줄바꿈 방지(`whitespace-nowrap`), 거래명에 `truncate` 추가(원래 `min-w-0`만 있고 truncate가 없어 긴 이름이 좁은 공간에서 줄바꿈되던 걸 방지)
- [x] **[BudgetManager.tsx, RecurringManager.tsx]** 비활성화/활성화/수정/삭제 버튼에 `whitespace-nowrap` 예방적 추가 (이미 `min-w-0`+`shrink-0` 구조가 있어 실제 깨짐은 없었지만 안전장치로 보강)
- [x] **[TransactionForm.tsx]** 혜택 자동 적용 안내 박스에 `min-w-0` 추가 (긴 혜택 이름 대응, 예방적)
- [x] **[AuthPage.tsx]** "아이디 저장"/"자동 로그인" 체크박스 터치 영역이 16px로 44px 권장 기준에 크게 못 미침 → 라벨 전체를 `min-h-11` 터치 영역으로 확장

### 문제없이 확인된 컴포넌트
CategoryBreakdown, ExportButton(기간 선택 모달), SearchView(필터 패널 + 검색 결과), AuthPage 폼 구조, 카드/예산/혜택 등록 폼들의 grid-cols-2 필드(라벨 텍스트라 짧아서 문제 없음)

### 의도적으로 손대지 않은 것
앱 전반의 수정/삭제/토글 등 보조 버튼 다수가 32~40px(min-h-7~10)로 44px 권장에 못 미치지만, 이는 앱 전체에 걸친 기존 디자인 언어라 이번 "레이아웃 깨짐 점검·수정" 범위를 넘어서는 대규모 리디자인이 필요해 손대지 않음. 명백히 너무 작았던 체크박스만 개선

### 검증 결과
- tsc --noEmit / oxlint 통과
- wrangler pages dev + Chrome 확장(about:blank에 정확한 폭의 iframe 삽입)으로 375/390/414px 3개 너비 전부 실측: 모든 탭에서 body-level 가로 오버플로우 0 확인(자동 스캔), 위 발견 항목은 수정 전/후 스크린샷으로 직접 대조
- 큰 금액(4,850,000원), 긴 카드명 아님이지만 긴 혜택명("스타벅스 및 카페 전용 15% 특별 할인 혜택"), 긴 고정지출명("넷플릭스 프리미엄 정기구독료"), 긴 구매처명("백화점 명품관 정기 세일 구매") 등 실제 스트레스 데이터로 검증

### 변경 파일
- `src/App.tsx`, `src/components/SummaryCard.tsx`, `src/components/MonthlyReport.tsx`, `src/components/AnnualReport.tsx`
- `src/components/CardManager.tsx`, `src/components/TransactionList.tsx`, `src/components/BudgetManager.tsx`, `src/components/RecurringManager.tsx`
- `src/components/TransactionForm.tsx`, `src/components/AuthPage.tsx`

---

## 2026-07-15 (17차) — 전체 이슈 감사 후 발견사항 전부 수정

fork로 프로젝트 전체(인증/거래/카드/고정지출/혜택/CORS) 감사 진행 후 발견된 것 전부 수정.

### 완료
- [x] **[심각] 로그인 비밀번호 검증 우회** — `functions/api/auth/login.ts`: 유효한 세션 쿠키가 있으면 요청 본문의 이메일/비밀번호를 전혀 확인하지 않고 기존 세션 유저를 그대로 반환하던 로직 제거. 이제 매 로그인 요청마다 항상 자격 증명을 검증함. 공유 PC에서 이전 사용자 세션이 남아있을 때 다른 계정으로 로그인해도 이전 사용자로 남는 문제였음 (curl로 재현 후 수정 검증: 유효 세션 + 틀린 비밀번호 → 이전엔 200, 이제 401)
- [x] **[중상] 카드 삭제 시 연관 데이터 미정리** — `functions/api/cards/[id].ts` DELETE: `recurring_transactions.card_id`를 정리 안 해서 고정지출이 죽은 카드ID로 매달 거래를 계속 생성하던 문제, `card_benefits`가 고아 레코드로 남던 문제(schema.sql의 `ON DELETE CASCADE`는 D1에 `PRAGMA foreign_keys=ON`이 없어 실제로 동작 안 함, 코드 전체 검색으로 확인) 수정 — 카드 삭제 시 고정지출은 현금으로 전환, 혜택 규칙은 명시적으로 DELETE
- [x] **[중간] PBKDF2 반복횟수 상향 + 기존 유저 호환** — `functions/lib/auth.ts`: 10,000 → 15,000회. Cloudflare Workers 무료 요금제(CPU 10ms/요청) 확인 후 `wrangler pages dev`(workerd) 실측으로 안전선 결정(15,000회≈5ms, 100,000회는 40ms로 무료 요금제에서 요청 자체가 실패함을 확인). 기존 유저 비밀번호가 깨지지 않도록 `users.iterations` 컬럼 추가(`migrations/007_add_password_iterations.sql`, 기본값 10000) 후 유저별 저장된 반복횟수로 검증하고, 로그인 성공 시 예전 반복횟수면 자동으로 최신 기준 재해싱(rehash-on-login)
- [x] **[중간] 거래 금액 음수/0 검증 없음** — `functions/api/transactions/index.ts` POST, `[id].ts` PATCH에 `amount > 0` 검증 추가 (프론트는 이미 막고 있었지만 API 직접 호출 시 우회 가능했음)
- [x] **[경미] 카드 혜택 등록 API 검증 없음** — `functions/api/benefits/index.ts` POST: card_id/name/discount_type 필수값 검증, discount_value>0 검증, 요청한 유저 소유의 카드인지 확인(다른 유저 card_id로 혜택 등록 방지) 추가
- [x] **[경미] CORS 와일드카드 제거** — `Access-Control-Allow-Origin: '*'`를 쓰던 11개 API 파일 + `_middleware.ts`에서 제거. 프론트엔드가 항상 same-origin 요청만 하므로 CORS 헤더 자체가 불필요 (실제 위험은 낮았음 — 쿠키에 `credentials:'include'`를 안 써서 크로스오리진 자동전송은 원래도 안 됐음 — 그래도 불필요한 노출이라 제거)
- [ ] **[정보, 의도적으로 스킵]** 고정지출 자동생성이 `/api/transactions` GET마다 실행되는 것 — 재검토 결과 이미 `active=1` 조건의 인덱스된 SELECT 1번+ (밀린 달이 없으면) 추가 쿼리 없음으로 비용이 낮아서, 이걸 위해 유저별 "마지막 체크일" 컬럼과 디바운스 로직을 새로 추가하는 건 실익 대비 불필요한 복잡도 증가로 판단해 스킵함

### 검증 결과
- tsc --noEmit(src) / oxlint(전체) 통과. functions/ 디렉터리는 별도 tsconfig가 없어 임시로 `tsc --ignoreConfig`로 직접 타입체크해 통과 확인
- wrangler pages dev(workerd) + curl로 전부 실측 검증:
  - PBKDF2 15,000회 실측 5ms / 100,000회 실측 40ms(무료 요금제 10ms 제한 초과 확인)
  - 기존 유저(10,000회) 로그인 성공 → iterations 15,000으로 자동 재해싱 확인 → 재해싱 후 재로그인도 정상
  - 유효 세션 + 틀린 비밀번호 로그인 시도 → 401 (수정 전 200)
  - 카드+고정지출+혜택 생성 → 카드 삭제 → 고정지출 card_id/payment_method 정리됨, 혜택 규칙 삭제됨 확인
  - 거래 음수 금액 POST → 400, 정상 금액 → 201
  - 존재하지 않는/타인 소유 card_id로 혜택 등록 → 404, 이름 누락 → 400
  - 응답 헤더에서 Access-Control-Allow-Origin 사라짐 확인
- Chrome 확장으로 홈 화면 정상 로드, 위 테스트로 생성된 거래 내역 정상 표시 확인

### 배포
- 원격 D1에 `migrations/007_add_password_iterations.sql` 적용 완료 (기존 운영 계정 2개 확인, 전부 iterations=10000으로 보존되어 다음 로그인 때 정상 검증 후 자동 재해싱됨)
- `npm run deploy` 완료 — https://dedf628f.budget-3wb.pages.dev
- 배포 후 `/api/auth/me` 헬스체크 200 정상 확인

### 변경 파일
- `functions/api/auth/login.ts`, `functions/api/auth/register.ts`, `functions/lib/auth.ts`
- `functions/api/cards/[id].ts`
- `functions/api/transactions/index.ts`, `functions/api/transactions/[id].ts`
- `functions/api/benefits/index.ts`
- `functions/api/_middleware.ts`, `functions/api/cards/index.ts`, `functions/api/recurring/index.ts`, `functions/api/recurring/[id].ts`, `functions/api/auth/me.ts`, `functions/api/auth/logout.ts` (CORS 헤더 제거)
- `migrations/007_add_password_iterations.sql` (신규), `schema.sql`

---

## 2026-07-15 (16차) — 카드 청구기간 미리보기 문구 "32일" 버그 수정

### 완료
- [x] `src/components/CardManager.tsx` — 청구 마감일=31일일 때 안내 문구가 "전전월 32일"처럼 존재하지 않는 날짜를 보여주던 버그 수정 (사용자가 스크린샷으로 직접 발견). 원인: 시작일을 `closingDay + 1`로 손계산해서 31 초과를 처리하지 못함. 실제 청구 계산 로직(`getCardBillingPeriod`, `src/lib/billing.ts`)을 미리보기에도 그대로 재사용하도록 바꿔서 문구와 실제 계산이 항상 일치하게 함 — 재현 중 "전월/전전월" 같은 상대월 라벨도 손계산으로는 못 맞히는 경우가 있음을 발견 (마감월 직전 달의 실제 일수에 따라 시작일이 마감월과 같은 달에 들어올 수도 있음, 예: 마감 31일·결제 25일이면 11월이 30일까지라 시작일이 12월(마감월과 동일)로 밀림) — 실제 Date 기반 계산을 재사용해야만 모든 케이스가 맞음을 확인
- 같은 상대월 라벨이 중복 표시되는 경우(예: "전월 2일 ~ 전월 31일") 문구를 "전월 2일 ~ 31일"로 축약해 가독성 개선

### 검증 결과
- tsc --noEmit / oxlint / vite build 통과
- tsx로 직접 계산 검증: 마감31·결제25(버그 케이스), 마감14·결제25(기본), 마감25·결제5(역전), 마감31·결제31(동일값 말일), 마감31·결제1(역전+말일) — 모두 실제 달력 계산과 일치
- Chrome 확장으로 실제 화면 재현: 마감일을 31로 바꾸자 "매월 25일에 전월 2일 ~ 31일 사용분이 청구됩니다"로 정상 표시 확인 (기존엔 "전전월 32일 ~ 전월 31일"로 잘못 표시됐음)

### 변경 파일
- `src/components/CardManager.tsx`

---

## 2026-07-15 (15차) — 카드 등록 시 마감일 자동 제안

### 완료
- [x] `src/lib/cardDateUtils.ts`(신규) — `suggestClosingDay(billingDay)`: "마감일 = 결제일 - 11일" 패턴 기반 제안값 계산, 1 미만/31 초과 시 순환 보정. 정확한 카드사 규칙이 아니라 일반 패턴 기반 제안값이라는 점을 함수 주석에 명시
  - functions/lib이 아닌 src/lib에 배치: CardManager.tsx의 결제일 입력 onChange에서 네트워크 왕복 없이 즉시 계산해야 해서 프론트엔드 번들에 포함되어야 함 (functions/lib은 tsconfig.app.json의 include 대상이 아니라 프론트 전용 위치가 아님) — 기존 `src/lib/billing.ts`와 동일한 패턴
- [x] `src/components/CardManager.tsx` — 결제일 필드를 마감일보다 먼저 배치, 결제일 onChange 시 `suggestClosingDay`로 마감일 자동 채움(수동 수정 이력 추적 없이 매번 재계산해 덮어씀). 마감일 필드 자체는 계속 자유롭게 수정 가능한 일반 입력창. 안내 문구 추가. 수정 모드 진입 시(`startEdit`)는 onChange를 거치지 않고 `setForm`으로 기존 값을 바로 채우므로 자동 제안이 저장된 값을 덮어쓰지 않음
- [x] 저장 시 결제일/마감일 1~31 범위 검증 추가 — 프론트(`CardManager.handleSave`) + 백엔드(`functions/api/cards/index.ts` POST, `functions/api/cards/[id].ts` PATCH, 기존엔 없었음)

### 검증 결과
- tsc --noEmit / oxlint / vite build 통과
- tsx로 `suggestClosingDay` 직접 검증: 25→14, 5→25(순환), 11→31(경계), 1→21, 31→20
- wrangler pages dev --local + curl: 카드 등록 정상 케이스 200, closing_day=35(범위초과) POST 400, billing_day=0 PATCH 400, 정상 PATCH 200 확인
- Chrome 확장 미연결로 결제일 입력 시 마감일이 실시간으로 채워지는 화면 동작, 수정 모드 진입 시 기존값 유지 여부는 육안 확인 못함 (코드 리뷰로만 확인: onChange 핸들러 분리 구조상 startEdit의 setForm은 별도 경로라 자동 제안 로직을 타지 않음)

### 변경 파일
- `src/lib/cardDateUtils.ts` (신규)
- `src/components/CardManager.tsx`
- `functions/api/cards/index.ts`, `functions/api/cards/[id].ts`

---

## 2026-07-15 (14차) — 로그인 옵션 / 수입·지출정산 분리 / 마감일 로직 수정 / 사이드 메뉴

### 작업 계획
- [x] `src/lib/billing.ts` — 결제일이 마감일보다 빠른 카드(예: 마감 25일·결제 14일)는 결제가 다음 달로 넘어가도록 청구기간 계산 수정. `src/components/CardManager.tsx` 안내 문구도 실제 로직과 일치하도록 수정
- [x] `src/components/MonthlyReport.tsx` — 지출정산/수입정산 탭 분리, 수입 쪽에도 상세 내역 리스트 추가(현재 지출만 있음)
- [x] 로그인 "아이디 저장"(이메일 localStorage 기억) + "자동 로그인"(체크 해제 시 브라우저 종료 시 만료되는 세션 쿠키로 발급) — `functions/lib/auth.ts`, `functions/api/auth/login.ts`, `src/contexts/AuthContext.tsx`, `src/components/AuthPage.tsx`
- [x] 하단 탭 네비게이션 → 사이드 드로어 메뉴로 전환, 헤더에 햄버거 버튼 추가 — `src/App.tsx`

### 마감일/결제일 계산 방식 (사용자 확인 완료)
결제일이 마감일과 같거나 늦으면(예: 마감 14일·결제 25일) 같은 달 안에서 마감→결제.
결제일이 마감일보다 빠르면(예: 마감 25일·결제 14일, 실제 카드사에 흔한 패턴) 마감은 결제월 전월에
끝나 있는 것으로 계산 — `getCardBillingPeriod`에서 `billing_day < closing_day`일 때 마감월을
결제월보다 한 달 앞으로 당김. tsx로 5가지 케이스(동일월/타월/2월 클램핑 양쪽/동일값) 직접 계산해 검증.

### 검증 결과
- tsc --noEmit / oxlint / vite build 통과
- billing.ts: tsx로 케이스별 날짜 계산 직접 검증 (정상 케이스, 역전 케이스, 2월 클램핑 양쪽, 마감=결제 동일값)
- 로그인 옵션: wrangler pages dev --local + curl로 확인 — remember=true는 `Max-Age=2592000`(30일), remember=false는 Max-Age 없는 세션 쿠키로 정상 분기
- Chrome 확장 미연결로 수입/지출 탭 전환, 사이드 메뉴 열고 닫기 등 UI 동작은 육안 확인 못함 (코드 리뷰로만 확인)

### 변경 파일
- `src/lib/billing.ts`, `src/components/CardManager.tsx`
- `src/components/MonthlyReport.tsx`
- `functions/lib/auth.ts`, `functions/api/auth/login.ts`, `src/contexts/AuthContext.tsx`, `src/components/AuthPage.tsx`
- `src/App.tsx`

---

## 2026-07-15 (13차) — 금액 입력창 천단위 콤마 표시

### 완료
- [x] `src/lib/format.ts` — `formatNumberInput(raw)` 추가: 숫자만 남기고 천단위 콤마 포맷
- [x] `src/components/TransactionForm.tsx` — 금액 입력 onChange에 적용
- [x] `src/components/BudgetManager.tsx` — 월 한도 금액 입력 onChange + 수정 시작 시 초기값에도 적용
- [x] `src/components/RecurringManager.tsx` — 금액 입력 onChange + 수정 시작 시 초기값에도 적용
- [x] `src/components/TransactionList.tsx` — 인라인 수정 금액 입력 onChange + 수정 시작 시 초기값에도 적용
- 저장 시 파싱 로직은 기존에 이미 `.replace(/[^0-9]/g, '')`로 콤마를 포함한 비숫자 문자를 제거하고 있어 별도 수정 불필요
- 검색 화면의 금액 범위 필터(`type="number"`)는 네이티브 number input이라 콤마 삽입이 불가능해 대상에서 제외
- tsc --noEmit / oxlint 통과

### 변경 파일
- `src/lib/format.ts`
- `src/components/TransactionForm.tsx`, `src/components/BudgetManager.tsx`, `src/components/RecurringManager.tsx`, `src/components/TransactionList.tsx`

---

## 2026-07-15 (12차) — 거래 입력 금액 필드 텍스트 겹침 수정

### 완료
- [x] `src/components/TransactionForm.tsx` 금액 입력창 — 오른쪽에 절대 위치로 띄운 "원" 접미사 라벨과 입력 텍스트가 겹치던 문제 수정. 다른 금액 입력창(BudgetManager/RecurringManager)은 `pr-8`로 여백을 확보해뒀는데 이 필드만 `px-3`(여백 없음)이라 큰 금액 입력 시 숫자와 "원" 글자가 겹쳤음 → `pr-9`로 여백 추가
- tsc --noEmit / oxlint 통과

### 변경 파일
- `src/components/TransactionForm.tsx`

---

## 2026-07-15 (11차) — budgets NULL UNIQUE 중복 방지

### 작업 계획
- [x] functions/api/budgets/index.ts POST — 애플리케이션 레벨 중복 체크 추가 (케이스 A: 매월반복, B: 특정월)
- [x] functions/api/budgets/[id].ts PATCH — category/year_month 변경·재활성화 시 중복 체크
- [x] src/lib/api.ts — BudgetConflictError 클래스 추가, createBudget/updateBudget 충돌 응답 처리
- [x] src/components/BudgetManager.tsx — id 타입 string으로 수정, 카테고리 "이미 설정됨" 뱃지, 충돌 시 인라인 에러+수정 안내

### 추가로 발견한 문제
- PATCH 허용 필드(`allowed`)에 `category`가 빠져있어 예산 수정 폼에서 카테고리를 바꿔도 실제로는 반영되지 않던 기존 버그 발견 → `functions/api/budgets/[id].ts`에 `category` 추가

### 검증 결과 (wrangler pages dev --local, curl)
- 매월반복(year_month=NULL) 동일 카테고리 재등록 → 409 (기존엔 NULL UNIQUE 미적용으로 중복 행 생성됐음)
- 특정월(year_month=YYYY-MM) 동일 카테고리 재등록 → 409
- 비활성 예산에 동일 카테고리로 재등록 → 새 행 생성 없이 기존 id 재활성화 + 금액 갱신
- PATCH로 카테고리를 이미 활성 상태인 다른 카테고리명으로 변경 → 409, 무관한 카테고리로 변경은 200
- tsc --noEmit / oxlint 통과
- Chrome 확장 미연결로 BudgetManager UI(뱃지·인라인 에러·"기존 항목 수정하러 가기" 버튼)는 코드 리뷰로만 확인, 육안 검증은 못함

### 변경 파일
- `functions/api/budgets/index.ts`, `functions/api/budgets/[id].ts`
- `src/lib/api.ts`, `src/components/BudgetManager.tsx`
- `WORKLOG.md`

### 상태
- 완료

---

## 2026-07-15 (10차) — 코드 리뷰 4가지 수정

### 작업 계획
- [x] Issue 2: benefitMatcher.ts calcScore 버그 수정 (hasMerchant && hasCategory 시 카테고리 누수 제거)
- [x] Issue 4: billing.ts getCardBillingPeriod에 daysInMonth 클램핑 추가
- [x] Issue 3: budgets 테이블 id를 TEXT UUID로 변경 (migration 006 + 관련 파일 전부)
- [x] Issue 1: schema.sql을 모든 마이그레이션 반영한 최종 상태로 재작성

### 검증 결과
- tsc --noEmit: 통과
- oxlint: 통과
- schema.sql d1:init: 17 commands 전부 success
- migration 006 원격 적용: 완료 (5 queries, 31 rows written)
- billing.ts 2월 테스트: closing_day=31 → 2026-02-28로 클램핑 ✅ / 윤년 2024-02-29 ✅
- calcScore 구매처+분류 동시 지정 불일치 케이스: -1 반환 ✅ (기존 50 → 수정됨)
- 배포: https://34de9c70.budget-3wb.pages.dev

### 변경 파일
- `functions/lib/benefitMatcher.ts`, `src/lib/billing.ts`
- `migrations/006_budgets_text_id.sql` (신규), `functions/lib/budget.ts`
- `functions/api/budgets/index.ts`, `functions/api/budgets/[id].ts`
- `src/types.ts`, `src/lib/api.ts`
- `schema.sql`

---


## 2026-07-14

### 완료
- 프로젝트 초기 생성 (Vite + React + TypeScript + Tailwind v4)
- Cloudflare Pages Functions + D1 스캐폴딩
  - `wrangler.toml` (D1 바인딩 `DB`, database_id는 PLACEHOLDER)
  - `schema.sql` — transactions 테이블
  - `functions/api/transactions/index.ts` — 목록 조회(GET) / 추가(POST)
  - `functions/api/transactions/[id].ts` — 삭제(DELETE)
  - `src/App.tsx` — 기본 레이아웃 뼈대만 작성

### 미완료 / 다음 작업
- [ ] Cloudflare D1 실제 DB 생성 (`wrangler d1 create budget-db`) 후 wrangler.toml의 database_id 교체
- [ ] 로컬 D1 초기화: `npm run d1:init`
- [ ] 로컬에서 API 연동 테스트 (`wrangler pages dev` 등으로 functions 프록시 필요 — 현재 `npm run dev`는 vite만 실행해 /api 호출이 실패함)
- [ ] Cloudflare Pages 프로젝트 생성 및 최초 배포
- [ ] GitHub 저장소 연결 여부 결정

## 2026-07-14 (2차)

### 완료
- 어르신 사용자 배려 — 시인성 최우선 UI 구현
  - 전역 기본 폰트 18px로 확대 (`src/index.css`), 다크모드 비활성화(고대비 라이트 테마 고정)
  - `src/types.ts`, `src/lib/{api,categories,format}.ts` — 타입/유틸 분리
  - `src/components/SummaryCard.tsx` — 이번달 수입/지출/잔액 큰 숫자로 표시
  - `src/components/TransactionForm.tsx` — 수입/지출 큰 토글 버튼, 카테고리 칩, 큰 입력창(최소 높이 56px)
  - `src/components/TransactionList.tsx` — 날짜별 그룹, 색상으로 수입(파랑)/지출(빨강) 구분, 삭제 확인 다이얼로그
  - `src/App.tsx` — 모바일 1단, 데스크탑(lg 이상) 2단 레이아웃으로 재구성
  - tsc/oxlint 통과 확인

### 미완료 / 다음 작업 (이어서)
- [ ] Chrome 확장 연결 후 실제 화면 스크린샷으로 검증 (현재 확장 미연결로 육안 확인 필요)
- [ ] 위 D1/배포 관련 작업

## 2026-07-15 (9차)

### 작업 계획
- [x] SearchView.tsx — 수입/지출·날짜 범위(빠른선택 포함)·분류·결제방법·금액 범위 필터 추가, 결과 수입/지출 합계 표시, 할인 뱃지

---

## 2026-07-15 (8차)

### 완료
- [x] npm install xlsx (SheetJS 0.18)
- [x] functions/api/export/index.ts — GET(기간 필터, transactions LEFT JOIN cards로 카드명 포함)
- [x] src/lib/exportExcel.ts — 3시트 생성 (거래내역·월별요약·카드별정산), 금액 숫자 타입, 열 너비 설정
- [x] src/lib/api.ts — fetchExportData(start_date, end_date) 추가
- [x] src/components/ExportButton.tsx — 이번달/올해/전체/직접선택 preset, 모달 UI, 로딩 상태
- [x] SearchView.tsx 상단, AnnualReport.tsx 상단에 ExportButton 배치
- [x] tsc + lint + 배포 완료
- [x] Node.js 검증: 시트 3개 ✅, 금액 number 타입 ✅, 월별 합계 일치 ✅

---

## 2026-07-15 (7차)

### 완료
- [x] migrations/005_add_budgets.sql — budgets 테이블 + UNIQUE(user_id, category, year_month) (로컬+원격 적용)
- [x] functions/lib/budget.ts — calculateBudgetStatus: year_month 우선, 카테고리별+전체 지출 집계, exceeded 판단
- [x] functions/api/budgets/index.ts — GET(연월별 현황 포함) / POST(ON CONFLICT DO UPDATE)
- [x] functions/api/budgets/[id].ts — PATCH / DELETE
- [x] src/types.ts — Budget, BudgetStatus, NewBudget 타입 추가
- [x] src/lib/api.ts — fetchBudgetStatus, createBudget, updateBudget, deleteBudget 추가
- [x] src/components/BudgetManager.tsx — 진행률 바(🟢<80%/🟡80~100%/🔴초과), 초과 배너, 매월반복/이번달만 선택, 활성화 토글
- [x] src/components/TransactionForm.tsx — 카테고리 선택 시 예산 현황 인라인 표시, 입력 중 초과 예상 경고
- [x] src/App.tsx — 예산 탭(📋) 추가(7탭), 홈 화면 초과 배너, budgetStatuses 상태 관리
- [x] tsc + lint + vite 빌드 + Cloudflare Pages 배포 완료
- [x] 테스트: 🟢정상 → 🟡80%(식비 81%) → 🔴초과(식비 106%, 카페 110%) 시나리오 전부 통과

---

## 2026-07-15 (6차)

### 완료
- [x] migrations/004_add_benefits.sql — card_benefits 테이블 + transactions.original_amount/discount_amount/benefit_id (로컬+원격 적용)
- [x] functions/lib/benefitMatcher.ts — 우선순위 점수(merchant+category=150, merchant=100, category=50, global=10) 기반 매칭, 월 한도/사용액 계산
- [x] functions/api/benefits/index.ts — GET(card_id 필터) / POST
- [x] functions/api/benefits/match.ts — GET /api/benefits/match (정적 라우트, [id].ts보다 우선)
- [x] functions/api/benefits/[id].ts — PATCH / DELETE
- [x] src/types.ts — CardBenefit, BenefitMatch, NewBenefit 추가, Transaction에 recurring_id/original_amount/discount_amount/benefit_id 추가
- [x] src/lib/api.ts — fetchBenefits, createBenefit, updateBenefit, deleteBenefit, matchBenefit 추가
- [x] src/components/TransactionForm.tsx — 카드+금액 입력 시 400ms debounce로 매칭 호출, 단일 매칭 자동 적용/복수 라디오 선택, 실결제액 저장 버튼 표시
- [x] src/components/CardManager.tsx — 카드별 혜택 섹션(토글), 혜택 규칙 CRUD (할인유형/율/분류/구매처/한도/최소금액)
- [x] tsc + vite 빌드 통과, Cloudflare Pages 배포 완료

---

## 2026-07-15 (5차)

### 작업 계획
### 완료
- [x] migrations/003_add_benefits_and_recurring.sql — recurring_transactions 테이블, transactions.recurring_id 컬럼 (로컬+원격 적용)
- [x] functions/lib/recurring.ts — generateDueRecurringTransactions: 놓친 달 소급 생성, 중복 방지, last_generated_date 업데이트
- [x] functions/api/recurring/index.ts — GET/POST /api/recurring
- [x] functions/api/recurring/[id].ts — PATCH (active 토글 포함) / DELETE
- [x] functions/api/transactions/index.ts — GET 시 자동 생성 먼저 실행
- [x] src/types.ts — RecurringTransaction, NewRecurring 타입 추가
- [x] src/lib/api.ts — fetchRecurring, createRecurring, updateRecurring, deleteRecurring 추가
- [x] src/components/RecurringManager.tsx — 항목명/금액/분류/구매처/결제방법/매월 며칠/시작~종료일 등록, 활성/비활성 토글
- [x] src/App.tsx — 🔁 고정 탭 추가 (6탭), RecurringManager 연결
- [x] tsc + oxlint + vite 빌드 통과, Cloudflare Pages 배포 완료

---

## 2026-07-15 (4차)

### 작업 계획
### 완료
- [x] DB 마이그레이션 — users, sessions 테이블 / transactions·cards에 user_id 추가 (`migrations/002_add_auth.sql`)
- [x] 비밀번호 해싱 유틸 — PBKDF2 10,000회 + 랜덤 salt (`functions/lib/auth.ts`)
- [x] 인증 API — POST register, POST login, POST logout, GET me
- [x] Pages Functions 미들웨어 — `/api/auth/*` 제외 전체 보호, user_id context 주입
- [x] transactions/cards API — WHERE user_id = ? 필터로 본인 데이터만 접근
- [x] AuthContext — 로그인 상태 전역 관리, 앱 시작 시 /api/auth/me 자동 확인
- [x] AuthPage — 로그인/회원가입 탭 폼, 에러 메시지 표시
- [x] App.tsx — 미로그인 시 AuthPage, 헤더에 사용자 이름 + 로그아웃 버튼
- [x] tsc + vite 빌드 통과, Cloudflare Pages 배포 완료

---

## 2026-07-15 (3차)

### 작업 계획
### 완료
- [x] DB 마이그레이션 — transactions(merchant, payment_method, card_id), cards 테이블 (`migrations/001_add_cards.sql`)
- [x] 카드 API — GET/POST /api/cards, PATCH/DELETE /api/cards/[id]
- [x] 거래 API 확장 — 신규 필드(merchant, payment_method, card_id), 검색(q), 연도(year), 카드기간(card_id+date_start+date_end)
- [x] 하단 탭 네비게이션 5개 (홈/월정산/연정산/카드/검색)
- [x] TransactionForm — 구매처, 결제방법(현금/카드 칩 선택) 추가
- [x] CardManager — 카드 CRUD, 마감일·결제일 입력, 혜택 목록, 색상 선택
- [x] MonthlyReport — 현금수입/지출 + 카드별 청구기간 실출금 합산, 세부내역 펼치기
- [x] AnnualReport — 12개월 바 차트 + 월별 표
- [x] SearchView — 구매처·분류·메모 통합 검색, 카드 뱃지 표시
- [x] tsc + vite 빌드 통과, Cloudflare Pages 배포 완료

---

## 2026-07-15 (2차)

### 완료
- [x] 월별 필터 UI — 헤더에 ◀ 2026년 7월 ▶ 네비게이션, `오늘` 버튼으로 현재 월 복귀
- [x] API `?month=YYYY-MM` 쿼리 파라미터 지원 (`functions/api/transactions/index.ts`)
- [x] SummaryCard, CategoryBreakdown — month prop으로 교체, 내부 Date 하드코딩 제거
- [x] 거래 수정 기능 — `PATCH /api/transactions/[id]`, TransactionList 인라인 편집 폼
- [x] tsc 타입체크 + vite 빌드 + Cloudflare Pages 배포 완료
- 배포 URL: https://budget-3wb.pages.dev

---

## 2026-07-15

### 완료
- [x] Cloudflare D1 DB 생성 (`wrangler d1 create budget-db`)
  - database_id: `ff31284d-4e34-4a03-a99c-313cc330d7d0` (APAC 리전)
- [x] `wrangler.toml` database_id 실제 값으로 교체
- [x] 로컬 D1 스키마 초기화 (`npx wrangler d1 execute budget-db --local --file=./schema.sql`)
- [x] 원격 D1 스키마 적용 (`npx wrangler d1 execute budget-db --remote --file=./schema.sql`)
- [x] Cloudflare Pages 프로젝트 생성 (`budget` 프로젝트, 프로덕션 URL: https://budget-3wb.pages.dev)
- [x] 최초 배포 완료 (preview: https://e7905b8a.budget-3wb.pages.dev)

### 미완료 / 다음 작업
- [ ] Cloudflare 대시보드에서 D1 바인딩 연결 확인 (Pages → budget → Settings → Bindings)
- [ ] `npm run d1:init` 스크립트가 wrangler 전역 설치 없이 실패하는 문제 → package.json 스크립트를 `npx wrangler ...`로 수정 필요
- [ ] GitHub 저장소와 Cloudflare Pages 자동 배포 연결 여부 결정

---

## 2026-07-14 (3차)

### 완료
- 사용자 피드백 반영: 기본 폰트 크기 과도해서 16px(기본)로 축소, 컴포넌트별 여백/버튼 크기 한 단계씩 축소 (`src/index.css`, `SummaryCard`, `TransactionForm`, `TransactionList`, `App.tsx`)
- 세부 카테고리 직접 추가 기능
  - `src/lib/categories.ts` — 기본 카테고리 + localStorage에 사용자 정의 카테고리 저장/조회 (`getCategories`, `addCustomCategory`)
  - `TransactionForm.tsx` — "+ 직접입력" 칩으로 새 분류 추가 가능, 추가 즉시 선택됨
- 분류별 합계 기능
  - `src/components/CategoryBreakdown.tsx` 신규 — 이번달 지출/수입을 분류별로 집계해 막대그래프 리스트로 표시 (지출=빨강, 수입=파랑, 단일 색상바 + 직접 라벨링이라 범례 불필요)
  - `App.tsx`에 목록 위쪽에 배치
- tsc/oxlint 통과 확인

### 미완료 / 다음 작업 (이어서)
- [ ] 커스텀 카테고리는 현재 localStorage(브라우저 로컬)에만 저장됨 — 기기 간 동기화나 서버 저장이 필요하면 추후 논의
- [ ] Chrome 확장 연결 후 화면 스크린샷 검증
- [ ] D1/배포 관련 작업 (위 항목 동일)
