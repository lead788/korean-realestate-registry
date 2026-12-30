# korean-realestate-registry — 부동산 등기부등본 검색·열람·발급 (Korean real estate registry search and issuance)

[![npm](https://img.shields.io/npm/v/korean-realestate-registry.svg)](https://www.npmjs.com/package/korean-realestate-registry) [![license](https://img.shields.io/npm/l/korean-realestate-registry.svg)](LICENSE)

[![부동산 등기부등본 검색·열람·발급 — 에이픽 API](https://raw.githubusercontent.com/lead788/korean-realestate-registry/main/assets/hero.png)](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-realestate-registry)

**부동산 등기부등본을 검색하고 열람·발급(PDF)하는 Node.js 라이브러리.**

**Search Korean real estate registry records and request viewing or issuance as PDF.**

> **지금 무료로 시작하세요 / Start free now** — [에이픽 회원가입](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-realestate-registry) 한 번이면 무료 포인트로 바로 호출해 볼 수 있고, 더 쓰고 싶을 때만 충전하면 됩니다. / Sign up at [APICK](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-realestate-registry) and call the API right away with free points; top up only when you need more.

의존성 없음 · Node.js 18+ · TypeScript 타입 포함 · ESM/CommonJS 지원

Zero dependencies · Node.js 18+ · TypeScript types included · ESM and CommonJS

[에이픽 사이트 Site](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-realestate-registry) · [인증키 발급 Get a key](https://apick.app/my_page?utm_source=github&utm_medium=lib&utm_campaign=korean-realestate-registry) · [개발가이드 Guide](https://apick.app/dev_guide/registry_realestate_search?utm_source=github&utm_medium=lib&utm_campaign=korean-realestate-registry) · [REST 연동 가이드 REST guide](https://apick.app/dev_guide/start?utm_source=github&utm_medium=lib&utm_campaign=korean-realestate-registry) · [전체 API All APIs](https://apick.app/all_products_list?utm_source=github&utm_medium=lib&utm_campaign=korean-realestate-registry)

> 이 기능은 [에이픽(APICK)](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-realestate-registry)의 일부입니다. **인증키 하나로 계좌·신분증·사업자·등기·차량·부동산·택배·OCR·AI 생성까지 에이픽의 모든 API를 그대로 쓸 수 있습니다.**
>
> This is one feature of [APICK](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-realestate-registry). **One API key gives you every APICK API — account and ID checks, business and corporate data, registry, vehicles, real estate, parcel tracking, OCR and AI generation.**

## 개요 / Overview

`korean-realestate-registry`는 에이픽(APICK) REST API 중 **부동산 등기부등본 검색·열람·발급** 기능을 Node.js 에서 바로 호출하도록 감싼 의존성 없는 클라이언트입니다. 부동산 등기부등본을 검색하고 열람·발급(PDF)하는 Node.js 라이브러리.

- 제공 함수 2개: `searchRealestateRegistry()`, `requestRealestateRegistry()`.
- 대표 함수 `searchRealestateRegistry()` — 부동산 등기 검색 (필수 입력: -).
- 요청과 응답은 JSON 입니다. 인증키는 `APICK_API_KEY` 환경변수 또는 `{ apiKey }` 옵션으로 넘깁니다.
- 요금이 차감되지 않는 `{ test: true }` 체험 호출과, 요금 없는 오류 응답을 제공합니다.

`korean-realestate-registry` is a zero-dependency Node.js client for the **Korean real estate registry search and issuance** feature of the APICK REST API. Search Korean real estate registry records and request viewing or issuance as PDF.

- 2 functions: `searchRealestateRegistry()`, `requestRealestateRegistry()`.
- Main function `searchRealestateRegistry()` — Real estate registry search (required input: -).
- Requests and responses are JSON. Pass the API key with the `APICK_API_KEY` environment variable or the `{ apiKey }` option.
- A free `{ test: true }` mode returns a fixed sample response without charging points; error responses are never charged.

| 함수 Function | 하는 일 | What it does | 요금 Price |
| --- | --- | --- | --- |
| `searchRealestateRegistry()` | 부동산 등기 검색 | Real estate registry search | 40P |
| `requestRealestateRegistry()` | 부동산 등기 열람·발급 접수 | Real estate registry view and issue job request | 1300P |
| `getRealestateRegistryResult()` | 부동산 등기 결과 조회 | Real estate registry lookup result | 개발가이드 참고 / See guide |
| `waitForResult(id)` | 접수한 작업이 끝날 때까지 기다려 결과를 돌려줍니다 | Waits until the submitted job finishes, then returns the result | - |

요금은 실제 호출 기준으로 차감되며 오류 응답은 차감되지 않습니다. / Points are charged per successful call; error responses are free. 자세한 단가는 [개발가이드](https://apick.app/dev_guide/registry_realestate_search?utm_source=github&utm_medium=lib&utm_campaign=korean-realestate-registry)에 있습니다. / Full pricing is in the [developer guide](https://apick.app/dev_guide/registry_realestate_search?utm_source=github&utm_medium=lib&utm_campaign=korean-realestate-registry).

## 30초 시작 / Quick start

```bash
npm install korean-realestate-registry
```

```js
const { searchRealestateRegistry } = require('korean-realestate-registry');

// 인증키는 APICK_API_KEY 환경변수 또는 { apiKey } 옵션으로 전달합니다.
// Pass the API key via the APICK_API_KEY environment variable or the { apiKey } option.
const result = await searchRealestateRegistry({ query: 'sample-query', queries: 'sample-queries' });
console.log(result.data);
```

[![부동산 등기 검색 호출 코드와 응답 샘플](https://raw.githubusercontent.com/lead788/korean-realestate-registry/main/assets/sample.png)](https://apick.app/dev_guide/registry_realestate_search?utm_source=github&utm_medium=lib&utm_campaign=korean-realestate-registry)

## 에이픽 인증키 발급받기 / Get an APICK API key

[![가입부터 첫 호출까지 4단계](https://raw.githubusercontent.com/lead788/korean-realestate-registry/main/assets/flow.png)](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-realestate-registry)

1. [에이픽 사이트](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-realestate-registry)에서 회원가입합니다. 승인·심사·계약은 없고, 가입하면 무료 포인트가 지급됩니다. / Sign up at [APICK](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-realestate-registry). No approval or contract is needed, and free points are granted on sign-up.
2. 로그인한 뒤 [마이페이지](https://apick.app/my_page?utm_source=github&utm_medium=lib&utm_campaign=korean-realestate-registry)의 내 정보에서 API 인증키를 발급받아 복사합니다. / After logging in, copy your API key from [My page](https://apick.app/my_page?utm_source=github&utm_medium=lib&utm_campaign=korean-realestate-registry).
3. 환경변수로 등록합니다. 코드에는 키를 직접 적지 않는 것을 권장합니다. / Store it in an environment variable instead of hard-coding it.

```bash
# macOS / Linux
export APICK_API_KEY=YOUR_API_KEY

# Windows PowerShell
$env:APICK_API_KEY = "YOUR_API_KEY"
```

같은 인증키로 이 패키지뿐 아니라 에이픽의 모든 API를 쓸 수 있습니다. / The same key works for every APICK API. [시작하기 가이드 Getting started](https://apick.app/dev_guide/start?utm_source=github&utm_medium=lib&utm_campaign=korean-realestate-registry)

## 먼저 요금 없이 체험하기 / Try it for free first

[![무료 포인트와 무료 체험 안내](https://raw.githubusercontent.com/lead788/korean-realestate-registry/main/assets/free-start.png)](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-realestate-registry)

`{ test: true }` 옵션(또는 REST 주소 끝의 `/test`)을 주면 포인트가 차감되지 않는 고정 응답으로 연동을 확인할 수 있습니다. 응답 값은 형식 확인용 예시이며 실제 조회 결과가 아닙니다. / With `{ test: true }` (or `/test` at the end of a REST path) you get a fixed sample response and no points are charged. The values are format examples, not real lookup results.

```js
await searchRealestateRegistry({ query: 'sample-query', queries: 'sample-queries' }, { test: true });
```

```bash
node -e "require('korean-realestate-registry').searchRealestateRegistry({'query':'sample-query','queries':'sample-queries'}, { test: true }).then(console.log)"
```

## REST API 로 직접 호출하기 / Call the REST API directly

라이브러리 없이 어떤 언어에서든 HTTP 로 호출할 수 있습니다. 요청 주소는 `https://apick.app`, 인증은 `Authorization: Bearer <인증키>` 헤더입니다. / You can call it from any language over HTTP. Base URL `https://apick.app`, authentication via the `Authorization: Bearer <API key>` header.

**부동산 등기 검색 / Real estate registry search** — 요금 없이 먼저 확인(`/test`) / free check first (`/test`):

```bash
curl -X POST https://apick.app/rest/registry_realestate_search/test \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"query":"sample-query","queries":"sample-queries"}'
```

실제 호출은 같은 요청에서 주소의 `/test` 만 빼면 됩니다. / For a real call, drop `/test` from the URL:

```bash
curl -X POST https://apick.app/rest/registry_realestate_search \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"query":"sample-query","queries":"sample-queries"}'
```

- 성공하면 JSON(또는 PDF 파일)이 오고, 오류는 HTTP 상태와 `error` 정보로 옵니다. 오류 응답은 요금이 차감되지 않습니다. / Success returns JSON (or a PDF file); errors return an HTTP status and `error` details, and are not charged.
- 모든 입력값·응답 예시·오류 코드는 [부동산 등기 검색 개발가이드](https://apick.app/dev_guide/registry_realestate_search?utm_source=github&utm_medium=lib&utm_campaign=korean-realestate-registry)에 있습니다. / Every input, response example and error code is in the [developer guide](https://apick.app/dev_guide/registry_realestate_search?utm_source=github&utm_medium=lib&utm_campaign=korean-realestate-registry).

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### `searchRealestateRegistry(input, options?)` — 부동산 등기 검색 / Real estate registry search

- **하는 일 / Purpose**: 부동산 등기 검색 / Real estate registry search. REST `POST /rest/registry_realestate_search`, 40P / 40 P.
- **필수 입력 / Required input**: -.

호출 예 / Example call:

```js
const { searchRealestateRegistry } = require('korean-realestate-registry');
const result = await searchRealestateRegistry({ query: 'sample-query', queries: 'sample-queries' });
console.log(result);
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `query` | string | 선택 / Optional | 도로명주소, 지번주소 또는 부동산고유번호 14자리입니다. 앞뒤 공백을 뺀 길이가 2~120자여야 합니다. 공백·하이픈을 뺀 값이 숫자 14자리이면 부동산고유번호로 찾습니다. 예: `서울특별시 예시구 예시로 123` | Road-name address, lot-number address, or 14-digit real estate unique number. After trimming whitespace, the length must be 2~120 characters. If the value with spaces and hyphens removed is 14 digits, it is searched as a real estate unique number. Example: `서울특별시 예시구 예시로 123` |
| `queries` | string[] | 선택 / Optional | 지번·주소·고유번호를 1~50건 담은 배열입니다. 각 항목은 `query`와 같은 규칙(2~120자)을 따르고, 50건을 넘는 항목은 무시합니다. 보내기 전에 중복을 꼭 제거하세요. 같은 주소를 두 번 넣으면 두 번 검색하고 같은 결과를 순서대로 돌려주며, 과금도 두 건 모두 청구됩니다(중복 제거·환불 없음). `query`와 함께 보내면 `queries`를 씁니다. 응답은 `data.queries[]`에 검색어별 결과가 순서대로 옵니다. 지번은 시·도 명칭을 넣어 보내고, 결과가 비면 시·도를 빼거나 동과 번지를 띄운 형태로 다시 보내세요. 예: `["광주광역시 광산구 송대동 13-1","서울특별시 중구 세종대로 110"]` | Array of 1~50 lot numbers, addresses, or unique numbers. Each item follows the same rules as `query` (2~120 characters); items beyond 50 are ignored. Be sure to remove duplicates before sending. The same address entered twice is searched twice and returns the same result in order, and both are charged, with no deduplication or refund. If sent together with `query`, `queries` is used. The response returns per-term results in order in `data.queries[]`. For lot-number addresses, include the province/city name; if the result is empty, retry without the province/city or with the dong and lot number separated. Example: `["광주광역시 광산구 송대동 13-1","서울특별시 중구 세종대로 110"]` |
| `page` | integer | 선택 / Optional | 쪽 번호(1~50, 기본 1)입니다. 쪽당 10건이며 `query`(단건) 검색에만 적용됩니다. 응답의 `data.has_next`가 `true`이면 다음 쪽이 있습니다. 전체 쪽수를 넘는 번호는 400(`REGISTRY_BAD_REQUEST`, 요금 차감 없음)입니다. 쪽을 넘겨 호출해도 검색어는 같게 보내야 합니다. 부동산고유번호 검색은 결과가 1건이라 쪽이 없습니다. | - |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "total": 1,
    "page": 1,
    "page_size": 10,
    "total_pages": 1,
    "has_next": false,
    "targets": [
      {
        "index": 1,
        "pin": "11000000000001",
        "kind": "건물",
        "address": "서울특별시 예시구 예시동 12",
        "road_address": "서울특별시 예시구 예시로 123",
        "lot_address": "서울특별시 예시구 예시동 12",
        "status": "열람가능"
      }
    ]
  },
  "api": {
    "success": true,
    "cost": 40,
    "ms": 21400,
    "pl_id": 1000001
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.total` | integer | 검색어에 맞는 전체 대상 수입니다. 돌려준 targets(쪽당 10건)보다 클 수 있습니다. | - |
| `data.page` | integer | 이 응답의 쪽 번호(1부터)입니다. | - |
| `data.page_size` | integer | 쪽당 건수입니다(10). | Results per page (10). |
| `data.total_pages` | integer | 전체 쪽수입니다(total를 10으로 나눠 올림). | - |
| `data.has_next` | boolean | 다음 쪽이 있으면 true입니다. page를 1 올려 같은 검색어로 다시 호출하세요. | - |
| `data.targets[]` | array | 대상 목록입니다. 결과가 비어 있으면 빈 배열이고 data.message에 안내 문구가 옵니다. | List of targets. If there are no results, it is an empty array and a guidance message is in data.message. |
| `data.targets[].index` | integer | 이 응답 안의 행 번호(1부터)입니다. 같은 주소에도 구분(kind·status)이 다른 등기부가 여러 건 올 수 있으니 1번을 그대로 고르지 말고 확인 후 선택하세요. 접수의 index는 입력 주소와 맞는 대상만 센 순번이라 이 값과 다를 수 ... | - |
| `data.targets[].pin` | string | 부동산고유번호 14자리(숫자만)입니다. 접수 요청의 pin에 넣으면 대상을 정확히 지정합니다. | 14-digit real estate unique number (digits only). Put it in pin of the submission request to specify the target exactly. |
| `data.targets[].kind` | string | 부동산 구분입니다. 예: 건물, 토지, 집합건물 | Real estate type. Example: 건물, 토지, 집합건물 |
| `data.targets[].address` | string | 대표 주소입니다. | Representative address. |
| `data.targets[].road_address` | string | 도로명주소입니다. 없으면 빈 값입니다. | Road name address. Empty if none. |
| `data.targets[].lot_address` | string | 지번주소입니다. 없으면 빈 값입니다. | Lot number address. Empty if none. |
| `data.targets[].status` | string | 등기기록 상태 표기입니다. 폐쇄 등 열람 대상 밖 상태로 표시된 대상은 접수할 필요가 없습니다. 접수해도 REGISTRY_NOT_ISSUABLE로 실패하고 예약 포인트를 돌려드립니다. | Registry record status. Targets marked with a status outside the viewable scope, such as closed, do not need to be submitted. If submitted anyway, it fails with REGISTRY_NOT_ISSUABLE and the reserved points are returned. |
| `data.queries[]` | array | 배열(queries)로 조회했을 때만 옵니다. 검색어마다 query, targets, total을 담습니다. 검색하지 못한 행은 error에 오류 코드가 오고 과금되지 않습니다. 주소가 거절된 행은 고칠 방법이 message에 함께 옵니다. er... | - |
| `data.queries[].targets[]` | array | 그 검색어의 대상 목록입니다. 단건 응답의 data.targets[]와 같은 모양입니다. | List of targets for that search term. Same shape as data.targets[] in the single-query response. |
| `data.message` | string | 결과가 없을 때만 옵니다. 예: 등기 검색 조건을 바꿔 다시 검색해 주세요. | Returned only when there are no results. Example: Change the registry search conditions and search again. |
| `api.delayed` | boolean | 등기소 응답이 지연되어 단건 검색이 10초를 넘겨 끝났을 때만 true로 옵니다. 평소에는 없습니다. | Returned as true only when the registry's response was delayed and a single search took more than 10 seconds. Normally absent. |
| `api.notice` | string | api.delayed가 true일 때만 옵니다. 에이픽 시스템의 문제가 아니라 등기소 자체의 서버 지연으로 처리 시간이 더 걸렸다는 안내 문구입니다. 화면에 그대로 보여 주셔도 됩니다. | Returned only when api.delayed is true. A notice that processing took longer because of a delay on the registry's own server, not a problem with the Apick system. You may show it on screen as is. |
| `api.cost` | integer | 차감된 포인트입니다. 단건은 40P, 배열(queries) 조회는 검색을 수행한 검색어 수 × 40P 입니다. 결과가 없어도 검색이 정상으로 끝났으면 차감되고, 검색하지 못한 검색어는 빠집니다. 모두 검색하지 못했으면 0입니다. | Points charged. 40P for a single query; for an array (queries) query, the number of search terms actually searched × 40P. Charged even with no results as long as the search completed normally; terms that could not be searched are excluded. 0 if none could be searched. |
| `api.ms` | integer | 처리 시간(밀리초)입니다. | Processing time (milliseconds). |

### `requestRealestateRegistry(input, options?)` — 부동산 등기 열람·발급 접수 / Real estate registry view and issue job request

- **하는 일 / Purpose**: 부동산 등기 열람·발급 접수 / Real estate registry view and issue job request. REST `POST /rest/registry_realestate_jobs`, 1300P / 1300 P.
- **필수 입력 / Required input**: - (조건부 입력 있음 / has conditional inputs).

호출 예 / Example call:

```js
const { requestRealestateRegistry } = require('korean-realestate-registry');
const result = await requestRealestateRegistry({ query: 'sample-query' });
console.log(result);
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `query` | string | 조건부 / Conditional | 검색 때 쓴 주소 또는 부동산고유번호입니다(2~120자). `pin`이 없으면 필수입니다. 주소로 접수하면 입력 주소와 정확히 맞는 등기부 중 맨 위 대상을 발급합니다(아래 '주소로 접수할 때 대상 정하기'). | Address or real estate unique number used in the search (2~120 characters). Required if `pin` is absent. When submitting by address, the top registry among those that exactly match the input address is issued (see 'Choosing the target when submitting by address' below). |
| `pin` | string | 조건부 / Conditional | 부동산고유번호 14자리입니다. 검색 결과의 `pin`을 넣으면 그 대상을 정확히 지정합니다. 특정 건물·호실을 받으려면 `pin` 접수를 권장합니다. | 14-digit real estate unique number. Passing the `pin` from the search results specifies the target exactly. Submitting by `pin` is recommended to get a specific building or unit. |
| `index` | integer | 선택 / Optional | 주소(`query`)로 접수할 때 입력 주소와 맞는 등기부 중 몇 번째를 발급할지 정합니다(1~20). 기본 1(맨 위). | When submitting by address (`query`), selects which of the registries matching the input address to issue (1~20). Default 1 (top). |
| `usage` | string | 선택 / Optional | `view`(열람) 또는 `issue`(발급). 기본 `view`. | `view` (view) or `issue` (issue). Default `view`. |
| `record_scope` | string | 선택 / Optional | `all`(전부) / `part`(일부). 기본 `all`. | `all` (everything) / `part` (partial). Default `all`. |
| `include_cancelled` | boolean | 선택 / Optional | 말소사항 포함 여부입니다. 기본 `true`. | Whether to include cancelled entries. Default `true`. |
| `publish_resident_no` | boolean | 선택 / Optional | `false`만 가능합니다(주민등록번호 비공개 발급). `true`를 보내면 400 오류로 거절하며 차감하지 않습니다. | - |
| `idempotency_key` | string | 선택 / Optional | 같은 요청을 두 번 발급·과금하지 않도록 막는 키(8~128자)입니다. 네트워크 오류로 다시 보낼 때 같은 값을 쓰면 추가 과금 없이 기존 작업의 PDF를 돌려줍니다. 생략해도 같은 요청을 다시 보내면 기존 작업을 그대로 돌려주며, 새로 발급받으려면 새 키를 보내세요. | Key (8~128 characters) that prevents the same request from being issued and billed twice. Resending with the same value after a network error returns the PDF of the existing job without extra charge. Even if omitted, resending the same request returns the existing job as is; to get a new issuance, send a new key. |
| `no_cache` | boolean | 선택 / Optional | 같은 날 동일 조건 캐싱을 끄고 실제로 다시 발급받을지 여부입니다. 기본값은 `false`(캐싱 켜짐)입니다. 같은 날 캐시된 PDF가 아닌 새 발급본으로 다시 확인하려면 `true`를 반드시 보내세요. 정가로 청구됩니다. | Turns off same-day caching and issues a new document. Default is `false` (caching on). Send `true` when you need a newly issued copy instead of the PDF cached that day. Charged at the regular price. |
| `extras` | object | 선택 / Optional | 공동담보목록을 뺄 때 `{ joint_collateral: false }` 를 보냅니다. 목록이 온라인 발급 한도를 넘을 때만 빼고 발급하며, 기본은 포함입니다. | Send `{ joint_collateral: false }` to leave out the joint collateral list. It is dropped only when it exceeds the online issuance limit; included by default. |

**응답 / Response** — 이 함수는 JSON 본문 또는 파일(PDF·이미지 등)을 돌려줍니다. 항목별 응답 예시는 개발가이드를 참고하세요. / This function returns a JSON body or a file (PDF, image, etc.). See the developer guide for response examples.

### `getRealestateRegistryResult(input, options?)` — 부동산 등기 결과 조회 / Real estate registry lookup result

- **하는 일 / Purpose**: 부동산 등기 결과 조회 / Real estate registry lookup result. REST `POST /rest/registry_jobs/{job_id}/download`, 개발가이드 참고 / See guide.
- **필수 입력 / Required input**: `job_id`.

호출 예 / Example call:

```js
const { getRealestateRegistryResult } = require('korean-realestate-registry');
const result = await getRealestateRegistryResult({ job_id: 'JOB_ID' });
console.log(result);
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `job_id` | string | 필수 / Required | 접수 응답의 job_id 입니다. | job_id from the submission response. |
| `format` | string | 선택 / Optional | pdf(기본) 또는 json 입니다. | - |

**응답 / Response** — 이 함수는 JSON 본문 또는 파일(PDF·이미지 등)을 돌려줍니다. 항목별 응답 예시는 개발가이드를 참고하세요. / This function returns a JSON body or a file (PDF, image, etc.). See the developer guide for response examples.

## 옵션 / Options

```js
{ apiKey, test, baseUrl, timeoutMs }
```

- `apiKey` — 생략하면 `APICK_API_KEY` 환경변수를 사용합니다. / Falls back to the `APICK_API_KEY` environment variable.
- `test` — `true` 이면 요금 없는 고정 응답으로 호출합니다. / `true` uses the free fixed-response test mode.
- `baseUrl`, `timeoutMs` — 주소와 제한 시간(밀리초)을 바꿉니다. / Override the base URL and the timeout in milliseconds.
- 실패하면 `ApickError`(`status`, `code`, `message`, `response`)를 던집니다. / Failures throw `ApickError` (`status`, `code`, `message`, `response`).

## 접수형 작업 기다리기 / Wait for a submitted job — `waitForResult`

```js
const { requestRealestateRegistry, waitForResult } = require('korean-realestate-registry');
const accepted = await requestRealestateRegistry({ query: 'sample-query' });
// 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. / Waits until the job finishes, then returns the result.
const result = await waitForResult(accepted.data.job_id);
```

## AI 에이전트로 쓰기 / Use from AI agents

Claude·Cursor 같은 MCP 클라이언트에서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp)로 에이픽 도구를 바로 쓸 수 있습니다. / MCP clients such as Claude or Cursor can use APICK tools directly through [`apick-mcp`](https://www.npmjs.com/package/apick-mcp).

## 에이픽 하나로 모든 API / One key, every API

[![에이픽이 제공하는 API 분야](https://raw.githubusercontent.com/lead788/korean-realestate-registry/main/assets/all-apis.png)](https://apick.app/all_products_list?utm_source=github&utm_medium=lib&utm_campaign=korean-realestate-registry)

이 패키지는 에이픽이 제공하는 수많은 API 중 하나입니다. 같은 인증키로 다른 기능을 추가해도 새 계약·새 심사·새 연동 방식이 필요 없습니다. / This package is one of many APICK APIs. Adding another feature needs no new contract, review or integration style.

- **가입 한 번으로 시작 / Start with one sign-up** — 승인·심사·계약 없이 회원가입만으로 바로 연동합니다. / No approval or contract.
- **필요한 기능을 그때그때 추가 / Add features as you need** — 계좌·본인 확인, 사업자·기업 정보, 등기부등본, 차량·부동산, 택배, 주소, 문서 OCR, 음성·이미지·영상 생성까지 같은 인증키와 같은 요청 형식입니다. / Account and identity checks, business data, registry, vehicles, real estate, parcels, addresses, document OCR and voice/image/video generation share one key and one request style.
- **쓴 만큼만, 가격은 모두 공개 / Pay for what you use** — 월 고정비 없이 건당 판매가를 먼저 확인하고, 정상 처리된 요청에만 포인트가 차감됩니다. / No monthly fee; per-call prices are public and only successful requests are charged.
- **체험부터 무료로 / Free to try** — `test: true` 옵션은 요금 없이 응답 형식을 확인합니다. / `test: true` shows the response format at no cost.
- **개발자도, 비개발자도 / For developers and non-developers** — REST·npm 라이브러리·AI 도구(MCP)로 같은 요금에 연결하고, 개발 없이 사이트에서 바로 쓰는 업무도 있습니다. / Connect through REST, npm or MCP at the same price, or use many tasks on the website without coding.

[에이픽에서 전체 API 보기 / Browse all APIs](https://apick.app/all_products_list?utm_source=github&utm_medium=lib&utm_campaign=korean-realestate-registry) · [다른 기능별 패키지 모음 / More packages](https://github.com/lead788/awesome-korean-api)

## 지금 시작하기 / Get started now

1. **[무료 회원가입](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-realestate-registry)** — 승인·계약 없이 1분이면 끝나고 무료 포인트가 지급됩니다. / Sign up in a minute — no approval or contract, free points included.
2. **[인증키 발급](https://apick.app/my_page?utm_source=github&utm_medium=lib&utm_campaign=korean-realestate-registry)** 후 `test: true` 로 무료 체험 → 실제 호출로 전환. / Get your key, try `test: true` for free, then switch to real calls.
3. **필요한 만큼 충전** — 로그인 후 사이트에서 포인트를 충전하면 같은 인증키로 에이픽의 모든 API를 쓸 수 있습니다. 월 고정비 없이 쓴 만큼만 차감됩니다. / Top up points on the site when you need more; one key works for every APICK API, with no monthly fee.

**[→ 에이픽에서 무료로 시작하기 / Start free at APICK](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-realestate-registry)**

## 에이픽이 지원하는 전체 상품 (722개)

에이픽의 모든 상품은 **같은 인증키 하나**로 쓸 수 있습니다. 상품마다 이용 방법은 세 가지입니다.

| 이용 방법 | 안내 |
| --- | --- |
| 기능별 패키지 | 아래 표의 "기능별 패키지"에 있는 상품은 `npm install <패키지>` 로 설치해 바로 씁니다. 저장소는 `https://github.com/lead788/<패키지>` 입니다. |
| 통합 SDK [`apick-api`](https://www.npmjs.com/package/apick-api) · AI 도구 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) | 별도 패키지가 없는 상품을 포함해 **모든 상품**을 쓸 수 있습니다. 코드에서는 `apick-api`, Claude·Cursor 같은 AI 에이전트에서는 `apick-mcp` 를 쓰세요. |
| REST API | 어떤 언어에서든 HTTP 로 **모든 상품**을 호출합니다. [REST 연동 가이드](https://apick.app/dev_guide/start?utm_source=github&utm_medium=readme&utm_campaign=korean-realestate-registry)와 [전체 상품 목록](https://apick.app/all_products_list?utm_source=github&utm_medium=readme&utm_campaign=korean-realestate-registry)에서 입력값과 응답을 확인하세요. |

기능별 패키지 109종을 한곳에 모은 목록은 [awesome-korean-api](https://github.com/lead788/awesome-korean-api) 에서도 볼 수 있습니다. 패키지가 없는 상품도 `apick-api`·`apick-mcp`·REST API 로 같은 요금에 쓸 수 있습니다.

<details>
<summary><b>계좌·본인 확인 (171개)</b></summary>

| 분류 | 기능별 패키지 (npm·GitHub) | 패키지 없이 `apick-api`·`apick-mcp`·REST API 로 쓰는 상품 |
| --- | --- | --- |
| 진위 확인 | [`korean-tax-verify`](https://www.npmjs.com/package/korean-tax-verify) — 전자세금계산서 발급사실 확인<br>[`korean-id-verify`](https://www.npmjs.com/package/korean-id-verify) — (텍스트) 주민등록증 진위 확인, (텍스트) 운전면허증 진위 확인, (텍스트) 여권 진위 확인, (텍스트) 주민등록등본 진위 확인, (텍스트) 외국인등록증 진위 확인<br>[`korean-id-image-verify`](https://www.npmjs.com/package/korean-id-image-verify) — (이미지·PDF) 주민등록증 진위 확인, (이미지·PDF) 운전면허증 진위 확인, (이미지·PDF) 여권 진위 확인<br>[`korean-document-authenticity`](https://www.npmjs.com/package/korean-document-authenticity) — (이미지·PDF) 주민등록등본 진위 확인, (이미지·PDF) 외국인등록증 진위 확인<br>[`korean-name-rrn-verify`](https://www.npmjs.com/package/korean-name-rrn-verify) — 성명/주민등록번호 실명확인 | - |
| 금융 | [`korean-transfer-1won`](https://www.npmjs.com/package/korean-transfer-1won) — 1원 인증<br>[`korean-interest-rate`](https://www.npmjs.com/package/korean-interest-rate) — 대출금리 조회, 국제금리 조회<br>[`korean-account-holder`](https://www.npmjs.com/package/korean-account-holder) — 계좌 예금주 실명 조회, 은행코드 조회 | KB국민카드 법인카드 이용대금명세서 조회 · KB국민카드 법인카드 결제예정내역 조회 · KB국민카드 법인카드 연체현황 조회 · KB국민카드 법인카드 월별사용액 조회 · KB국민카드 법인카드 매입전표 조회 · 하나카드 법인카드 이용대금명세서 조회 · 하나카드 법인카드 결제예정내역 조회 · 하나카드 법인카드 연체현황 조회 · 하나카드 법인카드 월별사용액 조회 · 하나카드 법인카드 매입전표 조회 · 신한카드 법인카드 이용대금명세서 조회 · 신한카드 법인카드 결제예정내역 조회 · 신한카드 법인카드 연체현황 조회 · 신한카드 법인카드 월별사용액 조회 · 신한카드 법인카드 매입전표 조회 · 롯데카드 법인카드 이용대금명세서 조회 · 롯데카드 법인카드 결제예정내역 조회 · 롯데카드 법인카드 연체현황 조회 · 롯데카드 법인카드 월별사용액 조회 · 롯데카드 법인카드 매입전표 조회 · 우리카드 법인카드 이용대금명세서 조회 · 우리카드 법인카드 결제예정내역 조회 · 우리카드 법인카드 연체현황 조회 · 우리카드 법인카드 월별사용액 조회 · 우리카드 법인카드 매입전표 조회 · NH농협카드 법인카드 이용대금명세서 조회 · NH농협카드 법인카드 결제예정내역 조회 · NH농협카드 법인카드 연체현황 조회 · NH농협카드 법인카드 월별사용액 조회 · NH농협카드 법인카드 매입전표 조회 · 하나카드 법인카드 이용내역상세 조회 · 신한카드 법인카드 이용내역상세 조회 · 롯데카드 법인카드 이용내역상세 조회 · 우리카드 법인카드 이용내역상세 조회 · NH농협카드 법인카드 이용내역상세 조회 · BC카드 법인카드 이용내역상세 조회 · 국민은행 계좌목록 조회 · 국민은행 계좌 거래내역 조회 · 국민은행 기업 계좌목록 조회 · 국민은행 기업 계좌 거래내역 조회 · IBK기업은행 계좌목록 조회 · IBK기업은행 계좌 거래내역 조회 · IBK기업은행 기업 계좌목록 조회 · IBK기업은행 기업 계좌 거래내역 조회 · 하나은행 계좌목록 조회 · 하나은행 계좌 거래내역 조회 · 하나은행 기업 계좌목록 조회 · 하나은행 기업 계좌 거래내역 조회 · NH농협은행 계좌목록 조회 · NH농협은행 계좌 거래내역 조회 · KB국민은행 계좌 상세정보 조회 · KB국민은행 기업 계좌 상세정보 조회 · IBK기업은행 계좌 상세내역 조회 · IBK기업은행 기업 계좌 상세내역 조회 · 하나은행 계좌 상세정보 조회 · 하나은행 기업 계좌 상세정보 조회 · NH농협은행 계좌 상세정보 조회 · KB국민은행 이체한도 조회 · 신한은행 기업 이체한도 조회 · 우리은행 기업 이체한도 조회 · NH농협은행 기업 이체한도 조회 · BC카드 법인카드 한도 조회 · 신한카드 법인카드 한도 조회 · 하나카드 법인카드 한도 조회 · 하나은행 기업 법인카드 한도 조회 · 우리은행 기업 법인카드 한도 조회 · 신한은행 기업 법인카드 한도 조회 · 롯데카드 법인카드 목록 조회 · 롯데카드 법인카드 이용내역 조회 · 롯데카드 법인카드 한도 조회 · 우리카드 법인카드 목록 조회 · 우리카드 법인카드 이용내역 조회 · 우리카드 법인카드 한도 조회 · NH농협카드 법인카드 목록 조회 · NH농협카드 법인카드 이용내역 조회 · NH농협카드 법인카드 한도 조회 · KB국민은행 기업 이체한도 조회 · IBK기업은행 이체한도 조회 · IBK기업은행 기업 이체한도 조회 · 하나은행 출금가능금액·이체한도 조회 · 하나은행 기업 출금가능금액·이체한도 조회 · NH농협은행 이체한도 조회 · KB국민은행 통장사본 조회 · KB국민은행 기업 통장사본 조회 · IBK기업은행 통장사본 조회 · IBK기업은행 기업 통장사본 조회 · 하나은행 통장사본 조회 · 하나은행 기업 통장사본 조회 · NH농협은행 통장사본 조회 · KB국민은행 계좌·거래내역 통합 조회 · KB국민은행 기업 계좌·거래내역 통합 조회 · IBK기업은행 계좌·거래내역 통합 조회 · IBK기업은행 기업 계좌·거래내역 통합 조회 · 하나은행 계좌·거래내역 통합 조회 · 하나은행 기업 계좌·거래내역 통합 조회 · 신한은행 기업 계좌목록 조회 · 신한은행 기업 계좌 거래내역 조회 · 신한은행 기업 계좌 상세내역 조회 · 신한은행 기업 통장사본 조회 · 신한은행 기업 계좌·거래내역 통합 조회 · 우리은행 기업 계좌목록 조회 · 우리은행 기업 계좌 거래내역 조회 · 우리은행 기업 계좌상세 조회 · NH농협은행 기업 계좌상세 조회 · NH농협은행 기업 통장사본 조회 · 우리은행 기업 통장사본 조회 · NH농협은행 기업 외화계좌 조회 · NH농협은행 기업 대출계좌 조회 · 우리은행 기업 외화계좌 조회 · 우리은행 기업 대출계좌 조회 · NH농협은행 기업 계좌·거래내역 통합 조회 · 우리은행 기업 계좌·거래내역 통합 조회 · NH농협은행 기업 계좌목록 조회 · NH농협은행 기업 계좌 거래내역 조회 · NH농협은행 계좌·거래내역 통합 조회 · KB국민카드 법인카드 목록 조회 · KB국민카드 법인카드 한도 조회 · KB국민카드 법인카드 카드상세 조회 · KB국민카드 법인카드 이용내역 조회 · KB국민카드 법인카드 이용내역상세 조회 · BC카드 법인카드 목록 조회 · BC카드 법인카드 이용내역 조회 · 신한카드 법인카드 목록 조회 · 신한카드 법인카드 이용내역 조회 · 하나은행 기업 법인카드 목록·결제예정 조회 · 하나은행 기업 법인카드 승인내역 조회 · 하나카드 법인카드 목록 조회 · 하나카드 법인카드 이용내역 조회 · 신한은행 기업 법인카드 목록 조회 · 신한은행 기업 법인카드 이용내역 조회 · 우리은행 기업 법인카드 목록 조회 · IBK기업은행 법인카드 목록 조회 · IBK기업은행 법인카드 한도 조회 · IBK기업은행 법인카드 이용내역 조회 · IBK기업은행 법인카드 이용내역상세 조회 · IBK기업은행 법인카드 월별 결제금액 조회 · IBK기업은행 법인카드 이번 결제예정금액 조회 · IBK기업은행 법인카드 이용대금명세서 조회 · IBK기업은행 법인카드 연체현황 조회 · IBK기업은행 법인카드 매출표매입내역 조회 · IBK기업은행 법인카드 교통·하이패스 이용내역 조회 · 계좌 예금주 일치 확인 |
| 정보 조회 | [`korean-pccc`](https://www.npmjs.com/package/korean-pccc) — 개인통관고유부호, 개인통관고유부호 조회 | - |
| 유효성 검사 | [`korean-email-validator`](https://www.npmjs.com/package/korean-email-validator) — 이메일 유효성 검사, 이메일 위험도 일괄 검사<br>[`korean-phone-validator`](https://www.npmjs.com/package/korean-phone-validator) — 전화번호 유효성 검사, 스팸/광고/범죄 전화번호 조회 | - |
| 자격·진위확인 | [`korean-qualification-verify`](https://www.npmjs.com/package/korean-qualification-verify) — 자격 확인서 진위확인 조회 | - |
| 개인 검증·채용 | [`korean-verification-packages`](https://www.npmjs.com/package/korean-verification-packages) — 운전직 채용 패키지 조회, 경력 검증 패키지 조회 | 헬스케어 조회 패키지 조회 · 휴대폰 판매 고객확인 패키지 조회 · 중고폰 매입·거래 검증 패키지 조회 |

</details>

<details>
<summary><b>사업자·기업·입찰 (158개)</b></summary>

| 분류 | 기능별 패키지 (npm·GitHub) | 패키지 없이 `apick-api`·`apick-mcp`·REST API 로 쓰는 상품 |
| --- | --- | --- |
| 입찰·조달 | [`korean-bid-notice`](https://www.npmjs.com/package/korean-bid-notice) — 입찰 기회 분석, 낙찰 경쟁 분석<br>[`korean-debarred-company`](https://www.npmjs.com/package/korean-debarred-company) — 부정당제재 업체 조회 | - |
| 기업·공시 | [`korean-corp-disclosure`](https://www.npmjs.com/package/korean-corp-disclosure) — 공시 이벤트 분석, 기업 스냅샷, 재무 건전성 분석<br>[`korean-corp-finance`](https://www.npmjs.com/package/korean-corp-finance) — 기업 재무정보 | 재무 추이 분석 · 주주·임원·자사주 현황 · 기업 종합 리포트 · 기업 개황 조회 |
| 부동산 | [`korean-real-estate-trade`](https://www.npmjs.com/package/korean-real-estate-trade) — 매매 시장 분석, 전월세 시장 분석<br>[`korean-public-price`](https://www.npmjs.com/package/korean-public-price) — 공시가격 추이 분석, 상가·오피스텔 기준시가<br>[`korean-land-analysis`](https://www.npmjs.com/package/korean-land-analysis) — 토지 종합 분석, 주소·필지 입지 분석<br>[`korean-building-register`](https://www.npmjs.com/package/korean-building-register) — 건축물대장 조회, 건축물대장 등본 발급 접수<br>[`korean-tax-verify`](https://www.npmjs.com/package/korean-tax-verify) — 등기·증명서 발급확인, 국세 증명서 원본 확인<br>[`korean-court-auction`](https://www.npmjs.com/package/korean-court-auction) — 법원 경매 사건 조회, 법원 경매 목록 검색, 법원 경매 물건 사진, 법원 경매 신규·변경 피드<br>[`korean-court-auction-analysis`](https://www.npmjs.com/package/korean-court-auction-analysis) — 법원 경매 주소 역조회, 법원 경매 예상 낙찰가, 법원 경매 지역·용도 통계, 법원 경매 시세 비교, 법원 경매 권리관계 요약, 법원 경매 종합 보고서<br>[`korean-court-auction-docs`](https://www.npmjs.com/package/korean-court-auction-docs) — 법원 경매 문서<br>[`korean-building-register-issue`](https://www.npmjs.com/package/korean-building-register-issue) — 건축물대장 초본 발급 접수<br>[`korean-land-register`](https://www.npmjs.com/package/korean-land-register) — 토지(임야)대장 등본 발급 접수<br>**[`korean-realestate-registry`](https://www.npmjs.com/package/korean-realestate-registry) (이 패키지)** — 부동산 등기 검색, 부동산 등기 열람·발급<br>[`korean-corp-registry`](https://www.npmjs.com/package/korean-corp-registry) — 법인 등기 검색, 법인 등기 열람·발급<br>[`korean-registry-watch`](https://www.npmjs.com/package/korean-registry-watch) — 등기 변동 모니터링<br>[`korean-realestate-report`](https://www.npmjs.com/package/korean-realestate-report) — 부동산종합보고서 | 법원 경매 AI 분석 · 법원 경매 입찰가 계산 · 공매 목록 검색 · 공매 신규·변경 피드 · 공매 과거 사건검색 · 공매 주소 역조회 · 공매 예상 낙찰가 · 공매 통계 · 공매 시세 비교 · 공매 종합 보고서 · 공매 입찰가 계산 · 공매 물건 사진 · 공매 문서 · 법원 경매 대량 일괄 분석 · 법원 경매 고객 브리핑 · 법원 경매 조건 맞춤 추천 · 법원 경매 물건 비교 분석 · 법원 경매 수익형 투자·대출 분석 · 법원 경매 시장 리포트 · 법원 경매 감정평가서 · 건축물 소유자 일치 확인 발급 접수 · 지적도 등본 발급 접수 · 임야도 등본 발급 접수 · 렌탈 설치지·계약지 확인 패키지 조회 · 경매 물건 권리분석(등기 직접 입력) · 경매 물건 토탈 권리분석(등기 발급 포함) · 등기부등본 AI 권리분석 · 부동산 등기 열람 + AI 권리분석 · 등기부등본 PDF 분석 · 등기부등본 위험 분석 · 전세·임대차 안전 점검 · 등기신청사건 처리현황 · 건축물 시가표준액 조회 · 주택 시가인정액 조회 · 부동산 거래사례 조회 · 건물 용도 확인(주거용·근생 여부) · 등기부 현재 소유자 일치 확인 · 근저당·전세권 잔존 확인(금액 합계) · 압류·가압류·경매 잔존 확인 · 전세 계약 전 등기부 점검 묶음 · 신탁 등기 여부 확인 · 공유(지분) 소유 여부 확인 · 건물 노후 여부 확인(사용승인 경과 연수) · 매매 계약 전 등기부 점검 묶음 · 건물 전유면적 확인(기준 면적 이상 여부) · 지역지구 지정 확인(용도지역·지구·구역) · 건물 내진설계 적용 확인 · 건물 주차·승강기 확인 · 매물 정보 자동완성 · 전세가율 확인 · 아파트 시세 추이 · 부동산 통합 조회 패키지 |
| 정보 조회 | [`korean-real-estate-trade`](https://www.npmjs.com/package/korean-real-estate-trade) — 부동산 실거래가 조회 | - |
| 사업자 | [`korean-biz-detail`](https://www.npmjs.com/package/korean-biz-detail) — 사업자 정보 조회<br>[`korean-biz-search`](https://www.npmjs.com/package/korean-biz-search) — 사업자 통합 검색<br>[`korean-business-leads`](https://www.npmjs.com/package/korean-business-leads) — 마케팅 채널 사업자 검색, 휴대폰 번호 보유 사업자 검색, 이메일 보유 사업자 검색<br>[`korean-online-seller-search`](https://www.npmjs.com/package/korean-online-seller-search) — 온라인 셀러·쇼핑몰 사업자 검색<br>[`korean-new-closed-business`](https://www.npmjs.com/package/korean-new-closed-business) — 신설 사업자·법인 검색, 휴·폐업 변동 사업자 검색<br>[`korean-industry-business-search`](https://www.npmjs.com/package/korean-industry-business-search) — 외식·요식업 사업자 검색, 카페·디저트 사업자 검색, 병원·약국·의료기관 검색, 뷰티·미용·헬스 사업자 검색, 교육·학원·교습소 검색, 전국 등록공장·제조업 검색, IT·소프트웨어·스타트업 검색, 건설·건축·인테리어 사업자 검색, 부동산·공인중개사 검색<br>[`korean-business-by-area`](https://www.npmjs.com/package/korean-business-by-area) — 지역별 사업자 검색, 위치 반경 기반 사업자 검색, 근로자수·기업 규모별 검색<br>[`korean-business-search-pro`](https://www.npmjs.com/package/korean-business-search-pro) — 기업 재무·상장사 검색, 벤처기업·투자유치 기업 검색, 공공 입찰 참여 기업 검색, 사업자 통계·시장 분석 API<br>[`korean-venture-check`](https://www.npmjs.com/package/korean-venture-check) — 벤처기업 정보조회<br>[`korean-ecommerce-registration`](https://www.npmjs.com/package/korean-ecommerce-registration) — 통신판매업 신고 조회 | B2B 영업 리드 패키지 API · 거래처 목록 일괄 정제 · 주소 영업 이력 조회 · 사업장 인원 지표 조회 · 조달 실적 프로필 조회 · 개업·폐업 업체 조회 · 지역×업종 사업자 데이터 파일 · 기업 종합 분석 패키지 API · 상권·지역 분석 패키지 API · 거래처 컴플라이언스 리포트 · 부정당 제재 여부 확인(예/아니오) · 사업자 정상 영업 확인(예/아니오) · 사업자 대표자 일치 확인(예/아니오) · 거래처 온보딩 점검 묶음(영업·대표자·제재) · 세금계산서 발행 가능 판정 · 법인등기 요약 · 사업자 인허가 조회 · 조달청 계약 현황 조회 |
| 라이선스 정보 | - | 라이선스 정보 조회 · 이용내역 조회 · 결제내역 조회 |
| 기업·B2B | [`korean-verification-packages`](https://www.npmjs.com/package/korean-verification-packages) — 폐업 정리 패키지 조회 | 가맹점 매출 정산 패키지 조회 · 거래처 검증 서류 패키지 조회 · 온라인 판매업자 온보딩 패키지 조회 · 렌탈 법인·사업자 계약 검증 패키지 조회 |
| 사업자·금융 | - | 제재명단 조회(AML 스크리닝) |
| 사업 | - | 상권 밀도 확인 · 사업자 서류 유효 확인 |
| 상권 | - | 개폐업 추이 확인 · 업종 생존율 확인 · 공실 위험 확인 · 가게 영업상태 확인 · 상권 A/B 비교 · 신규 개업 확인 |
| 부동산·자동차 | - | 학교 기본정보·위치 조회 · 상권 업종 분석 · 경매 수익성 분석 · 지역 부동산 뉴스 |

</details>

<details>
<summary><b>차량 (42개)</b></summary>

| 분류 | 기능별 패키지 (npm·GitHub) | 패키지 없이 `apick-api`·`apick-mcp`·REST API 로 쓰는 상품 |
| --- | --- | --- |
| 자동차 | [`korean-car-flooding-check`](https://www.npmjs.com/package/korean-car-flooding-check) — 차량 침수차 여부 조회, 차량 폐차사고처리 여부 조회<br>[`korean-vehicle-data`](https://www.npmjs.com/package/korean-vehicle-data) — 차종별 차량정보 조회, 차량목록 조회, 배출가스 인증정보 조회, 차량 부품정보 조회, 차량 부품 품번 조회<br>[`korean-vehicle-history`](https://www.npmjs.com/package/korean-vehicle-history) — 자동차등록원부 발급 접수, 차량 통합이력 조회<br>[`korean-driver-license-check`](https://www.npmjs.com/package/korean-driver-license-check) — 운전경력증명서 발급 접수, 대여 자격 확인 패키지 조회, 교통사고 처리 패키지 조회<br>[`korean-vehicle-recall`](https://www.npmjs.com/package/korean-vehicle-recall) — 자동차 리콜 여부<br>[`korean-hipass-unpaid`](https://www.npmjs.com/package/korean-hipass-unpaid) — 하이패스 미납 여부<br>[`korean-vehicle-tax-calc`](https://www.npmjs.com/package/korean-vehicle-tax-calc) — 자동차세 계산 | 차량 차대번호 해석 · 차량 정비 소모품 키트 · 차량 부품 적용성 확인 · 운전면허 벌점 조회 · 무인단속내역 조회 · 차량 소유자 확인 발급 접수 · 운전면허 유효 확인 조회 · 차량 말소·검사유효 여부 확인 발급 접수 · 차량 영업용 여부 확인 발급 접수 · 차량 차대번호 일치 확인 발급 접수 · 차량 정기검사 만료 확인 발급 접수 · 차량 압류·저당 여부 확인 조회 · 자동차세 체납 여부 확인 조회 · 의무보험 가입 여부 확인 조회 · 튜닝 이력 확인 조회 · 전손 처리 이력 확인 조회 · 침수 이력 확인(예/아니오) · 리콜·무상점검 대상 확인(예/아니오) · 중고차 매입 점검 묶음(침수·리콜) · 차대번호 해독 확인 · 타이어 규격 일치 확인 · 고속도로 통행료 조회 · 전기차 충전소 조회 · 유가 조회 · 자동차 종합 조회 패키지 |
| 부동산·자동차 | - | 중고차 시세 · 차종별 시세 추이 |

</details>

<details>
<summary><b>문서·서식·변환 (72개)</b></summary>

| 분류 | 기능별 패키지 (npm·GitHub) | 패키지 없이 `apick-api`·`apick-mcp`·REST API 로 쓰는 상품 |
| --- | --- | --- |
| 진위 확인 | [`korean-id-masking`](https://www.npmjs.com/package/korean-id-masking) — 개인정보 마스킹(주민등록번호), 외국인등록증 개인정보 마스킹, 여권 개인정보 마스킹, 주민등록증 개인정보 마스킹, 운전면허증 개인정보 마스킹 | - |
| OCR | [`korean-ocr`](https://www.npmjs.com/package/korean-ocr) — 이미지 텍스트 추출(OCR)<br>[`korean-card-ocr`](https://www.npmjs.com/package/korean-card-ocr) — 사업자 서류 판독(OCR), 결제카드 판독(OCR)<br>[`korean-id-ocr`](https://www.npmjs.com/package/korean-id-ocr) — 주민등록증 텍스트 추출(OCR), 운전면허증 텍스트 추출(OCR)<br>[`korean-passport-ocr`](https://www.npmjs.com/package/korean-passport-ocr) — 여권 텍스트 추출(OCR)<br>[`korean-resident-register-ocr`](https://www.npmjs.com/package/korean-resident-register-ocr) — 주민등록등본 텍스트 추출(OCR)<br>[`korean-foreigner-id-ocr`](https://www.npmjs.com/package/korean-foreigner-id-ocr) — 외국인등록증 텍스트 추출(OCR) | - |
| 파일 변환 | [`korean-face-compare`](https://www.npmjs.com/package/korean-face-compare) — 얼굴 모자이크 처리<br>[`korean-pdf-tools`](https://www.npmjs.com/package/korean-pdf-tools) — PDF 파일 DOCX 변환, PDF 파일 이미지 변환, PDF 파일 합치기, HTML PDF 변환, DOCX 파일을 PDF 파일로 변환<br>[`korean-excel-converter`](https://www.npmjs.com/package/korean-excel-converter) — JSON 데이터 EXCEL 파일 변환, base64 이미지 변환 | 파일 형식 변환 · 한글(HWP) 파일을 PDF로 변환 · 파일을 Markdown으로 변환 |
| 파일 추출 | [`korean-image-moderation`](https://www.npmjs.com/package/korean-image-moderation) — 선정적인 컨텐츠(NSFW) 탐지, 이미지 유사도 비교<br>[`korean-video-tools`](https://www.npmjs.com/package/korean-video-tools) — 동영상 MP3 추출, 동영상 미리보기 이미지 추출, 워드클라우드 생성 | - |
| 워터마크 | [`korean-watermark`](https://www.npmjs.com/package/korean-watermark) — 비가시성 워터마크 삽입, 비가시성 워터마크 조회, PDF 워터마크 삽입, Image 워터마크 삽입 | 이미지 워터마크 제거 · PDF 워터마크 제거 · 동영상 워터마크 제거 |
| 물체 인식 AI | [`korean-face-compare`](https://www.npmjs.com/package/korean-face-compare) — 이미지 얼굴 인식, 얼굴 유사도 비교<br>[`korean-ekyc`](https://www.npmjs.com/package/korean-ekyc) — eKYC 본인확인 | eKYC 임시 토큰 · eKYC 촬영 세션 · eKYC 촬영 서명 |
| 문서 | [`korean-form-document`](https://www.npmjs.com/package/korean-form-document) — 서식 자동작성, 서식 AI 채우기 | 문서 구조화 준비 확인 · 서식 자동채움 입력 정리 · 문서 만들기 · 내 문서 목록 · 내 문서 열기 · 문서 수정 · 문서 삭제 · AI 문서 작성 · 문서 다운로드 견적 · 문서 DOCX 다운로드 · 문서 AI 이용 기준 · 서식·판본 불러오기 · 핵심 문서 작성 기준 · 문서 작성 보조 · 문서 검토 · 문서 첨부 목록 · 문서 첨부 추가 · 문서 첨부 삭제 · 문서·첨부 ZIP 다운로드 · 문서 PDF 다운로드 · 문서 작성 단계 견적 · 대화 문서 작성 시작 · 문서 작성 상태 · 문서 작성 추가 답변 · 문서 초안 저장 · 문서 작성 취소 · 문서 자료·규칙 검증 · 문서 완성본 확정 |

</details>

<details>
<summary><b>생활·행정·세금·보험 증명서 (122개)</b></summary>

| 분류 | 기능별 패키지 (npm·GitHub) | 패키지 없이 `apick-api`·`apick-mcp`·REST API 로 쓰는 상품 |
| --- | --- | --- |
| 금융 | [`korean-crypto-market`](https://www.npmjs.com/package/korean-crypto-market) — 암호화폐 통합 시세·김치프리미엄<br>[`korean-exchange-rate`](https://www.npmjs.com/package/korean-exchange-rate) — 환율 조회(월평균·연평균·일별) | - |
| 사회보험 | [`korean-employment-cert`](https://www.npmjs.com/package/korean-employment-cert) — 재직·보험료 확인 조회<br>[`korean-pension-history`](https://www.npmjs.com/package/korean-pension-history) — 국민연금 가입내역 조회, 국민연금 경력 이력 조회, 국민연금 연금산정용 가입내역 확인서 발급 접수, 국민연금 일시금 지급내역 발급 접수, 국민연금 개인회생 신청용 확인서 발급 접수, 국민연금 연금소득 원천징수영수증 발급 접수, 국민연금 수급증명서 재 발급 접수<br>[`korean-pension-cert`](https://www.npmjs.com/package/korean-pension-cert) — 국민연금 소득공제용 납부확인서 조회, 국민연금 가입자 가입증명 발급 접수, 국민연금 가입자증명서 발급 접수, 국민연금보험료 납부확인서 발급 접수, 국민연금보험료 미납증명 발급 접수, 국민연금 통합 조회<br>[`korean-insurance-premium-cert`](https://www.npmjs.com/package/korean-insurance-premium-cert) — 국가 건강검진 결과 조회, 사업장 4대 사회보험료 조회, 건강·연금보험료 납부 현황 조회, 건강보험 통합조회· 발급 접수<br>[`korean-pension-certificates`](https://www.npmjs.com/package/korean-pension-certificates) — 국민연금 증명서 통합 발급 접수, 개인회생 국민연금 증빙 통합 발급 접수 | - |
| 국세 | [`korean-personal-tax-records`](https://www.npmjs.com/package/korean-personal-tax-records) — 금융소득(이자·배당) 조회, 소득자료 확인 조회, 국세 신고내역 조회, 지급명세서 제출내역 조회, 근로소득지급명세서 조회, 국세 신고서 원본 PDF 조회, 소득 통합 조회, 국세 신고·납부 통합 조회<br>[`korean-cash-receipt`](https://www.npmjs.com/package/korean-cash-receipt) — 현금영수증 소득공제 내역 조회, 현금영수증 발급 접수, 현금영수증 취소 조회, 현금영수증 정정 조회, 현금영수증 발급내역 조회<br>[`korean-income-cert`](https://www.npmjs.com/package/korean-income-cert) — 일용·간이·용역 소득내역 조회<br>[`korean-tax-cert`](https://www.npmjs.com/package/korean-tax-cert) — 국세 납부·환급·체납 조회<br>[`korean-business-sales-purchase`](https://www.npmjs.com/package/korean-business-sales-purchase) — 가맹점 매출내역 누계 조회, 사업자 매입내역 누계 조회, 소비자 사용내역 누계 조회, 사업자 매출 조회, 사업자 매입 조회, 사업자 증빙서류 통합 발급 접수<br>[`korean-tax-clearance-cert`](https://www.npmjs.com/package/korean-tax-clearance-cert) — 소득금액증명 발급 접수, 부가가치세 과세표준증명 발급 접수, 표준재무제표증명 발급 접수, 납부내역증명(납세사실증명) 발급 접수, 납세증명서 발급 접수, 폐업사실증명 발급 접수<br>[`korean-pension-certificates`](https://www.npmjs.com/package/korean-pension-certificates) — 연금보험료등 소득세액 공제확인서 발급 접수<br>[`korean-biz-registration-cert`](https://www.npmjs.com/package/korean-biz-registration-cert) — 사업자등록증명 발급 접수<br>[`korean-etax-invoice`](https://www.npmjs.com/package/korean-etax-invoice) — 전자세금계산서 매출내역 조회, 전자세금계산서 매입내역 조회, 전자세금계산서 매출 합계표 조회, 전자세금계산서 매입 합계표 조회, 전자세금계산서 매입·매출 통계 조회, 전자세금계산서 발급 접수, 수정세금계산서 발급 접수, 전자세금계산서 전송 상태 조회<br>[`korean-tax-invoice-partners`](https://www.npmjs.com/package/korean-tax-invoice-partners) — 전자세금계산서 거래처 목록 조회, 전자세금계산서 내품목 목록 조회 | 소득 증빙서류 통합 발급 접수 · 개인 국세 통합 조회 · 사업자 국세 통합 조회 |
| 증명서 | [`korean-family-cert`](https://www.npmjs.com/package/korean-family-cert) — 기본증명서 발급 접수, 가족관계증명서 발급 접수, 혼인관계증명서 발급 접수, 가족관계 증명서 통합 발급 접수<br>[`korean-insurance-premium-cert`](https://www.npmjs.com/package/korean-insurance-premium-cert) — 건강보험료 납부확인서 발급 접수 | 기본증명서 상세 발급 접수 · 가족관계증명서 상세 발급 접수 · 혼인관계증명서 상세 발급 접수 · 입양관계증명서 발급 접수 · 입양관계증명서 상세 발급 접수 · 친양자입양관계증명서 발급 접수 · 친양자입양관계증명서 상세 발급 접수 |
| 운전면허·범칙금 | [`korean-driver-license-check`](https://www.npmjs.com/package/korean-driver-license-check) — 운전면허 조회, 기납 과태료·범칙금 조회, 7년 무사고 조회, 운전·차량 행정 통합 조회 | 운전면허 보유·상태 조회 · 운전면허 정지기간 조회 · 운전면허 결격기간 조회 · 국제운전면허 발급 조회 · 교통 미납과태료 조회 · 교통 기납과태료 조회 · 교통 미납범칙금 조회 · 교통 기납범칙금 조회 · 교통법규 위반 사실확인 요청 조회 · 교통사고 사실확인원 대상 조회 · 교통민원 통합 조회 |
| 지방세 | [`korean-life-records`](https://www.npmjs.com/package/korean-life-records) — 지방세 납부·환급 조회 | 지방세 내역 조회 |
| 주택금융 | [`korean-housing-finance`](https://www.npmjs.com/package/korean-housing-finance) — 주택담보대출 조회, 주택자금대출 보증료 미환급금 조회, 주택연금 보증잔액 조회, 주택금융 대출진행단계 조회, 모기지론 신청결과 조회, 주택금융 통합 조회 | - |
| 행정·과태료 | [`korean-life-records`](https://www.npmjs.com/package/korean-life-records) — 주정차 과태료 납부 대상 확인 조회, 국가기술자격증 진위확인 조회<br>[`korean-resident-registration`](https://www.npmjs.com/package/korean-resident-registration) — 주민등록표등본 발급 접수, 주민등록표초본 발급 접수 | - |
| 전력요금 | [`korean-life-records`](https://www.npmjs.com/package/korean-life-records) — 전기요금 납부내역 조회 | - |
| 세금 | [`korean-tax-clearance-cert`](https://www.npmjs.com/package/korean-tax-clearance-cert) — 지방세 납세증명서 발급 접수 | 건강·연금보험료 체납 확인 조회 · 지방세 체납 확인 발급 접수 · 임대인 국세 체납 확인 발급 접수 |
| 출입국 | [`korean-life-records`](https://www.npmjs.com/package/korean-life-records) — 출입국에 관한 사실증명 발급 접수 | - |
| 민원서류 | - | 민원서류 통합 조회 |
| 금융·대출·보험·세무 | [`korean-verification-packages`](https://www.npmjs.com/package/korean-verification-packages) — 연말정산·종소세 패키지 조회, 개인회생·파산 신청 패키지 조회, 사업자 대출·정책자금 패키지 조회 | 법인 대출·정책자금 패키지 조회 · 부가가치세 통합 조회 패키지 조회 · 렌탈 고객 확인 패키지 조회 |
| 통신 | - | SKT 휴대폰 가입정보 조회 · KT 휴대폰 가입정보 조회 · LG U+ 휴대폰 가입정보 조회 · SKT 가입·약정·단말·청구 통합 조회 · KT 가입·약정·단말·청구 통합 조회 · LG U+ 가입·약정·단말·청구 통합 조회 |

</details>

<details>
<summary><b>AI·LLM·생성 (31개)</b></summary>

| 분류 | 기능별 패키지 (npm·GitHub) | 패키지 없이 `apick-api`·`apick-mcp`·REST API 로 쓰는 상품 |
| --- | --- | --- |
| 파일 변환 | [`korean-stt`](https://www.npmjs.com/package/korean-stt) — 오디오 텍스트 변환(STT)<br>[`korean-voice-change`](https://www.npmjs.com/package/korean-voice-change) — 음성 변조 | - |
| AI | [`korean-llm-chat`](https://www.npmjs.com/package/korean-llm-chat) — LLM 모델 카탈로그·가격·컨텍스트, LLM 채팅 API 레퍼런스<br>[`korean-chat-session`](https://www.npmjs.com/package/korean-chat-session) — LLM 대화 세션 관리 API<br>[`korean-text-summary`](https://www.npmjs.com/package/korean-text-summary) — 텍스트 요약 AI, 텍스트 다듬기 AI<br>[`korean-text-normalize`](https://www.npmjs.com/package/korean-text-normalize) — 한글 표기 정규화 AI | LLM 단발 호출 가이드 · LLM 멀티챗 가이드 · LLM 챗봇 구축 가이드 · AI 에이전트(비서) 구축 가이드 · DeepSeek Flash·Pro 대화 API · 문서 스키마 값 추출 · 계약 핵심 조항 추출 · 텍스트 번역 · 텍스트 임베딩 벡터 |
| AI•LLM | [`korean-ai-narration`](https://www.npmjs.com/package/korean-ai-narration) — 한국어 AI 내레이션 TTS<br>[`korean-image-ai`](https://www.npmjs.com/package/korean-image-ai) — 에이픽 이미지 AI<br>[`korean-ai-video`](https://www.npmjs.com/package/korean-ai-video) — Seedance 영상 생성 AI, Veo 영상 생성 AI, Kling 영상 생성 AI | Gemini Omni 영상 생성 AI · Wan 3.0 영상 생성 AI · MiniMax H3 영상 생성 AI · Grok Imagine Video 영상 생성 AI · Vidu Q4 Preview 영상 생성 AI · Magi 2 영상 생성 AI · HappyWan 영상 생성 AI · HappyHorse 영상 생성 AI · 문서 정형화 추출 |

</details>

<details>
<summary><b>업무 유틸리티 (93개)</b></summary>

| 분류 | 기능별 패키지 (npm·GitHub) | 패키지 없이 `apick-api`·`apick-mcp`·REST API 로 쓰는 상품 |
| --- | --- | --- |
| 정보 조회 | [`korean-insurance-premium-cert`](https://www.npmjs.com/package/korean-insurance-premium-cert) — 고용·산재보험 사업장 부과내역 조회, 중소기업사업주 기준보수이력 조회<br>[`korean-life-records`](https://www.npmjs.com/package/korean-life-records) — 여권 발급 상태 조회, 여권 발급 이력 조회, 병적증명서 발급 접수 | 나의사건검색 조회 · 광주 상수도요금 전자고지 신청 결과 조회 · 조회 API 공통 가이드 |
| 배송 | [`korean-parcel-tracking`](https://www.npmjs.com/package/korean-parcel-tracking) — 택배 배송조회<br>[`korean-parcel-auto-tracking`](https://www.npmjs.com/package/korean-parcel-auto-tracking) — 택배 배송조회(자동) | - |
| 도메인·IP 정보 조회 | [`korean-domain-whois`](https://www.npmjs.com/package/korean-domain-whois) — 도메인으로 IP 조회, IP로 도메인 조회, IP 변경 이력 조회, WHOIS 조회<br>[`korean-geocode`](https://www.npmjs.com/package/korean-geocode) — 도메인/IP 위치 조회<br>[`korean-ip-intel`](https://www.npmjs.com/package/korean-ip-intel) — IP 평판 통합 조회 | IP 위협·악성 행위 조회 · IP 대량 위협 조회 · IP 위협 피드 · IP 위치 기본 조회 · IP 위치·네트워크 상세 조회 · IP ASN 조회 · IP ISP 조회 · IP 도메인 조회 · IP 연결 유형 조회 · IP 네트워크 대역 조회 · IP 위치 정확도 조회 · IP EU 국가 여부 조회 · IP 기업·조직 정보 조회 · IP VPN 여부 판정 · IP 프록시 여부 판정 · IP 호스팅 여부 판정 · IP Tor 출구 여부 판정 · IP 익명 네트워크 종합 판정 · IP 위험도 점수 · IP 지역 정책 판정 · IP 봇 가능성 점수 · IP 위치·위험 일괄 조회 |
| 사이트 정보 | [`korean-url-screenshot`](https://www.npmjs.com/package/korean-url-screenshot) — URL HTML 추출, URL 화면캡처<br>[`korean-url-to-markdown`](https://www.npmjs.com/package/korean-url-to-markdown) — URL을 Markdown·JSON으로 변환<br>[`korean-url-tools`](https://www.npmjs.com/package/korean-url-tools) — 웹페이지 캡처+텍스트 좌표, URL 유사도 비교 | - |
| 기타 | [`korean-holiday`](https://www.npmjs.com/package/korean-holiday) — 공휴일 조회<br>[`korean-address-search`](https://www.npmjs.com/package/korean-address-search) — 도로명주소 조회 | - |
| 공간정보 | [`korean-address-tools`](https://www.npmjs.com/package/korean-address-tools) — 주소 표준화·코드 변환, 주소 검색·정규화, 행정구역 코드 조회, 주소 동일성 판정, 주소 품질 진단, 주소 자동완성, 주소록 중복·권역 정비<br>[`korean-geocode-batch`](https://www.npmjs.com/package/korean-geocode-batch) — 대량 주소 좌표 변환, 좌표→주소·행정구역, 장소 검색·거리 정렬<br>[`korean-geo-measure`](https://www.npmjs.com/package/korean-geo-measure) — 좌표 거리·면적 측량, GeoJSON 면적·포함 분석, 행정구역 경계·면적 분석<br>[`korean-location-score`](https://www.npmjs.com/package/korean-location-score) — 주변 생활시설 분석, 입지 종합 점수 | 행정동 인구 통계 · 행정동 가구 통계 · 행정동 사업체 통계 · 행정동 경계 GeoJSON · 좌표계 변환 (WGS84·UTM-K) · 좌표 → 행정동·도로명 주소 · 서울 생활인구 (행정동) · 서울 생활인구 (자치구 일별) · 서울 골목상권 추정매출 · 지하철역 승하차 유동 · 상권 사업체 밀도 · 상권 업종 구성비 · 상권 개폐업 추이 · 상권 경쟁 사업체 목록 · 상권 빈 점포·폐업 스캔 · 사업체 영업상태 조회 · 업종 생존 통계 · 두 상권 비교 · 상권 밀도 격자 · 최근 신규 점포 스캔 · 경매 입지 브리핑 · 상권 월매출 추정 · 골목상권 피크타임 리포트 · 입지 A/B 비교 · 유동인구 시계열 · 연령구조·고령화 · 소멸위험 진단 · 지하철역 혼잡도 확인 · 저녁 유동인구 확인 |
| 보안·위협 조회 | - | IP 위협 이력 조회 · 가상자산 지갑 위협 이력 조회 · 해외 발신번호 신고 이력 조회 · 악성 해킹 IP 목록 조회 |

</details>

<details>
<summary><b>웹·검색·SNS (33개)</b></summary>

| 분류 | 기능별 패키지 (npm·GitHub) | 패키지 없이 `apick-api`·`apick-mcp`·REST API 로 쓰는 상품 |
| --- | --- | --- |
| 커머스 | [`korean-commerce-watch`](https://www.npmjs.com/package/korean-commerce-watch) — 가격 변동 감지, 네이버 검색 순위 | 쿠팡 상품 조회 · 네이버 브랜드스토어 상품 조회 · 쇼핑몰 비교 검색 |
| 구글 검색 | [`korean-google-search`](https://www.npmjs.com/package/korean-google-search) — 구글 키워드 검색<br>[`korean-google-media-search`](https://www.npmjs.com/package/korean-google-media-search) — 구글 이미지 검색(키워드로 검색), 구글 뉴스 검색, 구글 쇼핑 검색, 구글 지도 장소 검색, 구글 검색 순위 확인<br>[`korean-reverse-image-search`](https://www.npmjs.com/package/korean-reverse-image-search) — 구글 렌즈 검색(이미지로 검색) | - |
| 웹 | - | 웹 페이지 변경 확인 |
| 개발 | - | 웹훅 서명 확인 |
| 사이트 정보 | - | 웹페이지 본문 추출(Markdown·JSON) · URL 리더(Jina 호환) · 사이트 URL 지도 · 페이지 링크 추출 · 페이지 메타데이터 · 사이트맵 URL 목록 · PDF 텍스트 추출 · 페이지 변경 감지 · 구조화 데이터 추출 · 사이트 내 검색 · 한국형 웹 검색 · 사이트 전체 페이지 탐색 · 여러 URL 한 번에 · llms.txt 생성 · 딥 리서치(근거 링크 포함 종합 답변) |
| B2B 리드 | - | 채용공고 검색 · 채용 증가 신호 · 정부 지원사업 공고 · 기업 뉴스 조회 |

</details>

## 자주 묻는 질문 / FAQ

**열람과 발급의 차이는 무엇인가요?**

접수할 때 `usage` 로 `view`(열람) 또는 `issue`(발급)를 고르며, 결과는 PDF 로 받습니다.

**What is the difference between viewing and issuing?**

When submitting, choose `view` or `issue` with `usage`; the result is delivered as a PDF.

**결과는 어떻게 받나요?**

접수 후 job_id 로 결과를 조회합니다. waitForResult() 가 처리 완료까지 기다립니다.

**How do I get the result?**

After submitting, look up the result with job_id. waitForResult() waits until processing is complete.

**주소 대신 고유번호로도 접수할 수 있나요?**

검색 함수로 고유번호(pin)를 확인한 뒤 pin 으로 접수하면 대상이 정확히 정해집니다.

**Can I submit with a unique number instead of an address?**

Look up the property unique number (pin) with the search function, then submit with the pin so that the target is determined exactly.

**등기 기록이 너무 많아 실패하면 어떻게 하나요?**

오류 코드가 `REGISTRY_OVERLOADED`(과다등기)이면 `include_cancelled: false` 나 `extras: { joint_collateral: false }` 로 항목을 빼고 다시 접수합니다. 빼도 다시 실패할 수 있으며, 환급 여부는 응답의 `refund_policy` 로 확인합니다.

**What if the registry has too many records and fails?**

If the error code is `REGISTRY_OVERLOADED`, submit again with `include_cancelled: false` or `extras: { joint_collateral: false }`. It can still fail; check `refund_policy` in the response for the refund status.

## 함께 쓰는 라이브러리 / Related packages

| 패키지 Package | npm | GitHub |
| --- | --- | --- |
| korean-corp-registry | [npm](https://www.npmjs.com/package/korean-corp-registry) | [GitHub](https://github.com/lead788/korean-corp-registry) |
| korean-building-register | [npm](https://www.npmjs.com/package/korean-building-register) | [GitHub](https://github.com/lead788/korean-building-register) |
| korean-land-register | [npm](https://www.npmjs.com/package/korean-land-register) | [GitHub](https://github.com/lead788/korean-land-register) |

## 링크 / Links

- [개발가이드 Developer guide](https://apick.app/dev_guide/registry_realestate_search?utm_source=github&utm_medium=lib&utm_campaign=korean-realestate-registry)
- [에이픽 APICK](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-realestate-registry)
- 통합 SDK(모든 상품) / Unified SDK: [`apick-api`](https://www.npmjs.com/package/apick-api) · [GitHub](https://github.com/lead788/apick-api)
- AI 도구(MCP, 모든 상품) / MCP tools: [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) · [GitHub](https://github.com/lead788/apick-mcp)
- 기능별 패키지 전체 모음 / All feature packages: [awesome-korean-api](https://github.com/lead788/awesome-korean-api)

## 라이선스 / License

MIT
