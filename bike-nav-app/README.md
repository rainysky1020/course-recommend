# 자전거 경로 네비게이션 앱

대한민국에서 한 지점에서 다른 지점까지 자전거로 이동할 수 있는 최단 경로를 찾아주는 웹 애플리케이션입니다.

## 주요 기능

- 출발지 및 도착지 검색 (Kakao 장소 검색 API 사용)
- 자전거 경로 표시
- 예상 거리 및 소요 시간 계산
- 지도 상에 경로 시각화

## 기술 스택

- React 19
- Vite
- Kakao Map API

## 설치 및 실행

### 1. 의존성 설치

```bash
npm install
```

### 2. Kakao Map API 키 설정

1. [Kakao Developers](https://developers.kakao.com/)에 접속하여 계정을 생성합니다.
2. 애플리케이션을 등록하고 JavaScript 키를 발급받습니다.
3. `index.html` 파일을 열어 `YOUR_APP_KEY`를 발급받은 키로 변경합니다:

```html
<script type="text/javascript" src="//dapi.kakao.com/v2/maps/sdk.js?appkey=YOUR_APP_KEY&libraries=services"></script>
```

### 3. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 http://localhost:5173 을 열어 앱을 확인할 수 있습니다.

## 사용 방법

1. **출발지 입력**: 상단의 "출발지" 입력란에 출발할 장소를 검색합니다.
2. **도착지 입력**: "도착지" 입력란에 도착할 장소를 검색합니다.
3. **경로 확인**: 출발지와 도착지를 모두 선택하면 자동으로 경로가 표시되고, 예상 거리와 소요 시간이 계산됩니다.
4. **초기화**: "초기화" 버튼을 클릭하여 모든 선택을 초기화할 수 있습니다.

## 빌드

```bash
npm run build
```

빌드된 파일은 `dist` 폴더에 생성됩니다.

## 참고 사항

- 현재 버전은 직선 거리를 기반으로 경로를 표시합니다.
- 실제 도로 경로를 표시하려면 Kakao의 길찾기 API 또는 다른 라우팅 서비스를 추가로 통합해야 합니다.
- 자전거 평균 속도는 15km/h로 가정하여 소요 시간을 계산합니다.

## 라이선스

MIT
