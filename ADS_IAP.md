# 광고(애드몹) + 광고 제거 인앱결제 — 작업 계획서

- 결정(2027-01-01): **프로덕션 출시 후, 광고와 결제를 한 버전에 같이** 넣는다. 그 전에는 코드·스토어 설정 변경 없음
- 정책·버전 정보는 2027-01-01 확인 기준. 착수할 때 "출처" 링크로 다시 확인할 것
- 표시: **[사용자]** 직접 해야 하는 일 / **[Claude]** 코드 작업

## 0. 먼저 풀어야 할 것 (막히면 착수 불가)

| # | 문제 | 해결 |
|---|---|---|
| 1 | **한국 개발자가 인앱결제를 팔려면 Play Console에 사업자등록번호·통신판매업 신고번호·신고기관 입력이 필요.** 개인 계정 예외는 문서에 없음. 현재는 사업자등록 없이 운영 중 | [사용자] 세무서(사업자등록) → 구청/정부24(통신판매업 신고). 간이과세 여부, 직장 겸업 규정, 건강보험료 영향은 사전에 확인 |
| 2 | **결제를 붙이면 결제 프로필의 전체 주소가 스토어에 공개**되고, 사업자 정보도 한국 사용자에게 표시됨 | [사용자] 집 주소가 부담되면 사업자 주소로 쓸 수 있는 곳을 먼저 마련 |
| 3 | 애드몹은 **스토어에 공개된 앱만** 연결·심사 가능(비공개 테스트 앱 불가). 심사 보통 2~3일, 그동안 광고가 제한될 수 있음 | 프로덕션 출시 후 착수. 코드는 테스트 광고로 먼저 완성 가능 |

> 1번이 늦어지면 그때 "광고만 먼저" 낼지 다시 결정. 기본은 같이 출시.

## 1. 결정할 것

| 항목 | 추천 | 상태 |
|---|---|---|
| 상품 | 1회 구매, 평생 제거 (`remove_ads`) | 미정 |
| 가격 | 4,900원 안팎 (화면에는 스토어에서 받은 가격을 표시, 코드에 적지 않음) | 미정 |
| 광고 형태 | 하단 배너 1개만. 전면·앱 오프닝 광고 없음 | 미정 |
| 광고 ID | 사용 안 함(`AD_ID` 권한 제거). 수익은 줄지만 최소 수집 방침에 맞음. 그래도 IP·앱 세트 ID·진단 정보는 수집됨 | 미정 |
| 적용 범위 | 앱만. 웹은 지금처럼 광고 없음 | 미정 |

수수료: 한국은 2026-12-31부터 새 체계. 연 100만 달러 이하 1회 상품은 **서비스 10% + 구글 결제 5% = 약 15%**.
계정 그룹 등록이 필요한지는 문서에 없어 Play Console에서 확인. 부가세·소득세는 별도.

## 2. 구조

```
구매: 마이페이지 → Google Play 결제 → purchaseToken → POST /api/purchases/verify
      → 서버가 Google API로 확인 → D1 저장 → 서버가 구매 승인(acknowledge) → 배너 제거
확인: 앱 시작/복귀 → GET /api/purchases → { adFree, adsEnabled } → 배너 표시 여부 결정
환불: 매일 크론 → Voided Purchases API → D1 해제
```

- 플러그인: `@capacitor-community/admob` 9.1.2, `@capgo/native-purchases` 9.0.2 (둘 다 Capacitor 9, 현재 minSdk 26/compileSdk 37과 맞음)
- 정확한 버전으로 고정 설치. admob은 `io.github.webview-native-ui:engine`을 범위 버전으로 끌어오므로 `android/gradle.properties`에 `nativeUIEngineVersion=1.2.3`도 고정
- RevenueCat은 쓰지 않음 — 외부에 구매 정보가 추가로 넘어감

## 3. 작업 목록

### 3-1. 콘솔 [사용자]
- [ ] 사업자등록, 통신판매업 신고 → Play Console 계정 정보에 입력
- [ ] Play 결제 프로필(판매자) 등록, 정산 계좌 인증
- [ ] 애드몹 계정 생성·지급 정보 입력 → 앱 연결 → 하단 배너 광고 단위 생성 → **앱 ID, 광고 단위 ID 전달**
- [ ] 애드몹 차단 관리에서 대출·도박 등 민감 카테고리 차단 (가계부 신뢰 문제)
- [ ] 스토어 등록정보의 웹사이트를 `https://budget-3wb.pages.dev`로 설정 (`app-ads.txt` 확인용)
- [ ] Google Cloud: Android Publisher API 사용 설정, **결제 전용 서비스 계정** 생성 (FCM 키와 분리)
- [ ] Play Console 사용자 및 권한에 서비스 계정 초대 — 주문 관리 + 재무 데이터 보기(환불 조회에 필요)
- [ ] 라이선스 테스터에 본인 계정 등록 (실제 청구 없이 결제 테스트)
- [ ] `.aab`를 테스트 트랙에 올린 뒤 인앱 상품 `remove_ads` 생성·활성화

### 3-2. 서버 [Claude]
- [ ] `migrations/035_add_purchases.sql` + `schema.sql`

```sql
CREATE TABLE IF NOT EXISTS purchases (
  id TEXT PRIMARY KEY,
  user_id TEXT,                          -- 탈퇴하면 NULL (거래 기록은 남기고 회원 연결만 끊음)
  product_id TEXT NOT NULL,
  purchase_token TEXT NOT NULL UNIQUE,   -- 구매 1건을 여러 계정이 쓰는 것 방지
  order_id TEXT,
  status TEXT NOT NULL,                  -- 'active' | 'refunded'
  is_test INTEGER NOT NULL DEFAULT 0,
  purchased_at TEXT NOT NULL,
  refunded_at TEXT,
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_purchases_user ON purchases(user_id);
```

- [ ] `functions/lib/googlePlay.ts` — 서비스 계정 OAuth(범위 `androidpublisher`). `workers/shared/fcm.ts`의 JWT 서명 코드를 공용으로 분리해 재사용
  - 조회: `GET .../applications/com.tungjang.app/purchases/productsv2/tokens/{token}`
  - 승인: `POST .../purchases/products/remove_ads/tokens/{token}:acknowledge`
- [ ] `functions/api/purchases/index.ts` — GET `{ adFree, adsEnabled }`
- [ ] `functions/api/purchases/verify.ts` — POST. 상태 `PURCHASED`, 상품 `remove_ads`를 확인한 뒤 저장 → 승인. 같은 토큰이 다시 와도 안전하게 처리
- [ ] `wrangler.toml` `[vars] ADS_ENABLED = "false"` — 광고 전체 스위치
- [ ] Pages 시크릿 `PLAY_CLIENT_EMAIL`, `PLAY_PRIVATE_KEY` (`npx wrangler pages secret put`)
- [ ] `workers/purchase-sync` — 하루 1회 환불 조회(최근 30일만 조회됨) → `refunded`. 미승인 건 승인 재시도
- [ ] `functions/api/auth/me.ts` 탈퇴 처리에 `UPDATE purchases SET user_id = NULL` 추가

### 3-3. 앱 [Claude]
- [ ] 플러그인 설치, `AndroidManifest.xml`에 애드몹 앱 ID `meta-data` (`com.google.android.gms.ads.APPLICATION_ID`)
- [ ] 광고 ID를 안 쓰기로 하면 `AD_ID` 권한을 `tools:node="remove"`로 제거하고 **병합된 매니페스트에서 확인**
- [ ] `src/lib/ads.ts` — 초기화, 배너 표시/숨김, 실제 배너 높이를 CSS 변수 `--ad-height`로 반영
- [ ] `src/lib/purchases.ts` — 가격 조회, 구매(`autoAcknowledgePurchases: false`, `appAccountToken` = 사용자 ID 해시), 복원
- [ ] `src/contexts/AdFreeContext.tsx` — 상태 보관. 로그아웃 때 초기화(`resetLocalCaches`)
- [ ] `src/components/RemoveAdsCard.tsx` → `MyPage.tsx`의 `AppLockSettings` 아래, 앱에서만. 구매 / 구매 복원 / 구매 완료 표시
- [ ] 하단 고정 요소를 `--ad-height`만큼 올림: `ScrollButtons`(bottom-6), `AppUpdateBanner`(bottom-20), 본문 아래 여백
- [ ] `build.gradle` versionCode/versionName 올리기

### 3-4. 문서·신고
- [ ] [Claude] `public/app-ads.txt` — 애드몹이 알려주는 한 줄 그대로
- [ ] [Claude] `LegalPage.tsx` 개인정보처리방침
  - 도입부 "사업자등록 없이 개인이 운영" 수정, 1항 구매 내역·광고 SDK 수집 정보, 2항 "광고 목적으로 사용하지 않음" 수정
  - 3항 거래 기록 보존 예외, 4항 Google(애드몹·Play 결제) 추가, 5항 광고 문구 수정, 시행일
- [ ] [Claude] `LegalPage.tsx` 이용약관 — 제2조 사업자 정보, 제5·8조 "무료로 제공" 수정, 유료 상품·환불·청약철회 조항 추가
- [ ] [Claude] 화면과 스토어 설명에 "무료", "광고 없음" 문구가 있는지 검색해 정리
- [ ] [사용자] Play Console: 광고 **있음**, 광고 ID 신고, 데이터 보안(구매 내역, 기기 ID, 대략적 위치, 앱 상호작용, 진단 / **공유 예**)
- [ ] [사용자] 앱 공지사항으로 방침 변경 사전 안내

## 4. 예상 문제와 해결

### 광고
| 문제 | 해결 |
|---|---|
| 배너는 WebView **위에 뜨는 네이티브 화면**이라 HTML z-index로 못 가림. 앱 잠금 화면·팝업·메뉴 위에도 광고가 보임 | 앱 잠금, 로그인 전, 마이페이지, 팝업, 사이드 메뉴가 열리면 `hideBanner()`, 닫히면 `resumeBanner()` |
| 키보드가 열리면 배너가 입력칸을 가림 | 키보드가 열린 동안 숨김 |
| 폴드·플립·회전 때 배너 크기가 달라짐. 화면이 EdgeToEdge라 하단 내비게이션과 겹칠 수 있음 | 적응형 배너 + `bannerAdSizeChanged`로 `--ad-height` 갱신. 플립 커버처럼 낮은 화면은 광고 없음 |
| 버튼 근처 배너는 실수 클릭을 유발 → 애드몹 정책 위반 | 배너와 버튼 사이 간격 확보, 콘텐츠를 덮지 않음 |
| 개발 중 본인 클릭 → 계정 정지 | 개발 빌드는 테스트 광고 ID만. 출시 후 본인 폰은 테스트 기기로 등록 |
| 구매자에게 시작할 때 광고가 잠깐 보임 | 구매 상태를 확인하기 **전에는 광고를 띄우지 않음**. 마지막 상태는 기기에 저장 |
| 앱 ID가 빠지면 시작하자마자 종료될 수 있음 | 릴리스 빌드로 실행 확인 |
| 출시 후 광고 문제 발생 | `ADS_ENABLED=false`로 push → 앱 업데이트 없이 전체 끄기 |
| `app-ads.txt`가 확인 안 됨. `pages.dev` 같은 공용 도메인 지원 여부는 문서에 없음 | 애드몹에서 상태 확인(최소 24시간 뒤). 계속 실패하면 개인 도메인 연결 검토 |

### 결제
| 문제 | 해결 |
|---|---|
| **3일 안에 승인하지 않으면 자동 환불** | 서버 검증 직후 서버가 승인, 실패분은 크론이 재시도 |
| 결제는 됐는데 통신 오류로 서버에 기록 안 됨 | 앱 시작·복귀 때 `getPurchases()`로 미처리 구매를 찾아 다시 검증 |
| 보류 결제: 플러그인이 `PURCHASE_PENDING`으로 거절 처리 | "결제 확인 중" 안내. 완료되면 위의 재검증으로 지급. `PENDING` 상태에서는 지급 금지 |
| 구글 계정 하나로 앱 계정 여러 개에서 복원 | 토큰 UNIQUE. 이미 다른 계정에 연결돼 있으면 거절하고 문의 안내 |
| 탈퇴 후 재가입한 구매자 | `user_id`가 NULL인 구매는 새 계정에 다시 연결 허용 |
| 탈퇴하면 "즉시 파기"인데 거래 기록 보존 의무가 있음(전자상거래법상 대금결제 기록 5년으로 알려짐, 착수 때 확인) | 회원 연결만 끊고 최소 기록 보관, 방침에 명시 |
| 환불받고도 광고 제거가 유지됨 | 크론으로 해제. 직접 환불할 때는 Play Console에서 **사용 권한 취소**를 함께 선택해야 조회됨 |
| 앱 변조로 구매 위조 | 앱의 말은 믿지 않고 서버가 Google에 확인한 결과만 사용 |
| 웹 로그인 화면에서 결제 시도 | 구매 버튼은 앱에서만 표시. 구매 상태는 계정에 저장 |

### 배포 (이 프로젝트 특유)
| 문제 | 해결 |
|---|---|
| **main에 push하면 OTA로 구버전 앱에도 새 화면이 내려감** → 플러그인이 없어 오류 | 모든 호출 전에 `Capacitor.isPluginAvailable()` 확인, 없으면 광고·구매 카드 숨김. `minNativeBuild`를 올리면 구버전이 필수 업데이트로 막히므로 올리지 않음 |
| push 즉시 방침이 공개되어 실제 앱과 시점이 어긋남 | 별도 브랜치에서 작업, 아래 순서대로 병합 |
| 릴리스 빌드(`minifyEnabled true`)에서만 크래시 — Room 사례 있음 | 디버그만 보지 말고 **릴리스 .aab를 내부 테스트로 설치**해 확인 |
| 서비스 계정 권한이 바로 적용 안 될 수 있음 | 코드 작업 전에 미리 만들어 둠 |

## 5. 출시 순서

1. 0번 항목 해결, 3-1 콘솔 준비, 1번 결정 확정
2. 브랜치에서 서버·앱·문서 작업 → lint / typecheck / build
3. 원격 D1에 마이그레이션 적용, 시크릿 등록
4. `ADS_ENABLED=false`로 main 병합 (이때 방침·약관 공개) → `app-ads.txt` 확인
5. 릴리스 .aab를 내부 테스트에 올림 → 상품 생성 → 아래 테스트
6. Play Console 신고 수정 + 프로덕션 검토 제출
7. 게시되면 `ADS_ENABLED=true`, `ota.config.json`의 `latestNativeBuild` 올림
8. 며칠간 크래시, 애드몹 정책 알림, 미승인 구매 확인

## 6. 출시 전 테스트

- [ ] 테스트 배너가 나오고 본문·버튼을 가리지 않음 (일반 폰, 폴드 펼침/접힘, 태블릿, 회전)
- [ ] 앱 잠금·팝업·메뉴·키보드가 열리면 배너가 사라지고, 닫으면 돌아옴
- [ ] 테스트 구매 → 배너 즉시 제거 → 앱 재시작 후에도 유지
- [ ] 결제 직후 통신 차단 → 다시 켜면 자동 지급
- [ ] 결제 취소, 결제 거절, 보류 결제
- [ ] 재설치 후 로그인 → 유지 / 구매 복원
- [ ] 다른 앱 계정에서 복원 → 거절
- [ ] 환불 → 크론 후 광고 재표시
- [ ] 탈퇴 → 재가입 → 복원
- [ ] 구버전 앱(1.0.2)에서 새 화면이 오류 없이 동작
- [ ] `ADS_ENABLED=false`면 광고가 모두 사라짐

## 출처

- 한국 개발자 요구사항: https://support.google.com/googleplay/android-developer/answer/6223646
- 계정 정보·주소 공개: https://support.google.com/googleplay/android-developer/answer/13634081
- 수수료: https://support.google.com/googleplay/android-developer/answer/16954621
- 애드몹 앱 심사: https://support.google.com/admob/answer/10564477
- app-ads.txt: https://support.google.com/admob/answer/9363762
- 애드몹 데이터 수집: https://developers.google.com/admob/android/privacy/play-data-disclosure (구버전 SDK 기준 문서 — 플러그인은 Next-Gen SDK 1.7.0이라 해당 문서를 다시 확인)
- 구매 검증: https://developers.google.com/android-publisher/api-ref/rest/v3/purchases.productsv2
- 구매 승인: https://developers.google.com/android-publisher/api-ref/rest/v3/purchases.products/acknowledge
- 환불 조회: https://developers.google.com/android-publisher/voided-purchases
- 결제 보안: https://developer.android.com/google/play/billing/security
