# GENESIS Main Page Renewal — Interactive Web Portfolio

제네시스(GENESIS) 메인페이지 리뉴얼 프로젝트를 소개하는 **웹 기반 UX/UI Case Study & 풀스크린 프레젠테이션 포트폴리오**입니다.

## 폴더 구조

```text
genesis-renewal-portfolio/
├── index.html               # 11개 독립 섹션(슬라이드) 마크업
├── assets/
│   └── images/              # 대표 차량 및 디테일 비주얼 (교체 가능)
├── css/
│   ├── tokens.css           # 컬러(옵시디언·알라바스터·웜그레이·브론즈), 타이포, 모션 토큰
│   ├── base.css             # 공통 리셋, 상단 내비게이션, 스크롤 리빌
│   ├── slides.css           # 01~11 슬라이드별 독립 스타일
│   └── presentation.css     # 발표 모드(100vw×100dvh, FHD 자동 스케일, 페이드 전환, 컨트롤)
└── js/
    ├── config.js            # 1920×1080 기준 캔버스 및 클릭 제외 셀렉터 설정
    ├── presentation.js      # 발표 모드 엔진 (키보드/클릭 이동, 마지막 장표 고정, ESC 종료)
    ├── interactions.js      # Before/After 슬라이더, Key Experience 탭, 디바이스 뷰 전환, 컬러 복사
    └── main.js              # 일반 모드 스크롤 등장 모션 및 내비게이션 동기화
```

## 실행 방법

별도의 빌드 과정 없이 `index.html`을 브라우저로 바로 열거나, 로컬 정적 서버로 실행할 수 있습니다.

## 발표 모드 조작법

- **진입**: 우측 상단 `발표 모드` 버튼 클릭
- **다음 장표**: 화면 일반 영역 클릭, `→`, `↓`, `Space`
- **이전 장표**: `←`, `↑`, 우측 하단 컨트롤 `←` 버튼
- **발표 종료**: `ESC` 또는 우측 하단 `종료` 버튼
- **인터랙션 요소**: 링크, 버튼, 슬라이더, 탭, `[data-interactive]` 영역 클릭 시 페이지가 넘어가지 않고 해당 기능만 동작합니다.
- **마지막 장표**: 11번 Closing 화면에서는 일반 영역을 클릭해도 1번으로 자동 이동하지 않습니다.

## 콘텐츠 및 에셋 교체 가이드

1. **이미지/영상 교체**: `assets/images/` 폴더의 파일을 교체하거나 `index.html` 내 각 `<section id="slide-XX">`의 `<img>`를 `<video>` 또는 실제 리뉴얼 시안 이미지로 변경하세요.
2. **슬라이드별 문구 수정**: `index.html`은 01~11번 슬라이드가 명확한 주석으로 분리되어 있어 독립적으로 수정할 수 있습니다.
3. **새 인터랙션 추가 시**: 발표 모드에서 클릭해도 장표가 넘어가지 않게 하려면 해당 요소나 부모 컨테이너에 `data-interactive` 속성을 추가하세요.
"# genesis-renewal-portfolio" 
