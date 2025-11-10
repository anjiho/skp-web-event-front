/*
 * ADReport Mobile
 * common javascript file
 * License: SK planet wholly owned
 */
if (!window.main) { window.main = {}; }
(function ($, window, document, undefined) {

    const eventHtmlTemplate = Handlebars.compile($("#eventHtmlTemplate").html());
    const trTemplate = Handlebars.compile($("#trTemplate").html());
    const winningButtonTemplate = Handlebars.compile($("#winningButtonTemplate").html());

    /**
     * request param data
     */
    let qs = is.parseQuery();
    let eventId = qs.eventId;
    let isApp = is.isApp();
    const lat = qs.lat;
    const lon = qs.lon;

    const header = is.getHttpHeader;

    let eventType;
    let eventBaseInfo;
    let stampMainInfo;
    let stampPanInfo;
    let stampTrList;

    let eventContractStatus;
    let eventRealEndDate;
    let diffServiceEndDateTodayCount = 0;
    let winningSearchType = "";
    let ocbPointSaveType = "NONE";

    let clickPidTrId;
    let winningProcessData;

    const DEFAULT_COLOR_BG = "#FFFFFF",
        DEFAULT_COLOR_BUTTON = "#000000",
        DEFAULT_COLOR_BUTTON_TEXT = "#FFFFFF",
        DEFAULT_COLOR_PAN_TEXT = "#000000";

    const TR_STATUS_STAMP_BEFORE = "STAMP_BEFORE", // 스탬프 미적립
        TR_STATUS_STAMP_AFTER_END = "STAMP_AFTER_END", // 스탬프 적립완료 - 당첨시도 없음
        TR_STATUS_STAMP_AFTER_NEXT = "STAMP_AFTER_NEXT", // 스탬프 적립완료 - 당첨시도 가능
        TR_STATUS_GIVEAWAY_SUCCESS = "GIVEAWAY_SUCCESS", // 당첨 성공
        TR_STATUS_ = "GIVEAWAY_FAIL"; // 당첨 실패

    const TR_TYPE_EVENT = "EVENT",
        TR_TYPE_LOCATION = "LOCATION";

    const PAN_THEME_DEFAULT = "01",
        PAN_THEME_FREE = "02";

    const MORE_DISPLAY_COUNT_DEFAULT = 9,
        MORE_DISPLAY_COUNT_FREE = 6;

    const POPUP_TYPE_BTN_OK = 1,
        POPUP_TYPE_BTN_CANCEL_OK = 2,
        POPUP_TYPE_BTN_CANCEL_MIDDLE_OK = 3;

    const WINNING_BUTTON_ACTION_TYPE_DELIVERY = "DELIVERY", // 경품배송정보입력(당첨정보입력)
        WINNING_BUTTON_ACTION_TYPE_CLOSE = "CLOSE", // 계속하기(닫기)
        WINNING_BUTTON_ACTION_TYPE_URL = "URL"; // URL 이동

    const TYPE_Y = "Y", TYPE_N = "N";

    const HTML_BUTTON_TYPE_NORMAL = "NORMAL",
        HTML_BUTTON_TYPE_CONFIRM = "CONFIRM",
        HTML_BUTTON_TYPE_CPREPO = "CPREPO",
        HTML_BUTTON_TYPE_STAMP = "STMPAN";

    //gps 옵션
    const GEO_LOCATION_OPTIONS = {
        enableHighAccuracy : true,
        timeout : 5000,
        maximumAge : 5000
    };

    let stampAuthInfo;

    let isWinningProcess = false;

    let getSearchParams = function (){
        let attendValue;
        if(stampAuthInfo.attendType === "MDN"){
            attendValue = stampAuthInfo.mdn;
        }
        else if(stampAuthInfo.attendType === "ATTEND"){
            attendValue = stampAuthInfo.attendCode;
        }

        const data = {
            eventId: eventId,
            attendValue: attendValue
        };

        return data;
    };

    // 판 정보 조회하기
    let search = function () {

        $.ajax({
            url: "/api/v1/stamp-event-front/pan/detail",
            data: JSON.stringify(is.webEventRequestParams(getSearchParams())),
            method: "POST",
            contentType: header.APPLICATION_JSON_UTF8
        }).done(function(res, textStatus, xhr) {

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

            eventBaseInfo = result.eventBaseInfo;
            stampMainInfo = result.stampMainInfo;
            stampPanInfo = result.stampPanInfo;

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

            let title = stampPanInfo.stpPanTitle;

            //앱일때 상단 제목 출력
            if (isApp) {
                ocbApp.setTitle(title);
            }

            // 이벤트 타이틀
            $.innerText(".heading", title);

            //이벤트 정보가 없으면 에러 알림창
            if (!eventBaseInfo) {
                is.showCommonPopup(1, "noEventResult", is.createCommonPopupBtnOpt(undefined, is.historyBack));
                return;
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
                $(".panArea").hide();
                $(".readyArea").show();
                return;
            }

            //계약종료
            if ( is.isEqual(contractStatus, is.getEventStatusDefine("contractEnd").statusCode) ) {
                // 종료화면 보여준다
                $(".panArea").hide();
                $(".readyArea").show();
                return;
            }

            // 스탬프 판 화면 전체 BG
            let colorInfo = {};
            colorInfo.assignType = stampPanInfo.stpPanBgColorAssignType;
            colorInfo.cssText = "background-color";
            colorInfo.defaultColor = DEFAULT_COLOR_BG;
            colorInfo.inputType = stampPanInfo.stpPanBgColorInputType;
            colorInfo.item = $(".panArea");
            colorInfo.r = stampPanInfo.stpPanBgColorRed;
            colorInfo.g = stampPanInfo.stpPanBgColorGreen;
            colorInfo.b = stampPanInfo.stpPanBgColorBlue;
            colorInfo.hex = stampPanInfo.stpPanBgColorHex;

            is.setItemColor(colorInfo);

            // 스탬프 BG 1 (스탬프판 상위 영역 BG)
            $(".stpPanBgImgUrl1").attr("src", stampPanInfo.stpPanBgImgUrl1);
            // 스탬프 BG 2 (스탬프판 뒷 영역 BG)
            $(".stpPanBgImgUrl2").css("background-image", "url(" + stampPanInfo.stpPanBgImgUrl2 + ")");

            // 스탬프판 바닥 이미지
            $(".stpPanImgUrl").css("background-image", "url(" + stampPanInfo.stpPanImgUrl + ")");

            // 판 TEXT 컬러
            colorInfo = {};
            colorInfo.assignType = stampPanInfo.stpPanTxtColorAssignType;
            colorInfo.cssText = "color";
            colorInfo.defaultColor = DEFAULT_COLOR_PAN_TEXT;
            colorInfo.inputType = stampPanInfo.stpPanTxtColorInputType;
            colorInfo.item = $(".panTextColor");
            colorInfo.r = stampPanInfo.stpPanTxtColorRed;
            colorInfo.g = stampPanInfo.stpPanTxtColorGreen;
            colorInfo.b = stampPanInfo.stpPanTxtColorBlue;
            colorInfo.hex = stampPanInfo.stpPanTxtColorHex;

            is.setItemColor(colorInfo);

            // 더보기 TEXT 컬러
            colorInfo = {};
            colorInfo.assignType = stampPanInfo.stpPanAddTxtColorAssignType;
            colorInfo.cssText = "color";
            colorInfo.defaultColor = DEFAULT_COLOR_PAN_TEXT;
            colorInfo.inputType = stampPanInfo.stpPanAddTxtColorInputType;
            colorInfo.item = $(".moreArea");
            colorInfo.r = stampPanInfo.stpPanAddTxtColorRed;
            colorInfo.g = stampPanInfo.stpPanAddTxtColorGreen;
            colorInfo.b = stampPanInfo.stpPanAddTxtColorBlue;
            colorInfo.hex = stampPanInfo.stpPanAddTxtColorHex;

            is.setItemColor(colorInfo);

            colorInfo.cssText = "fill";
            colorInfo.item = $(".moreColor");

            is.setItemColor(colorInfo);

            // 스탬프 판 수령할 경품 TEXT 설정
            if (!stampMainInfo.stpWinningType || stampMainInfo.stpWinningType === TYPE_N) {
                $(".trStampAfterNextCntArea").hide();
            } else {
                // DTWS-522 [미션스탬프QA] 스탬프판 내 '수령할경품N개' 문구 삭제 요청
                // $(".trStampAfterNextCntArea").show();
            }

            if (!stampMainInfo.stpAttendSortSettingYn || stampMainInfo.stpAttendSortSettingYn === TYPE_N) {
                $(".attendSortGuideTxt").hide();
            } else {
                // 참여순번안내 TEXT 컬러
                colorInfo = {};
                colorInfo.assignType = stampPanInfo.attendSortTxtColorAssignType;
                colorInfo.cssText = "color";
                colorInfo.defaultColor = DEFAULT_COLOR_PAN_TEXT;
                colorInfo.inputType = stampPanInfo.attendSortTxtColorInputType;
                colorInfo.item = $(".attendSortGuideTxt");
                colorInfo.r = stampPanInfo.attendSortTxtColorRed;
                colorInfo.g = stampPanInfo.attendSortTxtColorGreen;
                colorInfo.b = stampPanInfo.attendSortTxtColorBlue;
                colorInfo.hex = stampPanInfo.attendSortTxtColorHex;

                is.setItemColor(colorInfo);

                $(".attendSortGuideTxt").show();
            }

            // 스탬프 판 테마 설정
            if (stampPanInfo.stpPanTheme === PAN_THEME_FREE) {
                $(".trDisplayArea").addClass("-free");
            } else {
                $(".trDisplayArea").removeClass("-free");
            }

            // 판 Tr display
            viewPan(result);

            let isDisplayMore = false;
            if (stampPanInfo.stpPanTheme === PAN_THEME_DEFAULT) {
                if (result.stampTrList.length > MORE_DISPLAY_COUNT_DEFAULT) {
                    isDisplayMore = true;
                }
            } else if (stampPanInfo.stpPanTheme === PAN_THEME_FREE) {
                if (result.stampTrList.length > MORE_DISPLAY_COUNT_FREE) {
                    isDisplayMore = true;
                }
            }

            if (isDisplayMore) {
                $(".noMoreArea").hide();
                $(".moreArea").show();
            } else {
                $(".noMoreArea").show();
                $(".moreArea").hide();
            }

            //화면구성할 정보(array)
            let stampHtmlInfo = result.stampHtmlInfo;

            if (stampHtmlInfo) {
                $(".panArea").append(eventHtmlTemplate(stampHtmlInfo));
            }
        }).fail(function (err) {
            //에러 알림창
            is.showCommonPopup(1, "commonError");
        });

    };

    let viewPan = function (result) {
        // 스탬프 모은미션 / 수령할 경품 text
        $(".trStampAfterCnt").text(result.trStampAfterCnt + "개");
        $(".trStampAfterNextCnt").text(result.trStampAfterNextCnt + "개");

        let attendSortGuideTxt = is.getCustomStringData(result.stampPanInfo.attendSortGuideTxt, result.nextWinningAttendRemainingCnt);
        if (result.nextWinningAttendRemainingCnt === 0) {
            attendSortGuideTxt = result.stampPanInfo.attendSortEndTxt;
        }
        $(".attendSortGuideTxt").text(attendSortGuideTxt);

        // TR 리스트 구성
        let dummy = {
            stpPanTrId: 62,
            stpTrSort: 1,
            stpTrTxt: "stpTrTxt 1",
            stpTrType: "stpTrType1",
            stpTrEventId: "000667",
            stpTrPid: "stpTrPid 1",
            stpTrLocationMsgAttend: "stpPanLocationMsgAttend 1",
            stpTrLocationMisMsgAttend: "stpPanLocationMisMsgAttend 1",
            stpTrNotAccImgUrl: "stpPanNotAccImgUrl 1",
            stpTrAccImgUrl: "stpPanAccImgUrl 1",
            stpTrWinningAttendImgUrl: "stpPanWinningAttendImgUrl 1",
            stampStatus: "STAMP_BEFORE",
            stampDisplayImgUrl: "https://sodarimg.syrup.co.kr/is/marketing/202403/17W7yxfFqy72905dda1080db8b780124b2ac23d941.png"
        };
        // result.stampTrList.push(dummy);
        // result.stampTrList.push(dummy);
        // result.stampTrList.push(dummy);
        // result.stampTrList.push(dummy);
        // result.stampTrList.push(dummy);
        // result.stampTrList.push(dummy);

        stampTrList = result.stampTrList;

        $(".trDisplayArea").html(trTemplate(stampTrList));

        if (stampPanInfo.attendSortSettingYn === TYPE_Y) {
            let prevTrStatus;
            $(".trArea").each(function () {
                let $this = $(this);
                let stampStatus = $this.data("stampStatus");

                if (prevTrStatus) {
                    if (prevTrStatus === TR_STATUS_STAMP_BEFORE) {
                        $this.attr("disabled", true);
                        $this.addClass("inactive");
                    }
                }

                prevTrStatus = stampStatus;
            });
        }

        $(".allArea").show();
    };

    let panReload = function () {
        $.ajax({
            url: "/api/v1/stamp-event-front/pan/detail",
            data: JSON.stringify(is.webEventRequestParams(getSearchParams())),
            method: "POST",
            contentType: header.APPLICATION_JSON_UTF8
        }).done(function (res, textStatus, xhr) {

            if (xhr.status !== 200) {
                //에러 알림창
                is.showCommonPopup(1, "commonError");
                return;
            }

            let result = res.result;

            viewPan(result);
        }).fail(function (err) {
            //에러 알림창
            is.showCommonPopup(1, "commonError");
        });
    };

    // TR 이벤트
    $(document).on("click", ".trArea", function() {
        let $this = $(this);
        let stpPanTrId = $this.data("stpPanTrId");
        let trInfo = findTrInfo(stpPanTrId);

        if (trInfo.stampStatus !== TR_STATUS_STAMP_BEFORE && trInfo.stampStatus !== TR_STATUS_STAMP_AFTER_NEXT) {
            // 스탬프 적립완료 - 당첨시도 없음 / 스탬프 적립완료 - 당첨시도 가능 / 스탬프 적립완료 - 당첨성공의 경우 스탬프 동작이 완료되었으므로 클릭이벤트가 없음.
            return;
        }

        if (isWinningProcess === true) {
            // 당첨 프로세스 동작중이므로 전체 TR 에 대한 클릭을 막음
            return;
        }

        if ($this.attr("disabled")) {
            return;
        }

        switch (trInfo.stampStatus) {
            case TR_STATUS_STAMP_BEFORE:
                if (trInfo.stpTrType === TR_TYPE_LOCATION) {
                    is.showCommonPopup(2, "stampPanGeoLocationAgree",
                        is.createCommonPopupBtnOpt("확인", function () {
                            clickPidTrId = stpPanTrId;

                            if (isApp) {
                                //OCB앱일때 - 디바이스 셋팅 정보 가져오기 > gps 확인 후 구동페이지 이동
                                ocbApp.checkDeviceSetting();
                            } else {
                                //웹일때
                                $(".geoLocationLoading").show();
                                navigator.geolocation.getCurrentPosition(_geoLocationSuccess, _geoLocationError, GEO_LOCATION_OPTIONS);
                            }
                        }),
                        is.createCommonPopupBtnOpt("닫기", null)
                    );
                } else if (trInfo.stpTrType === TR_TYPE_EVENT) {
                    goEventPage(trInfo.stpTrEventId);
                }

                break;
            case TR_STATUS_STAMP_AFTER_NEXT:
                isWinningProcess = true;
                winningProcess(stpPanTrId);
                break;
        }
    });

    //gps 성공 콜백
    let _geoLocationSuccess = function(pos) {

        $(".geoLocationLoading").hide();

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

        // clickPidTrId
        locationAttend(clickPidTrId);
    };

    //위치정보 가져올때 에러
    let _geoLocationError = function(err) {
        console.log(err);
        // Check for permission denied error

        $(".geoLocationLoading").hide();

        let isIos = false;
        let isAndroid = false;

        if (navigator.userAgent.match("iPhone")) isIos = true;
        if (navigator.userAgent.match("Android")) isAndroid = true;

        switch(err.code) {

            case err.PERMISSION_DENIED:
                //alert("이 문장은 사용자가 Geolocation API의 사용 요청을 거부했을 때 나타납니다!");
                if (isAndroid) {
                    alert("AR 위치 참여를 위해 브라우저 우측상단 설정 > 고급 > 사이트설정 > 위치 > 차단목록에서 playar을 허용으로 변경해주세요.");
                    return;
                }
                if (isIos) {
                    alert("아이폰 PLAY AR 위치이벤트 참여를 위해 위해 아래 3가지 설정확인이 필요합니다." + "\n\n"
                        + "1번째 확인 : 아이폰 설정>개인정보보호>위치서비스 활성화" + "\n\n"
                        + "2번째 확인 : 아이폰 설정>사파리 혹은 크롬 > 위치 > 허용 (전체 웹사이트 허용 혹은 playar.syrup.co.kr 허용으로 변경)" + "\n\n"
                        + "3번째 확인 : 사파리혹은 크롬에서 이벤트페이지 접속 > 브라우저 설정메뉴 > 웹사이트 설정 > playar.syrup.co.kr 설정 > 접근허용 > 위치 > 허용 확인" + "\n\n"
                        + "위 3가지 확인 완료후 페이지 새로고침후 위치이벤트 참여가능!");

                    return;
                }
                break;

            case err.POSITION_UNAVAILABLE:
                alert("위치정보를 사용할 수 없습니다.");
                break;

            case err.TIMEOUT:
                alert("위치정보를 받아오는 시간이 초과되었습니다.");
                break;

            case err.UNKNOWN_ERROR:
                alert("위치정보를 받아올때 알 수 없는 에러가 발생되었습니다.");
                break;

        }
        return;
    };

    let findTrInfo = function (stpPanTrId){
        let trInfo;

        $.each(stampTrList, function (index, data){
            if(stpPanTrId === data.stpPanTrId){
                trInfo = data;
                return;
            }
        });

        return trInfo;
    };

    let getLocationAttendParams = function (trInfo){
        let params = {};
        params.stpPanTrId = trInfo.stpPanTrId;
        params.stpTrPid = trInfo.stpTrPid;
        params.latitude = window.localStorage.getItem("latitude");
        params.longitude = window.localStorage.getItem("longitude");


        params.attendType = stampAuthInfo.attendType;
        let attendValue;
        if(stampAuthInfo.attendType === "MDN"){
            attendValue = stampAuthInfo.mdn;
        }
        else if(stampAuthInfo.attendType === "ATTEND"){
            attendValue = stampAuthInfo.attendCode;
        }
        params.attendValue = attendValue;

        return params;
    };

    let locationAttend = function (stpPanTrId) {
        let trInfo = findTrInfo(stpPanTrId);

        $.ajax({
            url: "/api/v1/stamp-event-front/tr/location-attend",
            data: JSON.stringify(is.webEventRequestParams(getLocationAttendParams(trInfo))),
            method: "POST",
            contentType: header.APPLICATION_JSON_UTF8
        }).done(function (res, textStatus, xhr) {

            if (xhr.status !== 200) {
                //에러 알림창
                is.showCommonPopup(1, "commonError");
                return;
            }

            let resultCode = Number(res.resultCode);
            if (!is.isEqual(resultCode, 200)) {
                showLocationMsgPopup("위치 인증 실패", trInfo.stpTrLocationMisMsgAttend);
                return;
            }

            let btnOkOpt = is.createCommonPopupBtnOpt("확인", panReload());
            showLocationMsgPopup("위치 인증 성공", trInfo.stpTrLocationMsgAttend, btnOkOpt);
        }).fail(function (err) {
            //에러 알림창
            is.showCommonPopup(1, "commonError");
        });
    };

    let showLocationMsgPopup = function (title, msg, btnOkOpt){
        is.showCustomCommonPopup(POPUP_TYPE_BTN_OK, title, msg, btnOkOpt);
    };

    let goEventPage = function (eventId) {
        location.href = "/web-event/main.html" + "?eventId=" + eventId;
    };

    let getWinningProcessParams = function (stpPanTrId){
        let params = {};
        let trInfo = findTrInfo(stpPanTrId);
        params.eventId = eventId;
        params.stpAttendAuthCondition = stampAuthInfo.attendType;
        params.attendCode = stampAuthInfo.attendCode;
        params.phoneNumber = stampAuthInfo.mdn;
        params.stpPanTrId = trInfo.stpPanTrId;
        params.stpEventLogTrId = trInfo.stpEventLogTrId;

        return params;
    };

    let winningProcess = function (stpPanTrId) {
        $.ajax({
            url: "/api/v1/stamp-event-front/winning-process",
            data: JSON.stringify(is.webEventRequestParams(getWinningProcessParams(stpPanTrId))),
            method: "POST",
            contentType: header.APPLICATION_JSON_UTF8
        }).done(function (res, textStatus, xhr) {
            isWinningProcess = false;

            if (xhr.status !== 200) {
                //에러 알림창
                is.showCommonPopup(1, "commonError");
                return;
            }

            let result = res.result;
            winningProcessData = result;

            $(".winningImageUrl").attr("src", result.winningInfo.winningImageUrl);
            $(".winningButtonArea").html(winningButtonTemplate(result.winningButtonInfo));

            $(".winningPopup").show();
            panReload();
        }).fail(function (err) {
            isWinningProcess = false;
            //에러 알림창
            is.showCommonPopup(1, "commonError");
        });
    };

    let getStampMainInfoParams = function (){
        let params = {};

        params.eventId = eventId;
        return params;
    };

    let goStampMainOrTrMain = function (){
        $.ajax({
            url: "/api/v1/stamp-event-front/pan/mainInfo",
            data: JSON.stringify(is.webEventRequestParams(getStampMainInfoParams())),
            method: "POST",
            contentType: header.APPLICATION_JSON_UTF8
        }).done(function (res, textStatus, xhr) {

            if (xhr.status !== 200) {
                //에러 알림창
                is.showCommonPopup(1, "commonError");
                return;
            }

            let resultCode = Number(res.resultCode);

            if (!is.isEqual(resultCode, 200)) {
                is.showCommonPopup(1, "commonError");
                return;
            }

            let result = res.result;

            if (result.stpMainSettingYn === "Y") {
                is.goStampMain(eventId);
            } else {
                goEventPage(result.stpTrEventId);
            }

        }).fail(function (err) {
            //에러 알림창
            is.showCommonPopup(1, "commonError");
        });
    };

    $(document).on("click", ".winningButton", function () {
        let $this = $(this);
        let buttonActionType = $this.data("buttonActionType");
        let linkUrl = $this.data("linkUrl");

        switch (buttonActionType) {
            case WINNING_BUTTON_ACTION_TYPE_DELIVERY:
                if (winningProcessData.winningButtonInfo[0].buttonActionType === WINNING_BUTTON_ACTION_TYPE_DELIVERY) {
                    const eventWinningData = {};
                    eventWinningData.eventId = eventId;
                    eventWinningData.arEventWinningId = winningProcessData.winningInfo.arEventWinningId;
                    eventWinningData.arEventWinningButtonId = winningProcessData.winningButtonInfo[0].arEventWinningButtonId;
                    // eventWinningData.eventLogWinningId = winningProcessData.eventLogWinningId;
                    eventWinningData.stpEventLogWinningId = winningProcessData.eventLogWinningId;   //경품정보 입력 수정 > 작성자 : 안지호
                    eventWinningData.stpGiveAwayId = winningProcessData.stpGiveAwayId;              //경품정보 입력 수정 > 작성자 : 안지호

                    // console.log("eventWinningData : " + JSON.stringify(eventWinningData));
                    sessionStorage.setItem("eventWinningData", JSON.stringify(eventWinningData));

                    $(this).prop("disabled", true);
                    $(this).addClass("disabled");
                    //OCB앱일때
                    if (isApp) {
                        $.jStorage.set("eventWinningData", JSON.stringify(eventWinningData));
                        const url = is.getDomain() + "/stamp/give-away.html";
                        ocbApp.goLinkPage(url);
                    } else {
                        let url = "/stamp/give-away.html";
                        parent.open(url, "_blank");
                    }
                }

                break;
            case WINNING_BUTTON_ACTION_TYPE_CLOSE:
                is.modalClose($this);
                break;
            case WINNING_BUTTON_ACTION_TYPE_URL:
                window.open(linkUrl, "_blank");
                break;
        }

        return false;
    });

    // 모달 팝업 닫기 이벤트
    $(document).on("click", ".btn_close_modal_reverse", function () {
        is.modalClose($(this));
    });

    $(document).on("click", ".back", function (){
        history.back();
    });

    $(document).on("click", ".htmlButton", function () {
        let $this = $(this);
        let htmlButtonType = $this.data("htmlButtonType");

        if (!is.isStampAuth(eventId) && htmlButtonType !== HTML_BUTTON_TYPE_NORMAL) {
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

    const _goWinningHistory = function () {
        is.goWinningHistory(eventId, diffServiceEndDateTodayCount);
    };

    //쿠폰 당첨내역 화면 이동 함수
    const _goCouponHistory = function () {
        is.goCouponHistory(eventId);
    };

    $(document).ready(function () {
        if (!is.isStampAuth(eventId)) {
            goStampMainOrTrMain();
            return;
        }

        //OCB 앱일때
        if (isApp) {
            //OCB인증 콜
            ocbApp.requestOcbAuth();
        } else {
            // $.showElement(".moweb_header");
            // $.showElement("#mainSection");
        }

        stampAuthInfo = is.getStampAuth(eventId);

        search(eventId);

        //최초진입시 brower local storage 삭제
        window.localStorage.removeItem("event_validation");

    });

}(jQuery, window, document));
