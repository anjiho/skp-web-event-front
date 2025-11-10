/*
 * ADReport Mobile
 * common javascript file
 * License: SK planet wholly owned
 */
if (!window.give) { window.give = {}; }
(function ($, window, document, undefined) {

    let eventId = "";
    let arEventWinningButtonId = "";
    let arEventWinningId = "";
    let eventLogWinningId = "";
    let eventWinningData = "";
    //SS-20187
    let isSubscription = false;

    //SS-20145
    let webArData = sessionStorage.getItem("skWebArJson");
    let attendCode = "";
    let arAttendConditionCodeYn = false;
    //SS-20145

    const osType = is.osType();
    const isApp = is.isApp();

    //세션 스토리지 - eventBaseInfo 정보 가져오기
    let eventBaseInfo = "";

    // starbucks event
    let isStarbucks = false;

    let winningButtonInfo = null;

    //[DTWS-745]
    let isPcityEvent = false;
    const pcityEventInfo = localStorage.getItem("pcityEventInfo");
    if (pcityEventInfo) {
        isPcityEvent = true;
    }

    if (isApp) {
        eventWinningData = $.jStorage.get("eventWinningData");
        eventBaseInfo = $.jStorage.get("eventBaseInfo");
        
        const ocbUserInfo = is.requestLocalStorageInfo("USER");
        if (ocbUserInfo) {
            $.innerValueById("phoneNumber", ocbUserInfo.mdn);
            $.innerValueById("userName", ocbUserInfo.userName);
        }
        const ocbAuthInfo = is.requestLocalStorageInfo("AUTH");
        if (ocbAuthInfo) {
            $.innerValueById("userBirth", ocbAuthInfo.birthday);
        }
    } else {
        eventWinningData = sessionStorage.getItem("eventWinningData");
        eventBaseInfo = sessionStorage.getItem("eventBaseInfo");

        //[DTWS-745]
        if (isPcityEvent && !eventWinningData) {
            location.replace("/web-event/p-city-index.html");
        }
    }
    

    let etcInputTmpl = Handlebars.compile($("#etcInputTemplate").html());


    //뒤로가기 버튼 이벤트 일때
    window.onpageshow = function(event) {
        if ( event.persisted || (window.performance && window.performance.navigation.type == 2)) {
            if (eventWinningData == undefined) {
                is.showCommonPopup(1, "giveAwayPageConnectionError", is.createCommonPopupBtnOpt(undefined, is.historyBack));
                return;
            }
            if (eventWinningData) {

                const parseEventWinningData = JSON.parse(eventWinningData);
                //SS-20145
                const parseWebArData = JSON.parse(webArData);

                if (!(parseEventWinningData.eventId && parseEventWinningData.arEventWinningId && parseEventWinningData.arEventWinningButtonId && parseEventWinningData.eventLogWinningId)) {
                    is.showCommonPopup(1, "giveAwayPageConnectionError", is.createCommonPopupBtnOpt(undefined, is.historyBack));
                    return;
                } else {
                    eventId = parseEventWinningData.eventId;
                    arEventWinningButtonId = parseEventWinningData.arEventWinningButtonId;
                    arEventWinningId = parseEventWinningData.arEventWinningId;
                    eventLogWinningId = parseEventWinningData.eventLogWinningId;
                    //SS-20145
                    if (parseWebArData) {
                        attendCode = parseWebArData.attendCode;
                    } 
                }
            }
        }
    }

    if (!isApp) {
        history.pushState(null, document.title, location.href);
        window.addEventListener("popstate", function(event) {    //  뒤로가기 이벤트 등록
            console.log("event", event);
            is.showCommonPopup(2, "closeGiveAwayPage", is.createCommonPopupBtnOpt(is.getString("ENTER_AGAIN"), undefined), is.createCommonPopupBtnOpt(is.getString("GIVING_UP_WINNING"), is.windowClose));
        });
    }
    
    if (eventWinningData == undefined) {
        is.showCommonPopup(1, "giveAwayPageConnectionError", is.createCommonPopupBtnOpt(undefined, is.historyBack));
        return;
    }
    if (eventWinningData != undefined) {

        let parseEventWinningData = JSON.parse(eventWinningData);
        //SS-20145
        let parseWebArData = JSON.parse(webArData);

        if (!(parseEventWinningData.eventId && parseEventWinningData.arEventWinningId && parseEventWinningData.arEventWinningButtonId && parseEventWinningData.eventLogWinningId)) {
            is.showCommonPopup(1, "giveAwayPageConnectionError", is.createCommonPopupBtnOpt(undefined, is.historyBack));
            return;
        } else {
            eventId = parseEventWinningData.eventId;
            arEventWinningButtonId = parseEventWinningData.arEventWinningButtonId;
            arEventWinningId = parseEventWinningData.arEventWinningId;
            eventLogWinningId = parseEventWinningData.eventLogWinningId;
            //SS-20145
            if (parseWebArData) {
                attendCode = parseWebArData.attendCode;
            } 
        }
    }

    //경품당첨정보 가져오기
    let _getWinningButtonDetail = function() {

        const url = "/api/v1/web-event-front/winning-button/detail/" + arEventWinningButtonId;

        $.ajax({

            url: url,
            method: "GET",
            contentType: "application/json"
            
        }).done(function(response, text, xhr) {
            console.log(response);
            
            if (xhr.status === 200) {

                if (response.resultCode === 200) {

                    $.showElement("#giveAwaySection");

                    const result = response.result;
                    //console.log("result >> " + JSON.stringify(result));
                    //SS-20145
                    if (result.arEventInfo.arAttendConditionCodeYn) {
                        arAttendConditionCodeYn = result.arEventInfo.arAttendConditionCodeYn;       
                    }
                    
                    let arEventWinningInfo = result.arEventWinningInfo;

                    let logType = "0";
                    if (arEventWinningInfo.subscriptionYn === "Y") {
                        logType = "1";
                    }
                    // is.putPvLog(is.getPvLogParams("0", "/main/enterinfo", arEventWinningInfo.arEventWinningId, undefined, logType)); // DTWS-399

                    //제목영역 시작
                    if (arEventWinningInfo.subscriptionYn) {
                        let winTitle;
                        let winDesc;
                        //응모일때
                        if (arEventWinningInfo.subscriptionYn === 'Y') {
                            isSubscription = true;
                            winTitle = is.getString("ENTER_GIVEAWAY_APPLY_INFORMATION_TITLE");
                            winDesc  = is.getString("ENTER_GIVEAWAY_APPLY_INFORMATION_MSG");

                            let subscriptionRaffleDate = result.subscriptionRaffleDay;
                            let subscriptionRaffleTime = result.subscriptionRaffleTime;

                            let subscriptionRaffleMonth;
                            if (subscriptionRaffleDate) {
                                var subscriptionRaffleDateSplit = subscriptionRaffleDate.split('-');
                                subscriptionRaffleMonth = subscriptionRaffleDateSplit[1];
                                subscriptionRaffleDay = subscriptionRaffleDateSplit[2];
                            }
                            $.innerText("#subscriptionDesc", is.getStringData("CHECK_AFTER_WINNING_HISTORY_RESULT", subscriptionRaffleMonth, subscriptionRaffleDay, subscriptionRaffleTime));
                            
                        }
                        //응모가 아닐때
                        if (arEventWinningInfo.subscriptionYn === 'N') {
                            winTitle = is.getString("ENTER_WINNING_INFORMATION");
                            winDesc  = is.getString("ENTER_GIVEAWAY_RECEIVE_INFORMATION");
                        }

                        if (isPcityEvent) {
                            winTitle = is.getString("P_CITY_PRIZE_TITLE");
                            winDesc = is.getString("P_CITY_PRIZE_MSG");
                        }

                        $("#topTitle").html(winTitle);

                        if (isStarbucks) {
                            document.title = "starbucksar.com";
                            winDesc = "황금 벚꽃잎을 찾으셨군요!<br>경품 당첨을 축하드립니다!<br>경품 지급을 위해 아래 정보를 정확히 입력해 주세요.<br>부정확한 정보를 입력하시는 경우,<br>구매 이력 확인 불가로 당첨이 취소될 수 있습니다.";
                            $(".name_title").text("성명 (필수)");
                            $(".birthday_title").text("생년월일 (필수)");
                            $(".mdn_title").text("휴대전화번호 (필수)");
                            $(".starbucks_win_title").html("<br>㈜SCK COMPANY(에스씨케이컴퍼니)는 본 이벤트를 위하여 다음과 같이 고객님의 개인정보를 수집 및 이용하며, 개인정보 수집 업무를 SK플레닛에 위탁합니다.");
                            $(".starbucks_td1").text("이벤트 당첨자 검증, 경품 발송");
                            $(".starbucks_td2").text("성명, 휴대전화번호, 생년월일, 스타벅스 회원 ID");
                            $(".starbucks_th3").css({"font-weight":"bold", "text-decoration":"underline", "font-size":"1.0rem"});
                            $(".starbucks_td3").css({"color":"red", "font-weight":"bold", "text-decoration":"underline", "font-size":"1.0rem"});
                            $(".starbucks_td3").text("당첨자 수집일로부터 2개월 후 파기");
                            $(".starbucksHtml").show();
                        }

                        $("#titleDesc").html(winDesc);
                    }

                    //SS-20219 : 제3자동의 화면 안나오는 에러 수정
                    if (result.arEventInfo) {
                        let arEventInfo = result.arEventInfo;
                        if (arEventInfo.informationProvisionAgreementTextSetting === 'Y') {
                            $.showElement('#personalInfoAgreement');
                            if (arEventInfo.informationProvisionRecipient) {
                                $.showElement('#receiverSpan');
                                $.innerHtmlById('receiverSpan', arEventInfo.informationProvisionRecipient);
                            }
                            if (arEventInfo.informationProvisionConsignor) {
                                $.showElement('#purposeSpan');
                                $.innerHtmlById('purposeSpan', arEventInfo.informationProvisionConsignor);
                            }
                            if (arEventInfo.informationProvisionPurposeUse) {
                                $.showElement('#itemSpan');
                                $.innerHtmlById('itemSpan', arEventInfo.informationProvisionPurposeUse);
                            }
                        }
                    }
                    //SS-20219 : 제3자동의 화면 안나오는 에러 수정

                    //응모가 아닐때
                    if (!arEventWinningInfo.subscriptionYn) {
                        $.innerText(".win_title", is.getString("ENTER_WINNING_DELIVERY_INFORMATION"));
                    }
                    //제목영역 끝

                    winningButtonInfo = result.buttonInfo;
                    
                    let personalDataStr = "";

                    //이름 사용여부
                    if (!result.buttonInfo.deliveryNameYn) {
                        $.hideElement("#userNameLi");
                        $.hideElement("userNameSpan");
                    } else {
                        personalDataStr += is.concatStr(is.getString("NAME_2"), ",");
                    }
                    //전화번호 사용여부
                    if (!result.buttonInfo.deliveryPhoneNumberYn) {
                        $.hideElement("#phoneNumberLi");
                        $.hideElement(".phoneNumberSpan");
                    } else {
                        personalDataStr += is.concatStr(is.getString("CELL_PHONE_NUMBER"), ",");
                    }
                    //생년월일 사용여부 - [DTWS-623]
                    if (!result.buttonInfo.deliveryBirthYn) {
                        $.hideElement("#userBirthLi");
                    } else {
                        personalDataStr += is.concatStr(is.getString("BRITHDAY") + ",");
                    }
                    //경품배송주소 사용여부
                    if (!result.buttonInfo.deliveryAddressYn) {
                        $.hideElement("#zipCodeLi");
                        $.hideElement("#addressLi");
                        $.hideElement("#addressDetailLi");
                    } else {
                        personalDataStr += is.concatStr(is.getString("ADDRESS"));
                    }
                    //경품비밀번호 사용여부 - 2022-12-14 서베이고 개발건으로 주석 처리
                    // if (result.winningPasswordYn == "N") {
                    //     $("#givePasswordLi").hide();
                    // }
                    
                    $("#input-area").append(etcInputTmpl(result.arEventWinningButtonAddList));
                    $.innerText(".starbucks_td2", personalDataStr.replace(/,\s*$/, ""));
                }
            }

            //정상 통신이 아닐때 에러 팝업
            if (xhr.status !== 200) {
                 //에러 알림창
                is.showCommonPopup(1, "commonError");
                return;
            }
            
        }).fail(function(error) {
              //에러 알림창
              is.showCommonPopup(1, "commonError");
              return;
        });
    
    }

    //경품당첨정보 저장하기
    $(document).on("click", "#saveBtn", function() {
        const userName      = is.getValueById("userName");
        const phoneNumber   = is.getValueById("phoneNumber");
        const zipCode       = is.getValueById("zipCode");
        const address       = is.getValueById("address");
        const addressDetail = is.getValueById("addressDetail");
        const memberBirth   = is.getValueById("userBirth");
        let params = {};
        let surveyLogAttendId;
        
        //서베이고일때 > 참여인덱스 정보를 세션 스토리지에서 가져오기
        if (eventBaseInfo) {
            let eventType = JSON.parse(eventBaseInfo).eventType;
            if (eventType === is.eventType.SURVEY) {

                if (isApp) {
                    const surveyGoData = is.aes256Decode($.jStorage.get("surveyGoData"));
                    surveyLogAttendId = JSON.parse(surveyGoData).surveyLogAttendId;
                } else {
                    surveyLogAttendId = sessionStorage.getItem("surveyLogAttendId");
                }
                
                //서베이고일때 예외처리
                if (arAttendConditionCodeYn) {
                    attendCode = sessionStorage.getItem("attendCode");
                }
                //서베이고일때 참여인덱스 값이 없으면 '비정상 접근' 처리
                if (!surveyLogAttendId) {
                    is.showCommonPopup(1, "giveAwayPageConnectionError", is.createCommonPopupBtnOpt(undefined, is.historyBack));
                    return;
                }
            }
        }

        if (surveyLogAttendId) {
            params.surveyLogAttendId = surveyLogAttendId;
        }

        //SS-20145
        if (arAttendConditionCodeYn) {
            if (!attendCode) {
                //세션정보 삭제
                sessionStorage.clear();
                is.showCommonPopup(1, "abnormalGiveAwayPageConnection");
                return;
            }
        }
        //SS-20145
        
        //이름 사용 설정일때
        if ($("#userNameLi").attr("style") == undefined) {
            //이름 입력값 확인
            if (!userName) {
                is.showCommonPopup(1, "confirmMemberName");
                return false;
            } 
        }

        if ($("#userBirthLi").attr("style") == undefined) {
            //생년월일 입력값 확인
            if (!memberBirth) {
                is.showCommonPopup(1, "confirmMemberBirth");
                return false;
            } else {
                if (!_isBirthday(memberBirth)) {
                    is.showCommonPopup(1, "birthDayPatternError");
                    return false;
                }
            } 
            //생년원일 입력 자리수 확인
            if (memberBirth.length < 8 || memberBirth.length > 8) {
                is.showCommonPopup(1, "confirmMemberBirthLength");
                return false;
            }

            // DTWS-745 파라다이스 시티 이벤트 custom --- START
            if (isPcityEvent) {
                if (memberBirth * 1 >= 20060101) {
                    is.showCommonPopup(1, "pCityAgeError");
                    return false;
                }
            }
            // DTWS-745 파라다이스 시티 이벤트 custom --- END

            //만나이 14세 이하 검증 
            if (is.calcAge(memberBirth) < 15) {
                is.showCommonPopup(1, "confirmFourteen");
                return false;
            }
        }

        //전화번호 사용 설정일떄
        if ($("#phoneNumberLi").attr("style") == undefined) {
            //전화번호 입력 값 확인
            if (!phoneNumber) {
                is.showCommonPopup(1, "confirmPhoneNumber");
                return false;
            } 
            //[DTWS-594]휴대폰번호 입력 자릿수 해제 검토
            //  else {  
            //     //전화번호 형식 확인
            //     if (!_isPhoneNumber) {
            //         is.showCommonPopup(1, "confirmWrongPhoneNumber");
            //         return false;
            //     }
            // }
        }
        //주소입력 사용 일때 
        if ($("#zipCodeLi").attr("style") == undefined) {
            //우편번호 입력 값 확인    
            if (!zipCode) {
                is.showCommonPopup(1, "confirmZipcode");
                return false;
            }
            //주소 입력 값 확인
            if (!address) {
                is.showCommonPopup(1, "confirmAddress");
                return false;
            }
            //상세주소 입력 값 확인
            if (!addressDetail) {
                is.showCommonPopup(1, "confirmAddressDetail");
                return false;
            }
        }

        // 기타 입력필드 값 확인
        if ($(".etc_input") && $(".etc_input").length > 0) {
            let isValidInputFieldValue = false;
            $(".etc_input").each(function () {
                let $this = $(this);
                let fieldValue = $this.val();

                if (!fieldValue) {
                    isValidInputFieldValue = true;
                    return;
                }
            });

            if (isValidInputFieldValue) {
                is.showCommonPopup(1, "confirmEtcInfo");
                return false;
            }
        }

        //당첨버튼 더블클릭 방지(SS-20192)
        $('#saveBtn').attr('disabled', true);

        //경품 내용 저장
        const url = "/api/v1/web-event-front/give-away-delivery/save";
        // var params = {
        //     "address": address,
        //     "addressDetail": addressDetail,
        //     "arEventWinningId": Number(arEventWinningId),
        //     //"attendCode": attendCode == undefined ? "" : attendCode,
        //     "eventId": eventId,
        //     "giveAwayPassword": givePassword,
        //     "name": userName,
        //     "phoneNumber": phoneNumber,
        //     "zipCode": zipCode,
        //     "memberBirth": memberBirth,
        //     "eventLogWinningId": eventLogWinningId,
        //     "arEventWinningButtonId": arEventWinningButtonId,
        //     "surveyLogAttendId":surveyLogAttendId
        // };

        //[DTWS-623]
        params.eventId = eventId;
        params.arEventWinningId = Number(arEventWinningId);
        params.eventLogWinningId = eventLogWinningId;
        params.arEventWinningButtonId = arEventWinningButtonId;

        if (winningButtonInfo.deliveryNameYn)        params.name = userName;
        if (winningButtonInfo.deliveryBirthYn)       params.memberBirth = memberBirth;
        if (winningButtonInfo.deliveryPhoneNumberYn) params.phoneNumber = phoneNumber;
        if (winningButtonInfo.deliveryAddressYn) {
            params.zipCode = zipCode;
            params.address = address;
            params.addressDetail = addressDetail;
        }

        if($(".etc_input") && $(".etc_input").length > 0) {
            params.giveAwayDeliveryButtonAddInputList = [];

            $(".etc_input").each(function () {
                let $this = $(this);
                let giveAwayDeliveryButtonAddInput = {};
                giveAwayDeliveryButtonAddInput.arEventWinningButtonAddId = $this.data("arEventWinningButtonAddId");
                giveAwayDeliveryButtonAddInput.fieldValue = $this.val();

                params.giveAwayDeliveryButtonAddInputList.push(giveAwayDeliveryButtonAddInput);
            });
        }

        $.ajax({
            url: url,
            data: JSON.stringify(params),
            method: "POST",
            contentType: "application/json"
        }).done(function (response, textStatus, xhr) {
            console.log(JSON.stringify(response));

            if (xhr.status === 200) {
                //정상통신일떄
                if (response.resultCode === 200) {
                    if (isApp) {
                        //당첨정보 로컬 스토리지 삭제
                        $.jStorage.deleteKey("eventWinningData");
                    } else {
                        //세션정보 삭제
                        sessionStorage.clear();
                    }
                    //[DTWS-745]
                    // if (isPcityEvent) {
                    //     let couponCheckUrl = is.concatStr("/web-event/nft/nft-history.html?eventId=", eventId, "&winningType=NFTCP");
                    //         is.showCommonPopup(1, "successGiveAwaySave", is.createCommonPopupBtnOpt(is.getString("CONFIRM"), function() {
                    //             is.goPage(couponCheckUrl, true);
                                // location.replace(couponCheckUrl);
                            // })
                        // );
                        // return;
                    // } else {
                        is.showCommonPopup(1, "successGiveAwaySave", is.createCommonPopupBtnOpt(is.getString("CONFIRM"), isApp ? ocbApp.requestCloseWindow : is.windowClose));
                        return;
                    // }
                }
                //당첨버튼 더블클릭 방지(SS-20192)
                if (response.resultCod !== 200) {
                    $('#saveBtn').attr('disabled', false);
                }

                //이벤트 정보가 없을때
                if (response.resultCode === 801 || response.resultCode === 802) {
                    is.showCommonPopup(1, "noEventResult");
                    return;
                }
                //당첨정보가 없을때
                if (response.resultCode === 817) {
                    is.showCommonPopup(1, "notWinningResult");
                    return;
                }
                //경품수 제한 에러일때
                if (response.resultCode === 816) {
                    let limitCount = response.result.limitCount;
                    $.innerValueById("limitCount", limitCount);
                    $.innerValueById("isLimit", "true");

                    _confirmModalShow("limitGiveAway");
                    //is.showCommonPopup(1, "limitGiveAway");
                    return;
                }
                //기프티콘 발송 에러일때
                if (response.resultCode === 821) {
                    is.showCommonPopup(1, "gifticonSendError");
                    return;
                }

                if (Number(response.resultCode) == 825) {
                    is.showCommonPopup(1, "giveAwaySaveErrorByName");
                    return;
                }

                if (Number(response.resultCode) == 826) {
                   is.showCommonPopup(1, "giveAwaySaveErrorByPhoneNumber");
                    return;
                }

                if (Number(response.resultCode) == 827) {
                    is.showCommonPopup(1, "giveAwaySaveErrorByAddress");
                    return;
                }

                if (Number(response.resultCode) == 829) {
                    is.showCommonPopup(1, "giveAwaySaveErrorByAgeLimit");
                    return;
                }

                if (Number(response.resultCode) == 823) {
                    is.showCommonPopup(1, "giveAwaySaveErrorByBirthDay");
                    return;
                }

                if (Number(response.resultCode) == 832) {
                    is.showCommonPopup(1, "giveAwaySaveErrorByBirthDayInSpecialChar");
                    return;
                }

                //2022.7.7 - jira : SS-20070 
                if (Number(response.resultCode) == 831) {
                    is.showCommonPopup(1, "giveAwaySaveError");
                    return;
                }

                if (Number(response.resultCode) == 833) {
                    is.showCommonPopup(1, "giveAwaySaveErrorByButton");
                    return;
                }
                //2022.5.30 - 당첨로그를 url로 들어와 중복당첨정보가 저장되는 에러 처리 ( jira : SS-20023 )
                if (Number(response.resultCode) == 834) {
                    is.showCommonPopup(1, "abnormalGiveAwayPageConnection");
                    return;
                }
                //비밀번호 기능 수정 - NFT 기능 고도화 과련 추가 (SS-19998)
                // if (Number(response.resultCode) == 836) {
                //     let title = isSubscription ? "응모확인" : "당첨확인";
                //     _confirmModalShow2(title, "당첨조회 비밀번호는 알파벳,숫자,특수문자($@$!%*#?&) 조합 6자리 이상만 가능합니다.");
                //     return;
                // }
                if (Number(response.resultCode) == 841) {
                    is.showCommonPopup(1, "giveAwaySaveErrorByNftLimit");
                    return;
                }

                if (Number(response.resultCode) === 863) {
                    is.showCommonPopup(1, "giveAwaySaveError");
                    return;
                }
                
                if (Number(response.resultCode) == 1201) {
                    is.showCommonPopup(1, "gifticonSendError");
                    return;
                }
            }
            //통신에러일떄
            if (xhr.status !== 200) {
                //당첨버튼 더블클릭 방지(SS-20192)
                $('#saveBtn').attr('disabled', false);
                
                is.showCommonPopup(1, "commonError");
                return;
            }
           
            
        }).fail(function(xhr, status, error) {
            var response = JSON.parse(xhr.responseText);
            if (xhr.status === 400) {
                //Valid 관련 에러 처리 
                if (Number(response.resultCode) > 2000) {
                    //세션정보 삭제
                    sessionStorage.clear();

                    is.showCommonPopup(1, "giveAwayPageConnectionError");

                    //당첨버튼 더블클릭 방지(SS-20192)
                    $('#saveBtn').attr('disabled', false);
                    return;
                }
            }
            //당첨버튼 더블클릭 방지(SS-20192)
            $('#saveBtn').attr('disabled', false);
            //에러 알림창
            is.showCommonPopup(1, "commonError");
        });
        return;
    });

    // 우편번호 찾기 화면을 넣을 element
    let element_layer = document.getElementById('layer');

    //다음 우편번호 검색 팝업
    let _openZipCodePopup = function() {
       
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
                $("#zipCode").val(data.zonecode);
                //기본 주소 입력
                $("#addressLi").addClass("on");
                $("#address").val(roadAddr);

                _closeDaumPostcode();
            },

            width : '100%',
            height : '100%',
            maxSuggestItems : 5
            
        }).embed(element_layer);
        //.open();

        // iframe을 넣은 element를 보이게 한다.
        element_layer.style.display = 'block';

        // iframe을 넣은 element의 위치를 화면의 가운데로 이동시킨다.
        _initLayerPosition();
    }

    // 브라우저의 크기 변경에 따라 레이어를 가운데로 이동시키고자 하실때에는
    // resize이벤트나, orientationchange이벤트를 이용하여 값이 변경될때마다 아래 함수를 실행 시켜 주시거나,
    // 직접 element_layer의 top,left값을 수정해 주시면 됩니다.
    let _initLayerPosition = function(){
        var width = 300; //우편번호서비스가 들어갈 element의 width
        var height = 400; //우편번호서비스가 들어갈 element의 height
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
    let _closeDaumPostcode = function () {
        // iframe을 넣은 element를 안보이게 한다.
        element_layer.style.display = 'none';
    }

    //만 나이 계산 함수
    // let _calcAge = function(birth) {
    //     let date = new Date();
    //     let year = date.getFullYear();
    //     let month = (date.getMonth() + 1);
    //     let day = date.getDate();

    //     if (month < 10) month = '0' + month;
    //     if (day < 10) day = '0' + day;

    //     let monthDay = month + day;

    //     birth = birth.replace('-', '').replace('-', '');

    //     let birthdayy = birth.substr(0, 4);
    //     let birthdaymd = birth.substr(4, 4);
    //     let age = monthDay < birthdaymd ? year - birthdayy  : year - birthdayy;
        
    //     return age;
    // }

    //모달 팝업 이벤트
    let _confirmModalShow = function(mentType) {
        $("#modal").show();
        if (mentType !== undefined) {
            
            //경품수령 횟수 제한에 걸렸을때 예외처리
            if (mentType === "limitGiveAway") {
                var limitCount = $("#limitCount").val();
                //let plusLimitCount = Number(limitCount) + 1;
                $("#modalTitle").html(is.getString("PRIZE_RECEIPT_NOTIFICATION"));
                $("#modalContents").html(is.getStringData("SAM_PARTICIPANT_CRITERIA_PRIZE_COUNT_ERROR", limitCount));
                // is.putPvLog(is.getPvLogParams("0", "/main/popup", undefined, undefined, "5")); // DTWS-399
            }

            //응모형이 아닐때
            if (!isSubscription) {
                //경품수령 횟수 제한이 아날때
                if (mentType !== "limitGiveAway") {
                    let ment = is.ment(mentType);
                    let resultJsonObj = JSON.parse(ment);
                    let title = resultJsonObj.title;
                    let content = resultJsonObj.content;

                    $("#modalTitle").html(title);
                    $("#modalContents").html(content); 
                }
            } else {
                //응모형일때
                //경품수령 횟수 제한이 아날때
                if (mentType !== "limitGiveAway") {
                    let ment = is.ment(mentType);
                    let resultJsonObj = JSON.parse(ment);
                    //let title = resultJsonObj.title;
                    let content = resultJsonObj.content;

                    $("#modalTitle").html(is.getString("CHECK_APPLY"));
                    $("#modalContents").html(content); 
                }
                    
            }
        }
    }

    const _closeModal = function() {
        //DTWS-92 
        $.hideElement("#modal"); 
        window.close();
    }

    // ======================= 버튼 클릭 이벤트 바인딩 ===========================//
    //저장버튼 클릭 이벤트
    //is.clickEvent("#saveBtn", _saveGiveAway);

    //다음 주소검색 팝업 클릭 이벤트
    $(document).on("click", "#searchZipCode, #zipCode", function() {
        _openZipCodePopup();
    });

    //다음 주소검색 닫기 클릭 이벤트
    $(document).on("click", "#btnCloseLayer", function() {
        _closeDaumPostcode();
    })
    
    //모달 확인버튼
    is.clickEvent("#modalBtn", _closeModal);

    //[DTWS-115]당첨정보입력페이지 뒤로가기 클릭 시 안내 팝업 미노출
    $(document).on("click", ".contents_input", function() {
        history.pushState(null, document.title, location.href)
    });
    //is.clickEvent(".contents_input", );

    // 상단 우측 X 버튼 이벤트. DTWS-61
    $(document).on("click", "#giveAwayClose", function() {
        is.showCommonPopup(2, "closeGiveAwayPage", is.createCommonPopupBtnOpt(is.getString("ENTER_AGAIN"), undefined), is.createCommonPopupBtnOpt(is.getString("GIVING_UP_WINNING"), is.windowClose));
    })

    // ======================= 버튼 클릭 이벤트 바인딩 ===========================//


    //전화번호 입력 시 숫자만 입력되도록 처리
    $(document).on("keypress", "#phoneNumber", function(e) {
    //$("#phoneNumber").keypress(function(event) {
        if(e.key === '.' || e.key === '-') {
            return false;
        }
        // const phoneNumber = is.getValueById("phoneNumber");
        // if (phoneNumber.length > 13) {
        //     return false;
        // }
    });

    $(document).on("keyup", "#userBirth", function() {
        const inputValue = $(this).val();
        let RegExp = /[\{\}\[\]\/?.,;:|\)*~`!^\-_+┼<>@\#$%&\'\"\\\(\=]/gi;	//정규식 구문
        if (inputValue.length > 8) {
            alert(is.getString("CHECK_BIRTHDAY_MSG"));
            $(this).val(inputValue.substring(0, inputValue.length - 1));
            return;
        }
        if (RegExp.test(inputValue)) {
            alert(is.getString("SPECIAL_CHARACHTER_ERROR"));
            $(this).val(inputValue.replace(RegExp, ""));
            return;
        } 
        
    });

    //생년월일 형식 체크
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
    }

    //핸드폰번호 형식 체크
    let _isPhoneNumber = function(phoneNumber) {
        let regPhone = /^01([0|1|6|7|8|9])-?([0-9]{3,4})-?([0-9]{4})$/;
        return regPhone.test(phoneNumber);
    }

    //뒤로가기 버튼 바인딩 시작 
    if (isApp) {
        var Register = new Object(); 
        if (osType == 'aos') { 
            //안드로이드 하단 백키 컨트롤
            OcbAndroidJS.registerBackKeyListener('give.onBackKeyListener');
            
            Register.onBackKeyListener = function() {
                var before = window.history.length; 
                var after = window.history.length;
                if (after > 1) {
                     setTimeout(function() {
                        is.showCommonPopup(2, "closeGiveAwayPage", is.createCommonPopupBtnOpt(is.getString("ENTER_AGAIN"), undefined), is.createCommonPopupBtnOpt(is.getString("GIVING_UP_WINNING"), ocbApp.requestCloseWindow));
                        return;
                    }, 100);  
                } 
            };
        }
    
        //상단 < 뒤로가기 버튼 이벤트 리스너
        Register.onBackButtonListener = function() {
            is.showCommonPopup(2, "closeGiveAwayPage", is.createCommonPopupBtnOpt(is.getString("ENTER_AGAIN"), undefined), is.createCommonPopupBtnOpt(is.getString("GIVING_UP_WINNING"), ocbApp.requestCloseWindow));
            return;
        };
    
        //상단 < 뒤로가기 버튼 클릭 이벤트
        if (osType == 'aos') { 
            OcbTitleViewJS.registerBackButtonListener('give.onBackButtonListener');
        } else { 
            OcbiOSTitleViewJS.registerBackButtonListener('give.onBackButtonListener');
        }
        //뒤로가기 버튼 바인딩 끝 
        
        window.give.onBackButtonListener = Register.onBackButtonListener;
        window.give.onBackKeyListener = Register.onBackKeyListener;
    }
    
    _getWinningButtonDetail();

    let starbucksInit = function (){
        // $.showElement("#starbucksAttendCodePopupSection");
        let starbucksEventInfoString = window.localStorage.getItem("starbucksEventInfo");
        let starbucksEventInfo = {};
        if(starbucksEventInfoString) {
            starbucksEventInfo = JSON.parse(starbucksEventInfoString);
            if(starbucksEventInfo.eventId === eventId) {
                isStarbucks = true;
                $(".starbucksHtml").hide();
            }
        }
    };

    $(document).ready(function () {
        is.getStringAll();
        starbucksInit();
    });


}(jQuery, window, document));
