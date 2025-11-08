# 구술 모의 테스트

제주항공 구술 모의 테스트 웹 애플리케이션입니다.

## 기능

- 카테고리별 질문 랜덤 출제
- 정답 확인 기능
- 중복 없는 랜덤 질문 제공
- 팝업 창으로 테스트 진행
- 진행 상황 표시

## 기술 스택

- Next.js 14 (App Router)
- TypeScript
- TailwindCSS
- React 18

## 설치 및 실행

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev

# 프로덕션 빌드
npm run build

# 프로덕션 서버 실행
npm start
```

## 프로젝트 구조

```
jeju-air/
├── app/                          # Next.js App Router
│   ├── layout.tsx               # 루트 레이아웃
│   ├── page.tsx                 # 메인 페이지
│   └── test/[categoryId]/page.tsx  # 질문 페이지
├── components/
│   └── CategoryList.tsx         # 카테고리 리스트 컴포넌트
├── data/
│   └── questions.json           # 질문 데이터
├── lib/
│   └── utils.ts                 # 유틸리티 함수
└── public/
    └── jejuaire.png            # JEJUair 로고
```

## 사용 방법

1. 메인 페이지에서 원하는 카테고리를 선택합니다.
2. 팝업 창이 열리면 랜덤으로 질문이 표시됩니다.
3. "정답 보기" 버튼을 클릭하여 정답을 확인합니다.
4. "다음 질문" 버튼을 클릭하여 다음 질문으로 넘어갑니다.
5. 모든 질문을 완료하면 "시험 종료" 버튼이 표시됩니다.

## 브랜드 컬러

- 주황색: `#F76B23` (jeju-orange)
- 하늘색: `#00AEEF` (jeju-blue)

## 라이선스

이 프로젝트는 사이드 프로젝트용으로 제작되었습니다.

