# 아스키코드 변환기 (ASCII · Unicode Hub)

문자와 아스키코드·유니코드·UTF-8·HTML 엔티티·URL 인코딩을 브라우저에서 바로 변환하는 무료 정적 웹사이트입니다. 서버·DB·로그인 없이 GitHub Pages로 호스팅됩니다.

- 라이브 사이트: https://ascii.pe.kr/
- 저장소: https://github.com/nm21205/ascii-unicode-hub

## 주요 기능

| 페이지 | 설명 |
| --- | --- |
| `index.html` | 실시간 문자 ↔ 코드 변환기 (10진수·16진수·8진수·2진수·Unicode U+·JS/CSS 이스케이프·HTML 엔티티·URL 인코딩·UTF-8 바이트), 코드 → 문자 역변환, 급할 때 바로 쓰는 실전 도구(빠른 도구) 섹션 |
| `blank.html` | 공백문자·투명 닉네임 원클릭 복사기 — 한글 채움(ㅤ)·점자 공백(⠀)·제로폭 공백 등, 인스타 줄바꿈/카톡 투명 닉네임 세트, 붙여넣기 검사, 화살표·이모지 복사 |
| `ascii-art.html` | 아스키 아트 만들기 — 사진 → 아스키 아트 변환기(드래그앤드롭·내장 샘플 3종·문자셋·명암 반전·복사·.txt 다운로드), 글자 → 큰 ASCII 배너 생성기(3종 스타일), 인기 텍스트 아트·이모티콘 28종 원클릭 복사 |
| `url-encode.html` | URL 인코딩·디코딩 변환기 — encodeURIComponent / encodeURI / 디코딩 / 폼 디코딩, 문자별 UTF-8·퍼센트 내역, 자주 보는 인코딩 표 |
| `html-entities.html` | HTML 특수문자 엔티티 121개 검색·복사표 — 이름·엔티티·10진/16진 코드·실제 문자, 분류 필터·실시간 검색·클릭 복사 |
| `char-count.html` | 글자수 세기·바이트 계산기 — 공백 포함/제외 글자수, 단어·줄 수, 원고지(200자) 매수, UTF-8·EUC-KR(CP949) 바이트, 문자별 바이트 내역 |
| `emoji.html` | 한글 검색 이모지 복사 사전 — 403종 이모지, 한국어 키워드·영어·유니코드 검색, 카테고리 필터, 최근 복사 조합 바 |
| `base-convert.html` | 2·8·10·16진수 & Base64 변환기 — BigInt 진수 동기화·4비트 묶음 보기, UTF-8 안전 Base64 인코더·디코더·URL-safe 옵션 |
| `ascii-table.html` | 아스키코드 전체 표(0~127), 분류 필터·검색·클릭 복사 |
| `symbols.html` | 특수문자·기호 590여 개 모음, 검색·복사 형식 전환(문자 / HTML 엔티티 / U+) |
| `guides/*.html` | 아스키코드 원리, 유니코드 vs UTF-8과 한글 깨짐, URL 인코딩과 HTML 엔티티, 이스케이프 문자, 제어문자(CR·LF·TAB·ESC) 정리, 한글 깨짐 해결(CSV·EUC-KR), 게임 닉네임·SNS 꾸미기 특수문자 모음 |
| `about.html`, `privacy.html`, `contact.html` | 사이트 소개, 개인정보처리방침(Google AdSense 쿠키 안내 포함), 문의 |
| `robots.txt`, `sitemap.xml` | 검색엔진 수집용 |

## 기술 구성

- 순수 HTML5 + CSS + Vanilla JavaScript (프레임워크·외부 CDN 의존성 없음)
- 모든 변환·검색은 클라이언트에서 처리되며 입력 내용은 서버로 전송되지 않습니다.
- 반응형 레이아웃(모바일·태블릿·PC)

## 로컬 실행

```bash
cd site-ascii-unicode
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000 접속
```

## 배포

`main` 브랜치의 루트(`/`)를 GitHub Pages(`Deploy from a branch`)로 배포합니다. 정적 파일만 올리면 별도 빌드 과정이 없습니다. 개인 도메인 연결이나 Cloudflare Pages 이전도 파일을 그대로 올리는 것만으로 가능합니다.
