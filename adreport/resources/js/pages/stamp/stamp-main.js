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
        }
    };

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
            //console.log("result >>" + JSON.stringify(result));

            //이벤트 종류 - STAMP 등 정의
            eventType = result.eventBaseInfo.eventType;

            const eventBaseInfoData = {};

            //이벤트 구동정보
            eventBaseInfoData.eventType = result.eventBaseInfo.eventType;
            eventBaseInfoData.eventId = eventId;

            //이벤트 기본정로를 세션 스토리지에 저장
            $.jStorage.set("stampEventBaseInfo", JSON.stringify(eventBaseInfoData));
            sessionStorage.setItem("stampEventBaseInfo", JSON.stringify(eventBaseInfoData));

            //결과코드 값
            $.innerValueById("resultCode", res.resultCode);

            eventBaseInfo = result.eventBaseInfo;
            stampMainInfo = result.stampMainInfo;
            let stampButtonInfo = result.stampButtonInfo;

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
                // 준비중 화면 보여준다
                $(".eventArea").hide();
                $(".readyArea").show();
                return;
            }

            //계약종료
            if ( is.isEqual(contractStatus, is.getEventStatusDefine("contractEnd").statusCode) ) {
                // 종료화면 보여준다
                $(".eventArea").hide();
                $(".doneArea").show();
                return;
            }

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


    /*
    *  버튼 이벤트 시작
    */

    //참여하기 버튼
    $(document).on("click", ".mainBtn", function() {
        const resultCode = Number($.getValueById("resultCode"));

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
                    "title": "알림",
                    "message": "아쉽지만 14세 미만 사용자는 서비스이용이 어려워요.",
                    "buttons": [
                        {
                            "label": "확인",
                            "action": "ocbApp.popupOk"
                        }
                    ],
                    "hasClose":false
                };
                ocbApp.showOcbPopup(popupJonsData);
                return;
            }
        }

        if (is.isStampAuth(eventId)) {
            _goStampPan();
            return;
        }

        showAuthPopup(HTML_BUTTON_TYPE_STAMP);
    });

    let showAuthPopup = function (nextStep) {
        //참여코드 서비스 여부
        let stpAttendAuthCondition = stampMainInfo.stpAttendAuthCondition;

        nextStepType = nextStep;

        if (stpAttendAuthCondition === ATTEND_AUTH_CONDITION_MDN) {
            is.smsPopup(is.smsMenuType.MAIN_ATTEND, eventType);
        } else if (stpAttendAuthCondition === ATTEND_AUTH_CONDITION_ATTEND) {
            // 참여코드 인증
            $(".attendCodePopup").show();
        }
    };

    let _goNextStep = function (){
        switch (nextStepType){
            case HTML_BUTTON_TYPE_STAMP:
                _goStampPan();
                break;
            case HTML_BUTTON_TYPE_CONFIRM:
                _goWinningHistory();
                break;
            case HTML_BUTTON_TYPE_CPREPO:
                _goCouponHistory();
                break;
        }
    };

    // 모달 팝업 닫기 이벤트
    $(document).on("click", ".btn_close_modal", function () {
        $(this).closest(".modal").find("input").val("");
        is.modalClose($(this));
    });

    $(document).on("keyup", ".attendCodeInput", function () {
        let $this = $(this);
        let value = $this.val();
        if (!value) {
            $(".attendCodeInputArea").addClass("-spot");
            $(".attendCodeInputArea").removeClass("invalid");

            $(".attendCodeError").hide();
            $(".attendCodeOk").attr("disabled", "disabled");
        }
        else{
            $(".attendCodeOk").removeAttr("disabled");
        }
    });

    //참여코드 검증 버튼
    $(document).on("click", ".attendCodeOk", function() {
        let attendCodeWrongCnt = is.getValueById("attendCodeWrongCnt");
        const attendCode = is.getValueById("attendCode");
        const url = "/api/v1/web-event-front/validate/attend-code";
        const params = {
            eventId : eventId,
            attendCode : attendCode
        };

        $.ajax({
            url : url,
            data: JSON.stringify(is.webEventRequestParams(params)),
            method : "POST",
            contentType: header.APPLICATION_JSON_UTF8
        }).done(function(res, textStatus, xhr) {
            if (is.isEqual(xhr.status, 200)) {
                if (is.isEqual(res.resultCode, 200)) {

                    if (attendCode) {
                        sessionStorage.setItem("attendCode", attendCode);
                    }

                    is.saveStampAuth(eventId, stampMainInfo.stpAttendAuthCondition, attendCode);

                    _goNextStep();
                    return;
                }

                //참여코드가 존재하지 않을때
                if (is.isEqual(res.resultCode, 808)) {
                    _attendCodePopupErrorEvent(stampMainInfo.stpAttendCodeMisTxt, res.resultCode);
                    //참여번호가 에러 세번 전까지는 틀린 개수 증가
                    if (Number(attendCodeWrongCnt) < 2) {
                        attendCodeWrongCnt++;
                        $("#attendCodeWrongCnt").val(attendCodeWrongCnt++);
                        return;
                    }
                    //참여번호가 세번 틀렸을때 처리
                    if (is.isEqual(Number(attendCodeWrongCnt), 2)) {
                        _saveAttendButtonLog(eventId, "N");
                        $(".attendCodePopup").find(".btn_close_modal").trigger("click");
                        is.showCommonPopup(1, "attendCodeWrongError", is.reload);
                        return;
                    }
                }
                //이미 사용된 참여코드일때
                if (is.isEqual(res.resultCode, 809)) {
                    _saveAttendButtonLog(eventId, "N");
                    _attendCodePopupErrorEvent("이미 참여가 완료된 참여 번호 입니다. 다른 참여 번호를 입력하세요.", res.resultCode);
                    return;
                }
                //참여코드 참여회수 초과일때(전체기간, 일일기간안에 참여회수가 초과되었을때 에러처리)
                if (is.isEqual(res.resultCode, 819)) {
                    _saveAttendButtonLog(eventId, "N");
                    _attendCodePopupErrorEvent("참여번호의 참여가능 회수가 초과되었습니다.", res.resultCode);
                    return;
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


    $(document).on("click", ".htmlButton", function () {
        let $this = $(this);
        let htmlButtonType = $this.data("htmlButtonType");

        if (!is.isStampAuth(eventId) && htmlButtonType !== HTML_BUTTON_TYPE_NORMAL) {
            showAuthPopup(htmlButtonType);
            return;
        }

        switch (htmlButtonType) {
            case HTML_BUTTON_TYPE_NORMAL:   // 일반 버튼
                let targetUrl = $this.data("htmlButtonTargetUrl");
                location.href = targetUrl;
                break;
            case HTML_BUTTON_TYPE_CONFIRM:  // 당첨내역 이동
                _goWinningHistory();
                break;
            case HTML_BUTTON_TYPE_CPREPO:
                _goCouponHistory();
                break;
        }
    });

    const _goStampPan = function (){
        $(".btn_close_modal").trigger("click");
        is.goStampPan(eventId);
    };

    const _goWinningHistory = function (){
        is.goWinningHistory(eventId, diffServiceEndDateTodayCount);
    };

    //쿠폰 당첨내역 화면 이동 함수
    const _goCouponHistory = function() {
        is.goCouponHistory(eventId);
    };

    //카카오톡 공유하기 함수
    var _kakaoLinkInit = function() {
        let $this = $(this);
        let kakaoShareContents = $this.data("kakaoShareContents");
        let kakaoShareThumbnailUrl = $this.data("kakaoShareThumbnailUrl");

        Kakao.Link.sendDefault({
            objectType: "feed",
            content: {
                title: eventBaseInfo.eventTitle, // 보여질 제목
                description: kakaoShareContents, // 보여질 설명
                imageUrl: kakaoShareThumbnailUrl, // 콘텐츠 URL
                link: {
                    mobileWebUrl: THIS_URL,
                    webUrl: THIS_URL
                }
            }
        });
    };

    //공유하기 버튼 이벤트
    $(document).on("click", ".share", _kakaoLinkInit);

    //참여번호 팝업 > 취소버튼
    $(document).on("click", "#attendCodeCancelBtn", function() {
        $.hideElement("#attendCodePopupSection");
    });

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
    };

    //참여코드 입력 팝업창 에러 시 하단 에러 문구 이벤트
    let _attendCodePopupErrorEvent = function(errorMsg, errorCode) {
        if (is.isEqual(errorCode, 808)) {
            if (!stampMainInfo.stpAttendCodeMisTxt) {
                errorMsg = "참여번호가 일치하지 않습니다.";
            }
        }

        $(".attendCodeError").find("em").html(errorMsg);
        $(".attendCodeError").show();
    };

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
            contentType : "application/json; charset=utf-8"
        });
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
        if (btnHtml === "확인") {
            is.modalClose($this);
            return;
        }

        let smsCode = $.getValueById("checkPhoneNumber");
        if (!smsCode) {
            alert("SMS인증번호를 입력하세요.");
            return;
        }
        //sms 인증번호 인증하기
        let isAuth = is.authSmsCode(smsAuthCode, smsCode);
        //인증이 통과했을때
        if (isAuth) {
            is.saveStampAuth(eventId, stampMainInfo.stpAttendAuthCondition, $.jStorage.get("authPhoneNumber"));

            _goNextStep();
        }
    });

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

    /*
    * private 함수 끝
    */

    $(document).ready(function () {
        is.putPvLogPageView("0", "/main");

        //OCB 앱일때
        if (isApp) {
            //OCB인증 콜
            ocbApp.requestOcbAuth();
        } else {
            $.showElement(".moweb_header");
            $.showElement("#mainSection");
        }

        search(eventId);

        //최초진입시 brower local storage 삭제
        window.localStorage.removeItem("event_validation");

    });

}(jQuery, window, document));
