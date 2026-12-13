# 안드로이드 앱 (Capacitor) — 빌드 · 출시 · 업데이트

- 패키지명: `com.tungjang.app` (변경 불가)
- 화면은 앱에 내장(`dist/`), API는 `https://budget-3wb.pages.dev/api/*` 호출 (Bearer 토큰 인증)
- 화면 업데이트는 OTA — `git push` 하면 웹 배포와 함께 앱도 다음 실행 때 새 화면으로 바뀜

## 업데이트 운영 규칙

| 바뀐 것 | 할 일 |
|---|---|
| 화면(React `src/`), 서버(`functions/`) | **`git push`만** — CI가 웹 배포 + `app-update/latest.json`·번들 zip 업로드 |
| 네이티브(Capacitor 플러그인 추가/업데이트, 권한, 아이콘, `capacitor.config.ts`) | 아래 "스토어 업로드" 절차 + `versionCode` 올리기 → 스토어 반영 후 `ota.config.json`의 `latestNativeBuild`를 새 `versionCode`로(구버전에 "새 버전" 배너), 새 화면이 새 네이티브 기능을 쓰면 `minNativeBuild`도 올림(구버전은 "업데이트 필수" 배너) |

> `minNativeBuild`를 올리면 그보다 낮은 버전의 앱은 새 화면 번들을 받지 않음 — 새 네이티브 기능을 쓰는
> 화면이 구버전 앱에 내려가 깨지는 것을 막기 위함.
> 새 번들이 실행 직후 문제가 생기면(`notifyAppReady` 미호출) 플러그인이 이전 번들로 자동 롤백함.

## 최초 1회 준비

1. [Android Studio](https://developer.android.com/studio) 설치 (SDK 포함)
2. 서명 키: `%USERPROFILE%\.android-keys\tungjang-upload.jks` (업로드 키, 이미 생성됨)
   - 비밀번호: `android/keystore.properties` (gitignore) / 백업 `%USERPROFILE%\.android-keys\keystore.properties.backup`
   - **두 파일을 반드시 다른 곳(클라우드 드라이브 등)에도 백업**. Play App Signing을 쓰면 분실 시 재설정은 가능하지만 번거로움

## 스토어 업로드용 빌드 (.aab)

```bash
npm run android:sync        # 웹 빌드 + android/ 에 복사
npm run android:open        # Android Studio 열기
```

Android Studio → **Build > Generate Signed App Bundle / APK** 또는 터미널에서:

```bash
cd android && ./gradlew bundleRelease
# 결과: android/app/build/outputs/bundle/release/app-release.aab
```

버전 올리기: `android/app/build.gradle`의 `versionCode`(정수, 매 업로드마다 +1) / `versionName`(표시용)

## 실기기 테스트

USB 디버깅 켠 폰 연결 후 Android Studio ▶ Run, 또는 `npx cap run android`.
WebView 디버깅: PC 크롬 `chrome://inspect`.

## Play Console 체크리스트

- 개인 개발자 계정이면 **비공개 테스트 12명 × 14일** 후 프로덕션 신청 가능
- 앱 액세스: 심사용 테스트 계정(이메일/비밀번호) 제공
- 데이터 보안: 이메일·이름(계정), 금융 정보(사용자가 입력한 거래 내역) 수집 / 전송 시 암호화 / 삭제 요청 가능
- 계정 삭제: 앱 내 마이페이지 → 회원 탈퇴 + 웹 URL(로그인 후 마이페이지) 기재
- 개인정보처리방침 URL: 사이트의 법적 고지 페이지
- 금융 기능 신고: "개인 재무 관리(가계부)" — 대출·결제 기능 없음
- 콘텐츠 등급 설문, 타겟 연령(성인), 스토어 등록정보(아이콘 512, 그래픽 이미지 1024×500, 스크린샷 2장 이상)

## 구조 메모

- `src/lib/native.ts` — 앱 감지, `/api` fetch를 절대 URL + Bearer로 변환, 토큰 저장(Preferences), OTA, 뒤로가기
- `functions/api/_middleware.ts` — `https://localhost`(앱 origin) CORS 허용, Bearer/쿠키 둘 다 인증
- 로그인 응답 토큰은 `X-App-Client: android` 요청에만 포함 (웹은 HttpOnly 쿠키 유지)
- 앱에선 서비스워커·설치 안내·웹 푸시 비활성 — 앱 알림은 FCM (`src/lib/nativePush.ts`, `fcm_tokens`, `workers/shared/fcm.ts`)
- 앱 전용: 엑셀은 공유 시트로 내보내기, 앱 잠금(마이페이지), 스토어 업데이트 배너, 거래 15건 후 리뷰 요청 1회

## 푸시 알림 (FCM) 설정

1. Firebase 콘솔 → 프로젝트의 Android 앱(`com.tungjang.app`) → `google-services.json` 을 `android/app/` 에 두고 재빌드
   (gitignore 대상 아님 — 비밀 정보가 아니라 커밋해도 됨)
2. 서비스계정 키(JSON) 값으로 워커 시크릿 등록 (두 워커 각각):
   ```bash
   cd workers/card-settlement-notifier   # monthly-tax-reporter 도 동일
   npx wrangler secret put FCM_PROJECT_ID     # project_id
   npx wrangler secret put FCM_CLIENT_EMAIL   # client_email
   npx wrangler secret put FCM_PRIVATE_KEY    # private_key (-----BEGIN ... 전체)
   npx wrangler deploy
   ```
3. Play Console 데이터 보안: "기기 또는 기타 ID"(FCM 토큰, 알림 발송 목적, 사용자가 끌 수 있음) 신고
