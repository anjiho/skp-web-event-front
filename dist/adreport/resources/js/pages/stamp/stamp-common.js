if (!window.is) { window.is = {}; }
( function( $, window, document, undefined ) {

    const ATTEND_AUTH_CONDITION_MDN = "MDN",
        ATTEND_AUTH_CONDITION_ATTEND = "ATTEND";

    const COLOR_ASSIGN_TYPE_BASIC = "BASIC", COLOR_ASSIGN_TYPE_ASSIGN = "ASSIGN";

    const COLOR_TYPE_RGB = "RGB", COLOR_TYPE_HEX = "HEX";

    $.ajaxSetup({
        timeout: 30000
    });

    // 스탬프 - 인증정보 저장
    let _saveStampAuth = function (eventId, attendType, attendValue){
        let stampAuthList = JSON.parse($.jStorage.get("stampAuthList"));

        if (!stampAuthList) {
            stampAuthList = [];
        }

        let stampAuthInfo = {};
        stampAuthInfo.eventId = eventId;
        stampAuthInfo.attendType = attendType;
        if(attendType === ATTEND_AUTH_CONDITION_MDN) {
            stampAuthInfo.mdn = attendValue;
            sessionStorage.setItem("userMdn", attendValue);
        }
        else if(attendType === ATTEND_AUTH_CONDITION_ATTEND) {
            stampAuthInfo.attendCode = attendValue;
            sessionStorage.setItem("attendCode", attendValue);
        }

        let tempStampAuthList = [];
        $.each(stampAuthList, function (index, value) {
            if (value.eventId !== eventId) {
                tempStampAuthList.push(value);
            }
        });

        stampAuthList = tempStampAuthList;
        stampAuthList.push(stampAuthInfo);

        $.jStorage.set("stampAuthList", JSON.stringify(stampAuthList));
    };

    // 스탬프 - 인증한 인증정보 가져오기
    let _getStampAuth = function (eventId){
        let stampAuthInfo;
        let stampAuthList = JSON.parse($.jStorage.get("stampAuthList"));

        $.each(stampAuthList, function (index, value) {
            if (value.eventId === eventId) {
                stampAuthInfo = value;
                return;
            }
        });

        return stampAuthInfo;
    };

    // 스탬프 - 현재 인증 상태
    let _isStampAuth = function (eventId){
        let isStampAuth = false;
        let stampAuthInfo = _getStampAuth(eventId);

        if(stampAuthInfo){
            isStampAuth = true;
        }

        return isStampAuth;
    };

    /**
     * 인증확인 함수 ( 앱, 웹일때 리턴해주는 데이터 다름 )
     * @param {*} eventId 
     * @param {*} qs 
     * @returns 
     */
    let _confirmAuth = function(eventId, qs) {
        const isSmsAuth = _isStampAuth(eventId)
        if (is.isApp()) {
            let eventSessionDataParser = null;
            if (qs.paramData) {
                eventSessionDataParser = JSON.parse(qs.paramData);
                return eventSessionDataParser;
            }
             
        } else {
            if (!isSmsAuth) {
                //인증정보가 없으멘 메인으로 이동처리
                is.showCommonPopup(1, "stampPageConnectError", is.createCommonPopupBtnOpt(null, function(){ _goStampMain(eventId) } ));
                return;
            } else {
                return is.getStampAuth(eventId);
            }
        }
    };

    //스탬프 메인으로 이동
    let _goStampMain = function(eventId) {
        let url = null;
        if (is.isApp()) {

        } else {
            url = "/stamp/main.html?eventId=" + eventId;
        }
        
        if (url) {
            is.goPage(url);
        }
    };

    let _isBirthday = function(dateStr) { 
        let year = Number(dateStr.substr(0,4)); // 입력한 값의 0~4자리까지 (연) 
        let month = Number(dateStr.substr(4,2)); // 입력한 값의 4번째 자리부터 2자리 숫자 (월) 
        let day = Number(dateStr.substr(6,2)); // 입력한 값 6번째 자리부터 2자리 숫자 (일) 
        let today = new Date(); // 날짜 변수 선언 
        let yearNow = today.getFullYear(); // 올해 연도 가져옴 
        if (dateStr.length <=8) { 
            // 연도의 경우 1900 보다 작거나 yearNow 보다 크다면 false를 반환합니다. 
            if (1900 > year || year > yearNow){ 
                return false; 
            } else if (month < 1 || month > 12) { 
                return false; 
            } else if (day < 1 || day > 31) { 
                return false; 
            } else if ((month==4 || month==6 || month==9 || month==11) && day==31) { 
                return false; 
            } else if (month == 2) { 
                let isleap = (year % 4 == 0 && (year % 100 != 0 || year % 400 == 0)); 
                if (day>29 || (day==29 && !isleap)) { 
                    return false; 
                } else { 
                    return true; 
                } //end of if (day>29 || (day==29 && !isleap)) 
            } else { 
                return true; 
            }//end of if
        } else { 
            //1.입력된 생년월일이 8자 초과할때 : auth:false 
            return false; 
        } 
    };

    // 스탬프 - 버튼 컬러 씌우기
    let _setItemColor = function (colorInfo) {
        // colorInfo.assignType = 컬러 설정 사용 여부
        // colorInfo.cssText = 설정할 css 값
        // colorInfo.defaultColor = 컬러 사용하지 않는 경우, 설정될 기본컬러값
        // colorInfo.inputType = RGB or HEX
        // colorInfo.item = 컬러 입힐 html 아이템
        // colorInfo.r, g, b = RGB 컬러, hex = 헥사 컬러

        let color = "";

        if (colorInfo.assignType === COLOR_ASSIGN_TYPE_BASIC) {
            if (!colorInfo.defaultColor.startsWith("#")) {
                colorInfo.defaultColor = "#" + colorInfo.defaultColor;
            }

            color = colorInfo.defaultColor;

        } else if (colorInfo.assignType === COLOR_ASSIGN_TYPE_ASSIGN) {
            if (colorInfo.inputType === COLOR_TYPE_RGB) {
                color = is.convertRGBtoHex(colorInfo.r, colorInfo.g, colorInfo.b);
            } else {
                color = colorInfo.hex;
                if (!color.startsWith("#")) {
                    color = "#" + color;
                }
            }
        }

        colorInfo.item.css(colorInfo.cssText, color);
    };

    // 모달 팝업 닫기
    let _modalClose = function (btn) {
        btn.closest(".modal").hide();
    };

    const _goStampPan = function (eventId) {
        let url = "/stamp/stamp-pan.html" + "?eventId=" + eventId;
        location.href = url;
    };

    //스탬프 API URL 정의
    const _stampApiUrl = {
        //쿠폰 목록 조회
        COUPON_LIST        : "/api/v1/web-event-front/nft-repository/search"
        //쿠폰 상세 정보 
        ,COUPON_DETAIL      : "/api/v1/web-event-front/coupon-repository/search/{nftRepositoryId}" 
        //당첨 목록 조회
        ,WINNING_SEARCH     : "/api/v1/web-event-front/winning/search"
        //당첨버튼 상세 정보
        ,WINNING_BTN_DETAIL : "/api/v1/web-event-front/winning-button/detail/{arEventWinningButtonId}"
        //경품 배송정보 저장
        ,GIVE_AWAY_SAVE     : "/api/v1/stamp-event-front/winning-delivery/save"
    };
    Object.freeze(_stampApiUrl);

    //스탬프 연결 이벤트일때 SMS, 참여코드 인증 팝업을 보여줘야하는지 확인하는 함수
    const _isShowSmsAttendCodePopupAtStamp = async function(stampEventId, smsAuthInfo) {
        return new Promise(function(resolve) {
            const stampTrInfo = $.jStorage.get("stampTrInfo");
            let resultData = {};
            if (stampTrInfo) {
                const stpAttendAuthCondition = stampTrInfo.stpAttendAuthCondition;
                resultData.authCondition = stpAttendAuthCondition;
                if (!smsAuthInfo) {
                    if (is.isEqual(stampTrInfo.stpTrSort, 1)) {
                        if (is.isEqual(stpAttendAuthCondition, "MDN")) {
                            is.smsPopup(is.smsMenuType.MAIN_ATTEND, eventType);
                            return false;
                        }
                        if (is.isEqual(stpAttendAuthCondition, "ATTEND")) {
                            $.showElement("#attendCodePopupSection");
                            return false;
                        }
                    }
                } else {
                    resultData.isShow = false;
                }
                resolve(resultData);
            } else {
                is.showCommonPopup(1, "stampPageConnectError", is.createCommonPopupBtnOpt(null, function(){ is.goStampMain(stampEventId) } ));
                return;
            }
        });
    };

    /**
     * 스탬프 이벤트 순차참여 함수
     * statusCode > "0" : 참여불가, "1" : 참여가능, "2" : 참여완료
     **/
    const _sequentiallyStampEventAttend = function(stampEventId) {
        let attendValue = null;
        const stampTrInfo = $.jStorage.get("stampTrInfo");
        const stampAuthInfo = _getStampAuth(stampEventId);
        //순차참여 조건일때만
        if (is.isEqual(stampTrInfo.attendSortSettingYn, "Y")) {
            //참여조건이 핸드폰번호일때
            if (is.isEqual(stampTrInfo.stpAttendAuthCondition, "MDN")) {
                if (stampAuthInfo) {
                    attendValue = stampAuthInfo.mdn;
                    $.jStorage.set("userMdn", stampAuthInfo.mdn);
                } 
            } else {
            //참여조건이 참여번호일때
                attendValue = stampAuthInfo.attendCode;
                sessionStorage.setItem("attendCode", attendValue);
            }

            if (!attendValue) {
                is.showCommonPopup(1, "stampPageConnectError", is.createCommonPopupBtnOpt(undefined, function() {is.goPage(checkedValue.targetUrl)} ));
                return false;
            } 

            //서버에서 참여가능한 상태를 가져온다.
            const checkedValue = _checkStampAttendSort(attendValue);

            //정상참여가 불가능한 경우
            if (!is.isEqual(checkedValue.statusCode, "1")) {
                //SMS 팝업 닫기
                if (is.isEqual(stampTrInfo.stpAttendAuthCondition, "MDN")) {
                    $.hideElement("#smsAuthPopupSection");
                } else {
                //참여코드 팝업 닫기
                    $.hideElement("#attendCodePopupSection");  
                }

                if (is.isEqual(checkedValue.statusCode, "0")) {
                    //참여불가
                    if (checkedValue.targetUrl) {
                        is.showCommonPopup(1, "stampPageConnectError", is.createCommonPopupBtnOpt(undefined, function() {is.goPage(checkedValue.targetUrl)} ));
                    } else {
                        is.showCommonPopup(1, "stampEventAlreadyComplete", is.createCommonPopupBtnOpt(undefined, function() {is.goPage(stampTrInfo.stampPanUrl)} ));
                    }
                    return false;
                } else {
                    //참여완료
                    is.showCommonPopup(1, "stampEventAlreadyComplete", is.createCommonPopupBtnOpt(undefined, function() {is.goPage(stampTrInfo.stampPanUrl)} ));
                    return false;
                }
            }
        }
        return true;
    };

    //스탬프 순서 참여일때 순서 확인
    const _checkStampAttendSort = function(attendValue) {
        let returnValue = {};
        const isApp = $.jStorage.get("isApp");
        const apiUrl = "/api/v1/stamp-event-front/sort-check";
        let stampTrInfo = null;

        if (isApp) {
            
        } else {
            stampTrInfo = $.jStorage.get("stampTrInfo");
        }

        if (!attendValue) {
            //전화번호 또는 참여번호 가 없는 경우 : 이벤트 메인으로 보냄 ( 에러 팝업 송출 )
        }

        const params = {
            stpId : stampTrInfo.stpId,
            stpTrSort : stampTrInfo.stpTrSort,
            attendType : stampTrInfo.stpAttendAuthCondition,
            attendValue : attendValue
        };

        $.ajax({
            url: apiUrl,
            data: JSON.stringify(params),
            method: "POST",
            async: false,
            contentType: "application/json;charset=UTF-8"

        }).done(function(res, textStatus, xhr) {
            //통신이 정상일때
            if (is.isEqual(xhr.status, 200)) {
                //결과값이 정상일때
                if (is.isEqual(res.resultCode, 200)) {
                    const attendStatusCode = res.result.statusCode;
                    returnValue.statusCode = attendStatusCode;

                    if (is.isEqual(attendStatusCode, "1")) {
                        //참여가능
                        console.log("참여가능");
                    } else {
                        if (is.isEqual(attendStatusCode, "0")) {
                            //참여불가능
                            if (!is.isEqual(stampTrInfo.stpTrSort, 1)) {
                                //첫번째 이벤트로 이동
                                console.log("첫번째 이벤트로 이동");
                                //스탬프 메인이 없으면
                                if (is.isEqual(stampTrInfo.stpMainSettingYn, "N")) {
                                    if (isApp) {
                                        
                                    } else {
                                        //스탬프 메인으로 이동 (에러 팝업 송출) * 팝업문구 : 비정상 경로로 진입하였습니다. 메인 페이지로 이동합니다.
                                        returnValue.targetUrl = is.concatStr("/web-event/main.html?eventId=", stampTrInfo.firstStampTrEventId);
                                    }
                                } else {
                                    //스탬프 메인 이벤트로 이동 
                                    //TODO 스탬프 메인 페이지 만들어지면 페이지 연동 해야함
                                    if (isApp) {
                                        
                                    } else {
                                        //스탬프판으로 이동   팝업문구 : 비정상 경로로 진입하였습니다. 메인 페이지로 이동합니다. 
                                        console.log("스탬프판으로 이동");
                                        returnValue.targetUrl = is.concatStr("/stamp/stamp-pan.html?eventId=", stampTrInfo.stampEventId);   
                                        
                                    }
                                }
                            } 
                            if (is.isEqual(stampTrInfo.stpTrSort, 1)) {
                                returnValue.targetUrl = is.concatStr("/stamp/stamp-pan.html?eventId=", stampTrInfo.stampEventId);   
                            }
                        }
                    }
                }
                //결과값이 정상이 아닐때
                if (!is.isEqual(res.resultCode, 200)) {
                    
                }
            } else {
                is.showCommonPopup(1, "commonError");
            }
        }).fail(function (err) {
            console.log(err.resultMessage);
            is.showCommonPopup(1, "commonError");
        });
        return returnValue;
    };

    const _goWinningHistory = function (eventId, diffServiceEndDateTodayCount){
        //이벤트 종료일 60일 이후 당첨내역 조회불가 예외처리
        if (diffServiceEndDateTodayCount > 60) {
            is.showCommonPopup(1, "expiredDateWinningSearch");
            return;
        }
        if (is.isApp()) {
            /*
            let paramData = {};
            paramData.eventId = eventId;
            const ocbUrl =  is.concatStr(is.getDomain(), "/web-event/event-winning-history.html?paramData=", encodeURIComponent(JSON.stringify(paramData)));
            ocbApp.goLinkPage(ocbUrl);
             */
        } else {
            location.href = is.concatStr("/stamp/winning-history.html?eventId=", eventId);
        }
    };

    //쿠폰 당첨내역 화면 이동 함수
    const _goCouponHistory = function(eventId) {
        let url = is.concatStr("/stamp/coupon-list.html?eventId=", eventId);
        if (is.isApp()) {
            /*
            const ocbUserInfo = JSON.parse($.jStorage.get("ocbUserInfo"));
            if (is.isEqual(winningSearchType, "MDN")) {
                _searchOcbCouponHistory(eventId, ocbUserInfo.mdn, "", "NFTCP");
            } else {
                let paramData = {};
                paramData.eventId = eventId;
                const ocbUrl = is.concatStr(is.getDomain(), "/web-event/event-winning-history.html?paramData=", encodeURIComponent(JSON.stringify(paramData)));
                ocbApp.goLinkPage(ocbUrl);
            }
            */
        } else {
            location.href = url;
        }
    };

    is.saveStampAuth = _saveStampAuth;
    is.getStampAuth = _getStampAuth;
    is.isStampAuth = _isStampAuth;
    is.confirmAuth = _confirmAuth;
    is.goStampMain = _goStampMain;
    is.isBirthday = _isBirthday;
    is.setItemColor = _setItemColor;
    is.modalClose = _modalClose;
    is.goStampPan = _goStampPan;
    is.stampApiUrl = _stampApiUrl;
    is.isShowSmsAttendCodePopupAtStamp = _isShowSmsAttendCodePopupAtStamp;
    is.sequentiallyStampEventAttend = _sequentiallyStampEventAttend;
    is.goWinningHistory = _goWinningHistory;
    is.goCouponHistory = _goCouponHistory;

}( jQuery, window, document ));