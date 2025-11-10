/*
 * ADReport Mobile
 * common javascript file
 * License: SK planet wholly owned
 */
(function ($, window, document, undefined) {

    const winningListsUlTemplate = Handlebars.compile($("#winningListsUlTemplate").html());
    const qs = is.parseQuery();
    const isApp = is.isApp();
    const stampEventInfo = JSON.parse($.jStorage.get("stampEventBaseInfo"));
    
    let smsAuthInfo = null;
    let eventSessionDataParser = null;
    let globalStpGiveawayId = null;
    let eventId = stampEventInfo.eventId;
    
    //당첨 조회 API
    const _searchWinning = function() {
        const authData = is.confirmAuth(eventId, qs);
        if (isApp) {
            eventSessionDataParser = authData;
        } else {
            if (!authData) {
                is.showCommonPopup(1, "commonError");
                return;
            }
            smsAuthInfo = authData;
        }
        
        const apiUrl = is.stampApiUrl.WINNING_SEARCH;
        const params = {};
        params.eventId = eventId;

        if (isApp) {
            const ocbUserInfo = $.jStorage.get("ocbUserInfo");
            if (ocbUserInfo) {
                params.phoneNumber = JSON.parse(ocbUserInfo).mdn;
            }
        } else {
            if (smsAuthInfo) {
                //핸드폰번호 인증일때
                if (is.isEqual(smsAuthInfo.attendType, "MDN")) {
                    params.phoneNumber = smsAuthInfo.mdn;
                }
                //참여코드 인증일때
                if (is.isEqual(smsAuthInfo.attendType, "ATTEND")) {
                    params.attendCode = smsAuthInfo.attendCode;
                }
            }
        }
        is.postFetch(apiUrl, params, _searchWinningCallback);
    };

    //당첨 조회 API 콜백 
    _searchWinningCallback = function(res) {
        if (res) {
            const resultCode = res.resultCode;
            if (is.isEqual(resultCode, 200)) {
                const result = res.result;
                const winningInfo = result.userWinningInfoResDtoList;
                
                if (winningInfo) {
                    if (is.isEqual(winningInfo.length, 0)) {
                        $.showElement(".c_guide");
                    } else {
                        $('#winningListsUl').html(winningListsUlTemplate(winningInfo));
                        $.showElement(".wining_lists");
                    }
                } else {
                    $.showElement(".c_guide");
                }
            } else {
                is.showCommonPopup(1, "commonError");
                return;
            }
        }
    };
    
    //수령하기 버튼
    $.confirmReceiptGiveaway = function(stpGiveawayId) {
        is.showCommonPopup(2, "confirmStampReceiveGiveAway", is.createCommonPopupBtnOpt("직원 확인", function(){_receiptGiveaway(stpGiveawayId)}), is.createCommonPopupBtnOpt(undefined, undefined));
    };

    //수령하기 확인 버튼 이벤트
    _receiptGiveaway = function(stpGiveawayId) {
        const apiUrl = "/api/v1/stamp-event-front/giveaway/receipt";
        if (stpGiveawayId) {
            globalStpGiveawayId = stpGiveawayId;
            const param = {
                stpGiveAwayId : stpGiveawayId
            };
            is.postFetch(apiUrl, param, _receiptGiveawayCallback);
        }
    };

    //수령하기 확인 버튼 이벤트 콜백
    _receiptGiveawayCallback = function(res) {
        if (res) {
            //통신 결과 코드
            const resultCode = res.resultCode;
            //정상 통신이면 
            if (resultCode <= 204) {
                //상품명, 테두리 li 클래스 추가
                const liId  = "receipt-li-" + globalStpGiveawayId;
                $("#" + liId).addClass("-receipt");
                //버튼 텍스트, 색상 변경
                const btnId = "receipt-btn-" + globalStpGiveawayId;
                $.innerHtmlById(btnId, "수령완료");
                $("#" + btnId).attr("disabled", "disabled");
            } else {
                //에러 알림창
                is.showCommonPopup(1, "commonError");
                return;  
            }
        } else {
            //에러 알림창
            is.showCommonPopup(1, "commonError");
            return;  
        }      
    };

    _searchWinning();

}(jQuery, window, document));




