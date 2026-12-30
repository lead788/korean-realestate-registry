# Changelog

## 1.0.9

- README 를 한국어·영어 병기로 개편: 개요, 사용법, 함수별 입력값(영문 설명 포함), 응답 샘플(개인정보·키 가림), 응답 필드, 오류, FAQ.
- README now bilingual (Korean/English): overview, usage, per-function inputs with English descriptions, masked sample responses, response fields, errors and FAQ.

## 1.0.8

- `publish_resident_no` 는 `false` 만 가능합니다. `true` 는 400 으로 거절되며 차감되지 않습니다.
- `publish_resident_no: true` is now rejected with HTTP 400 and no charge.

## 1.0.7

- 등기 기록이 너무 많아 실패할 때 공동담보목록을 빼고 다시 접수하는 입력을 추가했습니다: `extras: { joint_collateral: false }`.
- FAQ 의 열람·발급 선택 방법을 `usage` 로 바로잡고 에이픽 상품 표를 갱신했습니다.
- Added `extras: { joint_collateral: false }` to leave out the joint collateral list when it exceeds the online issuance limit.
- Corrected the FAQ (`usage` selects view or issue) and refreshed the product table.

## 1.0.6

- README 의 에이픽 전체 상품 표를 최신 목록으로 갱신했습니다(경매 물건 권리분석 묶음·기업 공시 분석 등 새 상품 반영, 폐지 상품 제외).
- Refreshed the APICK product table in the README (new court auction rights analysis and company disclosure products added, retired products removed).
- 함수 입력 타입(`index.d.ts`)에 새 선택 입력을 반영했습니다.
- Added new optional inputs to the TypeScript definitions.

## 1.0.5

- README 를 한국어·영어 병기로 개편: 개요, 사용법, 함수별 입력값(영문 설명 포함), 응답 샘플(개인정보·키 가림), 응답 필드, 오류, FAQ.
- README now bilingual (Korean/English): overview, usage, per-function inputs with English descriptions, masked sample responses, response fields, errors and FAQ.

## 1.0.4

- README 를 한국어·영어 병기로 개편: 개요, 사용법, 함수별 입력값(영문 설명 포함), 응답 샘플(개인정보·키 가림), 응답 필드, 오류, FAQ.
- README now bilingual (Korean/English): overview, usage, per-function inputs with English descriptions, masked sample responses, response fields, errors and FAQ.

## 1.0.3

- README 를 한국어·영어 병기로 개편: 개요, 사용법, 함수별 입력값(영문 설명 포함), 응답 샘플(개인정보·키 가림), 응답 필드, 오류, FAQ.
- README now bilingual (Korean/English): overview, usage, per-function inputs with English descriptions, masked sample responses, response fields, errors and FAQ.

## 1.0.0

- 최초 공개.
