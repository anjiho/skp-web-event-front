/**
 * Mac Console 로그 출력을 위한 오브젝트
 * PStore 배포앱에서만 동작한다. (AppStore 배포앱에서는 동작하지 않는다.)
 * [Filter] Subsystem(하위 시스템): kr.co.flyingfinger.OKCashbagEn, Category(카테고리): OCBWeb
 *
 * @version 1.0.0
 * @class Represents OcbiOSLoggerJS
 * @update 21/08/17
 */

var OcbiOSLoggerJS = OcbiOSLoggerJS || {};

/**
 * JSON 형태의 데이터를 전달하는 함수
 *
 * @since v6.7.0
 */
OcbiOSLoggerJS.urlSchemeByJSON = function(json) {
    window.webkit.messageHandlers.logger.postMessage(json);
};

/**
 * Default Log
 * @param {string} message 로그 메시지
 */
OcbiOSLoggerJS.log = function(message) {
    this.urlSchemeByJSON({
        "logType": "default",
        "message": message
    });
};

/**
 * Error Log
 * @param {string} message 로그 메시지
 */
OcbiOSLoggerJS.error = function(message) {
    this.urlSchemeByJSON({
        "logType": "error",
        "message": message
    });
};

/**
 * Fault Log
 * @param {string} message 로그 메시지
 */
OcbiOSLoggerJS.fault = function(message) {
    this.urlSchemeByJSON({
        "logType": "fault",
        "message": message
    });
};