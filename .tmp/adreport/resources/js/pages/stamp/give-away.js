/*
 * ADReport Mobile
 * common javascript file
 * License: SK planet wholly owned
 */
(function ($, window, document, undefined) {
    
    const giveAwayInputTemplate = Handlebars.compile($("#giveAwayInputTemplate").html());
    const giveAwayEtcInputTemplate = Handlebars.compile($("#giveAwayEtcInputTemplate").html());
    const personalInfoAgreementTemplate = Handlebars.compile($("#personalInfoAgreementTemplate").html());
    const isApp = is.isApp();
    const stampEventInfo = JSON.parse($.jStorage.get("stampEventBaseInfo"));
    const eventId = stampEventInfo.eventId;
    const stampAuthInfo = is.getStampAuth(eventId);
    const attendType = stampAuthInfo.attendType;
    // const arEventWinningButtonId = 2484;
    let eventWinningData = null;

    if (isApp) {
        eventWinningData = JSON.parse($.jStorage.get("eventWinningData"));
        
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
        history.pushState(null, document.title, location.href);
        //뒤로가기 이벤트 등록
        window.addEventListener("popstate", function(event) {    
            is.showCommonPopup(2, "closeGiveAwayPage", is.createCommonPopupBtnOpt("다시입력", null), is.createCommonPopupBtnOpt("당첨포기", is.windowClose));
        });
        //당첨 결과 세션 정보
        eventWinningData = JSON.parse(sessionStorage.getItem("eventWinningData"));
    }

    //필수값 없으면 에러처리
    if (eventWinningData) {
        if (!(eventWinningData.stpGiveAwayId && eventWinningData.arEventWinningId && eventWinningData.arEventWinningButtonId && eventWinningData.stpEventLogWinningId)) {
            is.showCommonPopup(1, "giveAwayPageConnectionError", is.createCommonPopupBtnOpt(undefined, is.historyBack));
            return;
        } 
    } else {
        is.showCommonPopup(1, "giveAwayPageConnectionError", is.createCommonPopupBtnOpt(undefined, is.historyBack));
        return;
    }
    
    //당첨입력 버튼 정보 가져오기
    const _getGiveawaySaveInfo = function() {
        let apiUrl = is.stampApiUrl.WINNING_BTN_DETAIL;
        apiUrl = apiUrl.replace("{arEventWinningButtonId}", eventWinningData.arEventWinningButtonId);

        is.getFetch(apiUrl, _getGiveawaySaveInfoCallback)
    }
    //당첨입력 버튼 정보 가져오기 콜백
    const _getGiveawaySaveInfoCallback = function(res) {
        console.log("🚀 ~ res:", res)
        if (!res) {
            is.showCommonPopup(1, "commonError");
            return;
        }
        const resultCode = res.resultCode;
        
        if (is.isEqual(resultCode, 200)) {
            const result = res.result;
            //console.log("🚀 ~ result:", result);

            const buttonInfo = result.buttonInfo;
            $("#giveAwayFormDiv").html(giveAwayInputTemplate(buttonInfo));

            //참여종류가 핸드폰일때 핸드폰번호 주입
            if (is.isEqual(attendType, "MDN")) {
                $.innerValueById("phoneNumber", stampAuthInfo.mdn);
                $("#phoneNumber").parent().removeClass("-ready");
                $("#phoneNumber").attr("disabled", true);
            }

            //추가입력 버튼
            const arEventWinningButtonAddList = result.arEventWinningButtonAddList;
            if (arEventWinningButtonAddList.length > 0) {
                $("#giveAwayFormDiv").append(giveAwayEtcInputTemplate(arEventWinningButtonAddList));
            }

            //개인정보 수집항목 값
            let personalDataStr = "";
            if (buttonInfo.deliveryNameYn)        personalDataStr += is.concatStr(is.getString("NAME_1"), ",");
            if (buttonInfo.deliveryPhoneNumberYn) personalDataStr += is.concatStr(is.getString("CELL_PHONE_NUMBER"), ",");
            if (buttonInfo.deliveryBirthYn)       personalDataStr += is.concatStr(is.getString("BRITHDAY") + ",");
            if (buttonInfo.deliveryAddressYn)     personalDataStr += is.concatStr(is.getString("ADDRESS"));
            if (personalDataStr) {
                $.innerText(".personal_info_list", personalDataStr.replace(/,\s*$/, ""));
            }
            
            
            //법률정보
            const stampEventPanInfo = result.stampEventPanInfo;
            if(stampEventPanInfo.informationProvisionAgreementTextSetting === "Y") {
                $("#termList").html(personalInfoAgreementTemplate(stampEventPanInfo));
                $(".adminTermListArea").show();
            }

            //입력항목 포커스 아웃일때 이벤트
            $(document).on("focusout", ".info", function(){
                let saveBtnDisplayOn = true;
                $(".info").each(function(){
                    const $this = $(this);
                    const isParentInvalId = $this.parent().hasClass("invalid");
                    if(!$this.val() || isParentInvalId){
                        saveBtnDisplayOn = false;
                        return;
                    }
                });
                //하단 저장버튼 디스플레이 여부
                if(saveBtnDisplayOn){
                    $("#giveAwaySaveBtn").removeAttr("disabled");
                } else {
                    $("#giveAwaySaveBtn").attr("disabled", true);
                }

                const inputValue = $(this).val();
                const inputId = $(this).attr("id");
                let errorMent = null;

                if(!inputValue){
                    const defaultErrorMent = $(this).data("default-error-ment");
                    $(this).closest("div").addClass("invalid");
                    $(this).closest("div").next("p").addClass("active").text(defaultErrorMent);
                } else {
                    //생년월일 조건
                    if (is.isEqual(inputId, "memberBirth")) {
                        //생년월일 자리수 확인
                        if (inputValue.length < 8 || inputValue.length > 8) {
                            errorMent = "생년월일은 8자리입니다. 다시 입력해 주세요.";
                        } else {
                            //생년월일 형식 확인
                            if (!is.isBirthday(inputValue)) {
                                errorMent = "생년월일 형식에 맞지않습니다. 다시 입력해주세요.(입력예 : 19700910)";
                            } else {
                                //생년월일 15세미만 확인
                                if (is.calcAge(inputValue) < 15) {
                                    errorMent = "만 14세미만의 경품제공을 위한 개인정보 제공은 불가능합니다. 법정대리인을 통해 이용하시기 바랍니다.";
                                }
                            }
                        }
                    }
                    //핸드폰 조건
                    // if (is.isEqual(inputId, "phoneNumber")) {
                    //     //핸드폰 11자리 미만 확인
                    //     if (inputValue.length < 14) {
                    //         errorMent = "14자 내의 숫자 입력만 가능합니다.";
                    //     } else {
                    //         //핸드폰 입력 형식 확인
                    //         if (!is.isPhoneNumber(inputValue)) {
                    //             errorMent = "전화번호가 형식에 맞지않습니다. 다시 입력해 주세요.";
                    //         }
                    //     }
                    // }
                    
                    if (errorMent) {
                        //에러 문구가 있으면 에러문구 뷰 처리
                        $(this).closest("div").addClass("invalid");
                        $(this).closest("div").next("p").addClass("active").text(errorMent);
                        $("#giveAwaySaveBtn").attr("disabled", true);
                    } else {
                        //에러 문구가 없으면 에러문구 삭제 처리
                        $(this).closest("div").removeClass("invalid");
                        $(this).closest("div").next("p").removeClass("active");
                    }
                }
            });

            //입력항목 포커스 인 일때 이벤트
            $(document).on("focusin, keydown, keyup", "#giveAwayFormDiv .form_floting input", function(){
                let saveBtnDisplayOn = true;
                $(this).closest("div").next("p").removeClass("active");
                $(this).closest("div").removeClass("invalid");
                $(".info").each(function(){
                    const $this = $(this);
                    const isParentInvalId = $this.parent().hasClass("invalid");
                    if(!$this.val() || isParentInvalId){
                        saveBtnDisplayOn = false;
                        return;
                    }
                });
                if(saveBtnDisplayOn){
                    $("#giveAwaySaveBtn").removeAttr("disabled");
                } else {
                    $("#giveAwaySaveBtn").attr("disabled", true);
                }
            });

            $(".form_floting .input").click(function(){
                $(this).parent().addClass('-spot');
                if($(this).parent().hasClass('-ready')){
                    $(this).parent().removeClass('-ready');
                }
            });
            $(".form_floting .input").blur(function(){
                $(this).parent().removeClass('-spot');
                if($(this).val()){
                    $(this).parent().removeClass('-ready');
                }else{
                    $(this).parent().addClass('-ready');
                }
            });
        } else {
            is.showCommonPopup(1, "commonError");
            return;
        }
    }

    _getGiveawaySaveInfo();


    //경품 저장 버튼 이벤트
    $(document).on("click", "#giveAwaySaveBtn", function() {
        const name          = is.getValueById("name");
        const memberBirth   = is.getValueById("memberBirth");
        const phoneNumber   = is.getValueById("phoneNumber");
        const zipCode       = is.getValueById("zipCode");
        const address       = is.getValueById("address");
        const addressDetail = is.getValueById("addressDetail");
        let paramData = {};
        
        paramData.eventId                = stampEventInfo.eventId;
        paramData.stpGiveAwayId          = eventWinningData.stpGiveAwayId;
        paramData.arEventWinningId       = eventWinningData.arEventWinningId;
        paramData.stpEventLogWinningId   = eventWinningData.stpEventLogWinningId;
        paramData.arEventWinningButtonId = eventWinningData.arEventWinningButtonId;

        if (name)          paramData.name = name;
        if (memberBirth)   paramData.memberBirth = memberBirth;
        if (phoneNumber)   paramData.phoneNumber = phoneNumber;
        if (zipCode)       paramData.zipCode = zipCode;
        if (address)       paramData.address = address;
        if (addressDetail) paramData.addressDetail = addressDetail;

        const etcLenth = $("input[name=etcInput]").length;
        //기타항목있을때
        if (etcLenth > 0) {
            let giveAwayDeliveryButtonAddInputList = [];
            $("input[name=etcInput]").each(function() {
                $this = $(this);
                const arEventWinningButtonAddId = $this.data("ar-event-winning-button-add-id");
                const value = $this.val();
                let buttonAddParam = {};
                buttonAddParam.arEventWinningButtonAddId = arEventWinningButtonAddId;
                buttonAddParam.fieldValue = value;
                giveAwayDeliveryButtonAddInputList.push(buttonAddParam);
            });
            //기타 항목 값 주입
            paramData.giveAwayDeliveryButtonAddInputList = giveAwayDeliveryButtonAddInputList;
        }
        //더블클릭 방지
        $('#giveAwaySaveBtn').attr("disabled", true);

        const apiUrl = is.stampApiUrl.GIVE_AWAY_SAVE;
        is.postFetch(apiUrl, paramData, _giveAwaySaveCallback)
    });

    const _giveAwaySaveCallback = function(res) {
        console.log("🚀 ~ res:", res)
        if (res) {
            const resultCode = res.resultCode;
            if (is.isEqual(resultCode, 200)) {
                is.showCommonPopup(1, "successStampGiveAwaySave", is.createCommonPopupBtnOpt("확인", isApp ? ocbApp.requestCloseWindow : is.windowClose))
            } else {
                $('#giveAwaySaveBtn').attr("disabled", false);

                let alertType = null;
                let winningLimitCnt = 0;
                switch (Number(resultCode)) {
                    case 816 :
                        alertType = "limitGiveAway";    //경품수령 횟수 제한에 걸렸을때
                        winningLimitCnt = response.result.limitCount;
                        break;
                    case 817 :
                        alertType = "notWinningResult";  //당첨정보가 없을때
                        break;
                    case 821 :   
                        alertType = "gifticonSendError"; //기프티콘 발송 에러일때
                        break;
                    case 825 :   
                        alertType = "giveAwaySaveErrorByName"; //기프티콘 발송 에러일때
                        break;
                    case 826 :   
                        alertType = "giveAwaySaveErrorByPhoneNumber"; 
                        break;
                    case 827 :   
                        alertType = "giveAwaySaveErrorByAddress"; 
                        break;
                    case 829 :   
                        alertType = "giveAwaySaveErrorByAgeLimit"; 
                        break;
                    case 823 :   
                        alertType = "giveAwaySaveErrorByBirthDay"; 
                        break;
                    case 832 :   
                        alertType = "giveAwaySaveErrorByBirthDayInSpecialChar"; 
                        break;
                    case 831 :   
                        alertType = "giveAwaySaveError"; 
                        break;
                    case 833 :   
                        alertType = "giveAwaySaveErrorByButton"; 
                        break;
                    case 834 :   
                        alertType = "abnormalGiveAwayPageConnection"; 
                        break;
                    case 841 :   
                        alertType = "giveAwaySaveErrorByNftLimit"; 
                        break;
                    case 863 :   
                        alertType = "giveAwaySaveError"; 
                        break;
                    case 869 :   
                        alertType = "stampGiveAwayIsNull"; 
                        break;
                    case 1201 :   
                        alertType = "gifticonSendError"; 
                        break;
                    default :
                        alertType = "commonError"; 
                        break;
                }
                if (is.isEqual(alertType, "limitGiveAway")) {
                    const title = "경품 중복 당첨";
                    const content = "이미 " + winningLimitCnt + "회 이상 경품이 당첨이 되어 " + (Number(winningLimitCnt) + 1) +"회차 당첨이 불가능합니다.";
                    is.showCustomCommonPopup(1, title, content, is.createCommonPopupBtnOpt("확인", is.windowClose));
                }
                is.showCommonPopup(1, alertType);
                return;
            }
        }
    }

    //우편번호 버튼
    $(document).on("click", "#zipCodeSearchBtn", function() {
        is.openDaumZipcodePopup("zipCode", "address", true);
    });

    //다음 우편번호 닫기 
    $(document).on("click", "#btnCloseLayer", function() {
        is.closeDaumZipcodePopup();
    });

    //입력 영역 뒤로가기 히스토리 이벤트 등록
    $(document).on("click", ".input", function() {
        history.pushState(null, document.title, location.href)
    });

    //닫기 버튼 이벤트
    $(document).on("click", "#giveAwayClose", function() {
        is.showCommonPopup(2, "closeGiveAwayPage", is.createCommonPopupBtnOpt("다시입력", undefined), is.createCommonPopupBtnOpt("당첨포기", is.windowClose));
    })

    //생년월일, 핸드폰번호 입력 자리수 제한
    $(document).on("keypress", "#memberBirth, #phoneNumber", function(e) {
        const id = $(this).attr("id");
        const value = $(this).val();
        //생년월일
        if (is.isEqual(id, "memberBirth")){
            if (value.length >= 8) {
                return false;
            }
        }
        //핸드폰번호
        // if (is.isEqual(id, "phoneNumber")){
        //     if (value.length >= 14) {
        //         return false;
        //     }
        // }
    });


}(jQuery, window, document));




