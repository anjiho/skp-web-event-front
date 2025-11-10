/*
 * ADReport Mobile
 * common javascript file
 * License: SK planet wholly owned
 */
(function ($, window, document, undefined) {
    let qs = is.parseQuery();
    let eventId;
    let winningType;
    let ocbUserInfo;

    //비밀번호를 받는 이벤트인지 확인
    //let isPasswordEvent;
    let isPhoneNumber = false,
        isAttendCode = false,
        isSmsSend = false;

    let smsAuthCode = "";

    let logCode;

    const isApp = is.isApp();
    
    if (isApp) {
        const paramData = qs.paramData;
        if (paramData) {
            const parseParamData = JSON.parse(paramData);
            eventId = parseParamData.eventId; 
            winningType = parseParamData.winningType;
            ocbUserInfo = JSON.parse(parseParamData.ocbUserInfo);
        }
    } else {
        eventId = qs.eventId; 
        winningType = qs.winningType;
    }

    //[DTWS-745]
    let isPcityEvent = false;
    const pcityEventInfo = JSON.parse(localStorage.getItem("pcityEventInfo"));
    if (pcityEventInfo) {
        if(pcityEventInfo.eventId === eventId) {
            isPcityEvent = true;
        }
    }

    //[DTWS-149]스탬프 관련 이벤트 인지 확인 후 스탬프 이벤트 아이디 값 가져오기
    let stampEventValue = is.searchIsStampEvent(eventId);
    if (stampEventValue) {
        $.jStorage.set("stamp_event_id", stampEventValue);
    } else {
        $.jStorage.deleteKey("stamp_event_id");
    }

    //검색 버튼 이벤트
    $(document).on("click", "#nftHistorySearchBtn", function() {
        // is.putPvLog(is.getPvLogParams("1", "/main/locker", undefined, logCode)); // DTWS-399

        let phoneNumber = is.getValueById("phoneNumber");
        let attendCode = "";
        
        //전화번호일때
        if (isPhoneNumber && !isSmsSend && !isAttendCode) {
            //전화번호 입력확인
            if (!phoneNumber) {
                is.showCommonPopup(1, "confirmPhoneNumber");
                return false;
            }    
        }
        //참여코드일때
        if (isAttendCode) {
            //참여코드 입력확인
            if (!phoneNumber) {
                is.showCommonPopup(1, "confirmAttendCode");
                return false;
            }
            if (isAttendCode) {
                attendCode = is.getValueById("phoneNumber");
                phoneNumber = "";
            }
        }
            
        //문자발송 해야 하는 이벤트
        if (isSmsSend) {
            is.smsPopup(is.smsMenuType.WINNING_SEARCH, null);
        }
        //문자발송을 하지 않는 이벤트
        if (!isSmsSend) {
            _searchNftHistory(eventId, phoneNumber, attendCode);  
            return false;
        }
    });

    const _sendSmsAuth = function() {
        const mdn = is.getValueById("mdn");
        //인증번호 발송
        smsAuthCode = is.sendSmsAuth(eventId, mdn, is.smsMenuType.WINNING_SEARCH);
    };

    const _confirmSmsCode = function(res, $this) {
        const btnHtml = $this.html();
        if (btnHtml === is.getString("CONFIRM")) {
            $.hideElement("#smsAuthPopupSection");
            return;
        }

        let smsCode = $.getValueById("checkPhoneNumber");
        if (!smsCode) {
            alert(is.getString("ENTER_SMS_AUTH_CODE_MSG"));
            return;
        }
        //sms 인증번호 인증하기
        let isAuth = is.authSmsCode(smsAuthCode, smsCode);
        //인증이 통과했을때
        if (isAuth) {
            let mdn = is.getValueById("mdn");
            _searchNftHistory(eventId, mdn, "");
            return false;
        }
    };

    const _authSms = function() {
        const smsCode = is.getValueById("smsCode");
        const mdn     = is.getValueById("mdn");

        if (!smsCode) {
            alert(is.getString("SMS_AUTH_CODE_ERROR_2"));
            return false;
        }
        //sms인증하기 api 콜
        const isAuth = is.authSmsCode(smsAuthCode, smsCode);

        //api 결과가 true 일때
        if (isAuth) {
            //당첨결과 api
            _searchNftHistory(eventId, mdn, "");
            return false;
        }
    };

    //검색 API
    let _searchNftHistory = function(eventId, phoneNumber, attendCode) {
        if (isPhoneNumber) {
            if (!phoneNumber) {
                is.showCommonPopup(1, "confirmPhoneNumber");
                return false;
            }
        }
        if (isAttendCode) {
            if (!attendCode) {
                is.showCommonPopup(1, "confirmAttendCode");
                return false;
            }
        }

        if (!stampEventValue) {
            stampEventValue = null;
        }
        
        const url = "/api/v1/web-event-front/winning/search";
        const reqParam = {
            eventId : eventId,
            phoneNumber : phoneNumber,
            attendCode : attendCode,
            stampEventIds : stampEventValue   //[DTWS-149]
        };

        $.post({
            url : url, 
            data : JSON.stringify(reqParam), 
            contentType : "application/json; charset=utf-8"
        })
        .done(function(res, text, xhr) {
            if (isSmsSend) {
                is.closeSmsPopup();
            }
            if (xhr.status <= 204) {
                if (res.resultCode === 200) {
                    let result = res.result;
                    
                    if (result) {
                        const nftWinningIncludeYn = result.nftWinningIncludeYn;
                        const nftCouponWinningIncludeYn = result.nftCouponWinningIncludeYn;
                        const eventSessionData = {
                            eventId: eventId,
                            //phoneNumber : isSmsSend ? is.getValueById("mdn") : is.getValueById("phoneNumber"),   //sms인증이면 sms인증팝업 영역의 전화번호 영역의 값을 가져오고, sms인증이 아닌 기본 검색이면 기본영역의 전화번호 영역의 값을 가져온다.
                            phoneNumber : phoneNumber,   //sms인증이면 sms인증팝업 영역의 전화번호 영역의 값을 가져오고, sms인증이 아닌 기본 검색이면 기본영역의 전화번호 영역의 값을 가져온다.
                            isPhoneNumber : isPhoneNumber,
                            isAttendCode : isAttendCode,
                            attendCode : isAttendCode ? is.getValueById("phoneNumber") : "",
                            winningType : winningType
                        };
                        sessionStorage.setItem("eventSessionData", JSON.stringify(eventSessionData));

                        var url = "nft-repository.html?winningType=" + winningType;
                        var ocbTargetUrl = is.getDomain() + "/web-event/nft/nft-repository.html?paramData=" + encodeURIComponent(JSON.stringify(eventSessionData));

                        //NFT 목록 화면으로 이동
                        if (is.isEqual(nftWinningIncludeYn, "Y") || is.isEqual(nftCouponWinningIncludeYn, "Y")) {
                            if (isApp) {
                                ocbApp.goLinkPage(ocbTargetUrl);  
                              } else {
                                location.href = url;
                            }
                            return;
                        }

                        if (is.isEqual(winningType, "NFT")) {
                            if (is.isEqual(nftWinningIncludeYn, "N")) {
                                if (isApp) {
                                  ocbApp.goLinkPage(ocbTargetUrl);  
                                } else {
                                    location.href = url;
                                }
                            } 
                            return;
                        }

                        if (is.isEqual(winningType, "NFTCP")) {
                            if (is.isEqual(nftCouponWinningIncludeYn, "N")) {
                                //[DTWS-149]
                                if (stampEventValue) {
                                    is.showCommonPopup(1, "noStampWinningHistory");
                                    return;
                                } else {
                                    is.showCommonPopup(1, "noCouponWinningHistory");
                                    return;
                                }
                                if (isApp) {
                                    ocbApp.goLinkPage(ocbTargetUrl);
                                } else {
                                    location.href = url;
                                }
                            }
                        }
                    }
                }
                //당첨목록이 없을때
                if (res.resultCode === 817) {
                    if (is.isEqual(winningType, "NFT")) {
                        is.showCommonPopup(1, "noNftWinningHistory");
                        return;
                    }
                    if (is.isEqual(winningType, "NFTCP")) {
                        is.showCommonPopup(1, "noCouponWinningHistory");
                        return;
                    }
                }
                //비밀번호 SMS 발송 팝업
                // if (res.resultCode === 810) {
                //     $.showElement("#smsSendConfirmPopup");
                //     //$('#smsSendConfirmPopup').show();
                // }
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

    // ======================= 버튼 클릭 이벤트 바인딩 ===========================//
    //검색 버튼 클릭 이벤트
    //is.clickEvent("#nftHistorySearchBtn", _nftHistorySearch);

    //팝업 닫기 클릭 이벤트
    is.clickEvent("#alertPopupBtn", $.hideElement("#alertPopup"));

    //인증번호 발송 클릭 이벤트
    is.clickEvent("#sendSmsBtn", _sendSmsAuth);

    //sms 인증번호 확인 클릭 이벤트
    is.clickEvent("#confirmSmsCodeBtn", _confirmSmsCode);

    //sms인증하기 버튼 클릭 이벤트
    is.clickEvent("#authSmsBtn", _authSms);
    // ======================= 버튼 클릭 이벤트 바인딩 ===========================//

    
    

   
    // let _checkPasswordEvent = function(eventId) {
    //     const url = '/api/v1/web-event-front/check/password-event/' + eventId;
    //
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
    //                         isPasswordEvent = true;
    //                         $.showElement('#passwordLi');
    //
    //                     } else {
    //                         isPasswordEvent = false;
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

    $(document).ready(function() {
        is.getStringAll();
        if (is.isEqual(winningType, "NFT")) {
            logCode = "0";
        } else if (is.isEqual(winningType, "NFTCP")) {
            logCode = "1";
        }
        // is.putPvLog(is.getPvLogParams("0", "/main/locker", undefined, logCode)); // DTWS-399

        const eventInfo = is.getEventBaseInfo(eventId);
        if (eventInfo) {
            //앱일때
            if (isApp) {
                isPhoneNumber = true;
                _searchNftHistory(eventId, ocbUserInfo.mdn, "");
                //조회하기 버튼 hide처리
                $.hideElement("#nftHistorySearchBtn");
                
                ocbApp.setTitle(is.getString("WINNING_HISTORY_CHECK"));
                $("#nftHistorySection").css("padding-top", "0");
                return;
            } else {
                $.showElement("#nftHistorySection");
                $.showElement(".moweb_header");
            }
            
            //NFT, 쿠폰 종류에 따른 문구 변경 처리
            //NFT 일때
            if (is.isEqual(winningType, "NFT")) {
                let titleSub = "";
                if (is.isEqual(eventInfo.eventType, is.eventType.AR) || is.isEqual(eventInfo.eventType, is.eventType.PHOTO)) {
                    titleSub = is.getString("PLAY_AR_NFT");
                }
                if (is.isEqual(eventInfo.eventType, is.eventType.SURVEY)) {
                    titleSub = is.getString("SURVEY_GO_NFT");
                }

                $(".title_text_area1").html(is.getStringData("ENJOY_BENEFITS", titleSub));
                $(".title_text_area2").html(is.getStringData("ENTER_PRIZE_INFORMATION", is.getString("PRIZE_INFORMATION_SUB_NFT")));
                // $.innerText(".title_text_area2", is.getStringData("ENTER_PRIZE_INFORMATION", is.getString("PRIZE_INFORMATION_SUB_NFT")));

            //쿠폰일때
            } else if (is.isEqual(winningType, "NFTCP")) {
                let titleSub = "";
                if ( is.isEqual(eventInfo.eventType, is.eventType.AR) || is.isEqual(eventInfo.eventType, is.eventType.PHOTO) ) {
                    titleSub = is.getString("PLAY_AR_COUPON");
                }
                if ( is.isEqual(eventInfo.eventType, is.eventType.SURVEY) ) {
                    titleSub = is.getString("SURVEY_GO_COUPON");
                } 

                //[DTWS-149]스탬프형일때
                if (stampEventValue) {
                    titleSub = is.getString("MISSION_STAMP");
                    $(".title_text_area2").html(is.getStringData("ENTER_PRIZE_INFORMATION", is.getString("PRIZE_INFORMATION_SUB_STAMP")));
                    // $.innerText(".title_text_area2", is.getStringData("ENTER_PRIZE_INFORMATION", is.getString("PRIZE_INFORMATION_SUB_STAMP")));
                } else {
                    if ( is.isEqual(eventInfo.eventType, is.eventType.AR) ) {
                        titleSub = is.getString("PLAY_AR_COUPON");
                    }
                    if ( is.isEqual(eventInfo.eventType, is.eventType.SURVEY) ) {
                        titleSub = is.getString("SURVEY_GO_COUPON");
                    }
                    $(".title_text_area2").html(is.getStringData("ENTER_PRIZE_INFORMATION", is.getString("PRIZE_INFORMATION_SUB_COUPON")));
                    // $.innerText(".title_text_area2", is.getStringData("ENTER_PRIZE_INFORMATION", is.getString("PRIZE_INFORMATION_SUB_COUPON")));
                }
                $(".title_text_area1").html(is.getStringData("ENJOY_BENEFITS", titleSub));

                if (isPcityEvent) {
                    $(".title_text_area1").html(is.getString("P_CITY_PRIZE_HISTORY_TITLE"));
                    $(".title_text_area2").html(is.getString("P_CITY_PRIZE_HISTORY_MSG"));
                }
            }

            let winningSearchType = eventInfo.winningSearchType;
            let smsAuthUseYn  = eventInfo.smsAuthUseYn;
            //참여코드
            if ( is.isEqual(winningSearchType, "ATTEND") ) {
                isAttendCode = true;
                
                $.showElement("#phoneNumberLi");
                $.innerText("#searchTypeMent", is.getString("ATTEND_CODE"));
                $.innerText("#nftHistorySearchBtn", is.getString("INQUIRY"));
            }
            //전화번호
            if (is.isEqual(winningSearchType, "MDN") || !winningSearchType) {
                isPhoneNumber = true;
                $.innerText("#searchTypeMent", is.getString("MDN"));
                //sms 인증 사용함 일때
                if (is.isEqual(smsAuthUseYn, "Y")) {
                    isSmsSend = true;
                    $.innerText("#nftHistorySearchBtn", is.getString("CERTIFICATION"));
                }
                //sms 인증 사용안할때
                if (is.isEqual(smsAuthUseYn, "N")) {
                    $.showElement("#phoneNumberLi");
                    $.innerText("#nftHistorySearchBtn", is.getString("INQUIRY"));
                }
            }
        }
    });

    //input type 이벤트
    $("li > .title").click(function(){
        if(!$(this).parent().hasClass('disable')){ // 비활성 li가 아닌경우 (인증번호 빌활성 케이스)
            $(this).parent().removeClass('error');
            $(this).parent().addClass('on'); // li에 on
            $(this).next().children(".contents_input")[0].focus();
            $(this).addClass('moved'); // title animation
        }
    });

    $(".contents_input").blur(function(){
        $(this).parent().parent().removeClass('on'); //li on 제거

        if($(this).val()){
            $(this).css('display', 'block');
            $(this).parent().children(".title").addClass("moved_fix"); // 애니메이션 없이 위로 고정된 title
        } else{
            $(this).parent().parent().children(".title").removeClass("moved");
            $(this).parent().parent().children(".title").removeClass("moved_fix");
        }
    });
   
}(jQuery, window, document));
