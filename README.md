# korean-realestate-registry — 부동산 등기부등본 검색·열람·발급 (Korean real estate registry search and issuance)

[![npm](https://img.shields.io/npm/v/korean-realestate-registry.svg)](https://www.npmjs.com/package/korean-realestate-registry) [![license](https://img.shields.io/npm/l/korean-realestate-registry.svg)](LICENSE)

**부동산 등기부등본을 검색하고 열람·발급(PDF)하는 Node.js 라이브러리.** Search Korean real estate registry records and request viewing or issuance as PDF.

의존성 없음 · Node.js 18+ · TypeScript 타입 포함 · ESM/CommonJS 지원

[에이픽 사이트](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-realestate-registry) · [인증키 발급](https://apick.app/my_page?utm_source=github&utm_medium=lib&utm_campaign=korean-realestate-registry) · [개발가이드](https://apick.app/dev_guide/registry_realestate_search?utm_source=github&utm_medium=lib&utm_campaign=korean-realestate-registry) · [REST 연동 가이드](https://apick.app/dev_guide/start?utm_source=github&utm_medium=lib&utm_campaign=korean-realestate-registry) · [전체 API](https://apick.app/all_products_list?utm_source=github&utm_medium=lib&utm_campaign=korean-realestate-registry)

> 이 기능은 [에이픽(APICK)](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-realestate-registry)의 일부입니다. **인증키 하나로 계좌·신분증·사업자·등기·차량·부동산·택배·OCR·AI 생성까지 에이픽의 모든 API를 그대로 쓸 수 있습니다.**

## 30초 시작

```bash
npm install korean-realestate-registry
```

```js
const { searchRealestateRegistry } = require('korean-realestate-registry');

// 인증키는 APICK_API_KEY 환경변수 또는 { apiKey } 옵션으로 전달합니다.
const result = await searchRealestateRegistry({ query: 'sample-query', queries: 'sample-queries' });
console.log(result.data);
```

## 에이픽 인증키 발급받기

1. [에이픽 사이트](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-realestate-registry)에서 회원가입합니다. 승인·심사·계약은 없고, 가입하면 무료 포인트가 지급됩니다.
2. 로그인한 뒤 [마이페이지](https://apick.app/my_page?utm_source=github&utm_medium=lib&utm_campaign=korean-realestate-registry)의 내 정보에서 API 인증키를 발급받아 복사합니다.
3. 터미널에서 환경변수로 등록합니다. 코드에는 키를 직접 적지 않는 것을 권장합니다.

```bash
# macOS / Linux
export APICK_API_KEY=YOUR_API_KEY

# Windows PowerShell
$env:APICK_API_KEY = "YOUR_API_KEY"
```

같은 인증키로 이 패키지뿐 아니라 에이픽의 모든 API를 쓸 수 있습니다. 시작 방법은 [시작하기 가이드](https://apick.app/dev_guide/start?utm_source=github&utm_medium=lib&utm_campaign=korean-realestate-registry)에서 자세히 볼 수 있습니다.

## 먼저 요금 없이 체험하기

1. [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-realestate-registry)에 가입하고 인증키를 발급받습니다. 가입하면 무료 포인트가 지급됩니다.
2. `{ test: true }` 옵션을 주면 요금이 차감되지 않는 고정 응답으로 연동을 확인할 수 있습니다. 응답 값은 형식 확인용 예시이며 실제 조회 결과가 아닙니다.

```js
await searchRealestateRegistry({ query: 'sample-query', queries: 'sample-queries' }, { test: true });
```

## REST API 로 직접 호출하기 (RESTful 연동 가이드)

라이브러리 없이 어떤 언어에서든 HTTP 로 호출할 수 있습니다. 요청 주소는 `https://apick.app` 이고, 인증은 `Authorization: Bearer <인증키>` 헤더로 합니다. 주소 끝에 `/test` 를 붙이면 요금 없이 응답 형식을 확인할 수 있습니다.

**부동산 등기 검색** — 요금 없이 먼저 확인(`/test`):

```bash
curl -X POST https://apick.app/rest/registry_realestate_search/test \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"query":"sample-query","queries":"sample-queries"}'
```

실제 호출은 같은 요청에서 주소의 `/test` 만 빼면 됩니다:

```bash
curl -X POST https://apick.app/rest/registry_realestate_search \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"query":"sample-query","queries":"sample-queries"}'
```

- 성공하면 JSON(또는 PDF 파일)이 오고, 오류는 HTTP 상태와 `error` 정보로 옵니다. 오류 응답은 요금이 차감되지 않습니다.
- 모든 입력값·응답 예시·오류 코드는 [부동산 등기 검색 개발가이드](https://apick.app/dev_guide/registry_realestate_search?utm_source=github&utm_medium=lib&utm_campaign=korean-realestate-registry)에 있습니다.

## 라이브러리로 바로 호출하기

먼저 `npm install korean-realestate-registry` 를 한 뒤 한 줄로 응답을 확인해 볼 수 있습니다(Node.js 18+).

```bash
node -e "require('korean-realestate-registry').searchRealestateRegistry({'query':'sample-query','queries':'sample-queries'}, { test: true }).then(console.log)"
```

코드에서는 인증키를 환경변수(`APICK_API_KEY`)로 두면 옵션 없이 바로 호출됩니다.

```js
const { searchRealestateRegistry } = require('korean-realestate-registry');

const result = await searchRealestateRegistry({ query: 'sample-query', queries: 'sample-queries' });
console.log(result);
```

## 제공 함수

| 함수 | 설명 | 판매가 |
| --- | --- | --- |
| `searchRealestateRegistry()` | 부동산 등기 검색 | 40P |
| `requestRealestateRegistry()` | 부동산 등기 열람·발급 접수 | 1300P |
| `getRealestateRegistryResult()` | 부동산 등기 결과 조회 | 개발가이드 참고 |
| `waitForResult(id)` | 접수한 작업이 끝날 때까지 기다려 결과를 돌려줍니다 | - |

요금은 실제 호출 기준으로 차감되며 오류 응답은 차감되지 않습니다. 자세한 단가와 규칙은 개발가이드를 확인하세요.

### `searchRealestateRegistry(input, options?)` — 부동산 등기 검색

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `query` | string | 선택 | 도로명주소, 지번주소 또는 부동산고유번호 14자리입니다. 앞뒤 공백을 뺀 길이가 2~120자여야 합니다. 공백·하이픈을 뺀 값이 숫자 14자리이면 부동산고유번호로 찾습니다. 예: `서울특별시 예시구 예시로 123` |
| `queries` | string[] | 선택 | 지번·주소·고유번호를 1~50건 담은 배열입니다. 각 항목은 `query`와 같은 규칙(2~120자)을 따르고, 50건을 넘는 항목은 무시합니다. 보내기 전에 중복을 꼭 제거하세요. 같은 주소를 두 번 넣으면 두 번 검색하고 같은 결과를 순서대로 돌려주며, 과금도 검색어 건수만큼(P × 건수) 정상 청구됩니다(중복 제거·환불 없음). `query`와 함께 보내면 `queries`를 씁니다. 응답은 `data.queries[]`에 검색어별 결과가 순서대로 옵니다. 지번은 시·도 명칭을 넣어 보내고, 결과가 비면 시·도를 빼거나 동과 번지를 띄운 형태로 다시 보내세요. 예: `["광주광역시 광산구 송대동 13-1","서울특별시 중구 세종대로 110"]` |

### `requestRealestateRegistry(input, options?)` — 부동산 등기 열람·발급 접수

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `query` | string | 조건부 | 검색 때 쓴 주소 또는 부동산고유번호입니다(2~120자). `pin`이 없으면 필수입니다. 주소로 접수하면 입력 주소와 정확히 맞는 등기부 중 맨 위 대상을 발급합니다(아래 '주소로 접수할 때 대상 정하기'). |
| `pin` | string | 조건부 | 부동산고유번호 14자리입니다. 검색 결과의 `pin`을 넣으면 그 대상을 정확히 지정합니다. 특정 건물·호실을 받으려면 `pin` 접수를 권장합니다. |
| `index` | integer | 선택 | 주소(`query`)로 접수할 때 입력 주소와 맞는 등기부 중 몇 번째를 발급할지 정합니다(1~20). 기본 1(맨 위). |
| `usage` | string | 선택 | `view`(열람) 또는 `issue`(발급). 기본 `view`. |
| `record_scope` | string | 선택 | `all`(전부) / `part`(일부). 기본 `all`. |
| `include_cancelled` | boolean | 선택 | 말소사항 포함 여부입니다. 기본 `true`. |
| `publish_resident_no` | boolean | 선택 | 주민등록번호 공개 여부입니다. 기본 `false`. |
| `idempotency_key` | string | 선택 | 같은 요청을 두 번 발급·과금하지 않도록 막는 키(8~128자)입니다. 네트워크 오류로 다시 보낼 때 같은 값을 쓰면 추가 과금 없이 기존 작업의 PDF를 돌려줍니다. 생략해도 같은 요청을 다시 보내면 기존 작업을 그대로 돌려주며, 새로 발급받으려면 새 키를 보내세요. |

### `getRealestateRegistryResult(input, options?)` — 부동산 등기 결과 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `job_id` | string | 필수 | 접수 응답의 job_id 입니다. |
| `format` | string | 선택 | pdf(기본) 또는 json 입니다. |

## 옵션

```js
{ apiKey, test, baseUrl, timeoutMs }
```

- `apiKey` — 생략하면 `APICK_API_KEY` 환경변수를 사용합니다.
- `test` — `true` 이면 요금 없는 고정 응답으로 호출합니다.
- 실패하면 `ApickError`(`status`, `code`, `message`, `response`)를 던집니다.

## 접수형 작업 기다리기 — `waitForResult`

```js
const { requestRealestateRegistry, waitForResult } = require('korean-realestate-registry');
const accepted = await requestRealestateRegistry({ query: 'sample-query' });
const result = await waitForResult(accepted.data.job_id);
```

## AI 에이전트로 쓰기

Claude·Cursor 같은 MCP 클라이언트에서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp)로 에이픽 도구를 바로 쓸 수 있습니다.

## 에이픽 하나로 모든 API

이 패키지는 에이픽이 제공하는 수많은 API 중 하나입니다. 같은 인증키로 다른 기능을 추가해도 새 계약·새 심사·새 연동 방식이 필요 없습니다.

- **가입 한 번으로 시작** — 승인·심사·계약 없이 회원가입만으로 바로 연동합니다.
- **필요한 기능을 그때그때 추가** — 계좌·본인 확인, 사업자·기업 정보, 등기부등본, 차량·부동산, 택배, 주소, 문서 OCR, 음성·이미지·영상 생성까지 모두 같은 인증키와 같은 요청 형식입니다.
- **쓴 만큼만, 가격은 모두 공개** — 월 고정비 없이 건당 판매가를 먼저 확인하고, 정상 처리된 요청에만 포인트가 차감됩니다.
- **체험부터 무료로** — `test: true` 옵션은 요금 없이 응답 형식을 확인합니다.
- **개발자도, 비개발자도** — REST·npm 라이브러리·AI 도구(MCP)로 같은 요금에 연결하고, 개발 없이 사이트에서 바로 쓰는 업무도 있습니다.

[에이픽에서 전체 API 보기](https://apick.app/all_products_list?utm_source=github&utm_medium=lib&utm_campaign=korean-realestate-registry) · [다른 기능별 패키지 모음](https://github.com/lead788/awesome-korean-api)

## 자주 묻는 질문

**열람과 발급의 차이는 무엇인가요?**

접수할 때 index 로 열람 또는 발급을 고르며 결과는 PDF 로 받습니다.

**결과는 어떻게 받나요?**

접수 후 job_id 로 결과를 조회합니다. waitForResult() 가 처리 완료까지 기다립니다.

**주소 대신 고유번호로도 접수할 수 있나요?**

검색 함수로 고유번호(pin)를 확인한 뒤 pin 으로 접수하면 대상이 정확히 정해집니다.

## 함께 쓰는 라이브러리

| 패키지 | npm | GitHub |
| --- | --- | --- |
| korean-corp-registry | [npm](https://www.npmjs.com/package/korean-corp-registry) | [GitHub](https://github.com/lead788/korean-corp-registry) |
| korean-building-register | [npm](https://www.npmjs.com/package/korean-building-register) | [GitHub](https://github.com/lead788/korean-building-register) |
| korean-land-register | [npm](https://www.npmjs.com/package/korean-land-register) | [GitHub](https://github.com/lead788/korean-land-register) |

## 링크

- [개발가이드](https://apick.app/dev_guide/registry_realestate_search?utm_source=github&utm_medium=lib&utm_campaign=korean-realestate-registry)
- [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-realestate-registry)
- 통합 SDK: [`apick-api`](https://www.npmjs.com/package/apick-api)

## 라이선스

MIT
