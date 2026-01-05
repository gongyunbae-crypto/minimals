# 프로젝트 개발 현황 보고서: 해시뮤직 미니멀 싱글 현황 관리

## 1. 프로젝트 개요

- **프로젝트 명**: 해시뮤직 미니멀 싱글 현황 관리 (HashMusic Project Tracker)
- **최종 업데이트**: 2026-01-05
- **현재 버전**: v1.0.0 (배포 완료)

## 2. 주요 기능

- **음원 제작 파이프라인 관리**: 뉴진스, 아이브 등 아티스트별 싱글 제작 상황 추적.
- **6단계 실시간 체크리스트**:
  - 행정 처리, MR/가이드, 녹음 완료, 믹싱/마스터링, 자료 취합, 유통 접수.
- **스마트 대시보드**: 녹음 대기, 믹싱 중, 발매 완료 통계 실시간 제공.
- **일정 관리**: 녹음 및 발매 예정일 설정 및 D-Day 자동 계산 (지연 시 시각적 경고).
- **결과물 연동**: 유튜브, 멜론 등 발매 결과물 다이렉트 링크 지원.

## 3. 기술 스택

- **Frontend**: React 19, Vite, Tailwind CSS v4
- **Icons & UI**: Lucide React
- **Utility**: date-fns (날짜 연산), clsx/tailwind-merge
- **Deployment**: Vercel

## 4. 배포 및 인프라 정보

- **운영 환경 주소**: [https://minimals-beta.vercel.app](https://minimals-beta.vercel.app)
- **소스 코드 저장소**: [https://github.com/gongyunbae-crypto/minimals.git](https://github.com/gongyunbae-crypto/minimals.git)

## 5. 유지보수 가이드 (업데이트 방법)

1. 코드 수정 완료
2. 터미널 명령 실행:
   ```powershell
   git add .
   git commit -m "수정 내용 내용"
   git push
   ```
3. 약 1분 후 웹사이트 자동 반영 확인

## 6. 향후 개선 아이디어 (Optional)

- 사용자 인증 (로그인 기능) 추가
- 실제 데이터베이스(Firebase, Supabase 등) 연동을 통한 데이터 영구 보존
- 팀원별 알림 기능 (슬랙/카카오톡 연동)
