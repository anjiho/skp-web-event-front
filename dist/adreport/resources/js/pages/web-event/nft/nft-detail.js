/*
 * ADReport Mobile
 * common javascript file
 * License: SK planet wholly owned
 */
(function ($, window, document, undefined) {

    const nftRepositoryDetailTemplate = Handlebars.compile($("#nftRepositoryDetailTemplate").html());
    const couponRepositoryDetailTemplate = Handlebars.compile($("#couponRepositoryDetailTemplate").html());

    const qs = is.parseQuery();
    let winningType = "";
    let inactiveThumbnailUrl = "";
    let nftRepositoryId = 0;
    const isApp = is.isApp();

    if (isApp) {
        const paramData = JSON.parse(qs.paramData);
        if (paramData) {
            winningType = paramData.winningType;
            nftRepositoryId = paramData.nftRepositoryId;
        }
    } else {
        const eventSessionData = sessionStorage.getItem("eventSessionData");
        if (!eventSessionData) {
            is.showCommonPopup(1, "pageAbnormalConnectionError", is.createCommonPopupBtnOpt(undefined, is.historyBack));
            return;
        } else {
            winningType = JSON.parse(eventSessionData).winningType.toUpperCase();
            nftRepositoryId = sessionStorage.getItem('nftRepositoryId');
        }
    }

    //[DTWS-745]
    let isPcityEvent = false;
    const pcityEventInfo = JSON.parse(localStorage.getItem("pcityEventInfo"));
    if (pcityEventInfo) {
        isPcityEvent = true;
    }

    //NFT, 쿠폰 상세정보 API
    const _searchDetailNftRepository = function(nftRepositoryId) {
        if (!nftRepositoryId) {
            is.showCommonPopup(1, "commonError");
            return;
        }

        let apiUrl = '';
        
        if (winningType === 'NFT')        apiUrl = '/api/v1/web-event-front/nft-repository/search/' + nftRepositoryId;
        else if (winningType === 'NFTCP') apiUrl = '/api/v1/web-event-front/coupon-repository/search/' + nftRepositoryId;

        is.getFetch(apiUrl, _searchDetailNftRepositoryCallback);
    }
    //NFT, 쿠폰 상세정보 API 콜백
    const _searchDetailNftRepositoryCallback = function(res) {
        if (res) {
            const resultCode = res.resultCode;
            if (resultCode === 200) {
                let resultData = res.result.couponDetailInfo;
                console.log('resultData: ', res.result);
                let benefitData = res.result.benefitInfo;
                if (benefitData) {
                    resultData.benefitInfo = benefitData;
                }
                
                //NFT일떄
                if (winningType === "NFT") {
                    $.innerText("#title", is.getString("NFT_DETAIL"));
                    $.showElement('#nftRepositoryDetailTemplateDiv');
                    $("#nftRepositoryDetailTemplateDiv").html(nftRepositoryDetailTemplate(resultData));

                    // 기타 설명이미지 표시 처리
                    if (resultData.etcDescImgSettingYn === "Y") {
                        $("#etcDescImgUrlArea").show();
                        $("#etcDescImgUrl").attr("src", resultData.etcDescImgUrl);
                    }
                }
                //쿠폰일떄
                if (winningType === 'NFTCP') {
                    $.innerText("#title", is.getString("COUPON_DETAIL"));
                    if(isPcityEvent){
                        $.innerText("#title", is.getString("P_CITY_DETAIL"));
                    }
                    $.showElement('#couponRepositoryDetailTemplateDiv');
                    $("#couponRepositoryDetailTemplateDiv").html(couponRepositoryDetailTemplate(resultData));

                    //비활성화 썸네일
                    inactiveThumbnailUrl = resultData.nftInactiveImgUrl;

                    const isUse = resultData.isUse;
                    
                    //사용하지 않은 상태일때
                    if (!isUse) {
                        $.showElement('#couponUsePopupConfirmBtn');
                    }
                    //사용완료된 상태일때
                    if (isUse) {
                        $('.useCouponBtn').removeAttr('href');
                        $('.useCouponBtn').html(is.getString("USED")).css('background', '#BBB');
                    }

                    //바코드 출력 여부
                    const barcodeViewYn = resultData.repositoryBarcodeViewYn; 
                    
                    //랜덤 텍스트 출력 여부 
                    const barcodeRandomViewYn = resultData.repositoryRandomViewYn; 
                    
                    //사용버튼 표현 여부 
                    const buttonViewYn = resultData.repositoryButtonSettingYn; 
                    
                    //쿠폰코드
                    const counponCode = resultData.nftCouponId; 

                    //바코드 이미지 출력 - 바코드를 보여줄때만 표현 (서베이고 기능 고도화 관련 수정)

                    if (isPcityEvent) {
                        $(".detail_title").hide();
                    }

                    $(".couponInfoArea").hide();
                    $(".barcode").hide();
                    $(".barcodeRandomViewArea").hide();
                    $(".useCouponBtn").hide();

                    if (barcodeViewYn === "Y") {    // 바코드
                        let isShowHRI = false;
                        $("#barcodeImg").barcode(counponCode, "code128", {
                            barWidth: 1.8,
                            barHeight: 80,
                            bgColor: "#ffffff",
                            showHRI: isShowHRI
                        });
                        $(".barcode").show();
                        $(".couponInfoArea").show();
                    }

                    if (barcodeRandomViewYn === "Y" && counponCode) {   // 난수번호
                        $(".barcodeRandomViewArea").show();
                        $(".couponInfoArea").show();
                    }

                    if (buttonViewYn && buttonViewYn === "Y") {   // 사용하기 버튼
                        $(".useCouponBtn").show();
                        $(".couponInfoArea").show();
                    }

                    /*
                    if (barcodeViewYn === "Y" && counponCode) {
                        let isShowHRI = false;
                        //랜덤 텍스트 출력이 "Y" 이면 바코드 아래 난수 표현
                        if (barcodeRandomViewYn === "N") {
                            $.hideElement(".barcodeRandomViewArea");
                        } 
                        $("#barcodeImg").barcode(counponCode, "code128", {barWidth: 1.8, barHeight: 80, bgColor: "#ffffff", showHRI:isShowHRI});
                        $.showElement(".barcode");
                    } else if (barcodeViewYn === "N" && barcodeRandomViewYn === "N") {
                        $(".barcodeRandomViewArea").parent().parent().hide();
                    } else {
                        if (barcodeRandomViewYn === "Y") {
                            $.hideElement(".barcode");
                        } else {
                            $.hideElement(".barcode");
                        }
                    }

                    //사용버튼을 사용안할때 삭제처리
                    if (!buttonViewYn || buttonViewYn === "N") {
                        $.hideElement(".useCouponBtn");
                    }*/

                    //바코드 이미지 출력과 사용버튼 표현 여부가 전부 "N" 이면 바코드 출력 영역을 전체를 삭제처리
                    // if (barcodeViewYn === "N" && buttonViewYn === "N") {
                    //     $.hideElement(".win");
                    // }

                    // 기타 설명이미지 표시 처리
                    if (resultData.etcDescImgSettingYn === "Y") {
                        $("#etcDescImgUrlArea").show();
                        $("#etcDescImgUrl").attr("src", resultData.etcDescImgUrl);
                    }
                }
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
    }

    //쿠폰 사용하기 API
    const _useCoupon = function() {
        const apiUrl = "/api/v1/web-event-front/coupon-repository/use";

        const params = {
            couponRepositoryId: nftRepositoryId
        }
        is.postFetch(apiUrl, params, _useCouponCallback);
    }

    //쿠폰 사용하기 API 결과 callback
    const _useCouponCallback = function(res) {
      
        if (res) {
            //통신 결과 코드
            const resultCode = res.resultCode;
            
            //정상 통신이면 
            if (resultCode <= 204) {
                const resultData = res.result;
                
                //통신 결과 값이 있으면
                if (resultData) {
                
                    //팝업창 닫기
                    $.hideElement('#couponUsePopup');
                
                    //used 클래스 변경
                    $('.useCouponBtn').html(is.getString("USED")).removeAttr('href').css('background', '#BBB');
                    $('.img_wrap img').attr('src', inactiveThumbnailUrl);

                } else {
                    $.hideElement("#couponUsePopup");
                    
                    //에러 알림창
                    is.showCommonPopup(1, "commonError");
                    return;  
                }
            } else {
                $.hideElement("#couponUsePopup");
                
                //에러 알림창
                is.showCommonPopup(1, "commonError");
                return;  
            }
        }
    };

    //사용하기 버튼
    $(document).on("click", ".useCouponBtn", function () {
        let attr = $(".useCouponBtn").attr("href");
        if (attr) {
            // is.putPvLog(is.getPvLogParams("0", "/main/locker/list/detail/popup")); // DTWS-399
            $.showElement('#couponUsePopup');
        }
    });

    // 복사하기 버튼
    $(document).on("click", ".copyBtn", function () {
        let couponId = $(".barcodeRandomViewArea").data("coupon-id");
        is.copyToClipboard(couponId);
    });

    //쿠폰 사용하기 팝업 > 취소 버튼
    $(document).on("click", "#couponUsePopup .layer_popup .btn .grey", function () {
        $.hideElement('#couponUsePopup');
    });

    //쿠폰 사용하기 팝업 > 쿠폰 사용 확인 버튼
    $(document).on("click", "#couponUsePopup .layer_popup .btn .confirm", function () {
        _useCoupon();
    });

    //쿠폰 사용하기 팝업 > 쿠폰 사용 확인 버튼
    $(document).on("click", "#couponUsePopup .layer_popup .btn .used", function () {
        //alert('이미 사용이 완료된 쿠폰입니다.');
        is.showCommonPopup(1, "usedCoupon");
    });

    // $(document).ready(function(){
    if (winningType) {
        _searchDetailNftRepository(nftRepositoryId);
    }

    $(document).ready(function (){
        is.getStringAll();
    });
   
}(jQuery, window, document));
