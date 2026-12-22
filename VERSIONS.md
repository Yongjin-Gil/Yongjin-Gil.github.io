# Yongjin’s Lab · 배포 이력

[공개 홈페이지](https://yongjin-gil.github.io/) · [영문판](https://yongjin-gil.github.io/en/) · [프로젝트 소개](README.md)

| 버전 | 고정된 소스 | 변경 내용 |
| --- | --- | --- |
| 8-7.1c | 연구 프로젝트 | 후보 인핸서와 상하위 조절 관계 탐색 목적 명시, APA 7판 참고문헌 |
| 8-7.1b | [국문 HTML](index.html) · [영문 HTML](en/index.html) | About Me와 Credentials 여백 절반 복원 |
| 8-7.1 | [국문 HTML](index.html) · [영문 HTML](en/index.html) | 검토본 · 소개 및 자격증 여백, 초록 원문, SSAFY, 연구 출처와 고찰, 팀 시연과 인사평가 기획 예시, 연구 관심사, 영문 표현 수정 |
| 8-7 | [국문 HTML](https://github.com/Yongjin-Gil/Yongjin-Gil.github.io/blob/d6c58b1035340a50d999d7e2e4cabedda96fe45e/index.html) · [영문 HTML](https://github.com/Yongjin-Gil/Yongjin-Gil.github.io/blob/d6c58b1035340a50d999d7e2e4cabedda96fe45e/en/index.html) · [전체 소스](https://github.com/Yongjin-Gil/Yongjin-Gil.github.io/tree/d6c58b1035340a50d999d7e2e4cabedda96fe45e) | 모바일 탐색, 소품 표시, 사원증 사진 통일, 언어별 URL, 리소스 분리, 검색·공유 메타데이터, 75초 영상 |
| 8-4D-2 | [작업 기준본](https://github.com/Yongjin-Gil/Yongjin-Gil.github.io/tree/5720efd178b3b85a7c5a6c7895630bbc611e626e) | 여섯 개발 프로젝트와 초기 51초 메이킹 필름. 중간 작업본 |
| 8-7 직전 | [국문 HTML](https://github.com/Yongjin-Gil/Yongjin-Gil.github.io/blob/5565406d4f90d5525fd7bfd9cf6b3cb55d3ae31c/index.html) · [전체 소스](https://github.com/Yongjin-Gil/Yongjin-Gil.github.io/tree/5565406d4f90d5525fd7bfd9cf6b3cb55d3ae31c) | 이전 공개 홈페이지. 복원 기준점 |

## 관리 방법

- `main`에서 공개본을 관리한다. 변경은 작업 브랜치에서 검수하고, 배포할 때 최신 버전을 이 표 위에 추가한다.
- `archive/before-8-7`과 `archive/v8-7`은 당시 상태를 보존한다. 특정 시점의 파일은 위 커밋 링크로 확인한다.
- 배포용 HTML은 이미지, JS, CSS, 음원을 참조한다. 예전 버전을 실행하려면 해당 커밋의 전체 소스를 내려받고 루트에서 `python3 -m http.server 8000`을 실행한다.
- 복원할 때는 현재 main에서 새 브랜치를 만들고, 해당 시점의 국문·영문 HTML과 연결된 리소스를 함께 복구한다. 이후 추가된 파일과 문서 변경을 검토한 뒤 새 커밋으로 반영한다. 기존 이력은 유지한다.

## 배포 검수

홈, 영문, 프로젝트 직접 링크, 주야간 전환, 논문 그림, 영상과 음원을 확인한다. 모바일에서는 소품 버튼과 패널 닫기, 언어 전환 후 새로고침도 확인한다.


### 8-7.1 자료 출처

- [Seven Days Away 팀 쇼케이스](https://github.com/leetin234/seven-days-away-showcase) · [시연 원본](https://github.com/leetin234/portfolio/blob/main/media/sda.mp4)과 장면 3컷. 개인 담당 작업은 Day 3 조식당 그래픽과 UI로 구분했습니다.
- 첫 출근 연구소의 배점과 피드백은 기획안 초안에 수록된 예시입니다.

