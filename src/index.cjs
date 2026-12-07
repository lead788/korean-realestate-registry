'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	searchRealestateRegistry: { path: "/rest/registry_realestate_search", method: "POST" },
	requestRealestateRegistry: { path: "/rest/registry_realestate_jobs", method: "POST" },
	getRealestateRegistryResult: { path: "/rest/registry_jobs/{job_id}/download", method: "POST" },
};

/** 부동산 등기 검색 */
function searchRealestateRegistry(input, options) {
	return request(OPS.searchRealestateRegistry, input, options);
}

/** 부동산 등기 열람·발급 접수 */
function requestRealestateRegistry(input, options) {
	return request(OPS.requestRealestateRegistry, input, options);
}

/** 부동산 등기 결과 조회 */
function getRealestateRegistryResult(input, options) {
	return request(OPS.getRealestateRegistryResult, input, options);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForResult(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getRealestateRegistryResult({ job_id: id, format: opts.format }, opts);
	}, opts);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		searchRealestateRegistry: bind(searchRealestateRegistry),
		requestRealestateRegistry: bind(requestRealestateRegistry),
		getRealestateRegistryResult: bind(getRealestateRegistryResult),
		waitForResult: function (id, options) { return waitForResult(id, Object.assign({}, base, options)); },
	};
}

module.exports = searchRealestateRegistry;
module.exports.default = searchRealestateRegistry;
Object.assign(module.exports, { searchRealestateRegistry, requestRealestateRegistry, getRealestateRegistryResult, waitForResult, createClient, ApickError });
