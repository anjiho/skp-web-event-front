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
    const lat = qs.lat;
    const lon = qs.lon;
    let redirect = qs.redirect;
    let trcd = qs.trCd;
    let isApp = is.isApp();
    let arAttendConditionSpecialLocationYn = "";
    const osType = is.osType();

    let isStarbucks = false;
    const starbucksCode1 = "춤추는 베어리스타";
    let customLandingUrl = "";
    let isPcity = false;

    if (isApp) {
        $.jStorage.deleteKey("gpsInfo");
    }

    /*
     * 전역 상수 값 정의 시작
     */
    //카카오 개발 키값
    //dev
    //const KAKAO_JAVASCRIPT_KEY = "13b514660d27453138c24963942d239c";
    //sk-planet key
    const KAKAO_JAVASCRIPT_KEY = "5975088db09b12dd5086062be15ca686";
    //카카오 init은 한번만 호출
    Kakao.init(KAKAO_JAVASCRIPT_KEY);

    //현재 url
    const THIS_URL = document.URL;
    
    //사라피 버전 정의
    const SAFARI_VERION = "504";
    //크롬 버전정의
    const CHROME_VERSION = "60";
    //IOS 크롬 버전정의
    const IOS_CHROME_VERSION = "99";

    let DEVICE_TYPE = "";
    const ANDROID_MARKET_URL = "market://details?id=com.android.chrome";

    const IOS_CHROME_MARKET_URL = "https://apps.apple.com/kr/app/google-chrome/id535886823";

    //AR 참여하기 배경 기본색
    const BASIC_AR_ATTEND_BUTTON_DIV_COLOR = "#FFFFFF";
    //AR 참여하기 버튼 배경 기본색
    const BASIC_AR_ATTEND_BUTTON_BG_COLOR = "#405569";
    //AR 참여하기 버튼 텍스트 기본색
    const BASIC_AR_ATTEND_BUTTON_COLOR = "#FFFFFF";

    //gps 옵셥
    const GEO_LOCATION_OPTIONS = {
        enableHighAccuracy : true,
        timeout : 5000,
        maximumAge : 0
    };

    let diffServiceEndDateTodayCount = 0;
    let eventType;
    let isSmsPopup = false;
    let smsAuthCode = "";
    let winningSearchType = "";

    //const SMS_MENU_TYPE = "MAIN_ATTEND";

    const header = is.getHttpHeader;
    
    let ocbPointSaveType = "NONE";

    let isStampAuth = false;

    let smsAuthInfo = null;

    let stampEventId = null;

    /*
     * 전역 상수 값 정의 끝
     */

    //sessionStorage.clear();
    is.removeDefaultSession();

    //브라우저 뒤로가기 버튼 클릭 이벤트 계약상태 예외처리 
    window.onpageshow = function(event) {
        is.removeDefaultSession();
        if ( event.persisted || (window.performance && window.performance.navigation.type === 2)) {
            //구매중, 승인대기, 반려 일떄는 접속불가 처리
            const contractStatus = is.getValueById("contractStatus");
            if (is.isEqual(contractStatus, is.getEventStatusDefine("paying").statusCode) //구매중
                    || is.isEqual(contractStatus, is.getEventStatusDefine("accessPrepare").statusCode) //승인대기
                    || is.isEqual(contractStatus, is.getEventStatusDefine("reject").statusCode)    //반려 
                ) 
            {
                is.showCommonPopup(1, "noConnectPage", is.createCommonPopupBtnOpt(undefined, is.historyBack));    
            }
        }
    };

    //카카오톡 링크로 들어올때 크롬으로 리다이렉션하기
    window.onload = function(){ 
        is.removeDefaultSession();
        if(navigator.userAgent.match(/inapp|NAVER|KAKAOTALK|Snapchat|Line|WirtschaftsWoche|Thunderbird|Instagram|everytimeApp|WhatsApp|Electron|wadiz|AliApp|zumapp|iPhone(.*)Whale|Android(.*)Whale|kakaostory|band|twitter|DaumApps|DaumDevice\/mobile|FB_IAB|FB4A|FBAN|FBIOS|FBSS|SamsungBrowser\/[^1-9]/)){ 
            document.body.innerHTML = "";
            var tartgetUrl =  window.location.host + window.location.pathname + window.location.search;
            
            if(navigator.userAgent.match(/iPhone|iPad/i)) { 
                //ios
                var visitedAt = (new Date()).getTime(); // 방문 시간
                setTimeout(
                    function() {
                        if ((new Date()).getTime() - visitedAt < 2000) {
                            location.href = IOS_CHROME_MARKET_URL;
                        }
                     }, 500);
              
                 setTimeout(function() { 
                    location.href = "googlechromes://" + tartgetUrl;
                  }, 0);
            } else { 
                //android
                location.href = "intent://" + tartgetUrl +"#Intent;scheme=https;package=com.android.chrome;end";
            } 
        } else {
            //이벤트 완료 후 스탬프판으로 이동
            // if (is.getIsStampEvent()) {
            //     if (redirect) {
            //         if (!is.isApp()) {
            //             const stampTrInfo = $.jStorage.get("stampTrInfo");
            //             if (stampTrInfo) {
            //                 is.goStampPan(stampTrInfo.stampEventId);
            //                 return;    
            //             }
            //         }
            //     }
            // }
        }
    };

    //이벤트 정보 가져오기
    let search = function (eventId, isRedirect) {
        if (!isRedirect) {
            isRedirect = false;
        }

        if (!trcd) {
            trcd = "";
        }

        const data = {
            eventId:eventId,
            isRedirect:isRedirect,
            trackingCode:trcd
        };

        $.ajax({
            url: "/api/v1/web-event-front/gate/detail",
            data: JSON.stringify(data),
            method: "POST",
            contentType: header.APPLICATION_JSON_UTF8
        }).done(function(res, textStatus, xhr) {
            
            if (is.isEqual(xhr.status, 200)) {
                let resultCode = Number(res.resultCode);
                //서비스 종료이고 종료일이 60일이 지났을때 접속불가 처리
                if (is.isEqual(resultCode, 806)) {
                    is.showCommonPopup(1, "noConnectPage", is.createCommonPopupBtnOpt(undefined, is.historyBack));
                    return;
                }

                let result = res.result;
                
                if (!result) {
                    is.showCommonPopup(1, "noEventResult", is.createCommonPopupBtnOpt(undefined, is.historyBack));
                    return;
                }

                //이벤트 종류 - AR, 서베이고 등 정의
                eventType = result.eventBaseInfo.eventType;
                
                const eventBaseInfoData = {};
                
                //이벤트 구동정보
                eventBaseInfoData.eventType = result.eventBaseInfo.eventType;   
                
                //서베이고 > 성/연령별 참여 여부
                eventBaseInfoData.attendConditionTargetYn = result.eventBaseInfo.attendConditionTargetYn;   

                //스탬프 여부
                eventBaseInfoData.stpConnectYn = result.eventBaseInfo.stpConnectYn;   

                //스탬프 하위 이벤트 여부
                if (is.isEqual(result.eventBaseInfo.stpConnectYn, "Y")) {
                    if (result.stampTrInfo) {
                        stampEventId = result.stampTrInfo.stampEventId;
                        //이벤트 완료 후 스탬프판으로 이동
                        if (redirect) {
                            if (!is.isApp()) {
                                is.goStampPan(stampEventId);
                                return;
                            }
                        }
                        //스탬프 메인에서 인증되어있는 정보가 있는지 확인
                        const authData = is.confirmAuth(stampEventId, qs);
                        if (isApp) {
                            eventSessionDataParser = authData;
                        } else {
                            smsAuthInfo = authData;
                        }
                        const stpMainSettingYn = result.stampTrInfo.stpMainSettingYn;
                        //스탬프메인에서 인증이 안되어있으면
                        if (!authData) {
                            //스탬프 메인이 있으면
                            if (is.isEqual(stpMainSettingYn, "Y")) {
                                is.showCommonPopup(1, "stampPageConnectError", is.createCommonPopupBtnOpt(null, function(){ is.goStampMain(stampEventId) } ));
                                return;
                            }
                        }
                        $.jStorage.set("stampTrInfo", result.stampTrInfo);
                    }
                }

                //이벤트 기본정로를 세션 스토리지에 저장
                $.jStorage.set("eventBaseInfo", JSON.stringify(eventBaseInfoData));
                sessionStorage.setItem("eventBaseInfo", JSON.stringify(eventBaseInfoData));

                //결과코드 값 
                $.innerValueById("resultCode", res.resultCode);

                let eventBaseInfo = result.eventBaseInfo;

                //구동 방식이 OCB일때
                if (isApp) {
                    if (is.isEqual(eventBaseInfo.eventExposureType, "OPEN")) {
                        is.showCommonPopup(1, "exposureWebError", is.createCommonPopupBtnOpt("나가기", is.historyBack));
                        return;
                    }
                } else {
                    if (is.isEqual(eventBaseInfo.eventExposureType, "OCB")) {
                        is.showCommonPopup(1, "exposureOcbError", is.createCommonPopupBtnOpt("나가기", is.historyBack));
                        return;
                    }
                }

                eventContractStatus = eventBaseInfo.contractStatus;
                eventRealEndDate = eventBaseInfo.realEventEndDate;
                diffServiceEndDateTodayCount = result.diffServiceEndDateTodayCount;
                winningSearchType = eventBaseInfo.winningSearchType;
                ocbPointSaveType = eventBaseInfo.ocbPointSaveType;

                //앱일때 상단 제목 출력
                if (isApp) {
                    ocbApp.setTitle(eventBaseInfo.eventTitle);
                }
                
                //이벤트 정보가 없으면 에러 알림창
                if (!eventBaseInfo) {
                    is.showCommonPopup(1, "noEventResult", is.createCommonPopupBtnOpt(undefined, is.historyBack));
                    return;
                }

                if (eventBaseInfo.landingUrl) {
                    customLandingUrl = eventBaseInfo.landingUrl;
                    isPcity = true;
                    document.title = "paradisecity-event.com";

                    $(".moweb_header").css("height", "0px");
                    $("#mainSection").css("padding-top", "0px");

                    $("#arAttendBtnDiv").addClass("event_btn_paradisecity");
                    $("#arAttendBtnDiv").find("#attendBtn").addClass("btn_paradisecity1");
                    // $("#arAttendBtnDiv").css("background-color", "transparent");
                    // isStarbucks = true;  // 스타벅스 이벤트 종료
                    // document.title = "starbucksar.com";  // 스타벅스 이벤트 종료
                }
                
                //이벤트 상태
                let contractStatus = eventBaseInfo.contractStatus;
                $.innerValueById("contractStatus", contractStatus);

                //구매중, 승인대기, 반려 일떄는 접속불가 처리
                if ( is.isEqual(contractStatus, is.getEventStatusDefine("paying").statusCode) 
                        || is.isEqual(contractStatus, is.getEventStatusDefine("accessPrepare").statusCode) 
                        || is.isEqual(contractStatus, is.getEventStatusDefine("reject").statusCode) 
                ) {
                    is.showCommonPopup(1, "noConnectPage", is.createCommonPopupBtnOpt(undefined, is.historyBack));
                    return;
                }
                
                //서비스예정, 서비스일시중지
                if ( is.isEqual(contractStatus, is.getEventStatusDefine("serviceSchedule").statusCode) 
                        || is.isEqual(contractStatus, is.getEventStatusDefine("servicePause").statusCode) 
                ) {
                    //준비중 화면 보여준다
                    $.hideElement(".event_wrap");
                    $.hideElement(".footer");
                    $.showElement("#servicePrepareSection");
                    if(isPcity === false) {
                        $.innerHtmlById("eventHeaderTitle", "&nbsp; " + eventBaseInfo.eventTitle);
                    }
                    return;
                }

                //계약종료
                if ( is.isEqual(contractStatus, is.getEventStatusDefine("contractEnd").statusCode)) {
                    //TODO 종료화면 보여준다
                    $.hideElement(".event_wrap");
                    $.hideElement(".footer");
                    $.showElement("#serviceCloseSection");
                    if(isPcity === false) {
                        $.innerHtmlById("#eventHeaderTitle", "&nbsp; " + eventBaseInfo.eventTitle);
                    }
                    return;
                }

                //이벤트 타이틀
                if(isPcity === false) {
                    $.innerHtmlById("eventHeaderTitle", "&nbsp; " + eventBaseInfo.eventTitle);
                }
                $.innerValueById("kakaoShareTitle", eventBaseInfo.eventTitle);

                //let arEventInfo = result.arEventInfo;
                //참여번호 미매칭 시 문구
                $.innerValueById("attendCodeMisMatchMessage", eventBaseInfo.attendCodeMisMatchMessage);
                //참여시간 미매칭 시 문구
                $.innerValueById("attendHourMisMessage", eventBaseInfo.attendHourMisMessage);
                //위치 미매칭 시 문구
                $.innerValueById("locationMessageNotAttend", eventBaseInfo.locationMessageNotAttend);
                //위치 매칭 시 문구
                $.innerValueById("locationMessageAttend", eventBaseInfo.locationMessageAttend);
                
                //AR BG IMAGE
                $("#arBgImage").attr("src", eventBaseInfo.arBgImage);
                
                //AR버튼 텍스트
                $.innerHtmlById("attendBtn", eventBaseInfo.arButtonText);
                
                //AR 버튼색이 기본일때
                switch("BASIC") {
                    case eventBaseInfo.arButtonBgColorAssignType :
                        if(isPcity === false) {
                            $("#arAttendBtnDiv").css("background", BASIC_AR_ATTEND_BUTTON_DIV_COLOR);
                        }
                    case eventBaseInfo.arButtonColorAssignType : $("#attendBtn").css("background", BASIC_AR_ATTEND_BUTTON_BG_COLOR);
                    case eventBaseInfo.arButtonTextColorAssignType : $("#attendBtn").css("color", BASIC_AR_ATTEND_BUTTON_COLOR);
                    default:
                    break;
                }
                
                //AR 버튼색이 지정일때
                switch("ASSIGN") {
                    //버튼 배경색 
                    case eventBaseInfo.arButtonBgColorAssignType : 
                        if ("HEX" == eventBaseInfo.arButtonBgColorInputType) {
                            if(isPcity === false) {
                                $("#arAttendBtnDiv").css("background", eventBaseInfo.arButtonBgColorHex);
                            }
                        } else if ("RGB" == eventBaseInfo.arButtonBgColorInputType) {
                            if (isPcity === false) {
                                $("#arAttendBtnDiv").css("background", "rgb(" + eventBaseInfo.arButtonBgColorRed + "," + eventBaseInfo.arButtonBgColorGreen + "," + eventBaseInfo.arButtonBgColorBlue + ")");
                            }
                        }
                    //버튼색
                    case eventBaseInfo.arButtonColorAssignType : 
                        if ("HEX" == eventBaseInfo.arButtonColorInputType) {
                            $("#attendBtn").css("background", eventBaseInfo.arButtonColorHex); 
                        } else if ("RGB" == eventBaseInfo.arButtonColorInputType) {
                            $("#attendBtn").css("background", "rgb(" + eventBaseInfo.arButtonColorRed + "," + eventBaseInfo.arButtonColorGreen + "," + eventBaseInfo.arButtonColorBlue + ")");
                        }
                    //버튼 텍트색
                    case eventBaseInfo.arButtonTextColorAssignType : 
                        if ("HEX" == eventBaseInfo.arButtonTextColorInputType) {
                            $("#attendBtn").css("color", eventBaseInfo.arButtonTextColorHex); 
                        } else if ("RGB" == eventBaseInfo.arButtonTextColorInputType) {
                            $("#attendBtn").css("color", "rgb(" + eventBaseInfo.arButtonTextColorRed + "," + eventBaseInfo.arButtonTextColorGreen + "," + eventBaseInfo.arButtonTextColorBlue + ")");
                        }
                    
                    default:
                    break;
                }

                //위치기능 사용여부
                $.innerValueById("locationSettingYn", eventBaseInfo.locationSettingYn);
                //참여코드 기능 사용여부
                $.innerValueById("arAttendConditionCodeYn", eventBaseInfo.arAttendConditionCodeYn);
                
                //pid
                $.innerValueById("pid", eventBaseInfo.pid);

                arAttendConditionSpecialLocationYn = eventBaseInfo.arAttendConditionSpecialLocationYn;

                //SMS 인증 사용 여부
                if (!isApp) {
                    isSmsPopup = eventBaseInfo.attendConditionMdnYn;
                }
                
                //화면구성할 정보(array)
                let eventHtmlInfo = result.eventHtmlInfo;
                //값이 없으면 히든 처리
                if (!eventHtmlInfo) {
                    $("#expand").hide();
                }
                
                if (eventHtmlInfo) {
                    $(".expand").append(eventHtmlTemplate(eventHtmlInfo));

                    if (isPcity) {
                        $(".customCouponBoxArea").addClass("event_btn_paradisecity");
                        $(".customCouponBoxBtn").addClass("btn_paradisecity2");
                        $(".customCouponBoxArea").css("background", "");
                    }

                    //카카오톡 공유하기 버튼
                    for (var i=0; i<eventHtmlInfo.length; i++) {
                        let htmlInfo = eventHtmlInfo[i];
                        if (htmlInfo.htmlType === "SHARE") {
                            $.innerValueById("kakaoShareThumbnailUrl", htmlInfo.kakaoShareThumbnailUrl);
                            $.innerValueById("kakaoShareContents", htmlInfo.kakaoShareContents);
                        }
                    }
                }
            }
            
            if (xhr.status !== 200) {
                //에러 알림창
                is.showCommonPopup(1, "commonError");
                return;
            }
        }).fail(function (err) {
             //에러 알림창
             is.showCommonPopup(1, "commonError");
        });
    };

    /*
    *  버튼 이벤트 시작 
    */

    //참여하기 버튼
    $(document).on("click", "#attendBtn", function() {
        const resultCode = Number($.getValueById("resultCode"));
        const isStampEvent = is.getIsStampEvent();

        //서비스가 종료일떄
        if (is.isEqual(is.getValueById("contractStatus"), "06")) {
            //이벤트 종료일 60일 이하는 참여불가 에러 처리
            if ( diffServiceEndDateTodayCount > 60 ) {
                is.showCommonPopup(1, "expiredDateEventAttend");
                return;
            }
            is.showCommonPopup(1, "serviceStatusEnd");
            return;
        }
        //이벤트가 가능한 상태가 아닐때
        if (is.isEqual(resultCode, 806)) {
            _saveAttendButtonLog(eventId, "N");
            is.showCommonPopup(1, "notPoossibleStatusEvent");
            return;
        }
        //이벤트가 가능한 시간이 아닐때
        if (is.isEqual(resultCode, 807)) {
            _saveAttendButtonLog(eventId, "N");
            _alertPopup("notPossibleTimeEvent");
            //is.showCustomCommonPopup(1, "notPossibleTimeEvent");
            return;
        }
        
        if (is.isEqual(resultCode, 999)) {
            _saveAttendButtonLog(eventId, "N");
            is.showCommonPopup(1, "unknownError");
            return;
        }

        //업데이트가 필요할때
        if (!isApp) {
            if (_browerCheck()) {
                is.showCommonPopup(1, "requireUpdate", is.createCommonPopupBtnOpt(undefined, _updateBrower));
                return;
            }
        }

        if (isApp) {
            const ocbUserInfo = is.requestLocalStorageInfo("USER");
            const mdn = ocbUserInfo.mdn;
            const birthDate = ocbUserInfo.birthDate;
            if (!mdn && !birthDate) {
                is.showCommonPopup(1, "ocbUserInfoSearchError", is.createCommonPopupBtnOpt("재인증하기", function() {
                    ocbApp.goOcbPage("authCI");
                }));
                return;
            }
            const age = is.calcAge(birthDate);
            //만 14세 이하일때 알림 팝업
            if (age < 15) {
                const popupJonsData = {
                    "title": is.getString("NOTIFICATION"),
                    "message": is.getString("AGE_CHECK_MSG_2"),
                    "buttons": [
                        { 
                            "label": is.getString("CONFIRM"),
                            "action": "ocbApp.popupOk"
                        }
                    ],
                    "hasClose":false
                };
                ocbApp.showOcbPopup(popupJonsData);
                return;
            } 
        }

        //위치기반 서비스 여부
        var locationSettingYn = is.getValueById("locationSettingYn");
        //참여코드 서비스 여부
        var arAttendConditionCodeYn = is.getValueById("arAttendConditionCodeYn");
        //위치동의 세션
        //var agreeLocationInfoYn = sessionStorage.getItem("agreeLocationInfoYn");

        let pid = is.getValueById("pid");

        //위치 서비스 사용했을때
        if (locationSettingYn == "true" || arAttendConditionSpecialLocationYn == "true" ) {
            if (isApp) {
                //OCB앱일때 - 디바이스 셋팅 정보 가져오기 > gps 확인 후 구동페이지 이동
                ocbApp.checkDeviceSetting();
            } else {
                //웹일때
                navigator.geolocation.getCurrentPosition(_geoLocationSuccess, _geolocationError, GEO_LOCATION_OPTIONS);
            }
            return false;
        } else {
            //위치 서비스 사용 안했을때
            //참여코드 검증 
            if (is.isEqual(arAttendConditionCodeYn, "true")) {
                if (isStampEvent) {
                    //순차참여일때 스탬프 메인이 없을때 참여코드 팝업을 보여줘야하는지 검증
                    (async function() {
                        await is.isShowSmsAttendCodePopupAtStamp(stampEventId, smsAuthInfo);
                        if (is.isEqual(eventType, is.eventType.AR) || is.isEqual(eventType, is.eventType.PHOTO)) {
                            //[DTWS-745]AR구동 가능한 브라우저 확인
                            if (!is.isPossibleArBrowser()) {
                                is.showCommonPopup(1, "notAccessArPageAtAos", is.createCommonPopupBtnOpt(is.getString("CONFIRM"), function() {
                                    //is.goRedirectionByChromeApp();
                                    is.callAppScheme();
                                }));
                                return;
                            }
                            _goArPage();
                        } 
                        if (is.isEqual(eventType, is.eventType.SURVEY)) {
                            _goSurveyGoPage();
                        }
                    })();
                } else {
                    console.log("위치정보 이벤트 X >> 참여코드 정보 받기");
                    $.showElement("#attendCodePopupSection");
                }
            } 
            //참여코드 검증없이 이동
            if (is.isEqual(arAttendConditionCodeYn, "false") || is.isEqual(arAttendConditionCodeYn, "")) {
                console.log("위치 서비스도 안하고 참여코드 서비스도 안할때 바로 ar화면으로 이동");
                if (is.isEqual(eventType, is.eventType.AR) || is.isEqual(eventType, is.eventType.PHOTO)) {
                    //웹 일때 
                    if (!isApp) {
                        //[DTWS-745]AR구동 가능한 브라우저 확인
                        if (!is.isPossibleArBrowser()) {
                            is.showCommonPopup(1, "notAccessArPageAtAos", is.createCommonPopupBtnOpt(is.getString("CONFIRM"), function() {
                                // is.goRedirectionByChromeApp();
                                is.callAppScheme();
                            }));
                            return;
                        }
                        //스탬프 이벤트일때
                        if (isStampEvent) {
                            //순차참여일때 스탬프 메인이 없을때 참여코드 팝업을 보여줘야하는지 검증
                            (async function() {
                                await is.isShowSmsAttendCodePopupAtStamp(stampEventId, smsAuthInfo);
                            })();
                        } else {
                            //핸드폰인증일때
                            if (isSmsPopup) {
                                is.smsPopup(is.smsMenuType.MAIN_ATTEND, eventType);
                                return false;
                            }
                        }
                    }
                    if (isStarbucks) {
                        _goStarbucksPage(starbucksCode1);
                        return false;
                    }

                    if (isPcity) {
                        _goPcityPage();
                        return false;
                    }

                    _goArPage();
                }
                if (is.isEqual(eventType, is.eventType.SURVEY)) {
                    console.log("서베이고 구동 페이지로 이동");
                    //스탬프 이벤트일때
                    if (isStampEvent) {
                        //순차참여일때 스탬프 메인이 없을때 참여코드 팝업을 보여줘야하는지 검증
                        (async function() {
                            await is.isShowSmsAttendCodePopupAtStamp(stampEventId, smsAuthInfo);
                        })();
                    } else {
                        //핸드폰인증일때
                        if (isSmsPopup) {
                            is.smsPopup(is.smsMenuType.MAIN_ATTEND, eventType);
                            return false;
                        }
                    }
                    _goSurveyGoPage();
                }
            }
        }
    });

    //참여코드 검증 버튼
    $(document).on("click", "#attendCodeValidateionBtn", function() {
        let attendCodeWrongCnt = is.getValueById("attendCodeWrongCnt");
        const attendCode = is.getValueById("attendCode");
        const url = "/api/v1/web-event-front/validate/attend-code";
        const params = {
            eventId : eventId,
            attendCode : attendCode
        };

        $.ajax({
            url : url,
            data: JSON.stringify(params),
            method : "POST",
            contentType: header.APPLICATION_JSON_UTF8
        }).done(function(res, textStatus, xhr) {
            if (is.isEqual(xhr.status, 200)) {
                if (is.isEqual(res.resultCode, 200)) {
                    console.log("참여코드 검증 res :: {} " + JSON.stringify(res));

                    if (attendCode) {
                        sessionStorage.setItem("attendCode", attendCode);
                        //스탬프이벤트 일때 - 스탬프 인증정보  로컬스토리지 값 셋팅
                        if (is.getIsStampEvent()) {
                            if (!smsAuthInfo) {
                                is.saveStampAuth(stampEventId, "ATTEND", attendCode);
                            }
                        }
                    }
                    if (is.isEqual(eventType, is.eventType.AR) || is.isEqual(eventType, is.eventType.PHOTO)) {
                        //AR 페이지로 이동
                        console.log("코드검증 성공 AR페이지로 이동!");
                        _goArPage();
                        return;
                    }
                    if (is.isEqual(eventType, is.eventType.SURVEY)) {
                        //서베이고 페이지로 이동
                        console.log("코드검증 성공 서베이고 페이지로 이동!");
                        _goSurveyGoPage();
                        return;
                    }
                }
                
                //참여코드가 존재하지 않을때
                if (is.isEqual(res.resultCode, 808)) {
                   _attendCodePopupErrorEvent($("#attendCodeMisMatchMessage").val(), res.resultCode);
                   //참여번호가 에러 세번 전까지는 틀린 개수 증가 
                   if (Number(attendCodeWrongCnt) < 2) {
                        attendCodeWrongCnt++;
                        $("#attendCodeWrongCnt").val(attendCodeWrongCnt++);
                        return;
                    }
                   //참여번호가 세번 틀렸을때 처리 
                   if (is.isEqual(Number(attendCodeWrongCnt), 2)) {
                        _saveAttendButtonLog(eventId, "N");
                        $.hideElement("#attendCodePopupSection");
                        // is.putPvLog(is.getPvLogParams("0", "/main/popup", undefined, undefined, "4")); // DTWS-399
                        is.showCommonPopup(1, "attendCodeWrongError", is.reload);
                        return;
                    }
                }
                //이미 사용된 참여코드일때
                if (is.isEqual(res.resultCode, 809)) {
                    _saveAttendButtonLog(eventId, "N");
                    _attendCodePopupErrorEvent(is.getString("ATTEND_CODE_EXPIRD"), res.resultCode);
                    return;
                }
                //참여코드 참여회수 초과일때(전체기간, 일일기간안에 참여회수가 초과되었을때 에러처리)
                if (is.isEqual(res.resultCode, 819)) {
                    _saveAttendButtonLog(eventId, "N");
                    _attendCodePopupErrorEvent(is.getString("ATTEND_CODE_OVER"), res.resultCode);
                    return
                }
            }

            if (!is.isEqual(xhr.status, 200)) {
                //에러 알림창
                is.showCommonPopup(1, "commonError");
                return;
            }
            
        }).fail(function(error){
            //에러 알림창
            is.showCommonPopup(1, "commonError");
        });
    });

    //당첨내역 이동
    const _goHistory = function() {
        //이벤트 종료일 60일 이후 당첨내역 조회불가 예외처리
        if (diffServiceEndDateTodayCount > 60) {
            is.showCommonPopup(1, "expiredDateWinningSearch");
            return;
        }
        if (isApp) {
            let paramData = {};
            paramData.eventId = eventId;
            const ocbUrl =  is.concatStr(is.getDomain(), "/web-event/event-winning-history.html?paramData=", encodeURIComponent(JSON.stringify(paramData)));
            ocbApp.goLinkPage(ocbUrl);
        } else {
            location.href = is.concatStr("/web-event/event-winning-history.html?eventId=", eventId);
        }
    }

     //NFT 당첨내역 화면 이동 함수
    const _goNftHistory = function() {
        if (isApp) {
            const ocbUserInfo = $.jStorage.get("ocbUserInfo");
            const ocbUserInfoParse = JSON.parse(ocbUserInfo);
            if (is.isEqual(winningSearchType, "MDN")) {
                _searchOcbCouponHistory(eventId, ocbUserInfoParse.mdn, "", "NFT");
            } else {
                let paramData = {};
                paramData.eventId = eventId;
                paramData.winningType = "NFT";
                const ocbUrl = is.concatStr(is.getDomain(), "/web-event/event-winning-history.html?paramData=", encodeURIComponent(JSON.stringify(paramData)));
                ocbApp.goLinkPage(ocbUrl);
            }
        } else {
            location.href = is.concatStr("/web-event/nft/nft-history.html?eventId=", eventId, "&winningType=NFT");
        }
    }

    //쿠폰 당첨내역 화면 이동 함수
    const _goCouponHistory = function() {
        let url = is.concatStr("/web-event/nft/nft-history.html?eventId=", eventId, "&winningType=NFTCP");
        if (isApp) {
            const ocbUserInfo = JSON.parse($.jStorage.get("ocbUserInfo"));
            if (is.isEqual(winningSearchType, "MDN")) {
                _searchOcbCouponHistory(eventId, ocbUserInfo.mdn, "", "NFTCP");
            } else {
                let paramData = {};
                paramData.eventId = eventId;
                paramData.winningType = "NFTCP";
                const ocbUrl = is.concatStr(is.getDomain(), "/web-event/event-winning-history.html?paramData=", encodeURIComponent(JSON.stringify(paramData)));
                ocbApp.goLinkPage(ocbUrl);
            }
        } else {
            _setPcityData();
            location.href = url;
        }
    };

    //사진보관함 이동 
    const _goPhtoRepository = function() {
        const photoUrl = "/webar/index.html#/photo-box/?eventId=" + eventId;
        if (isApp) {
            let targetUrl = is.concatStr(is.getDomain(), photoUrl, "&arData=", is.getArData(eventId));
            ocbApp.startOpenBrower(targetUrl);
        } else {
            location.href = photoUrl;
        }
    }

    //스탬프판 이동
    const _goStampPanByWebEvent = function() {
        const stampTrInfo = $.jStorage.get("stampTrInfo");
        if (stampTrInfo) {
            //스탬프 메인이 있는지 확인
            const stpMainSettingYn = stampTrInfo.stpMainSettingYn;
            //스탬프 메인이 없으면
            if (is.isEqual(stpMainSettingYn, "N")) {
                //인증정보가 있는지 확인
                const authData = is.confirmAuth(stampEventId, qs);
                //인증정보가 없으면 
                if (!authData) {
                    //인증 종류 확인
                    const stpAttendAuthCondition = stampTrInfo.stpAttendAuthCondition;
                    //핸드폰
                    if (is.isEqual(stpAttendAuthCondition, "MDN")) {
                        is.smsPopup(is.smsMenuType.MAIN_ATTEND, eventType);
                    } else {
                    //참여코드
                        $.showElement("#attendCodePopupSection");
                    }
                    return;
                }
            }
        }
        //조건이 통과되면 스탬프판 이동
        is.goStampPan(stampEventId);
    }
    
    //html 버튼 클릭 이벤트
    $(document).on("click", ".main-html-button", function() {
        const $this = $(this);
        const name = $this.attr("name");
        
        switch (name) {
            case "historyBtn" : _goHistory();   //당첨이력확인
            break;
            case "nftHistoryBtn" : _goNftHistory(); //NFT 당첨내역
            break;
            case "couponHistoryBtn" : _goCouponHistory();   //쿠폰 당청내역
            break;
            case "photoRepositoryBtn" : _goPhtoRepository();    //사진보관함
            break;
            case "stampanBtn" : _goStampPanByWebEvent();    //스탬프판
            break;
        }
    });

    const _locationMessageBtnEvent = function() {
        $.hideElement("#alertPopup2");

        if (!is.getIsStampEvent() && isSmsPopup) {
            is.smsPopup(is.smsMenuType.MAIN_ATTEND, eventType);
        } else {
            if (is.isEqual(eventType, is.eventType.AR) || is.isEqual(eventType, is.eventType.PHOTO)) {
                _goArPage();
            }
            if (is.isEqual(eventType, is.eventType.SURVEY)) {
                _goSurveyGoPage();
            }
        }
    };

    //카카오톡 공유하기 함수
    var _kakaoLinitInit = function() {
        Kakao.Link.sendDefault({
            objectType: 'feed',
            content: {
                title: is.getValueById("kakaoShareTitle"), // 보여질 제목
                description: is.getValueById("kakaoShareContents"), // 보여질 설명
                imageUrl: is.getValueById("kakaoShareThumbnailUrl"), // 콘텐츠 URL
                link: {
                    mobileWebUrl: THIS_URL,
                    webUrl: THIS_URL
                }
            }
        });
    };

    //공유하기 버튼 이벤트
    is.clickEvent(".share", _kakaoLinitInit);
    //참여번호 팝업 > 취소버튼 
    $(document).on("click", "#attendCodeCancelBtn", function() {
        $.hideElement("#attendCodePopupSection")
    });

    is.clickEvent("#locationMessageBtn", _locationMessageBtnEvent);

    is.clickEvent("#locationMessageNotBtn", $.hideElement("#alertPopup"));

   /*
    *  버튼 이벤트 끝
    */

   /*
    * private 함수 시작  
    */
    const _updateBrower = function() {
        if (DEVICE_TYPE != "") {
            if (is.isEqual(DEVICE_TYPE, "android")) {
                window.location= ANDROID_MARKET_URL;
            }
            if (is.isEqual(DEVICE_TYPE, "ios")) {
                var thisUrl = is.concatStr(window.location.host, window.location.pathname, window.location.search);
                //크롬 앱으로 연결(ios)
                location.href = is.concatStr("googlechrome://", thisUrl);
            }
        }
    };

    //AR 페이지 이동
    let _goArPage = function() {
        let arUrlPath = is.concatStr("/webar/index.html#/?eventId=", eventId, "&arData=", is.getArData(eventId));
        if (customLandingUrl) {
            if (customLandingUrl.startsWith("/")) { // 내부 path
                if (customLandingUrl.indexOf("starbucks") !== -1) {
                    // 스타벅스 URL 로 판단
                    if (qs.photocard === "Y") {
                        customLandingUrl = "/webar/index.html#/photocard";
                    }
                }

                if (!customLandingUrl.endsWith("?")) {
                    customLandingUrl = customLandingUrl + "?";
                }

                arUrlPath = is.concatStr(customLandingUrl, "eventId=" + eventId, "&arData=", is.getArData(eventId));
            } else {
                arUrlPath = customLandingUrl;
            }
        }

        //AR 구동에 필요한 파라미터 값 JSON 형식으로 만들어서 암호화
        //arUrlPath += is.concatStr("&arData=", is.getArData(eventId));

        //스탬프 이벤트일때
        if (is.getIsStampEvent()) {
            //순차 참여 관련 함수
            const isAttend = is.sequentiallyStampEventAttend(stampEventId);
            //참여불가능상태 이면 return
            if (!isAttend) {
                return;
            }

            let isValidate = _validateArPhoneNumber();
            if (!isValidate) {
                return false;
            }
        } else {
            //SMS 인증일때 핸드폰번호로 참여가능한 회수 확인
            if (isSmsPopup) {
                let isValidate = _validateArPhoneNumber();
                if (!isValidate) {
                    return false;
                }
                //팝업 닫기
                $.hideElement("#smsAuthPopupSection");
            }
        }

        if (isApp) {
            if (ocbPointSaveType === "PREV") {
                // 포인트 선적립 (이벤트 참여 전 적립) - DTWS-369
                ocbApp.requestOcbPointSave();
                return;
            }

            if (customLandingUrl.startsWith("/")) { // 내부 path
                arUrlPath = is.concatStr(is.getDomain(), arUrlPath);
            }

            ocbApp.startOpenBrower(arUrlPath);
        } else {
            location.href = arUrlPath;
        }
    };

    //모바일, PC 인지 체크
    let _isMobile = function() {
        var tempUser = navigator.userAgent;
        var isMobile = false;

        // userAgent 값에 iPhone, iPad, ipot, Android 라는 문자열이 하나라도 존재한다면 모바일로 간주됨.
        if (tempUser.indexOf("iPhone") > 0 || tempUser.indexOf("iPad") > 0
            || tempUser.indexOf("iPot") > 0 || tempUser.indexOf("Android") > 0) {
            isMobile = true;
        }
        return isMobile;
    };

    //버전확인 함수(verA : 업데이트할 버전, verB : 현재 버전)
    let _isUpdateVersion = function(standardVersion, currentVersion){
        var result = false;
        
        var currentVersionSplit = currentVersion.split( "." );
        var currentVersionFirst = currentVersionSplit[0];
        
        if (Number(standardVersion) > Number(currentVersionFirst)) {
            result = true;
        }
        return result;
    };

    //gps 성공 콜백 
    let _geoLocationSuccess = function(pos) {
        let latitude;
        let longitude;

        let crd   = pos.coords;
        latitude  = crd.latitude;
        longitude = crd.longitude;

        if ((lat != undefined)) {
            latitude = lat;
        }
        if ((lon != undefined)) {
            longitude = lon;
        }
        
        console.log(latitude +", " + longitude);

        //37.3956807, 127.1121295 (판교역)
        //37.3501718, 127.1091773 (미금역)

        //위경도 로컬 스토리지 셋팅
        window.localStorage.setItem("latitude", latitude);
        window.localStorage.setItem("longitude", longitude);
        
        const proximityParams = {
            eventId : eventId,
            latitude : latitude,
            longitude : longitude
        };

        let pid = is.getValueById("pid");
        if (pid) {
            //proxymity api 확인 후 구동 페이지 이동 로직
            (async function() {
                const returnEventType = await is.searchProxymity(proximityParams, eventId, eventType, isSmsPopup, _goArPage, _goSurveyGoPage);
                if (returnEventType) {
                    //AR 또는 포토일때
                    if (returnEventType === is.eventType.AR || returnEventType === is.eventType.PHOTO) {
                        _goArPage();
                    }
                    //서베이고
                    if (returnEventType === is.eventType.SURVEY) {
                        _goSurveyGoPage();
                    }
                }
            })();
        } else {
            //[DTWS-363]
            //AR 또는 포토일때
            if (eventType === is.eventType.AR || eventType === is.eventType.PHOTO) {
                _goArPage();
            }
            //서베이고
            if (eventType === is.eventType.SURVEY) {
                _goSurveyGoPage();
            }
        }
    };
    //위치정보 가져올때 에러
    let _geolocationError = function(err) {
        console.log(err);
        // Check for permission denied error

        // is.putPvLog(is.getPvLogParams("0", "/main/popup", undefined, undefined, "2")); // DTWS-399

        let isIos = false;
        let isAndroid = false;

        if (navigator.userAgent.match("iPhone")) isIos = true;
        if (navigator.userAgent.match("Android")) isAndroid = true;

        switch(err.code) {

            case err.PERMISSION_DENIED:
                //alert("이 문장은 사용자가 Geolocation API의 사용 요청을 거부했을 때 나타납니다!");
                if (isAndroid) {
                    alert(is.getString("AR_LOCATION_GUIDE"));
                    return;
                }
                if (isIos) {
                    alert(is.getString("AR_IOS_LOCATION_GUIDE"));
                    return;
                }
                break;

            case err.POSITION_UNAVAILABLE:
                alert(is.getString("LOCATION_NOT_AVAILABLE"));
                break;

            case err.TIMEOUT:
                alert(is.getString("LOCATION_TIMEOUT"));
                break;

            case err.UNKNOWN_ERROR:
                alert(is.getString("LOCATION_ERROR"));
                break;
            
        }
        return;
    }

    //브라우저 버전체크
    var _browerCheck = function() {
        if (_isMobile()) {
            console.log("모바일 접속");
        } else {
            console.log("데스크탑 접속");
        }

        var reg = null;
        var agent = navigator.userAgent.toLowerCase();
        
        let isIos = false;
        let isAndroid = false;

        if (navigator.userAgent.match("iPhone")) isIos = true;
        if (navigator.userAgent.match("Android")) isAndroid = true;

        if(  (navigator.appName == "Netscape"
            && navigator.userAgent.search("Trident") != -1
            || (agent.indexOf("msie") != -1)  )){
            console.log("IE입니다");

        } else if ( agent.indexOf("chrome") != -1 || agent.indexOf("crios") != -1 ) {
            reg = /chrome\/(\S+)/;
            console.log("크롬입니다");

            //아이폰일때
            if (agent.indexOf("crios") != -1) {
                reg = /crios\/(\S+)/;
                var version = reg.exec(agent)[1];
                var isVersion = _isUpdateVersion(IOS_CHROME_VERSION, version.toString());
                DEVICE_TYPE = "ios";

                //업데이트가 필요하면 return
                if (isVersion) {
                    return true;
                } 
            }

            //안드로이드일때
            if (agent.indexOf("chrome") !== -1) {
                console.log("안드로이드 ?? :  " + isAndroid);
                if (isAndroid) {
                    DEVICE_TYPE = "android";
                    var version = reg.exec(agent)[1];
                    
                    //업데이트 버전체크
                    var version = reg.exec(agent)[1];
                    var isUpdate = _isUpdateVersion(CHROME_VERSION, version.toString());
                
                    //업데이트가 필요하면 return
                    if (isUpdate) {
                        return true;
                    }
                }
            } else {
                //안드로이드 디바이스 > 크롬일떄
                var thisUrl = window.location.host + window.location.pathname + window.location.search;
                //크롬 앱으로 연결(안드로이드)
                location.href = "intent://" + thisUrl +"#Intent;scheme=http;package=com.android.chrome;end";
            }
            
        } else if ( agent.indexOf("safari") !== -1 ) {
            reg = /safari\/(\S+)/;
            console.log("IOS ?? :  " + isIos);
            var version = reg.exec(agent)[1];

            //IOS11 사파리 버전 앞자리는 604
            var isUpdate = _isUpdateVersion(SAFARI_VERION, version.toString());
            DEVICE_TYPE = "ios";

            //업데이트가 필요하면 return
            if (isUpdate) {
                return true;
            }
                    
        } 
    }


    //참여코드 입력 팝업창 에러 시 하단 에러 문구 이벤트
    let _attendCodePopupErrorEvent = function(errorMsg, errorCode) {
        $("#attendCodePopupSection .layer_popup .popup_contents .pfl_pop .info_form ul li").removeClass("on");
        $("#attendCodePopupSection .layer_popup .popup_contents .pfl_pop .info_form ul li").addClass("error");

        if (is.isEqual(errorCode, 808)) {
            if (!is.getValueById("attendCodeMisMatchMessage")) {
                errorMsg = is.getString("ATTEND_CODE_NOT_MATCH");
            }
        }
        $.innerText("#errorMsg", errorMsg);    
    } 

    //참여하기버튼 로그 저장하기
    let _saveAttendButtonLog = function(eventId, successYn) {
        const url = "/api/v1/web-event-front/attend-button-log/save";
        const params = {
            eventId : eventId,
            successYn : successYn
        };
        
        $.post({
            url : url, 
            data : JSON.stringify(params), 
            contentType : 'application/json; charset=utf-8'
        })
    };

    $(document).on("click", "#sendSmsBtn", function () {
        const mdn = $.getValueById("mdn");
        //인증번호 발송
        smsAuthCode = is.sendSmsAuth(eventId, mdn, is.smsMenuType.MAIN_ATTEND);
    });

    //sms 인증번호 확인 버튼 이벤트
    $(document).on("click", "#confirmSmsCodeBtn", function () {
        const $this = $(this);
        const btnHtml = $this.html();
        if (btnHtml === is.getString("CONFIRM")) {
            $.hideElement("#smsAuthPopupSection");
            return;
        }

        let smsCode = $.getValueById("checkPhoneNumber");
        if (!smsCode) {
            alert(is.ment("confirmSmsAuthCode"));
            return;
        }
        //sms 인증번호 인증하기
        let isAuth = is.authSmsCode(smsAuthCode, smsCode);
        //인증이 통과했을때
        if (isAuth) {
            if (is.getIsStampEvent()) {
                if (!smsAuthInfo) {
                    is.saveStampAuth(stampEventId, "MDN", $.getValueById("mdn"));
                }
            }
            //AR이면 AR 구동페이지로 이동
            if (eventType === is.eventType.AR) {
                _goArPage();
            }
            //서베이고면 서베이고 구동페이지로 이동
            if (eventType === is.eventType.SURVEY) {
                _goSurveyGoPage();
            }
        }
    });

    //서베이고 페이지로 이동
    let _goSurveyGoPage = function () {
        let phoneNumber = "";
        const attendCode  = is.getValueById("attendCode");
        let isAttend = null;
        if (isApp) {
            const ocbUserInfo = JSON.parse(sessionStorage.getItem("ocbUserInfo"));
            phoneNumber = ocbUserInfo.mdn;
        } else {
            //스탬프 이벤트일때
            if (is.getIsStampEvent()) {
                //순차 참여 관련 함수
                const isAttend = is.sequentiallyStampEventAttend(stampEventId);
                //참여불가능상태 이면 return
                if (!isAttend) {
                    return;
                }

                let isValidate = _validateArPhoneNumber();
                if (!isValidate) {
                    return false;
                }
            } else {
                phoneNumber = is.getValueById("mdn");
                //SMS 인증일때 핸드폰번호로 참여가능한 회수 확인
                if (isSmsPopup) {
                    let isValidate = _validateArPhoneNumber();
                    if (!isValidate) {
                        return false;
                    }
                }
            }
        }

        const apiUrl = "/api/v1/survey-go-mobile/survey-attend/possible"
        const param = {
            eventId:eventId,
            phoneNumber:phoneNumber,
            attendCode:attendCode
        };

        $.post({
            url : apiUrl, 
            data : JSON.stringify(param), 
            async : false,
            contentType : header.APPLICATION_JSON_UTF8
        })
        .done(function(response, text, xhr) {
            console.log("result :: " + JSON.stringify(response));
            //서베이고 넘겨줄 값 암호화 선언
            const surveyGoData = {};

            //통신 200
            if (is.isEqual(xhr.status, 200)) {
                console.log("_goSurveyGoPage >> ", response.result);
                let resultCode;
                if (response) {
                    resultCode = Number(response.resultCode);
                }
                //api 결과 코드 값이 200
                if (is.isEqual(resultCode, 200)) {
                    //SMS 팝업 닫기
                    if (isSmsPopup) {
                        $.hideElement("#smsAuthPopupSection");
                    }

                    //참여코드가 있으면 참여코드 팝업 삭제, 참여코드 필드 값 공백으로 셋팅
                    if (attendCode) {
                        //서베이고 넘겨줄 값 '참여코드'
                        surveyGoData.attendCode = attendCode;

                        //참여코드 세션스토리지 저장
                        sessionStorage.setItem("attendCode", attendCode);
                        $.hideElement("#attendCodePopupSection");
                        $.innerValueById("attendCode", ""); 
                    }

                    const result = response.result;
                    
                    if (result.isSurveyAttend && result.surveyLogAttendId) {
                        //서베이고 넘겨줄 값 '핸드폰번호'
                        surveyGoData.userMdn = phoneNumber;
                        //서베이고 넘겨줄 값 '참여 인덱스값'
                        surveyGoData.surveyLogAttendId = result.surveyLogAttendId;
                        surveyGoData.eventId = eventId;

                        sessionStorage.setItem("surveyLogAttendId", result.surveyLogAttendId);  //서베이고 참여 인덱스값
                                            
                        if (isApp) {
                            $.jStorage.set("surveyGoData", is.aes256Encode(JSON.stringify(surveyGoData)));
                            if (ocbPointSaveType === "PREV") {
                                ocbApp.requestOcbPointSave();
                                return;
                            } else {
                                let apiUrl = is.getDomain() + "/web-event/survey-go/survey-go.html?eventId=" + eventId; 
                                ocbApp.goLinkPage(apiUrl);
                            }
                        } else {
                            location.replace("/web-event/survey-go/survey-go.html?eventId=" + eventId);
                            // location.href = "/web-event/survey-go/survey-go.html?eventId=" + eventId;
                        }
                        return false;
                    } else {
                        is.showCommonPopup(1, "errorAttendSurvey");
                        return false;
                    }
                }
                //참여번호 참여횟수 초과 에러
                if (is.isEqual(resultCode, 819)) {
                    $.hideElement("#attendCodePopupSection");
                    is.showCommonPopup(1, "attendLimitAttendCode");
                    return false;
                }
                //전화번호 참여횟수 초과 에러
                if (is.isEqual(resultCode, 854)) {
                    $("#smsAuthErroCountMent").removeClass("active");
                    $("#smsAuthPopupSection .tip_txt_box").addClass("active");
                    $("#smsAuthPopupSection .tip_txt_box p").html(is.getString("SURVEY_ATTEND_MDN_ERROR"));
                    $.innerHtmlById("confirmSmsCodeBtn", is.getString("CONFIRM"));
                    $("#confirmSmsCodeBtn").attr("disabled", false);
                    return false;
                }
            }
            //통신에러
            if (!is.isEqual(xhr.status, 200)) {
                is.showCommonPopup(1, "commonError");
            }
            
        })
        .fail(function(){
            is.showCommonPopup(1, "commonError");
        });
    }

    //AR > 핸드폰번호 참여일때 참여가능한지 체크하는 API
    let _validateArPhoneNumber = function () {
        let isValidate = false;
        let apiUrl = "/api/v1/web-event-front/validate/phone-number";
        let phoneNumber = null;
        if (is.getIsStampEvent()) {
            const authData = is.confirmAuth(stampEventId, qs);
            phoneNumber = authData.mdn;
        } else {
            phoneNumber = is.getValueById("mdn");
        }
        
        let param = {
            eventId:eventId,
            phoneNumber:phoneNumber
        };

        $.post({
            url : apiUrl, 
            data : JSON.stringify(param), 
            async:false,
            contentType : header.APPLICATION_JSON_UTF8
        })
        .done(function(res, text, xhr) {
            //통신 200
            if (is.isEqual(xhr.status, 200)) {
                //타이머 초기화
                clearInterval(is.timer);

                let resultCode = Number(res.resultCode);

                if (is.isEqual(resultCode, 200)) {
                    isValidate = true;
                    sessionStorage.setItem("userMdn", phoneNumber);
                }
                //전화번호 참여 횟수 초과시 에러
                if (is.isEqual(resultCode, 854)) {
                    if (is.getIsStampEvent()) {
                        is.showCommonPopup(1, "stampMdnAttendCountError");
                        return false;
                    } else {
                        $("#smsAuthErroCountMent").removeClass("active");
                        $("#smsAuthPopupSection .tip_txt_box").addClass("active");
                        $("#smsAuthPopupSection .tip_txt_box p").html(is.getString("ATTEND_ERROR_MDN_COUNT_2"));
                    }
                    return false;
                }
            }
            //통신에러
            if (!is.isEqual(xhr.status, 200)) {
                //return;
                is.showCommonPopup(1, "commonError");
            }
            
        })
        .fail(function(){
            is.showCommonPopup(1, "commonError");
        });
        return isValidate;
    }

    let _searchOcbCouponHistory = function(eventId, phoneNumber, attendCode, winningType) {
        const url = "/api/v1/web-event-front/winning/search";
        const reqParam = {
            eventId : eventId,
            phoneNumber : phoneNumber,
            attendCode : attendCode
        };

        $.post({
            url : url, 
            data : JSON.stringify(reqParam), 
            contentType : "application/json; charset=utf-8"
        })
        .done(function(res, text, xhr) {
            if (xhr.status <= 204) {
                if (is.isEqual(res.resultCode, 200)) {
                    let result = res.result;
                    
                    if (result) {
                        const nftWinningIncludeYn = result.nftWinningIncludeYn;
                        const nftCouponWinningIncludeYn = result.nftCouponWinningIncludeYn;
                        const eventSessionData = {
                            eventId: eventId,
                            //phoneNumber : isSmsSend ? is.getValueById("mdn") : is.getValueById("phoneNumber"),   //sms인증이면 sms인증팝업 영역의 전화번호 영역의 값을 가져오고, sms인증이 아닌 기본 검색이면 기본영역의 전화번호 영역의 값을 가져온다.
                            phoneNumber : phoneNumber,   //sms인증이면 sms인증팝업 영역의 전화번호 영역의 값을 가져오고, sms인증이 아닌 기본 검색이면 기본영역의 전화번호 영역의 값을 가져온다.
                            isPhoneNumber : phoneNumber ? true : false,
                            isAttendCode : attendCode ? true : false,
                            attendCode : attendCode,
                            winningType : winningType
                        };
                        sessionStorage.setItem("eventSessionData", JSON.stringify(eventSessionData));

                        var url = is.concatStr("nft-repository.html?winningType=", winningType);
                        var ocbTargetUrl = is.concatStr(is.getDomain(), "/web-event/nft/nft-repository.html?paramData=", encodeURIComponent(JSON.stringify(eventSessionData)));

                        //NFT 목록 화면으로 이동
                        if (is.isEqual(nftWinningIncludeYn, "Y") || is.isEqual(nftCouponWinningIncludeYn, "Y")) {
                            if (isApp) {
                                ocbApp.goLinkPage(ocbTargetUrl);  
                              } else {
                                location.href = url;
                            }
                        }
                        if (is.isEqual(winningType, "NFT")) {
                            if (is.isEqual(nftWinningIncludeYn, "N")) {
                                if (isApp) {
                                    ocbApp.goLinkPage(ocbTargetUrl);  
                                } else {
                                    location.href = url;
                                }
                            } 
                        }
                        if (is.isEqual(winningType, "NFTCP")) {
                            if (is.isEqual(nftCouponWinningIncludeYn, "N")) {
                                if (isApp) {
                                    ocbApp.goLinkPage(ocbTargetUrl);  
                                } else {
                                    location.href = url;
                                }
                            }
                        }
                    }
                }
            }
            //통신에러일떄
            if (xhr.status > 204) {
                is.showCommonPopup(1, "commonError");
                return false;
            }
        })
        .fail(function() {
            is.showCommonPopup(1, "commonError");
        });
    };

    //커스텀 알림 팝업 
    let _alertPopup = function(mentType) {

        if (mentType !== undefined) {
            var ment = is.ment(mentType);
            var resultJsonObj = JSON.parse(ment);
            var title = resultJsonObj.title;
            var content = resultJsonObj ;

            //참여가능 시간이 아닐때 멘트
            if (mentType === "notPossibleTimeEvent") {
                //커스텀한 메세지가 있는지 확인
                const attendHourMisMessage = is.getValueById("attendHourMisMessage");
                
                if (attendHourMisMessage) {
                    content = attendHourMisMessage;
                } 

                //AR
                if (eventType === is.eventType.AR) {
                    title = is.getString("FAIL_PARTICIPATE");
                }
                //서베이고
                if (eventType === is.eventType.SURVEY) {
                    title = is.getString("SURVEY_NOT_POSSIBLE_MSG");
                } 

            }
            
            //위치 미매칭 멘트
            if (mentType === "errorEventLocation"){
                //커스텀한 메세지가 있는지 확인
                const locationMessageNotAttend = is.getValueById("locationMessageNotAttend");
                
                if (locationMessageNotAttend) {
                    content = locationMessageNotAttend;
                }
                
                //AR
                if (eventType === is.eventType.AR) {
                    title = is.getString("FAIL_LOCATION_TITLE");
                } 
                //서베이고
                if (eventType === is.eventType.SURVEY) {
                    title = is.getString("SURVEY_NOT_POSSIBLE_MSG");
                }
            }

            //위치 매칭 멘트
            if (mentType === "successAccessLocation") {
                const locationMessageAttend = is.getValueById("locationMessageAttend");

                if (locationMessageAttend != "") {
                    content = locationMessageAttend;
                }

                title = is.getString("LOCATION_PARTICIPATION_SUCCESS");
                
                //확인 버튼 ID attribute 주입
                $("#alertPopup2 .confirm").attr("id", "locationMessageBtn");
            }

            //팝업 뷰
            $.showElement("#alertPopup2");
            $.innerText("#alertPopupTitle2", title);
            $.innerHtmlById("alertPopupContents2", content);
        }
    };

    let starbucksInit = function (){
        // $.showElement("#starbucksAttendCodePopupSection");
        window.localStorage.removeItem("starbucksEventInfo");

        $(document).on("click", "#starbucksAttendCodeValidateionBtn", function() {
            let attendCode = $("#starbucksAttendCode").val();
            if(attendCode === starbucksCode1){
                $.hideElement("#starbucksAttendCodePopupSection");
                $("#starbucksAttendCode").val("");

                _goStarbucksPage(attendCode);
            }
            else{
                $("#starbucksAttendCodePopupSection").find("li").removeClass("on");
                $("#starbucksAttendCodePopupSection").find("li").addClass("error");
            }
        });

        $(document).on("click", "#starbucksAttendCodeCancelBtn", function() {
            $.hideElement("#starbucksAttendCodePopupSection");
        });

    };

    let pcityInit = function (){
        window.localStorage.removeItem("pcityEventInfo");
    };

    let _goStarbucksPage = function (attendCode){
        _setPcityData();
        _goArPage();
    }

    let _goPcityPage = function (){
        const pcitytInfo = {};
        pcitytInfo.eventId = eventId;

        const pcityEventInfoString = JSON.stringify(pcitytInfo);

        window.localStorage.setItem("pcityEventInfo", pcityEventInfoString);
        _goArPage();
    }

    if (isApp) {
        var Register = new Object(); 
        if (osType == 'aos') { 
            //안드로이드 하단 백키 컨트롤
            OcbAndroidJS.registerBackKeyListener('main.onBackKeyListener');
            Register.onBackKeyListener = function() {
                var before = window.history.length; 
                console.log('before: ', before);
                var after = window.history.length;
                console.log('after: ', after);
                if (after > 1) {
                     setTimeout(function() {
                        OcbAndroidJS.requestCloseWindow(); 
                    }, 100);  
                } else {
                    setTimeout(function() {
                        OcbAndroidJS.requestCloseWindow(); 
                    }, 100); 
                } 
            };
        }
        window.main.onBackKeyListener = Register.onBackKeyListener;
    }

    let _setPcityData = function (){
        const pcitytInfo = {};
        pcitytInfo.eventId = eventId;

        const pcityEventInfoString = JSON.stringify(pcitytInfo);

        window.localStorage.setItem("pcityEventInfo", pcityEventInfoString);
    };

    

    /*
    * private 함수 끝
    */

    $(document).ready(function () {
        is.getStringAll();
        is.putPvLogPageView("0", "/main");

        //OCB 앱일때
        if (isApp) {
            //OCB인증 콜
            ocbApp.requestOcbAuth();
        } else {
            $.showElement(".moweb_header");
            $.showElement("#mainSection");
        }

        search(eventId, redirect);

        //최초진입시 brower local storage 삭제
        window.localStorage.removeItem("event_validation");

        starbucksInit();
        pcityInit();

    });

}(jQuery, window, document));
