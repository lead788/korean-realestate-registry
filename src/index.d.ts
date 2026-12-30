export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: string; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface SearchRealestateRegistryInput {
	/** 도로명주소, 지번주소 또는 부동산고유번호 14자리입니다. 앞뒤 공백을 뺀 길이가 2~120자여야 합니다. 공백·하이픈을 뺀 값이 숫자 14자리이면 부동산고유번호로 찾습니다. 예: `서울특별시 예시구 예시로 123` */
	query?: string;
	/** 지번·주소·고유번호를 1~50건 담은 배열입니다. 각 항목은 `query`와 같은 규칙(2~120자)을 따르고, 50건을 넘는 항목은 무시합니다. 보내기 전에 중복을 꼭 제거하세요. 같은 주소를 두 번 넣으면 두 번 검색하고 같은 결과를 순서대로 돌려주며, 과금도 두 건 모두 청구됩니다(중복 제거·환불 없음). `query`와 함께 보내면 `queries`를 씁니다. 응답은 `data.queries[]`에 검색어별 결과가 순서대로 옵니다. 지번은 시·도 명칭을 넣어 보내고, 결과가 비면 시·도를 빼거나 동과 번지를 띄운 형태로 다시 보내세요. 예: `["광주광역시 광산구 송대동 13-1","서울특별시 중구 세종대로 110"]` */
	queries?: object[];
	/** 쪽 번호(1~50, 기본 1)입니다. 쪽당 10건이며 `query`(단건) 검색에만 적용됩니다. 응답의 `data.has_next`가 `true`이면 다음 쪽이 있습니다. 전체 쪽수를 넘는 번호는 400(`REGISTRY_BAD_REQUEST`, 요금 차감 없음)입니다. 쪽을 넘겨 호출해도 검색어는 같게 보내야 합니다. 부동산고유번호 검색은 결과가 1건이라 쪽이 없습니다. */
	page?: number;
}
/** 부동산 등기 검색 */
export function searchRealestateRegistry(input: SearchRealestateRegistryInput, options?: ApickOptions): Promise<ApickResponse>;

export interface RequestRealestateRegistryInput {
	/** 검색 때 쓴 주소 또는 부동산고유번호입니다(2~120자). `pin`이 없으면 필수입니다. 주소로 접수하면 입력 주소와 정확히 맞는 등기부 중 맨 위 대상을 발급합니다(아래 '주소로 접수할 때 대상 정하기'). */
	query?: string;
	/** 부동산고유번호 14자리입니다. 검색 결과의 `pin`을 넣으면 그 대상을 정확히 지정합니다. 특정 건물·호실을 받으려면 `pin` 접수를 권장합니다. */
	pin?: string;
	/** 주소(`query`)로 접수할 때 입력 주소와 맞는 등기부 중 몇 번째를 발급할지 정합니다(1~20). 기본 1(맨 위). */
	index?: number;
	/** `view`(열람) 또는 `issue`(발급). 기본 `view`. */
	usage?: string;
	/** `all`(전부) | `part`(일부). 기본 `all`. */
	record_scope?: string;
	/** 말소사항 포함 여부입니다. 기본 `true`. */
	include_cancelled?: boolean;
	/** `false`만 가능합니다(주민등록번호 비공개 발급). `true`를 보내면 400 오류로 거절하며 차감하지 않습니다. */
	publish_resident_no?: boolean;
	/** 같은 요청을 두 번 발급·과금하지 않도록 막는 키(8~128자)입니다. 네트워크 오류로 다시 보낼 때 같은 값을 쓰면 추가 과금 없이 기존 작업의 PDF를 돌려줍니다. 생략해도 같은 요청을 다시 보내면 기존 작업을 그대로 돌려주며, 새로 발급받으려면 새 키를 보내세요. */
	idempotency_key?: string;
	/** 같은 날 동일 조건 캐싱을 끄고 실제로 다시 발급받을지 여부입니다. 기본값은 `false`(캐싱 켜짐)입니다. 같은 날 캐시된 PDF가 아닌 새 발급본으로 다시 확인하려면 `true`를 반드시 보내세요. 정가로 청구됩니다. */
	no_cache?: boolean;
	/** 공동담보목록을 뺄 때 `{ joint_collateral: false }` 를 보냅니다. 목록이 온라인 발급 한도를 넘을 때만 빼고 발급하며, 기본은 포함입니다. */
	extras?: unknown;
}
/** 부동산 등기 열람·발급 접수 */
export function requestRealestateRegistry(input: RequestRealestateRegistryInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetRealestateRegistryResultInput {
	/** 접수 응답의 job_id 입니다. */
	job_id: string;
	/** pdf(기본) 또는 json 입니다. */
	format?: string;
}
/** 부동산 등기 결과 조회 */
export function getRealestateRegistryResult(input: GetRealestateRegistryResultInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export function waitForResult(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export interface ApickClient {
	searchRealestateRegistry(input: SearchRealestateRegistryInput, options?: ApickOptions): Promise<ApickResponse>;
	requestRealestateRegistry(input: RequestRealestateRegistryInput, options?: ApickOptions): Promise<ApickResponse>;
	getRealestateRegistryResult(input: GetRealestateRegistryResultInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	waitForResult(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof searchRealestateRegistry;
export default main;
