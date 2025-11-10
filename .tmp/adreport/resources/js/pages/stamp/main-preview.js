/*
 * ADReport Mobile
 * common javascript file
 * License: SK planet wholly owned
 */
if (!window.main) { window.main = {}; }
(function ($, window, document, undefined) {

    const eventHtmlTemplate = Handlebars.compile($("#eventHtmlTemplate").html());

    /**
     * request param data
     */
    let qs = is.parseQuery();
    let eventId = qs.eventId;
    let isApp = is.isApp();
    const osType = is.osType();

    let customLandingUrl = "";

    /*
     * 전역 상수 값 정의 시작
     */
    const DEFAULT_COLOR_BG = "#FFFFFF",
    DEFAULT_COLOR_BUTTON = "#000000",
    DEFAULT_COLOR_BUTTON_TEXT = "#FFFFFF";

    const TYPE_Y = "Y", TYPE_N = "N";

    const COLOR_ASSIGN_TYPE_BASIC = "BASIC", COLOR_ASSIGN_TYPE_ASSIGN = "ASSIGN";

    const COLOR_TYPE_RGB = "RGB", COLOR_TYPE_HEX = "HEX";

    const HTML_BUTTON_TYPE_NORMAL = "NORMAL",
        HTML_BUTTON_TYPE_CONFIRM = "CONFIRM",
        HTML_BUTTON_TYPE_CPREPO = "CPREPO",
        HTML_BUTTON_TYPE_STAMP = "STMPAN";

    const ATTEND_AUTH_CONDITION_MDN = "MDN",
        ATTEND_AUTH_CONDITION_ATTEND = "ATTEND";

    let eventContractStatus;
    let eventRealEndDate;
    let diffServiceEndDateTodayCount = 0;
    let eventType;
    let smsAuthCode = "";
    let winningSearchType = "";

    let eventBaseInfo;
    let stampMainInfo;

    const header = is.getHttpHeader;

    let ocbPointSaveType = "NONE";

    let nextStepType = HTML_BUTTON_TYPE_STAMP;

    /*
     * 전역 상수 값 정의 끝
     */

    //이벤트 정보 가져오기
    let search = function (eventId) {
        const data = {
            eventId: eventId
        };

        $.ajax({
            url: "/api/v1/stamp-event-front/gate/detail",
            data: JSON.stringify(is.webEventRequestParams(data)),
            method: "POST",
            contentType: header.APPLICATION_JSON_UTF8
        }).done(function(res, textStatus, xhr) {

            $(".allArea").show();
            if (xhr.status !== 200) {
                //에러 알림창
                is.showCommonPopup(1, "commonError");
                return;
            }

            let result = res.result;

            if (!result) {
                is.showCommonPopup(1, "noEventResult", is.createCommonPopupBtnOpt(undefined, is.historyBack));
                return;
            }
            //console.log("result >>" + JSON.stringify(result));

            //이벤트 종류 - STAMP 등 정의
            eventType = result.eventBaseInfo.eventType;

            const eventBaseInfoData = {};

            //이벤트 구동정보
            eventBaseInfoData.eventType = result.eventBaseInfo.eventType;
            eventBaseInfoData.eventId = eventId;

            //결과코드 값
            $.innerValueById("resultCode", res.resultCode);

            eventBaseInfo = result.eventBaseInfo;
            stampMainInfo = result.stampMainInfo;
            let stampButtonInfo = result.stampButtonInfo;

            eventContractStatus = eventBaseInfo.contractStatus;
            eventRealEndDate = eventBaseInfo.realEventEndDate;
            diffServiceEndDateTodayCount = result.diffServiceEndDateTodayCount;
            winningSearchType = eventBaseInfo.winningSearchType;
            ocbPointSaveType = eventBaseInfo.ocbPointSaveType;

            //앱일때 상단 제목 출력
            if (isApp) {
                ocbApp.setTitle(eventBaseInfo.eventTitle);
            }

            // 이벤트 타이틀
            $.innerText(".heading", eventBaseInfo.eventTitle);

            //이벤트 정보가 없으면 에러 알림창
            if (!eventBaseInfo) {
                is.showCommonPopup(1, "noEventResult", is.createCommonPopupBtnOpt(undefined, is.historyBack));
                return;
            }

            if (eventBaseInfo.landingUrl) {
                customLandingUrl = eventBaseInfo.landingUrl;
            }

            //이벤트 상태
            let contractStatus = eventContractStatus;
            $.innerValueById("contractStatus", contractStatus);

            if (stampMainInfo.stpMainSettingYn === TYPE_N) {
                is.showCommonPopup(1, "noConnectPage", is.createCommonPopupBtnOpt(undefined, is.historyBack));
                return;
            }

            // 메인 화면 BG
            let colorInfo = {};
            colorInfo.assignType = stampMainInfo.stpMainBgColorAssignType;
            colorInfo.cssText = "background-color";
            colorInfo.defaultColor = DEFAULT_COLOR_BG;
            colorInfo.inputType = stampMainInfo.stpMainBgColorInputType;
            colorInfo.item = $(".event_page");
            colorInfo.r = stampMainInfo.stpMainBgColorRed;
            colorInfo.g = stampMainInfo.stpMainBgColorGreen;
            colorInfo.b = stampMainInfo.stpMainBgColorBlue;
            colorInfo.hex = stampMainInfo.stpMainBgColorHex;

            is.setItemColor(colorInfo);

            // STAMP BG IMAGE
            $(".stpBgImgUrl").attr("src", stampMainInfo.stpBgImgUrl);

            // 스탬프판 이동하기 버튼색 설정
            colorInfo = {};
            colorInfo.assignType = stampButtonInfo.arButtonColorAssignType;
            colorInfo.inputType = stampButtonInfo.arButtonColorInputType;
            colorInfo.r = stampButtonInfo.arButtonColorRed;
            colorInfo.g = stampButtonInfo.arButtonColorGreen;
            colorInfo.b = stampButtonInfo.arButtonColorBlue;
            colorInfo.hex = stampButtonInfo.arButtonColorHex;
            colorInfo.defaultColor = DEFAULT_COLOR_BUTTON;
            colorInfo.cssText = "background-color";
            colorInfo.item = $(".mainBtn");

            is.setItemColor(colorInfo);

            // 스탬프판 이동하기 버튼 텍스트 컬러 설정
            colorInfo = {};
            colorInfo.assignType = stampButtonInfo.arButtonTextColorAssignType;
            colorInfo.inputType = stampButtonInfo.arButtonTextColorInputType;
            colorInfo.r = stampButtonInfo.arButtonTextColorRed;
            colorInfo.g = stampButtonInfo.arButtonTextColorGreen;
            colorInfo.b = stampButtonInfo.arButtonTextColorBlue;
            colorInfo.hex = stampButtonInfo.arButtonTextColorHex;
            colorInfo.defaultColor = DEFAULT_COLOR_BUTTON_TEXT;
            colorInfo.cssText = "color";
            colorInfo.item = $(".mainBtn");

            is.setItemColor(colorInfo);

            // 스탬프판 이동하기 버튼 텍스트
            $.innerText(".mainBtn", stampButtonInfo.arButtonText);
            $(".mainBtn").show();

            //화면구성할 정보(array)
            let stampHtmlInfo = result.stampHtmlInfo;

            if (stampHtmlInfo) {
                $(".eventArea").append(eventHtmlTemplate(stampHtmlInfo));
            }
        }).fail(function (err) {
            //에러 알림창
            is.showCommonPopup(1, "commonError");
        });
    };

    $(document).ready(function () {
        $.showElement(".moweb_header");
        $.showElement("#mainSection");
        search(eventId);
    });

}(jQuery, window, document));
