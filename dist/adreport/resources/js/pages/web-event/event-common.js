if (!window.is) { window.is = {}; }
( function( $, window, document, undefined ) {
    const POPUP_TYPE_BTN_OK = 1,
        POPUP_TYPE_BTN_CANCEL_OK = 2,
        POPUP_TYPE_BTN_CANCEL_MIDDLE_OK = 3;

    $.ajaxSetup({
        timeout: 30000
    });

    jQuery.fn.radioValue = function( data ) {
        var value;
        if ( data ) {
            this.each( function( i, el ) {
                var $el = $( el ),
                    value = $el.val();
                if ( value === data ) {
                    $el.prop( "checked", true );
                }
            } );
        } else {
            this.each( function( i, el ) {
                var $el = $( el );
                if ( $el.prop( "checked" ) ) {
                    value = $el.val();
                }
            } );
            return value;
        }
    };

    var _indexToOrderNo = function (index) {
        if (isNaN(index * 1)) {
            return index;
        }
        index = index + 1 + "";
        return index;
    };

    var _indexToOrderNoId = function (index) {
        if (isNaN(index * 1)) {
            return index;
        }

        index = index + 1;

        if(index < 10){
            index = "0" + index;
        }
        else{
            index = index + "";
        }

        return index;
    };

    var _webEventGetTraceNo = function (){
        var timezoneOffset = new Date().getTimezoneOffset() * 60000;
        var timezoneDate = new Date(Date.now() - timezoneOffset);

        var traceNo = (timezoneDate).toISOString().slice(0,19).replace(/[-T:]/g,"")+(Math.random()+"").slice(2,5);
        return traceNo;
    };

    var _webEventRequestParams = function(data) {
        data.traceNo = _webEventGetTraceNo();
        return data;
    };

    var _ment = function(mentType) {
        var data = {
            keySet : {
                unknownError : {title : "ERROR_TITLE", content : "ERROR_UNKNOWN"},
                requireUpdate : {title : "UPDATE_TITLE", content : "UPDATE_MSG"},
                notPossibleTimeEvent : {title : "EVENT_STATUS_NOTIFICATION_TITLE", content : "EVENT_TIME_NOT_AVAILABLE"},
                notPoossibleStatusEvent : {title : "EVENT_STATUS_NOTIFICATION_TITLE", content : "EVENT_STATUS_NOT_AVAILABLE"},
                serviceStatusEnd : {title : "SERVICE_STATUS_TITLE", content : "SERVICE_STATUS_END_MSG"},
                notMatchEventLocation : {title : "EVENT_ERROR", content : "LOCATION_EVENT_INFORMATION_ERROR"},
                errorEventLocation : {title : "FAIL_LOCATION_TITLE", content : "CURRENT_LOCATION_ATTEND_ERROR"},
                requireAccessLocation : {title : "EVENT_LOCATION_ERROR", content : "LOCATION_PERMISSTION_ERROR"},
                worngPassword : {title : "PASSWORD_ERROR", content : "PASSWORD_ERROR_MSG"},
                inputPassword : {title : "CHECK_PASSWORD", content : "PASSWORD_NULL_ERROR"},
                confirmMemberName : {title : "CHECK_NAME_TITLE", content : "CHECK_NAME_MSG"},
                confirmMemberBirth : {title : "CHECK_BIRTHDAY_TITLE", content : "CHECK_BIRTHDAY_NULL_MSG"},
                confirmMemberBirthLength : {title : "CHECK_BIRTHDAY_TITLE", content : "CHECK_BIRTHDAY_MSG"},
                confirmFourteen : {title : "AGE_CHECK_TITLE", content : "AGE_CHECK_MSG"},
                confirmPhoneNumber : {title : "MDN_CHECK_TITLE", content : "MDN_CHECK_NULL_MSG"},
                confirmWrongPhoneNumber : {title : "MDN_CHECK_TITLE", content : "MDN_CHECK_NULL_MSG"},
                confirmZipcode : {title : "POSTCODE_CHECK_TITLE", content : "POSTCODE_CHECK_MSG"},
                confirmAddress : {title : "ADDRESS_CHECK_TITLE_1", content : "ADDRESS_CHECK_MSG_1"},
                confirmAddressDetail : {title : "ADDRESS_CHECK_TITLE_2", content : "ADDRESS_CHECK_MSG_2"},
                confirmGiveAwayPassword : {title : "PASSWORD_RE_CHECK", content : "PASSWORD_INPUT_ERROR"},
                confirmAttendCode : {title : "ATTEND_CODE_CHECK_TITLE", content : "ATTEND_CODE_CHECK_MSG"},
                agreementPersonalInfo : {title : "PERSONAL_INFORMATION_AGREE_TITLE", content : "PERSONAL_INFORMATION_AGREE_MSG"},
                successGiveAwaySave : {title : "ENTER_DONE", content: "INFORMATION_INPUT"},
                closeGiveAwayPage : {title : "NOTIFICATION", content : "DELIVERY_ERROR_MSG"},
                commonError : {title : "ERROR_TITLE", content : "SYSTEM_CHECK_MSG"},
                noEventResult : {title : "ERROR_TITLE", content : "NO_EVENT_MSG"},
                noConnectPage : {title : "NOTIFICATION", content : "EVENT_STATUS_ERROR"},
                noConnectPageTime : {title : "NOTIFICATION", content : "EVENT_TIME_ERROR"},
                gifticonSendError : {title : "NOTIFICATION", content : "GIFTCON_SEND_ERROR"},
                giveAwayPageConnectionError : {title : "NOTIFICATION", content : "ACCESS_DENIED_WINNING_INPUT"},
                confirmNftWalletAddress: {title: "CHECK_NFT_WALLET_ADDRESS", content: "WALLET_ADDRESS_MSG"},
                duplicateNftWalletAddress: {title : "NOTIFICATION", content: "SAM_MDN_WALLET_ADDRESS"},
                copyToClickBoardNftWalletAddress: {title : "NOTIFICATION", content: "COPY_NFT_ADDRESS_MSG"},
                copyToClickBoardNftWalletAddressError: {title : "NOTIFICATION", content: "NO_COPY_NFT_ADDRESS_MSG"},
                confirmNftWalletAddressAtTransNft: {title: "NFT_WALLET_ADDRESS_REGISTER", content: "NOT_REGISTER_NFT_ADDRESS_MSG"},
                notNftWalletAddress : {title : "ERROR_TITLE", content : "NO_NFT_WALLET_ADDRESS"},
                notNftRepository : {title : "ERROR_TITLE", content : "NO_NFT_STORAGE_MSG"},
                notNftToken : {title : "ERROR_TITLE", content : "NO_NFT_TOKEN"},
                notUsedNftToken : {title : "ERROR_TITLE", content : "NOT_USED_NFT_TOKEN"},
                notTransferNftToken : {title : "ERROR_TITLE", content : "OWNERHSIP_TRANSFER_NOT_POSSIBLE"},
                errortransferNftProcess: {title : "ERROR_TITLE", content : "NFT_TRANSPER_ERROR"},
                putInForTransNft: {title : "NOTIFICATION", content : "NFT_TRANSPER_APPLY"},
                noNftWinningHistory: {title : "NOTIFICATION", content : "NO_NFT_WINNING_HISTORY"},
                expiredDateWinningSearch: {title : "ERROR_TITLE", content : "WINNING_INPUIRY_EXPIRED"},
                expiredDateEventAttend: {title : "ERROR_TITLE", content : "AR_ATTEND_PERIOD_EXPIRED"},
                expiredDateNftWalletSave: {title : "ERROR_TITLE", content : "WALLET_INFORMATION_ENTER_EXPIRED"},
                noCouponWinningHistory: {title : "NOTIFICATION", content : "NO_COUPON_WINNING_HISTORY"},
                noStampWinningHistory: {title : "NOTIFICATION", content : "NO_STAMP_WINNING_HISTORY"},
                confirmSmsAuthCode: {title : "NOTIFICATION", content : "ENTER_SMS_AUTH_CODE_MSG"},
                attendLimitPhoneNumber: {title : "NOTIFICATION", content : "ATTEND_ERROR_MDN_COUNT_1"},
                attendLimitAttendCode: {title : "NOTIFICATION", content : "ATTEND_CODE_COUNT_ERROR"},
                failAuthSms : {title : "NOTIFICATION", content : "SMS_AUTH_FAIL_TRY_AGAIN"},
                failAuthSms5 : {title : "NOTIFICATION", content : "SMS_AUTH_CODE_ERROR_5_RESEND"},
                failAuthSmsMinutLimit: {title : "NOTIFICATION", content : "SMS_AUTH_CODE_EXPIRED" },
                validatePhoneNumber : {title : "NOTIFICATION", content : "MDN_ONLY_NUMBER_ERROR"},
                limitSmsSendCount : {title : "NOTIFICATION", content : "SMS_AUTH_CODE_SEND_3_TIME"},
                errorAttendSurvey : {title : "ERROR_TITLE", content : "SURVEY_PARTICIPATION_ERROR_ADMIN"},
                surveyBackAlert : {title : "SURVEY_STOP_MSG", content : "SURVEY_STOP_ERROR_MSG"},
                surveyAttentTargetAlert : {title : "SURVEY_NOT_POSSIBLE_MSG", content : "SURVEY_DEADLINE_MSG"},
                surveyErrorAlert : {title : "NOTIFICATION", content : "SURVEY_PARTICIPATION_ERROR"},
                confirmReceiveGiveAway : {title : "NOTIFICATION", content : "EMPLOYEE_CONFIRM_MSG"},
                abnormalGiveAwayPageConnection : {title : "ERROR_TITLE", content : "ACCESS_DENIED_WINNING_SAVE"},
                notWinningResult : {title : "ERROR_TITLE", content : "WINNING_DATA_ERROR"},
                giveAwaySaveErrorByName : {title : "ERROR_TITLE", content : "GIVEAWAY_NAME_ERROR_MSG"},
                giveAwaySaveErrorByPhoneNumber : {title : "ERROR_TITLE", content : "GIVEAWAY_MDN_ERROR_MSG"},
                giveAwaySaveErrorByAddress : {title : "ERROR_TITLE", content : "GIVEAWAY_ADDRESS_ERROR_MSG"},
                giveAwaySaveErrorByAgeLimit : {title : "ERROR_TITLE", content : "GIVEAWAY_AGE_ERROR_MSG"},
                giveAwaySaveErrorByBirthDay : {title : "ERROR_TITLE", content : "GIVEAWAY_BIRTHDAY_ERROR_MSG_1"},
                giveAwaySaveErrorByBirthDayInSpecialChar : {title : "ERROR_TITLE", content : "GIVEAWAY_BIRTHDAY_ERROR_MSG_2"},
                giveAwaySaveError : {title : "ERROR_TITLE", content : "PRIZE_SAVE_ERROR"},
                giveAwaySaveErrorByButton : {title : "ERROR_TITLE", content : "PRIZE_BUTTON_INFORMATION_ERROR"},
                giveAwaySaveErrorByNftLimit : {title : "ERROR_TITLE", content : "RECIVE_NFT_COUNT_ERROR"},
                birthDayPatternError : {title : "ERROR_TITLE", content : "GIVEAWAY_BIRTHDAY_FORMAT_ERROR_MSG"},
                pageAbnormalConnectionError : {title : "ERROR_TITLE", content : "ABNORMAL_ACCESS"},
                attendCodeWrongError : {title : "ERROR_TITLE", content : "ATTEND_CODE_ERROR"},
                usedCoupon : {title : "NOTIFICATION", content : "USED_COUPON_ERROR"},
                notPossibleTimeEventSurvey : {title : "SURVEY_NOT_POSSIBLE_MSG", content : "EVENT_TIME_NOT_AVAILABLE"},
                ocbUserInfoError : {title : "USER_INFORMATION_ERROR", content : "OCB_USER_SEARCH_ERROR_1"},
                ocbPointSaveError : {title : "OCB_POINT_SAVE_ERROR", content : "OCB_NETWORK_DELAY"},
                exposureOcbError : {title : "INVALID_PATH", content : "OCB_APP_ATTEND_ERROR"},
                exposureWebError : {title : "INVALID_PATH", content : "OPEN_BROWSER_ATTEND_ERROR"},
                serviceAttendErrorFourteen : {title : "NOTIFICATION", content : "AGE_CHECK_MSG_2"},
                couponIdCopy : {title : "NOTIFICATION", content : "COUPON_NUMBER_COPY"},
                ocbAppGeoLocationError : {title : "ERROR_TITLE", content : "OCB_LOCATION_ERROR"},
                confirmEtcInfo : {title : "NOTIFICATION", content : "REQUIRED_ENTRIES_MISSING"},
                ocbUserInfoSearchError : {title : "USER_INFORMATION_ERROR", content : "OCB_USER_SEARCH_ERROR_2"},
                stampPageConnectError : {title : "ABNORMAL_ACCESS_GUIDE_TITLE", content : "ABNORMAL_ACCESS_GUIDE_MSG"},
                stampEventAlreadyComplete : {title : "ALL_MISSION_COMPLETED_TITLE", content : "ALL_MISSION_COMPLETED_MSG"},
                couponUseConfirm : {title : "WAIT", content : "COUPON_USE_BUTTON_CLICK_ALERT"},
                confirmStampReceiveGiveAway : {title : "STAFF_CONFIRM_REQUIRED_TITLE", content : "STAFF_CONFIRM_REQUIRED_MSG"},
                successStampGiveAwaySave : {title : "ENTER_DONE", content: "FINISHED_ENTER_WINNING_INFORMATION"},
                stampGiveAwayIsNull : {title : "ERROR_TITLE", content: "NO_WINNING_HISTORY_2"},
                stampPanGeoLocationAgree : {title : "LOCATION_ACCEPT_TITLE", content: "LOCATION_ACCEPT_MSG"},
                stampMdnAttendCountError : {title : "NOTIFICATION", content: "ATTEND_ERROR_MDN_COUNT_1"},
                pCityAgeError : {title : "P_CITY_AGE_ERROR_TITLE", content: "P_CITY_AGE_ERROR_MSG"},
                notAccessArPageAtAos : {title : "ERROR_TITLE", content: "WEB_BROWSER_ERROR_AOS"},
                notAccessArPageAtIos : {title : "ERROR_TITLE", content: "WEB_BROWSER_ERROR_IOS"},

            }
        };
        
        var title;
        var content;
        if (mentType !== undefined) {
            $.each(data.keySet, function(key, value) {
                if (key === mentType) {
                    title = is.getString(value.title);
                    content = is.getString(value.content);
                    return;
                }
            });
        }

        var resultData = {
            title : title,
            content : content
        };
        /*  // DTWS-399
        let logType;

        switch (mentType){
            case "requireUpdate":   // 업데이트 필요 팝업
                logType = "0";
                break;
            case "requireAccessLocation":   // 위치 허용 필요
                logType = "2";
                break;
            case "confirmFourteen":     // 14세 미만 이용 불가
                logType = "3";
                break;
        }

        if (logType) {
            // _putPvLog(_getPvLogParams("0", "/main/popup", undefined, undefined, logType)); // DTWS-399
        }
         */

        return JSON.stringify(resultData);
    };

    let _getEventStatusDefine = function(eventStaus) {
        let eventStatusData = {
            paying : { name : "구매중", code : "00" },
            accessPrepare : {name : "승인대기", code : "01" },
            reject : { name : "반려", code : "02" },
            serviceSchedule : { name : "서비스예정" , code : "03"},
            service : { name : "서비스진행중", code : "04"} ,
            servicePause : { name : "서비스일시중지", code : "05"},
            serviceEnd : { name : "서비스종료", code : "06"},
            contractEnd : { name : "계약종료", code : "07"}

        };
        let statusCode;
        if (eventStaus !== undefined) {
            $.each(eventStatusData, function(key, value) {
                if (key === eventStaus) {
                    statusCode = value.code;
                    
                }
            });
        }
        var resultData = { statusCode : statusCode }
        //return JSON.stringify(resultData);
        return resultData;
    };

    jQuery.innerHtmlById = function(tagId, val) {
        if (tagId != "") {
            $("#" + tagId).html(val);
        }
    };

    jQuery.innerText = function(tag, text) {
        if (tag && text) {
            $(tag).text(text);
        }
    };
    
    /**
     * html value 값 넣기
     * @param {} tagId 
     * @param {*} val 
     */
    jQuery.innerValueById = function(tagId, val) {
        if (tagId != "") {
            $("#" + tagId).val(val);
        }
    };

    /**
     * html id 의 value 값 가져오기
     * @param {html id} tagId 
     * @returns 
     */
    jQuery.getValueById = function(tagId) {
        if (tagId != "") {
            return $("#" + tagId).val();
        }
        return null;
    };

    /**
     * 공통 팝업창 띄우기 = 서베이고
     */
    let _createCommonPopupBtnOpt = function (btnText, btnCallback) {
        let btnOpt = {};
        // btnText = 버튼 텍스트 / btnCallback = 버튼 클릭시 응답받을 콜백. 한번만 동작함.
        // btnText 가 없는 경우 해당 자리에 undefined 이나 null 을 입력.
        btnOpt.btnText = btnText;
        btnOpt.btnCallback = btnCallback;

        return btnOpt;
    };

    let _showCommonPopup = function (popupType, mentType, btnOkOpt, btnCancelOpt, btnMiddleOpt) {
        // commonPopup = 팝업 껍데기
        // commonPopupTitle = 팝업 타이틀
        // commonPopupContent = 팝업 내용
        // commonPopupOk = OK 버튼
        // commonPopupCancel = Cancel 버튼
        // commonPopupMiddle = 중간 가운데 버튼

        // popupType -> POPUP_TYPE_BTN_OK = 1 (Ok 버튼 1개), POPUP_TYPE_BTN_CANCEL_OK = 2 (Cancel, OK 버튼 2개), POPUP_TYPE_BTN_CANCEL_MIDDLE_OK = 3 (Cancel, Middle, Ok 버튼 3개);
        // mentType = is.ment 에 선언되어있는 타입을 입력.
        // btnOpt = is.createCommonPopupBtnOpt 으로 opt 생성하면 됩니다.
        // btnOpt 가 필요 없는 경우, 입력하지 않거나 해당 자리에 undefined 나 null 을 입력.

        let ment = _ment(mentType);
        let resultJsonObj = JSON.parse(ment);
        let title = resultJsonObj.title;
        let content = resultJsonObj.content;

        $(".commonPopup").find(".commonPopupTitle").text(title);
        $(".commonPopup").find(".commonPopupContent").html(content);

        if (btnOkOpt && btnOkOpt.btnText) {
            $(".commonPopupOk").text(btnOkOpt.btnText);
        }

        $(document).one("click", ".commonPopupOk", function () {
            if (btnOkOpt && btnOkOpt.btnCallback) {
                btnOkOpt.btnCallback();
            }

            _hideCommonPopup();
        });

        if (popupType === POPUP_TYPE_BTN_CANCEL_OK || popupType === POPUP_TYPE_BTN_CANCEL_MIDDLE_OK) {
            $(".commonPopupCancel").show();

            if (btnCancelOpt && btnCancelOpt.btnText) {
                $(".commonPopupCancel").text(btnCancelOpt.btnText);
            }

            $(document).one("click", ".commonPopupCancel", function () {
                if (btnCancelOpt && btnCancelOpt.btnCallback) {
                    btnCancelOpt.btnCallback();
                }

                _hideCommonPopup();
            });
        } else {
            $(".commonPopupCancel").hide();
        }

        if (popupType === POPUP_TYPE_BTN_CANCEL_MIDDLE_OK) {
            $(".commonPopupMiddle").show();

            if (btnMiddleOpt && btnMiddleOpt.btnText) {
                $(".commonPopupMiddle").text(btnMiddleOpt.btnText);
            }

            $(document).one("click", ".commonPopupMiddle", function () {
                if (btnMiddleOpt && btnMiddleOpt.btnCallback) {
                    btnMiddleOpt.btnCallback();
                }

                _hideCommonPopup();
            });
        }
        else{
            $(".commonPopupMiddle").hide();
        }

        if ($(".commonPopup").hasClass("commonPopupSurvey")) {
            $("body").addClass("scr_lock");
        }

        $(".commonPopup").show();
    };

    let _showCustomCommonPopup = function (popupType, title, content, btnOkOpt, btnCancelOpt, btnMiddleOpt) {
        // commonPopup = 팝업 껍데기
        // commonPopupTitle = 팝업 타이틀
        // commonPopupContent = 팝업 내용
        // commonPopupOk = OK 버튼
        // commonPopupCancel = Cancel 버튼
        // commonPopupMiddle = 중간 가운데 버튼

        // popupType -> POPUP_TYPE_BTN_OK = 1 (Ok 버튼 1개), POPUP_TYPE_BTN_CANCEL_OK = 2 (Cancel, OK 버튼 2개), POPUP_TYPE_BTN_CANCEL_MIDDLE_OK = 3 (Cancel, Middle, Ok 버튼 3개);
        // mentType = is.ment 에 선언되어있는 타입을 입력.
        // btnOpt = is.createCommonPopupBtnOpt 으로 opt 생성하면 됩니다.
        // btnOpt 가 필요 없는 경우, 입력하지 않거나 해당 자리에 undefined 나 null 을 입력.

        // let ment = _ment(mentType);
        // let resultJsonObj = JSON.parse(ment);
        // let title = resultJsonObj.title;
        // let content = resultJsonObj.content;

        $(".commonPopup").find(".commonPopupTitle").text(title);
        $(".commonPopup").find(".commonPopupContent").html(content);

        if (btnOkOpt && btnOkOpt.btnText) {
            $(".commonPopupOk").text(btnOkOpt.btnText);
        }

        $(document).one("click", ".commonPopupOk", function () {
            if (btnOkOpt && btnOkOpt.btnCallback) {
                btnOkOpt.btnCallback();
            }

            _hideCommonPopup();
        });

        if (popupType === POPUP_TYPE_BTN_CANCEL_OK || popupType === POPUP_TYPE_BTN_CANCEL_MIDDLE_OK) {
            $(".commonPopupCancel").show();

            if (btnCancelOpt && btnCancelOpt.btnText) {
                $(".commonPopupCancel").text(btnCancelOpt.btnText);
            }

            $(document).one("click", ".commonPopupCancel", function () {
                if (btnCancelOpt && btnCancelOpt.btnCallback) {
                    btnCancelOpt.btnCallback();
                }

                _hideCommonPopup();
            });
        } else {
            $(".commonPopupCancel").hide();
        }

        if (popupType === POPUP_TYPE_BTN_CANCEL_MIDDLE_OK) {
            $(".commonPopupMiddle").show();

            if (btnMiddleOpt && btnMiddleOpt.btnText) {
                $(".commonPopupMiddle").text(btnMiddleOpt.btnText);
            }

            $(document).one("click", ".commonPopupMiddle", function () {
                if (btnMiddleOpt && btnMiddleOpt.btnCallback) {
                    btnMiddleOpt.btnCallback();
                }

                _hideCommonPopup();
            });
        }
        else{
            $(".commonPopupMiddle").hide();
        }

        if ($(".commonPopup").hasClass("commonPopupSurvey")) {
            $("body").addClass("scr_lock");
        }

        $(".commonPopup").show();
    };

    let _hideCommonPopup = function () {

        $(document).off("click", ".commonPopupOk");
        $(document).off("click", ".commonPopupCancle");
        $(document).off("click", ".commonPopupMiddle");

        if ($(".commonPopup").hasClass("commonPopupSurvey")) {
            $("body").removeClass("scr_lock");
        }

        $(".commonPopup").hide();
    };

    /**
     * 공통에러 팝업창 뛰우기
     * @param {팝업 div id} popupDivId 
     * @param {에러 제목 영역 id} titleId 
     * @param {에러 내용 영역 id} contentsId 
     */
    jQuery.commonError = function(popupDivId, titleId, contentsId) {
        $("#" + popupDivId).show();

        var ment = _ment("commonError");
        var resultJsonObj = JSON.parse(ment);
        var title = resultJsonObj.title;
        var content = resultJsonObj.content;
        
        $("#" + titleId).html(title);
        $("#" + contentsId).html(content);       
    };

    jQuery.alertPopup = function(mentType) {
        $("#alertPopup").show();

        if (mentType !== undefined) {
            var ment = _ment(mentType);
            var resultJsonObj = JSON.parse(ment);
            var title = resultJsonObj.title;
            var content = resultJsonObj.content;


            //참여가능 시간이 아닐때 멘트
            if (mentType === "notPossibleTimeEvent") {
                if ($("#attendHourMisMessage").val() != "") {
                    content = $("#attendHourMisMessage").val();
                }
            }
            //위치 미매칭 멘트
            if (mentType === "errorEventLocation"){
                let locationMessageNotAttend = $("#locationMessageNotAttend").val();
                console.log(">>locationMessageNotAttend :: " + locationMessageNotAttend);
                if (locationMessageNotAttend != "") {
                    content = $("#locationMessageNotAttend").val();
                }
                //content += geoLocationAlertMent;
            }
            //위치 매칭 멘트
            if (mentType === "successAccessLocation") {
                title = is.getString("LOCATION_PARTICIPATION_SUCCESS");
                let locationMessageAttend = $("#locationMessageAttend").val();
                if (locationMessageAttend != "") {
                    content = locationMessageAttend;
                }
                //content += geoLocationAlertMent;
            }
            
            $("#alertPopupTitle").html(title);
            //$("#alertPopupContents").html(content + geoLocationAlertMent);       
            $("#alertPopupContents").html(content);       

        }
    };

    jQuery.noEventResultAlertPopup = function(mentType) {
        $("#noEventResultAlertPopup").show();

        if (mentType !== undefined) {
            var ment = is.ment(mentType);
            var resultJsonObj = JSON.parse(ment);
            var title = resultJsonObj.title;
            var content = resultJsonObj.content;

            $("#noEventResultAlertPopupTitle").html(title);
            $("#noEventResultAlertPopupContents").html(content);       

        }
    };

    jQuery.showElement = function(element) {
        if (element) {
            $(element).show();
        }
    };

    jQuery.hideElement = function(element, type) {
        if (element) {
            $(element).hide();
        }
    };

    jQuery.removeElement = function(element, type) {
        if (element) {
            $(element).remove();
        }
    };

    $(document).on('click', '#noEventResultAlertPopupBtn', function() {
        history.back(-1);
    });

    //에러팝업 닫기 버튼
    $(document).on("click", "#errorModalConfirm", function() {
        $("#errorAlertPopup").hide();
    });

    const _historyBack = function () {
        const isApp = $.jStorage.get("isApp");
        if (isApp) {
            ocbApp.requestCloseWindow();
        } else {
            history.back(-1);
        }
    }

    const _windowClose = function() {
        const isApp = $.jStorage.get("isApp");
        if (isApp) {
            ocbApp.requestCloseWindow();
        } else {
            window.close();
        }
    }

    const _reload = function() {
        location.reload();
    }

    $(document).on("click", "#alertPopup2 .confirm", function() {
        $.hideElement("#alertPopup2");
    })

    // const _closeAlertPopup = function() {
    //     $(".commonPopup").hide();
    // }

    //임시비밀번호 발송 API
    // $.sendSmsTemporaryPassword = function(eventId, phoneNumber) {
    //     if (!phoneNumber) {
    //         $.alertPopup("confirmPhoneNumber");
    //         return;
    //     }

    //     if (phoneNumber) {

    //          //수령하기 api
    //         let param = {
    //             eventId: eventId,
    //             receiverPhoneNumber : phoneNumber
    //         };

    //         $.ajax({
    //             url: "/api/v1/web-event-front/sms/send-temporary-password",
    //             data: JSON.stringify(param),
    //             method: "POST",
    //             contentType: "application/json;charset=UTF-8"
    
    //         }).done(function(res) {
                
    //             if (res.resultCode === 200) {
    //                 var result = res.result;
    //                 if (result) {
    //                     let ment = '등록하신 ' + result.receiverPhoneNumber + '으로 당첨조회 임시비밀번호를 발송했습니다.'

    //                     $('#smsSendSuccessPopup .layer_popup p').html(ment);
    //                     $('#smsSendConfirmPopup').hide();
    //                     $('#smsSendSuccessPopup').show();
    //                 }
    //             } 
    
    //             if (res.resultCode !== 200) {
    //                 $.commonError("alertPopup", "alertPopupTitle", "alertPopupContents");
    //                 return;
    //             }
    //         }).fail(function (err) {
    //             console.log(err.resultMessage);
    //             $.commonError("alertPopup", "alertPopupTitle", "alertPopupContents");
    //         });
    //     }
    // };

    // jQuery.checkPasswordEvent = function(eventId) {
    //     const url = '/api/v1/web-event-front/check/password-event/' + eventId;

    //     $.get({
    //         url : url, 
    //         contentType : 'application/json; charset=utf-8'
    //     })
    //     .done(function(res, text, xhr) {
    //         if (xhr.status === 200) {
    //             if (res.resultCode === 200) {
    //                 let result = res.result;
    //                 console.log(result);
    //                 if (result) {
    //                     if (result.isPassword) {
    //                         $.showElement('#passwordLi');
    //                         alert(true);
    //                         return true;
    //                     } else {
    //                         return false;
    //                     }
    //                 }
    //             }
    //         }
    //         //통신에러일떄
    //         if (xhr.status > 204) {
    //             console.log("xhr.status >>> " + textStatus);
    //             $.commonError("errorAlertPopup", "errorAlertPopupTitle", "errorAlertPopupContent");
    //             return;
    //         }
    //     })
    //     .fail(function() {
    //         $.commonError("alertPopup", "alertPopupTitle", "alertPopupContents");
    //     })
    // }

    jQuery.initDatePicker = function (element) {
        //input을 datepicker로 선언
        $(element).datepicker({
            dateFormat: 'yymmdd' //달력 날짜 형태
            ,showOtherMonths: true //빈 공간에 현재월의 앞뒤월의 날짜를 표시
            ,showMonthAfterYear:true // 월- 년 순서가아닌 년도 - 월 순서
            ,changeYear: true //option값 년 선택 가능
            ,changeMonth: true //option값  월 선택 가능                
            //,showOn: "both" //button:버튼을 표시하고,버튼을 눌러야만 달력 표시 ^ both:버튼을 표시하고,버튼을 누르거나 input을 클릭하면 달력 표시  
            //,buttonImage: "http://jqueryui.com/resources/demos/datepicker/images/calendar.gif" //버튼 이미지 경로
            //,buttonImageOnly: true //버튼 이미지만 깔끔하게 보이게함
            //,buttonText: "선택" //버튼 호버 텍스트              
            ,yearSuffix: "년" //달력의 년도 부분 뒤 텍스트
            ,monthNamesShort: ['1월','2월','3월','4월','5월','6월','7월','8월','9월','10월','11월','12월'] //달력의 월 부분 텍스트
            ,monthNames: ['1월','2월','3월','4월','5월','6월','7월','8월','9월','10월','11월','12월'] //달력의 월 부분 Tooltip
            ,dayNamesMin: ['일','월','화','수','목','금','토'] //달력의 요일 텍스트
            ,dayNames: ['일요일','월요일','화요일','수요일','목요일','금요일','토요일'] //달력의 요일 Tooltip
            ,minDate: "-5Y" //최소 선택일자(-1D:하루전, -1M:한달전, -1Y:일년전)
            ,maxDate: "+5y" //최대 선택일자(+1D:하루후, -1M:한달후, -1Y:일년후)  
        });                    

        //초기값을 오늘 날짜로 설정해줘야 합니다.
        $(element).datepicker('setDate', 'today'); //(-1D:하루전, -1M:한달전, -1Y:일년전), (+1D:하루후, -1M:한달후, -1Y:일년후) 
    }

    // $("li > .title").click(function(){
    //     if(!$(this).parent().hasClass('disable')){ // 비활성 li가 아닌경우 (인증번호 빌활성 케이스)
    //         $(this).parent().removeClass('error');
    //         $(this).parent().addClass('on'); // li에 on
    //         $(this).next().children(".contents_input")[0].focus();
    //         $(this).addClass('moved'); // title animation
    //     }
    // });

    // $(".contents_input").blur(function(){
    //     $(this).parent().parent().removeClass('on'); //li on 제거

    //     if($(this).val()){
    //         $(this).css('display', 'block');
    //         $(this).parent().children(".title").addClass("moved_fix"); // 애니메이션 없이 위로 고정된 title
    //     } else{
    //         $(this).parent().parent().children(".title").removeClass("moved");
    //         $(this).parent().parent().children(".title").removeClass("moved_fix");
    //     }
    // });

    let _putPvLog = function (params, always){
        if(!params){
            console.log("put log 실패");
            return;
        }

        if(!params.eventId){
            return;
        }

        $.ajax({
            url: "/api/v1/web-event-front/pv-log/save",
            data: JSON.stringify(params),
            method: "POST",
            contentType: "application/json;charset=UTF-8"

        }).done(function(res) {

            if (res.resultCode === 200) {
                console.log("put log : " + JSON.stringify(params));
            }
        }).fail(function (err) {
            console.log(err.resultMessage);
        }).always(always);
    };

    let _putPvLogPageView = function (num, pageId){
        _putPvLog(is.getPvLogParams(num, pageId));
    };

    let _getPvLogParams = function (num, pageId, order, code, type){
        const isApp = $.jStorage.get("isApp");

        const BR_CODE_OCB = "1",
            BR_CODE_SYRUP = "2",
            BR_CODE_WEB = "3",
            BR_CODE_QR = "4";

        const BROWSER_TYPE_ETC = "-1",
            BROWSER_TYPE_CHROME = "0",
            BROWSER_TYPE_SAFARI = "1",
            BROWSER_TYPE_SAMSUNG = "2",
            BROWSER_TYPE_NAVER = "3";

        const params = {};
        const qs = is.parseQuery();

        if (qs.eventId) {
            params.eventId = qs.eventId;
        } else {
            if (qs.paramData) {
                const paramData = JSON.parse(qs.paramData);
                params.eventId = paramData.eventId;
            } else {
                let href = location.href;
                if (href.indexOf("give-away.html") >= 0) {
                    let parseEventWinningData;
                    if (isApp) {
                        parseEventWinningData = JSON.parse($.jStorage.get("eventWinningData"));
                    } else {
                        parseEventWinningData = JSON.parse(sessionStorage.getItem("skWebArJson"));
                    }
                     
                    if (parseEventWinningData && parseEventWinningData.eventId) {
                        params.eventId = parseEventWinningData.eventId;
                    } else {
                        return;
                    }
                } else if (href.indexOf("nft-repository.html") >= 0 || href.indexOf("nft-detail.html") > 0) {
                    let eventSessionData = "";
                    
                    if (isApp) {
                        let qs = is.parseQuery();
                        eventSessionData = JSON.parse(qs.paramData);
                    } else {
                        eventSessionData = JSON.parse(sessionStorage.getItem('eventSessionData'));
                    }
                    
                    if (eventSessionData && eventSessionData.eventId) {
                        params.eventId = eventSessionData.eventId;
                    } else {
                        return;
                    }
                }
                else {
                    return;
                }
            }
        }


        let pvLogType = "";

        let tempPageId = pageId.split("/");
        $.each(tempPageId, function (idex, item) {
            if(item) {
                if (pvLogType) {
                    pvLogType = pvLogType + "_";
                }
                pvLogType = pvLogType + item.toUpperCase();
            }
        });

        pvLogType = pvLogType + "_" + num;

        params.pvLogType = pvLogType;
        params.order = order;
        params.code = code;
        params.type = type;

        if(num === "0" && pageId === "/main"){

            if(qs.trCd){        // 진입 채널 기준 (trCd : QR)
                params.br = BR_CODE_QR;
            }
            else {
                params.br = BR_CODE_WEB;
            }

            console.log(navigator.sayswho); // outputs: `Chrome 62`

            let browserInfo = navigator.sayswho.split(' ');
            let browserType;
            if (browserInfo && browserInfo.length > 0) {
                browserType = browserInfo[0].toLowerCase();
            }

            if(browserInfo && browserInfo.length > 1){
                params.browserVersion = browserInfo[1];
            }

            // -1 = 기타, 0 = chrome, 1 = safari, 2 = samsung_internet, 3 = naver_br
            switch (browserType){
                case "chrome" :
                    params.type = BROWSER_TYPE_CHROME;
                    break;
                case "safari" :
                    params.type = BROWSER_TYPE_SAFARI;
                    break;
                case "samsumgbrowser" :
                    params.type = BROWSER_TYPE_SAMSUNG;
                    break;
                case "whale" :
                    params.type = BROWSER_TYPE_NAVER;
                    break;
                default :
                    params.type = BROWSER_TYPE_ETC;
                    break;
            }
        }

        return params;
    }

    navigator.sayswho = (function () {
        var ua = navigator.userAgent;
        var tem;
        // var M= ua.match(/(opera|chrome|safari|firefox|msie|trident(?=\/))\/?\s*(\d+)/i) || [];
        var M = ua.match(/(opera|chrome|safari|firefox|msie|trident(?=\/))\/?(\S*)/i) || [];
        if (/trident/i.test(M[1])) {
            tem = /\brv[ :]+(\d+)/g.exec(ua) || [];
            return 'IE ' + (tem[1] || '');
        }
        if (M[1] === 'Chrome') {
            // tem= ua.match(/\b(OPR|Edge)\/(\d+)/);
            tem = ua.match(/\b(OPR|Edge|Edg|Whale|SamsumgBrowser)\/(\S*)/);
            if (tem != null) return tem.slice(1).join(' ').replace('OPR', 'Opera');
        }
        M = M[2] ? [M[1], M[2]] : [navigator.appName, navigator.appVersion, '-?'];

        if (M[0] != 'Safari') {
            // if((tem= ua.match(/version\/(\S*)/i))!= null) M.splice(1, 1, tem[1]);
            if ((tem = ua.match(/version\/(\d+)/i)) != null) M.splice(1, 1, tem[1]);
        }

        return M.join(' ');
    })();

    $(document).on("click", ".putPvLogBtn", function () {
        const $this = $(this);
        const params = _getPvLogParams($this.data("logNum"), $this.data("logPageId"), $this.data("logOrder"), $this.data("logCode"), $this.data("logType"));

        _putPvLog(params);
    });

    //SMS인증 팝업 닫기 버튼
    $(document).on("click", "#smsAuthPopupSection .pop_closed", function () {
        const $this = $(this);
        if (confirm(is.getString("STOP_SMS_AUTH_MSG"))) {
            $this.parent().parent().parent().parent().hide();
        }
    });

    //SMS인증 > 전화번호 입력 할때 이벤트 
    $("#smsAuthPopupSection #mdn").on("propertychange change paste input", function(e) {
        const $this = $(this);
        const popupType = $("#smsAuthPopupSection").data("popupType");
        //console.log($this.val().length);
        if ($this.val().length == 11) {
            $("#smsAuthPopupSection .btn_cert").addClass("active");
            if (popupType === _eventType.STAMP) {
                $("#sendSmsBtn").addClass("-spot");
            }
        } else {
            $("#smsAuthPopupSection .btn_cert").removeClass("active");
            if (popupType === _eventType.STAMP) {
                $("#sendSmsBtn").removeClass("-spot");
            }
        }
    });

    $("#mdn #tel").on("focusin", function(){
        const popupType = $("#smsAuthPopupSection").data("popupType");
        if (popupType === _eventType.STAMP) {
            $(this).closest(".c_input_underline").addClass("-spot");
        }
    });

    $("#mdn #tel").on("focusout", function(){
        const popupType = $("#smsAuthPopupSection").data("popupType");
        if (popupType === _eventType.STAMP) {
            $(this).closest(".c_input_underline").removeClass("-spot");
        }
    });

    //SMS인증 > 전화번호 인증 번호 입력 할때 이벤트 
    $("#smsAuthPopupSection #checkPhoneNumber").on("propertychange change paste input", function(e) {
        const $this = $(this);
        //console.log($this.val().length);
        if ($this.val().length == 6) {
            $("#confirmSmsCodeBtn").attr("disabled", false);
        } else {
            $("#confirmSmsCodeBtn").attr("disabled", true);
        }
    });
    
    

    //SMS 인증 시간 보여주기 ( ex : $.viewSmsAuthTimer($("#smsLimitMinute"), 180) )
    let timer = null;
    let isRunning = false;
    let _viewSmsAuthTimer = function(display, leftSec) {
        // 남은 시간
        // 이미 타이머가 작동중이면 중지
        if (isRunning){
            clearInterval(timer);
            display.html("");
            _startTimer(leftSec, display);
        } else {
            _startTimer(leftSec, display);
        }
    };

    let _startTimer = function (count, display) {
        var minutes, seconds;
        const popupType = $("#smsAuthPopupSection").data("popupType");
        timer = setInterval(function () {
            minutes = parseInt(count / 60, 10);
            seconds = parseInt(count % 60, 10);

            minutes = minutes < 10 ? "0" + minutes : minutes;
            seconds = seconds < 10 ? "0" + seconds : seconds;

            display.html(minutes + ":" + seconds);

            // 타이머 끝
            if (--count < 0) {
                clearInterval(timer);
                console.log("시간초과");

                // $.innerHtmlById("smsAuthMent", "인증시간이 만료하였습니다.");
                // $('.btn_chk').attr("disabled","disabled");
                $("#smsAuthErroCountMent").removeClass("active");
                $("#smsAuthPopupSection .tip_txt_box").addClass("active");
                $("#smsAuthPopupSection .tip_txt_box p").html(is.getString("SMS_AUTH_INPUT_TIMEOUT"));
                if(popupType === _eventType.STAMP) {
                    $("#sendSmsBtn").removeClass("active");
                    $("#smsErrorMsg").find("em").html(is.getString("SMS_AUTH_INPUT_TIMEOUT"));
                    $("#smsErrorMsg").show();
                }
                isRunning = false;
            }
        }, 1000);
        isRunning = true;
    };

    /**
     * SMS 인증 팝업 기능
     * @param {*} eventId : 특정 이벤트 아이디
     * @param {*} phoneNumber : 받는 사람의 핸드폰 번호
     * @param {*} authMenuType : is.smsMenuType
     * @returns authCode : SMS 인증이 성공하면 서버에서 유니크한 코드 값을 reponse
     */
    let _sendSmsAuth = function (eventId, phoneNumber, authMenuType) {
        let authCode = "";
        const popupType = $("#smsAuthPopupSection").data("popupType");

        if (phoneNumber) {
            if (isNaN(phoneNumber) || !_isPhoneNumber(phoneNumber)) {
                //_showCommonPopup(1, "validatePhoneNumber");
                alert(is.getString("MDN_ONLY_NUMBER_ERROR"));
                return;
            }
        } else {
            alert(is.getString("MDN_CHECK_NULL_MSG"));
            return;
        }
        
        //sms인증 팝업 시 초기화
        authCnt = 0;
        $.innerValueById("checkPhoneNumber", "");
        $("#smsAuthErroCountMent").removeClass("active").text("");
        if (popupType === _eventType.STAMP) {
            $("#smsAuthErrorCountMent").closest("#smsAuthPopupSection").find("#smsAuthRow").removeClass("invalid");
        }


        if (eventId && phoneNumber && authMenuType) {
            const param = {
                eventId: eventId,
                authMenuType: authMenuType,
                phoneNumber: phoneNumber
            };

            if (popupType === _eventType.STAMP) {
                $("#smsErrorMsg").find("em").html("");
                $("#smsErrorMsg").hide();
            }

            $.ajax({
                url: "/api/v1/web-event-front/sms-auth/send",
                data: JSON.stringify(param),
                method: "POST",
                async: false,
                contentType: "application/json;charset=UTF-8"

            }).done(function(res, textStatus, xhr) {
                //통신 성공일때
                if (xhr.status === 200) {
                    //결과 코드 값이 정상일때
                    if (res.resultCode === 200) {
                        $("#sendSmsBtn").html(is.getString("REQUEST_AGAIN")).removeClass("active");
                        $("#smsAuthPopupSection #smsAuthRow").removeClass("inactive");

                        if(popupType === _eventType.STAMP) {
                            $("#smsAuthRow").show();
                        }

                        //타이머 보여주기
                        is.viewSmsAuthTimer($("#smsLimitMinute"), 180);
                        
                        const result = res.result;
                        authCode = result.smsAuthCode;
                    }
                    //결과 코드 값이 정상이 아닐때
                    if (res.resultCode !== 200) {
                        //SMS 인증 발송 개수 초과 (3회)
                        if (res.resultCode === 858) {
                            $("#smsAuthErroCountMent").removeClass("active");
                            $("#smsAuthPopupSection .tip_txt_box").addClass("active");
                            $("#smsAuthPopupSection .tip_txt_box p").html(is.getString("SMS_AUTH_REQUEST_ERROR"));
                            if(popupType === _eventType.STAMP) {
                                $("#sendSmsBtn").removeClass("active");
                                $("#smsErrorMsg").find("em").html(is.getString("SMS_AUTH_REQUEST_ERROR"));
                                $("#smsErrorMsg").show();
                            }
                            $.innerHtmlById("confirmSmsCodeBtn", is.getString("CONFIRM"));
                            $("#confirmSmsCodeBtn").attr("disabled", false);
                            return;
                        }
                    }
                }
            }).fail(function (err) {
                console.log(err.resultMessage);
                $.hideElement("#smsAuthPopupSection");
                _showCommonPopup(1, "commonError");
            });
        }
        return authCode;
    }

    //SMS 발송 코드 인증하기
    let authCnt = 0;
    let _authSmsCode = function (smsAuthCode, smsCode) {
        let isAuth = false;
        const popupType = $("#smsAuthPopupSection").data("popupType");

        if (smsAuthCode && smsCode) {

            let param = {
                smsAuthCode: smsAuthCode,
                authCode: smsCode
            };

            $.ajax({
                url: "/api/v1/web-event-front/sms-code/auth",
                data: JSON.stringify(param),
                method: "POST",
                async: false,
                contentType: "application/json;charset=UTF-8"

            }).done(function(res, textStatus, xhr) {
                //통신이 정상일때
                if (xhr.status === 200) {
                    //결과값이 정상일때
                    if (res.resultCode === 200) {
                        //let result = res.result;
                        clearInterval(timer);
                        //isRunning = false;
                        $.jStorage.set("authPhoneNumber", is.getValueById("mdn"));

                        const stampTrInfo = $.jStorage.get("stampTrInfo");
                        if (stampTrInfo) {
                            const stampEventId = stampTrInfo.stampEventId;
                            is.saveStampAuth(stampEventId, "MDN", is.getValueById("mdn"));
                        }
                        //true 값 return
                        isAuth = true;
                    }
                    //결과값이 정상이 아닐때
                    if (res.resultCode !== 200) {
                        //인증번호가 틀렸을때 3회제한
                        if (res.resultCode === 850) {
                            if (authCnt <= 5) {
                                if (authCnt === 4) {
                                    clearInterval(timer);

                                    _showCommonPopup(1, "failAuthSms5");
                                    $.hideElement("#smsAuthPopupSection");
                                    return;
                                }
                                authCnt++;
                                $("#smsAuthErroCountMent").addClass("active");
                                $.innerHtmlById("smsAuthErroCountMent", is.getString("SMS_AUTH_CODE_ERROR") + " (" + authCnt + "/5)");
                                if (popupType === _eventType.STAMP) {
                                    $("#smsAuthErrorCountMent").closest("#smsAuthPopupSection").find("#smsAuthRow").addClass("invalid");
                                }
                                return false;
                            }
                            
                            
                        }
                        //인증시간 만료 (3분) 초과
                        if (res.resultCode === 851) {
                            clearInterval(timer);
                            //isRunning = false;
                            //$.innerHtmlById("smsAuthMent", "인증 번호 유효 시간 (3분)이 지났습니다.");
                            //alert("인증 번호 유효 시간 (3분)이 지났습니다.")
                            $("#smsAuthErroCountMent").removeClass("active");
                            $("#smsAuthPopupSection .tip_txt_box p").addClass("active").html(is.getString("SMS_AUTH_INPUT_TIMEOUT"));
                            if(popupType === _eventType.STAMP) {
                                $("#sendSmsBtn").removeClass("active");
                                $("#smsErrorMsg").find("em").html(is.getString("SMS_AUTH_INPUT_TIMEOUT"));
                                $("#smsErrorMsg").show();
                            }
                            //_showCommonPopup(1, "failAuthSmsMinutLimit");
                            return false;
                        }
                    }
                }
            }).fail(function (err) {
                console.log(err.resultMessage);
                $.hideElement("#smsAuthPopupSection");
                _showCommonPopup(1, "commonError");
            });
        }
        return isAuth;
    }

    let _isPhoneNumber = function(phoneNumber) {
        let regPhone = /^01([0|1|6|7|8|9])-?([0-9]{3,4})-?([0-9]{4})$/;
        return regPhone.test(phoneNumber);
    }

    let _getEventBaseInfo = function(eventId) {
        let resultObj = null;

        const url = "/api/v1/web-event-front/base-info/" + eventId;

        $.get({
            url : url,
            contentType : "application/json; charset=utf-8",
            async: false
        })
        .done(function(res, text, xhr) {
            if (xhr.status === 200) {
                if (res.resultCode === 200) {
                    resultObj = res.result;
                }
            }
            //통신에러일떄
            if (xhr.status > 204) {
                console.log("xhr.status >>> " + textStatus);
                _showCommonPopup(1, "commonError");
                return false;
            }
        })
        .fail(function() {
            _showCommonPopup(1, "commonError");
        })
        return resultObj;
    }

    const _httpHeder = {};
    _httpHeder.APPLICATION_JSON_UTF8 = "application/json; charset=utf-8";


    //input type 이벤트
    // $("li > .title").click(function(){
    //     if(!$(this).parent().hasClass('disable')){ // 비활성 li가 아닌경우 (인증번호 빌활성 케이스)
    //         $(this).parent().removeClass('error');
    //         $(this).parent().addClass('on'); // li에 on
    //         $(this).next().children(".contents_input")[0].focus();
    //         $(this).addClass('moved'); // title animation
    //     }
    // });

    // $(".contents_input").blur(function(){
    //     $(this).parent().parent().removeClass('on'); //li on 제거

    //     if($(this).val()){
    //         $(this).css('display', 'block');
    //         $(this).parent().children(".title").addClass("moved_fix"); // 애니메이션 없이 위로 고정된 title
    //     } else{
    //         $(this).parent().parent().children(".title").removeClass("moved");
    //         $(this).parent().parent().children(".title").removeClass("moved_fix");
    //     }
    // });

    /**
     * 1. http get 통신 함수
     * 2. apiUrl : 통신할 url
     * 3. callback : 결과값을 콜백받는 함수
     * 4. return : {resultCode:resultCode, result:Object, message:messageText}
     **/
    const _getFetch = function(apiUrl, callback) {
        //console.log("get call =============> ", apiUrl);

        fetch(apiUrl)
            .then((response) => {
                if (response.ok) {
                    //console.log("success");
                    return response.json();
                } else {
                    console.log("error response >> " + response.status);
                    const resultCode = {resultCode:response.status};
                    return resultCode;
                }
            })
            .then(result => {
                //console.log(typeof callback);
                callback(result);
            })
            .catch(error => {
                console.log(error);
                _showCommonPopup(1, "commonError");
            })
    }

    /**
     * 1. http post 통신 함수
     * 2. apiUrl : 통신할 url
     * 3. callback : 결과값을 콜백받는 함수
     * 4. return : {resultCode:resultCode, result:Object, message:messageText}
     **/
    const _postFetch = function(apiUrl, params, callback) {
        //console.log("post call =============>", apiUrl);

        fetch(apiUrl, {
            method: "POST",
            headers: {
                "Content-type":_httpHeder.APPLICATION_JSON_UTF8
            },
            body: JSON.stringify(params)
        })
        .then((response) => {
            if (response.ok) {
                //console.log("success");
                return response.json();
            } else {
                console.log("error response >> " + response);
                const resultCode = {resultCode:response.status};
                return resultCode;
            }
        })
        .then(result => {
            //console.log("isFunction? " + typeof callback );
            callback(result);
        })
        .catch(error => {
            console.log(error);
            _showCommonPopup(1, "commonError");
        })
    }

    const _postFetchLoading = function(apiUrl, params, $loading, callback) {
        //console.log("post loading call =============>", apiUrl);
        $loading.show();

        fetch(apiUrl, {
            method: "POST",
            headers: {
                "Content-type":_httpHeder.APPLICATION_JSON_UTF8
            },
            body: JSON.stringify(params)
        })
        .then((response) => {
            $loading.hide();
            
            if (response.ok) {
                //console.log("success");
                return response.json();
            } else {
                console.log("error response >> " + response);
                const resultCode = {resultCode:response.status};
                return resultCode;
            }
        })
        .then(result => {
            //console.log("isFunction? " + typeof callback );
            callback(result);
        })
        .catch(error => {
            console.log(error);
            _showCommonPopup(1, "commonError");
        })
    }

    //이벤트 종류 정의 enum
    const _eventType = {
         AR      : "AR"
        ,SURVEY  : "SURVEY"
        ,PHOTO   : "PHOTO"
        ,STAMP  : "STAMP"
    };
    Object.freeze(_eventType);

    //sms 인증 메뉴 종류 정의 enum
    const _smsMenuType = {
         MAIN_ATTEND    : "MAIN_ATTEND"
        ,WINNING_SEARCH : "WINNING_SEARCH"
    }
    Object.freeze(_smsMenuType);

    //
    /**
     * 핸드폰 인증 팝업하기 view 함수 
     * @param {*} smsMenuType : _smsMenuType 함수에 값 정의
     * @param {*} eventType   : _eventType 함수에 값 정의
     * @returns 
     */
    const _smsPopup = function(smsMenuType, eventType) {
        console.log("SMS인증 팝업 시작");
        if (smsMenuType === _smsMenuType.MAIN_ATTEND) {
            if (eventType === _eventType.SURVEY) {
                $.innerHtmlById("l_smsPopupTitme", is.getString("SMS_AUTH_GUIDE"));
            }
            if (eventType === _eventType.AR || eventType === _eventType.PHOTO) {
                $.innerHtmlById("l_smsPopupTitme", is.getString("REQUIRED_SMS_AUTH_AR"));
            }
            if (eventType === _eventType.STAMP) {
                $.innerHtmlById("l_smsPopupTitme", "참여를 위해 휴대폰 본인인증이 필요해요");
            }
        } else if (smsMenuType === _smsMenuType.WINNING_SEARCH) {
            $.innerHtmlById("l_smsPopupTitme", is.getString("REQUIRED_SMS_AUTH_WINNING"));
        }
        
        $.innerValueById("mdn", "");
        $.innerValueById("checkPhoneNumber", "");
        $.innerHtmlById("smsLimitMinute", "");
        $.innerHtmlById("smsAuthErroCountMent", "");
        $("#smsAuthPopupSection .tip_txt_box p").html("");
        $("#sendSmsBtn").html(is.getString("SMS_AUTH_REQUEST"));
        
        const confirmSmsCodeBtnDisabled = $("#confirmSmsCodeBtn").attr("disabled");
        //confirmSmsCodeBtn 값이 disabled 가 되어있이 않으면 disabled 값으로 초기화
        if (!confirmSmsCodeBtnDisabled) {
            $("#confirmSmsCodeBtn").attr("disabled", true);
        }
        
        $("#confirmSmsCodeBtn").html(is.getString("SMS_AUTH_SUCCESS"));

        $("#smsAuthRow").addClass("inactive");
        $.showElement("#smsAuthPopupSection");

        return false;
    }

    const _closeSmsPopup = function() {
        $.hideElement("#smsAuthPopupSection");
    }

    const _isEqual = function(val1, val2) {
        if (typeof (val1) === 'number') {
            return (Number(val1) === Number(val2))
        } 
        if (typeof (val1) === 'string') {
            return (val1 === (val2 + ""));
        }
    }

    /**
     * 앱인지 웹인지 확인 하는 함수 
     * @returns 앱 : true, 웹 : false
     */
    const _isApp = function() {
        let isApp = false;
        const userAgent = navigator.userAgent.toLowerCase();
        if (userAgent.indexOf("ocbapp") > -1 || userAgent.indexOf("skp_ocb_and") > -1) {
            isApp = true;
        }
        $.jStorage.set("isApp", isApp);
        return isApp;
    }

    let osType = 'aos';
    const _osType = function() {
        let tmpAppTypeHeader = navigator.userAgent;
        if( tmpAppTypeHeader.indexOf("iPhone") > 0 || tmpAppTypeHeader.indexOf("iPad") > 0 ){
            osType = 'ios'; 
        }
        return osType;
    }

    const aes256SecretKey = "0123456789abcdef0123456789abcdef"; // key 값 32 바이트

    //aes256 암호화
    const _aes256Encode = function(data) {
        // [aes 인코딩 수행 실시 : cbc 모드]
        const cipher = CryptoJS.AES.encrypt(data, CryptoJS.enc.Utf8.parse(aes256SecretKey), {
            iv: CryptoJS.enc.Utf8.parse(""), // [Enter IV (Optional) 지정 방식]
            padding: CryptoJS.pad.Pkcs7,
            mode: CryptoJS.mode.CBC // [cbc 모드 선택]
        });
        return cipher.toString();
    }

    //aes256 복호화
    const _aes256Decode = function(data) {
        // [aes 디코딩 수행 실시 : cbc 모드]
        const cipher = CryptoJS.AES.decrypt(data, CryptoJS.enc.Utf8.parse(aes256SecretKey), {
            iv: CryptoJS.enc.Utf8.parse(""), // [Enter IV (Optional) 지정 방식]
            padding: CryptoJS.pad.Pkcs7,
            mode: CryptoJS.mode.CBC // [cbc 모드 선택]
        });
        return cipher.toString(CryptoJS.enc.Utf8);    		
    }

    //현재 도메인 가져오기 : ex> https://도메인
    const _getDomain = function() {
        const protocol = $(location).attr('protocol');
        const hostName = $(location).attr('hostname');
        return protocol + "//" + hostName;
    }

    const _removeDefaultSession = function() {
        sessionStorage.removeItem("eventBaseInfo");
        sessionStorage.removeItem("skWebArJson");
        sessionStorage.removeItem("eventWinningData");
    }

    //메인페이지 이동 함수
    const _goMain = function () {
        const isApp = $.jStorage.get("isApp");
        let eventId;
        if (isApp) {
            eventId = $.jStorage.get("eventId");
            _resetLocalStorage();
            location.href = "ocbt://com.skmc.okcashbag.home_google/main";
        } else {
            const eventSessionData = JSON.parse(sessionStorage.getItem('eventSessionData'));
            if (eventSessionData) {
                eventId = eventSessionData.eventId;
            } else {
                const qs = is.parseQuery();
                eventId = qs.eventId;
            }

            //[DTWS-745]
            const pcityEventInfo = localStorage.getItem("pcityEventInfo");
            if (pcityEventInfo) {
                eventId = JSON.parse(pcityEventInfo).eventId;
            }
            location.href = "/web-event/main.html" + "?eventId=" + eventId + "&isRedirect=true";
        }
    };

    //만 나이 계산 함수
    const _calcAge = function(birth) {
        let date = new Date();
        let year = date.getFullYear();
        let month = (date.getMonth() + 1);
        let day = date.getDate();

        if (month < 10) month = '0' + month;
        if (day < 10) day = '0' + day;

        let monthDay = month + day;

        birth = birth.replace('-', '').replace('-', '');

        let birthdayy = birth.substr(0, 4);
        let birthdaymd = birth.substr(4, 4);
        let age = monthDay < birthdaymd ? year - birthdayy  : year - birthdayy;
        
        return age;
    }

    //오브젝트가 null 인지 확인하는 함수
    const _isEmptyObj = function(obj) {
        return Object.keys(obj).length === 0;
    }

    /**
     * OCB 로컬 스토리지 저장된 정보 가져오기 
     * @param {*} type
     * @returns
     *  USER > "{"mbrId":"336019325","mdn":"01096663779"}"
     *  AUTH > "{ "auth ": "1 ", "type ": "01 ", "pinstate ":0, "callbackToken ": "T2NhwEYCGTc-UA-1ODe-uzQ@f103f1e7", "session ": "9e04b93b46214b268ee2702f8f2f963f ", "birthday ": "19701031 ", "gender ": "male "}"
     *  GPS  > "{ "wgsX  ":127.10367387253176,  "wgsY  ":37.402969038685065,  "address":"분당구 삼평동""}"
     *  TOKEN > "{"partnerToken":"토큰명","partnerTokenCreatedDate":"2023-06-30 10:47:34"}"
     */
    const _requestLocalStorageInfo = function(type) {
        let localStorageInfo = "";
        if (type) {
            switch (type) {
                case "USER" : localStorageInfo = $.jStorage.get("ocbUserInfo");
                    break;
                case "AUTH" : localStorageInfo = $.jStorage.get("ocbAuthInfo");
                    break;
                case "GPS" : localStorageInfo = $.jStorage.get("gpsInfo");
                    break;
                case "EVENT_ID" : localStorageInfo = $.jStorage.get("eventId");
                    break;
                case "TOKEN" : localStorageInfo = $.jStorage.get("partnerTokenInfo");
                    break;
                case "EVENT" : localStorageInfo = $.jStorage.get("eventBaseInfo");
                    break;
                default:
                    break;
            }
        }
        if (localStorageInfo) {
            return JSON.parse(localStorageInfo);
        }
    }

    const _resetLocalStorage = function() {
        $.jStorage.deleteKey("eventBaseInfo");
        $.jStorage.deleteKey("eventId");
        $.jStorage.deleteKey("exposureType");
        $.jStorage.deleteKey("ocbAuthInfo");
        $.jStorage.deleteKey("ocbUserInfo");
        $.jStorage.deleteKey("surveyGoData");
    }

    const _clickEvent = function(element, callbackFunc) {
        $(document).on("click", element, function(res) {
            callbackFunc(res, $(this));
        });
    }

    const _windowOpen = function(url) {
        if (url) {
            window.open(url);
        } else {
            console.log("error :: url undefined");
        }
    }

    const _getArData = function(eventId) {
        let arData = {};
        arData.event_validation = _concatStr(eventId, "_", _webEventGetTraceNo());

        const isApp = _isApp();
        //앱일때
        if (isApp) {
            arData.activeType = "OCB";
            const ocbUserInfo = $.jStorage.get("ocbUserInfo");
            if (ocbUserInfo) {
                arData.phoneNumber = JSON.parse(ocbUserInfo).mdn;
            }
            const ocbGpsInfo = _requestLocalStorageInfo("GPS");
            if (ocbGpsInfo)  {
                arData.latitude = ocbGpsInfo.wgsY;
                arData.longitude = ocbGpsInfo.wgsX;
            } else {
                //ocbApp.requestOcbLog("ocbGpsInfo undefined");
            }
        } else {
        //웹일때
            arData.activeType = "WEB";
            arData.latitude = window.localStorage.getItem("latitude");
            arData.longitude = window.localStorage.getItem("longitude");
            
        }
        const stampEventBaseInfo = sessionStorage.getItem("stampEventBaseInfo");
        const stampTrInfo = $.jStorage.get("stampTrInfo");
        //참여번호
        if (stampEventBaseInfo && stampTrInfo) {
            if (is.isEqual(stampTrInfo.stpAttendAuthCondition, "ATTEND")) {
                const stampAuthInfo = is.getStampAuth(stampTrInfo.stampEventId);
                arData.attendCode = stampAuthInfo.attendCode;
            }
        } else {
            const attendCode = is.getValueById("attendCode");
            if (attendCode) {
                $.hideElement("#attendCodePopupSection");
                $.innerValueById("attendCode", "");
                arData.attendCode = attendCode;
            }
        }
        
        //핸드폰번호
        if (stampEventBaseInfo && stampTrInfo) {
            if (is.isEqual(stampTrInfo.stpAttendAuthCondition, "MDN")) {
                const stampAuthInfo = is.getStampAuth(stampTrInfo.stampEventId);
                arData.phoneNumber = stampAuthInfo.mdn;
                sessionStorage.setItem("userMdn", stampAuthInfo.mdn);
            }
        } else {
            let userMdn = sessionStorage.getItem("userMdn");
            if (!userMdn) {
                userMdn = $.jStorage.get("userMdn");
            }
            if (userMdn) {
                sessionStorage.setItem("userMdn", userMdn);
                arData.phoneNumber = userMdn;
            }
        }

        if (isApp) {
            //ocbApp.requestOcbLog("arData >> " + JSON.stringify(arData));
        } else {
            console.log("arData", arData);
        }
        return _aes256Encode(JSON.stringify(arData));
    }

    //참여하기버튼 로그 저장하기
    const _saveAttendLog = function(eventId, successYn) {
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

    const _searchProxymity = async function(param, eventId, eventType, isSmsPopup) {
        const isApp = _isApp();
        
        return new Promise(function(resolve) {
            let pid = is.getValueById("pid");
            if (!pid) {
                //위치기반 이벤트이고 PID가 존재하지 않고 참여코드를 받는 이벤트일때 참여코드 검증 팝업 뷰 - 서베이고 고도화 작업 시 코드 추가
                if (_isEqual(is.getValueById("arAttendConditionCodeYn"), "true")) {
                    $.showElement("#attendCodePopupSection");
                    return;
                } else {
                    if (isApp) {
                        ocbApp.goLogicalPage();
                        return;
                    } else {
                        //위치기반 이벤트이고 PID가 존재하지 않고 참여코드를 받지않는 이벤트일때 바로 구동 페이지로 이동 - 서베이고 고도화 작업 시 코드 추가
                        resolve(eventType);
                    }
                }
            }
    
            let url = "/api/v1/web-event-front/search/proximity";
            $.post({
                url : url, 
                data : JSON.stringify(param), 
                contentType : _httpHeder.APPLICATION_JSON_UTF8
            })
            .done(function(response, text, xhr) {
                //통신 200
                if (xhr.status === 200) {
                    //api 결과 코드 값이 200
                    if (response.resultCode === 200) {
                        let result = response.result;
                        
                        //pid와 위치기반 api eventId가 틀리면 예외처리
                        if (!_isEqual(pid, result.eventId)) {
                            _saveAttendLog(eventId, "N");
                            _alertPopup("notMatchEventLocation", eventType);
                            return;
                        }
        
                        //gps기반 참여가능한 위치가 아닐때
                        if (_isEqual(result.eventExist, "N")) {
                            console.log("{pid >> " + pid + "}");
                            _saveAttendLog(eventId, "N");
                            _alertPopup("errorEventLocation", eventType);
                            return;
                        }
                        //gps기반 이벤트가 있을때
                        if (_isEqual(result.eventExist, "Y")) {
                            let locationMessageAttend = is.getValueById("locationMessageAttend");
                            //위치기반 매칭 멘트가 있으면 멘트 팝업
                            if (locationMessageAttend !== "") {
                                $.innerValueById("locationMessagePopupYn", "Y"); 
                                _alertPopup("successAccessLocation", eventType);
                                return;
                            } else {
                                //위치기반 매칭 멘트가 없으면 바로 참여코드 팝업
                                if (_isEqual(is.getValueById("arAttendConditionCodeYn"), "true")) {
                                    console.log("참여코드 정보 받기 :: 참여코드 검증 화면 보여준다");
                                    $.showElement("#attendCodePopupSection");
                                    return;
                                } 
                                //웹일때
                                if (!isApp) {
                                    if (isSmsPopup) {
                                        is.smsPopup(is.smsMenuType.MAIN_ATTEND, eventType);
                                        return false;
                                    }
                                } 
                            }
                        }
                        
                        if (_isEqual(is.getValueById("arAttendConditionCodeYn"), "false")) {
                            if (isApp) {
                                ocbApp.goLogicalPage();
                            } else {
                                //웹일때 
                                //AR 또는 포트 이벤트 일때
                                if (_isEqual(eventType, _eventType.AR) || _isEqual(eventType, _eventType.PHOTO)) {
                                    console.log("위치 서비스고 참여코드 서비스 안할때 바로 ar화면으로 이동");
                                }
                                //서베이고 일때
                                if (_isEqual(eventType, _eventType.SURVEY)) {
                                    console.log("위치 서비스고 참여코드 서비스 안할때 바로 서베이고화면으로 이동");
                                }
                                resolve(eventType);
                            }
                        }
                    }
                }
                //통신에러
                if (xhr.status !== 200) {
                    is.showCommonPopup(1, "commonError");
                    //return;
                }
            })
            .fail(function(){
                is.showCommonPopup(1, "commonError");
            });
        });
        
    }

    //커스텀 알림 팝업 
    const _alertPopup = function(mentType, eventType) {

        if (mentType !== undefined) {
            var ment = is.ment(mentType);
            var resultJsonObj = JSON.parse(ment);
            var title = resultJsonObj.title;
            var content = resultJsonObj.content;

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

    const _concatStr = function() {
        let str = "";
        for (let i of arguments) {
            str += i;
        }
        return str;
    }

    /**
     * 현재 시간 가져오기 (yyyy-mm-dd hh:mm:ss)
     */
    const _getNowDateTime = function() {
        // Get current date and time
        var now = new Date();

        // Extract date components
        var year = now.getFullYear();
        var month = ('0' + (now.getMonth() + 1)).slice(-2);  // Months are zero-based
        var day = ('0' + now.getDate()).slice(-2);

        // Extract time components
        var hours = ('0' + now.getHours()).slice(-2);
        var minutes = ('0' + now.getMinutes()).slice(-2);
        var seconds = ('0' + now.getSeconds()).slice(-2);

        // Format the date and time
        var formattedDateTime = year + '-' + month + '-' + day + ' ' + hours + ':' + minutes + ':' + seconds;
        return formattedDateTime;
    }

    var pastValue, pastSelectionStart, pastSelectionEnd;
    $(document.body).on("keydown",".only-number",function(e){
        pastValue          = this.value;
        pastSelectionStart = this.selectionStart;
        pastSelectionEnd   = this.selectionEnd;
    });
    $(document.body).on("propertychange change click keyup input paste", ".only-number", function( e ){
        var regex = /[^0-9]/g;
        var $this = $(this);

        if ($this.val().length > 0 && regex.test($this.val())) {
            $this.val(pastValue);
            $this.selectionStart = pastSelectionStart;
            $this.selectionEnd   = pastSelectionEnd;
        }
    });

    const _getCookieValue = function(name) {
        var value = document.cookie.match('(^|;) ?' + name + '=([^;]*)(;|$)');
        return value ? unescape(value[2]) : null;
    }

    Handlebars.registerHelper({
        indexToOrderNo: function (index) {
            return _indexToOrderNo(index);
        }
    });

    Handlebars.registerHelper({
        indexToOrderNoId: function (index) {
            return _indexToOrderNoId(index);
        }
    });

    Handlebars.registerHelper("ifvalue", function (conditional, options) {
        if (options.hash.value === conditional) {
            return options.fn(this);
        } else {
            return options.inverse(this);
        }
    });

    Handlebars.registerHelper("iflarger", function (conditional, options) {
        if (options.hash.value < conditional) {
            return options.fn(this);
        } else {
            return options.inverse(this);
        }
    });

    Handlebars.registerHelper("eachRange", function(list, first, last, options) {
        var ret = "";

        for(var i = first; i < last; i++) {
            ret = ret + options.fn(list[i]);
        }

        return ret;
    });

    Handlebars.registerHelper("gte", function(a, b) {
        return (a >= b);
    });

    Handlebars.registerHelper("lte", function(a, b) {
        return (a <= b);
    });

    Handlebars.registerHelper("replaceDateType", function(date) {
        if (date) {
            return convertDate = date.replace(/-/gi, '.');
        }
        return "";
    });

    Handlebars.registerHelper("isNotNull", function(object) {
        if (object) {
            if (object.length > 0 || object) {
                return true;
            } else if (object.length === 0) {
                return false;
            }
        } else {
            return false;
        }
        return false;
    });

    Handlebars.registerHelper("ifNotMatchValue", function (conditional, options) {
        if (options.hash.value !== conditional) {
            return options.fn(this);
        } else {
            return options.inverse(this);
        }
    });

    Handlebars.registerHelper("repositoryBtnId", function (repositoryBtnType) {
        if (repositoryBtnType) {
            if (repositoryBtnType === "CONFIRM") {
                return "useBtn";
            }
            if (repositoryBtnType === "COPY") {
                return "copyBtn";
            }
            if (repositoryBtnType === "URL") {
                return "urlBtn";
            }
        } 
    });

    //스탬프 관련 이벤트 인지 확인
    const _searchIsStampEvent = function(eventId) {
        let stampValue = null;
        let searchKey = "STAMP_";
        if (eventId) {
            searchKey += eventId;
        } else {
            return stampValue;
        }
        const apiUrl = "/api/v1/web-event-spot/stamp/" + searchKey;
        $.get({
            url : apiUrl,
            contentType : _httpHeder.APPLICATION_JSON_UTF8,
            async : false
        })
        .done(function(res, txt, xhr) {
            if (xhr.status === 200) {
                if (res.resultCode === 200) {
                    const resObj = res.result;
                    if (resObj.value) {
                        if (resObj.value.indexOf(eventId) > -1) {
                            stampValue = resObj.value;
                            $.jStorage.set("stamp_event_id", stampValue);
                        } else {
                            $.jStorage.deleteKey("stamp_event_id");
                        }
                    }
                }
            }
            if (xhr.status > 204) {
                _showCommonPopup(1, "commonError");
            }                 
        })
        .fail(function(){
            _showCommonPopup(1, "commonError");
        })
        return stampValue;
    }

    const _getEnv = function() {
        const hostName = window.location.hostname;

        if (hostName.indexOf("dev.") > -1 || hostName.indexOf("localhost") > -1 || hostName.indexOf("127.0.0.1") > -1 || hostName.indexOf("0.0.0.0") > -1) {
            return "dev";
        } else if (hostName.indexOf("alp.") > -1) {
            return "alp";
        } else {
            return "prd";
        }
    }

    const _getIsStampEvent = function() {
        const eventBaseInfo = $.jStorage.get("eventBaseInfo");
        if (eventBaseInfo) {
            const eventBaseInfoParse = JSON.parse(eventBaseInfo);
            if (eventBaseInfoParse.stpConnectYn) {
                if (_isEqual(eventBaseInfoParse.stpConnectYn, "Y")) {
                    return true;
                } else {
                    return false;
                }
            }
        }
        return false;
    }

    /**
     * 페이지 이동
     * @param {*} pageUrl - 이동할 URL
     * @param {*} isOpenBrowser - 앱일때 인앱, 오픈브라우저인지 지정
     * @param {*} paramData - 파라미터 값
     * @param {*} jStorageName - jStorageName 셋팅할 명
     */
    const _goPage = function(pageUrl, isOpenBrowser, paramData, jStorageName) {
        const isApp = $.jStorage.get("isApp");

        if (paramData && jStorageName) {
            $.jStorage.set(jStorageName, paramData);
        }

        if (isApp) {
            let appPageUrl;
            if (paramData) {
                appPageUrl = is.concatStr(is.getDomain(), pageUrl, "?paramData=", encodeURIComponent(JSON.stringify(paramData)));
            }
            if (isOpenBrowser) {
                if (isOpenBrowser == true) {
                    ocbApp.startOpenBrower(appPageUrl);
                } else {
                    ocbApp.goLinkPage(appPageUrl);
                }
            } else {
                ocbApp.goLinkPage(appPageUrl);
            }
        } else {
            if (isOpenBrowser) {
                if (isOpenBrowser === true) {
                    _windowOpen(pageUrl);
                } else {
                    location.href = pageUrl;
                }
            } else {
                location.href = pageUrl;
            }
        }
    }

    const _getEventSessionData = function(qs) {
        let eventSessionDataParser = null;
        const isApp = $.jStorage.get("isApp");
        if (isApp) {
            let qs = is.parseQuery();
            if (qs.paramData) {
                eventSessionDataParser = JSON.parse(qs.paramData);
                winningType = eventSessionDataParser.winningType;
                //console.log('eventSessionDataParser: ', eventSessionDataParser);
            }
        } else {
            let eventSessionData = sessionStorage.getItem('eventSessionData');
            if (!eventSessionData) {
                _showCommonPopup(1, "pageAbnormalConnectionError", is.createCommonPopupBtnOpt(undefined, is.historyBack));
                return;
            }
            eventSessionDataParser = JSON.parse(eventSessionData);
            winningType = qs.winningType;
            if (!winningType) {
                winningType = eventSessionDataParser.winningType;
            }
        }
        return eventSessionDataParser;
    }

    let _colorToHex = function (color) {
        let hexadecimal = color.toString(16);
        return hexadecimal.length == 1 ? '0' + hexadecimal : hexadecimal;
    };

    let _convertRGBtoHex = function (r, g, b) {
        return "#" + _colorToHex(r) + _colorToHex(g) + _colorToHex(b);
    };

    const _copyToClipboard = function (text) {
        navigator.clipboard.writeText(text)
            .then(() => {
                is.showCommonPopup(1, "couponIdCopy", is.createCommonPopupBtnOpt(is.getString("CONFIRM")));
            });
    };

    //제외할 브라우저 목록
    const _excludeBrowser = function(agent) {
        const excludeBrowser = ["fxios", "edgios", "edga", "qqbrowser", "ucbrowser"];
        for (let i=0; i<excludeBrowser.length; i++) {
            const browser = excludeBrowser[i];
            if (agent.indexOf(browser) != -1) {
                return false;
            } 
        }
        return true;
    }

    //AR구동이 가능한 브라우저 확인(크롬, 사파리)
    const _isPossibleArBrowser = function() {
        let isPossible = true;

        const agent = navigator.userAgent.toLowerCase();

        if (/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
            if (osType === "aos") {
                if (agent.indexOf("chrome") != -1) {
                    if (navigator.userAgent.match(/inapp|NAVER|SamsungBrowser\/[^1-9]/) == null) {
                        isPossible = _excludeBrowser(agent);
                    }
                } else {
                    isPossible = false;
                }
            } else if (osType === "ios") {
                if (agent.indexOf("safari") != -1) {
                    if (navigator.userAgent.match(/inapp|crios|NAVER/) == null) {
                        isPossible = _excludeBrowser(agent);
                    } 
                } else {
                    isPossible = false;
                }
            } else {
                isPossible = false;
            }
        } 
        return isPossible;
    }

    //현재 URL크롬으로 리다이렉션
    const _goRedirectionByChromeApp = function() {
        return new Promise((resolve, reject) => {
            // Custom URL scheme call
            var targetUrl =  window.location.host + window.location.pathname + window.location.search;
            
            if(navigator.userAgent.match(/iPhone|iPad/i)) { 
                location.href = "googlechromes://" + targetUrl;
                // Set up a timeout in case the call doesn’t return success
                const timeout = setTimeout(() => {
                    reject("App call failed or timed out.");
                    location.href = "https://apps.apple.com/kr/app/google-chrome/id535886823";
                }, 3000);
            } else {
                location.href = "intent://" + targetUrl +"#Intent;scheme=https;package=com.android.chrome;end";
            }
        });
    }

    const _callAppScheme = function() {
        _goRedirectionByChromeApp()
            .then((message) => console.log(message))
            .catch(() => function() {
                if(navigator.userAgent.match(/iPhone|iPad/i)) { 
                    window.location.href = "https://apps.apple.com/kr/app/google-chrome/id535886823";
                }
            }    
        );    
    }

    // 우편번호 찾기 화면을 넣을 element
    let element_layer = document.getElementById('layer');
    const _openDaumZipcodePopup = function(zipCodeInputId, addressInputId, isStamp) {
        new daum.Postcode({
            oncomplete: function(data) {
                // 팝업에서 검색결과 항목을 클릭했을때 실행할 코드를 작성하는 부분입니다.
                // 예제를 참고하여 다양한 활용법을 확인해 보세요.
                console.log(JSON.stringify(data));
                let roadAddr = data.roadAddress; // 도로명 주소 변수
                let extraRoadAddr = ''; // 참고 항목 변수

                //도로명주소가 없으면 'autoRoadAddress'인자값으로 대체
                if (roadAddr == "") {
                    roadAddr = data.autoRoadAddress;
                }
    
                if(data.bname !== '' && /[동|로|가]$/g.test(data.bname)){
                    extraRoadAddr += data.bname;
                }
    
                if(data.buildingName !== '' && data.apartment === 'Y'){
                    extraRoadAddr += (extraRoadAddr !== '' ? ', ' + data.buildingName : data.buildingName);
                }
    
                if(extraRoadAddr !== ''){
                    extraRoadAddr = ' (' + extraRoadAddr + ')';
                }
                //우편번호 값 입력
                $.innerValueById(zipCodeInputId, data.zonecode);
                //기본 주소 입력
                $.innerValueById(addressInputId, roadAddr);

                _closeDaumZipcodePopup();

                if (isStamp) {
                    $("#" + zipCodeInputId).parent().removeClass("-ready");
                    $("#" + addressInputId).parent().removeClass("-ready");
                }
            },

            width : '100%',
            height : '100%',
            maxSuggestItems : 5
        }).embed(element_layer);

        // iframe을 넣은 element를 보이게 한다.
        element_layer.style.display = 'block';

        // iframe을 넣은 element의 위치를 화면의 가운데로 이동시킨다.
        _initLayerPosition();
    }

    // 브라우저의 크기 변경에 따라 레이어를 가운데로 이동시키고자 하실때에는
    // resize이벤트나, orientationchange이벤트를 이용하여 값이 변경될때마다 아래 함수를 실행 시켜 주시거나,
    // 직접 element_layer의 top,left값을 수정해 주시면 됩니다.
    const _initLayerPosition = function(){
        var width = 300; //우편번호서비스가 들어갈 element의 width
        var height = 500; //우편번호서비스가 들어갈 element의 height
        var borderWidth = 1; //샘플에서 사용하는 border의 두께

        // 위에서 선언한 값들을 실제 element에 넣는다.
        element_layer.style.width = width + 'px';
        element_layer.style.height = height + 'px';
        element_layer.style.border = borderWidth + 'px solid';
        // 실행되는 순간의 화면 너비와 높이 값을 가져와서 중앙에 뜰 수 있도록 위치를 계산한다.
        element_layer.style.left = (((window.innerWidth || document.documentElement.clientWidth) - width)/2 - borderWidth) + 'px';
        element_layer.style.top = (((window.innerHeight || document.documentElement.clientHeight) - height)/2 - borderWidth) + 'px';
    }

    //다음 주소팝업 element를 안보이게
    const _closeDaumZipcodePopup = function () {
        // iframe을 넣은 element를 안보이게 한다.
        element_layer.style.display = 'none';
    }

    is.searchIsStampEvent = _searchIsStampEvent;
    is.indexToOrderNo = _indexToOrderNo;
    is.webEventGetTraceNo = _webEventGetTraceNo;
    is.webEventRequestParams = _webEventRequestParams;
    is.ment = _ment;
    is.getEventStatusDefine = _getEventStatusDefine;
    is.putPvLogPageView = _putPvLogPageView;
    is.putPvLog = _putPvLog;
    is.getPvLogParams = _getPvLogParams;
    is.viewSmsAuthTimer = _viewSmsAuthTimer;
    is.startTimer = _startTimer;
    is.sendSmsAuth = _sendSmsAuth;
    is.authSmsCode = _authSmsCode;
    is.isPhoneNumber = _isPhoneNumber;
    is.getEventBaseInfo = _getEventBaseInfo;
    is.indexToOrderNoId = _indexToOrderNoId;
    is.getHttpHeader = _httpHeder;
    is.getFetch = _getFetch;
    is.postFetch = _postFetch;
    is.postFetchLoading = _postFetchLoading
    is.eventType = _eventType;
    is.smsMenuType = _smsMenuType;
    is.postFetchLoading = _postFetchLoading;
    is.createCommonPopupBtnOpt = _createCommonPopupBtnOpt;
    is.showCommonPopup = _showCommonPopup;
    is.showCustomCommonPopup = _showCustomCommonPopup;
    is.hideCommonPopup = _hideCommonPopup;
    is.historyBack = _historyBack;
    is.windowClose = _windowClose;
    is.reload = _reload;
    is.smsPopup = _smsPopup;
    is.closeSmsPopup = _closeSmsPopup;
    is.isEqual = _isEqual;
    is.timer = timer;
    is.isApp = _isApp;
    is.getDomain = _getDomain;
    is.aes256Encode = _aes256Encode;
    is.aes256Decode = _aes256Decode;
    is.osType = _osType;
    is.removeDefaultSession = _removeDefaultSession;
    is.goMain = _goMain;
    is.isEmptyObj = _isEmptyObj;
    is.calcAge = _calcAge;
    is.resetLocalStorage = _resetLocalStorage;
    is.requestLocalStorageInfo = _requestLocalStorageInfo;
    is.clickEvent = _clickEvent;
    is.windowOpen = _windowOpen;
    is.getArData = _getArData;
    is.saveAttendLog = _saveAttendLog;
    is.alertPopup = _alertPopup;
    is.searchProxymity = _searchProxymity;
    is.concatStr = _concatStr;
    is.getNowDateTime = _getNowDateTime;
    is.getEnv = _getEnv;
    is.getIsStampEvent = _getIsStampEvent;
    is.goPage = _goPage;
    is.getEventSessionData = _getEventSessionData;
    is.colorToHex = _colorToHex;
    is.convertRGBtoHex = _convertRGBtoHex;
    is.copyToClipboard = _copyToClipboard;
    is.openDaumZipcodePopup = _openDaumZipcodePopup;
    is.closeDaumZipcodePopup = _closeDaumZipcodePopup;
    is.getCookieValue = _getCookieValue;
    is.isPossibleArBrowser = _isPossibleArBrowser;
    is.goRedirectionByChromeApp = _goRedirectionByChromeApp;
    is.callAppScheme = _callAppScheme;
}( jQuery, window, document ));