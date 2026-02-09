# Business Email Translator | 비즈니스 이메일 번역기

독일에서 일하는 엔지니어를 위한 간단명료한 한국어 ↔ 영어 비즈니스 이메일 번역기

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)

## 🎯 주요 기능

- ✉️ **양방향 번역**: 한국어 ↔ 영어 실시간 번역
- 🎨 **3가지 톤 선택**: 공식적 / 중립적 / 친근한
- 🤖 **2가지 AI 엔진**: ChatGPT & Gemini API 지원
- 💾 **번역 히스토리**: 최근 50개 번역 자동 저장
- 🎯 **비즈니스 특화**: 간단명료한 비즈니스 영어에 최적화
- 🌙 **다크 모드**: 눈이 편한 프리미엄 다크 테마
- ⚡ **빠른 복사**: 원클릭으로 클립보드에 복사

## 🚀 시작하기

### 1. API 키 준비

#### Gemini API (권장)
1. [Google AI Studio](https://makersuite.google.com/app/apikey) 방문
2. "Create API Key" 클릭
3. API 키 복사

#### ChatGPT API
1. [OpenAI Platform](https://platform.openai.com/api-keys) 방문
2. "Create new secret key" 클릭
3. API 키 복사 (이후 다시 볼 수 없으니 안전하게 보관)

### 2. 실행 방법

#### 방법 1: 로컬에서 직접 실행 (권장)
```bash
# 브라우저로 index.html 파일 열기
start index.html
```

#### 방법 2: 로컬 서버 실행
```bash
# Python이 설치되어 있다면
python -m http.server 8000

# 브라우저에서 접속
# http://localhost:8000
```

### 3. 설정

1. 상단의 **AI 엔진** 드롭다운에서 `Gemini API` 또는 `ChatGPT API` 선택
2. **API 키 입력란**에 복사한 API 키 붙여넣기
3. **저장** 버튼 클릭
4. 상태 표시가 **"API 준비 완료"**로 변경되면 사용 가능! ✅

## 📖 사용 방법

### 기본 번역

1. **왼쪽 텍스트 영역**에 번역할 이메일 입력
2. **톤 선택** (공식적/중립적/친근한)
3. **번역하기** 버튼 클릭
4. 오른쪽에 번역된 결과 확인

### 단축키

- **번역**: `Ctrl + Enter` (텍스트 영역에서)
- **복사**: 각 패널의 복사 버튼 클릭
- **지우기**: 각 패널의 휴지통 버튼 클릭

### 언어 전환

- 중앙의 **화살표 버튼** 클릭하면 영어 → 한국어로 전환됩니다
- 입력된 텍스트도 자동으로 위치가 바뀝니다

### 번역 히스토리

- 모든 번역은 자동으로 저장됩니다
- 히스토리 항목을 클릭하면 다시 불러올 수 있습니다
- **전체 삭제** 버튼으로 모든 히스토리 삭제 가능

## 💡 사용 팁

### 1. 톤 선택 가이드

| 톤 | 사용 상황 | 예시 |
|---|---|---|
| **공식적** | 처음 연락, 상급자, 공식 문서 | "We would like to request...", "Please kindly..." |
| **중립적** | 일반적인 업무 이메일 | "Could you please...", "I'd like to..." |
| **친근한** | 친한 동료, 편한 관계 | "Can you...", "Let me know..." |

### 2. 더 나은 번역을 위한 팁

✅ **DO (추천)**
- 완전한 문장으로 작성
- 핵심 내용을 간결하게
- 맥락 정보 포함 (프로젝트명, 날짜 등)

❌ **DON'T (비추천)**
- 단편적인 단어만 입력
- 너무 긴 문장 (한 문단씩 번역 권장)
- 은어나 슬랭 사용

### 3. 예시

#### 한국어 입력 예시:
```
안녕하세요 Thomas,

지난주에 요청하신 프로젝트 문서를 첨부해 드립니다.
내일까지 검토 부탁드리며, 질문 있으시면 언제든 연락 주세요.

감사합니다.
```

#### 영어 번역 결과 (공식적 톤):
```
Dear Thomas,

I am writing to share the project documentation you requested last week.
I would appreciate it if you could review it by tomorrow.
Please feel free to contact me if you have any questions.

Best regards,
```

## 🔧 고급 설정

### API 키 변경

1. 새로운 API 키를 입력란에 붙여넣기
2. **저장** 버튼 클릭
3. 이전 키는 자동으로 덮어씌워집니다

### 데이터 관리

- API 키와 히스토리는 **브라우저의 localStorage**에 저장됩니다
- 개인정보는 외부로 전송되지 않습니다 (API 통신 제외)
- 브라우저 데이터를 삭제하면 모두 초기화됩니다

## 🔒 보안 및 개인정보

### 안전한 사용을 위해:

1. **API 키 보안**
   - API 키는 절대 다른 사람과 공유하지 마세요
   - 공용 컴퓨터에서는 사용 후 브라우저 데이터 삭제

2. **데이터 저장**
   - 번역 내용은 로컬에만 저장됩니다
   - 서버로 전송되는 데이터: 번역할 텍스트만 (API 통신)

3. **API 사용료**
   - Gemini API: 무료 한도 있음 (월 60회 요청)
   - ChatGPT API: 사용량에 따라 과금 ([요금표 확인](https://openai.com/pricing))

## 🎨 기능 상세

### 지원 기능

- ✅ 실시간 양방향 번역
- ✅ 글자 수 카운터
- ✅ 원클릭 복사
- ✅ 텍스트 삭제
- ✅ 번역 히스토리 (최대 50개)
- ✅ 3가지 톤 선택
- ✅ 로딩 인디케이터
- ✅ 토스트 알림
- ✅ 반응형 디자인 (모바일 지원)
- ✅ 다크 모드

### 브라우저 지원

- ✅ Chrome 90+
- ✅ Edge 90+
- ✅ Firefox 88+
- ✅ Safari 14+

## 🛠 문제 해결

### 번역이 안 돼요

1. **API 키 확인**
   - 올바른 API 키를 입력했는지 확인
   - 상태 표시가 "준비 완료"인지 확인

2. **인터넷 연결**
   - 인터넷 연결이 정상인지 확인

3. **API 한도**
   - Gemini: 무료 한도 초과 확인
   - ChatGPT: 계정 잔액 확인

### 번역 품질이 안 좋아요

1. **톤 조정**: 다른 톤으로 시도해보세요
2. **문장 분리**: 긴 문장은 나눠서 번역
3. **AI 엔진 변경**: Gemini ↔ ChatGPT 전환 시도

### API 키를 분실했어요

- **Gemini**: [Google AI Studio](https://makersuite.google.com/app/apikey)에서 재발급
- **ChatGPT**: [OpenAI Platform](https://platform.openai.com/api-keys)에서 새 키 생성

## 📝 라이선스

MIT License - 자유롭게 사용, 수정, 배포 가능합니다.

## 🤝 기여

이슈나 개선 제안은 언제든 환영합니다!

## 📧 문의

문제가 있거나 궁금한 점이 있으시면 이슈를 등록해주세요.

---

**Made with ❤️ for Engineers in Germany**

🇰🇷 → 🇩🇪 → 🇬🇧
