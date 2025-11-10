/*
 * ADReport Mobile
 * common javascript file
 * License: SK planet wholly owned
 */
(function ($, window, document, undefined) {

    const couponDetailTemplate = Handlebars.compile($("#couponDetailTemplate").html());
    const qs = is.parseQuery();
    const isApp = is.isApp();

    const stampEventInfo = JSON.parse($.jStorage.get("stampEventBaseInfo"));
    let eventId = stampEventInfo.eventId;
    let smsAuthInfo = null;
    let eventSessionDataParser = null;
    
    //NFT, 쿠폰 상세정보 API
    const _searchDetailNftRepository = function() {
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

        let nftRepositoryId = 0;

        if (isApp) {
            const paramData = JSON.parse(qs.paramData);
            if (paramData) {
                nftRepositoryId = paramData.nftRepositoryId;
            }
        } else {
            nftRepositoryId = sessionStorage.getItem('nftRepositoryId');
        }

        if (!nftRepositoryId) {
            is.showCommonPopup(1, "commonError");
            return;
        }
        
        let apiUrl = is.stampApiUrl.COUPON_DETAIL;
        apiUrl = apiUrl.replace("{nftRepositoryId}", nftRepositoryId);

        is.getFetch(apiUrl, _searchDetailNftRepositoryCallback);
    }
    //NFT, 쿠폰 상세정보 API 콜백
    const _searchDetailNftRepositoryCallback = function(res) {
        if (res) {
            const resultCode = res.resultCode;
            if (is.isEqual(resultCode, 200)) {
                let resultData = res.result;

                $.innerHtmlById("main", couponDetailTemplate(resultData));

                let couponDetailInfo = resultData.couponDetailInfo;
                const benefitData = resultData.benefitInfo;
                if (benefitData) {
                    couponDetailInfo.benefitInfo = benefitData;
                }

                //바코드 이미지 출력 - 바코드를 보여줄때만 표현 (서베이고 기능 고도화 관련 수정)
                if (couponDetailInfo.repositoryBarcodeViewYn === "Y" && couponDetailInfo.nftCouponId) {
                    $("#barcodeImg").barcode(couponDetailInfo.nftCouponId, "code128", {barWidth: 2.0, barHeight: 60, bgColor: "#ffffff", showHRI:false});
                }
                if (couponDetailInfo.repositoryBarcodeViewYn === "N" && couponDetailInfo.repositoryRandomViewYn === "N") {
                    $.hideElement(".sub_title");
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

    const _confirmUseCoupon = function() {
        is.showCommonPopup(2, "couponUseConfirm", is.createCommonPopupBtnOpt(undefined, _useCoupon), is.createCommonPopupBtnOpt(undefined, undefined));
        //return;
    }

    //쿠폰 사용하기 API
    const _useCoupon = function() {
        const apiUrl = "/api/v1/web-event-front/coupon-repository/use";
        const couponRepositoryId = sessionStorage.getItem('nftRepositoryId');
        const params = {
            couponRepositoryId: couponRepositoryId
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
                    //수령완료 버튼 이미지 변경
                    $.innerHtmlById("useBtn", "수령완료");
                    $("#useBtn").attr("disabled", "disabled");

                } else {
                    //에러 알림창
                    is.showCommonPopup(1, "commonError");
                    return;  
                }
            } else {
                if (is.isEqual(resultCode, 818)) {
                    //에러 알림창
                    is.showCommonPopup(1, "usedCoupon");
                } else {
                    //에러 알림창
                    is.showCommonPopup(1, "commonError");
                }
                return;  
            }
        }
    };

    //버튼 이벤트
    $(document).on("click", ".btn_solid_primary, .btn_primary", function() {
        const isApp = $.jStorage.get("isApp");
        const thisId = $(this).attr("id");
        const url = $(this).data("target-url");
        const couponCode = $(this).data("coupon-id");

        if (isApp) {

        } else {
            //쿠폰 사용 버튼
            if (is.isEqual(thisId, "useBtn")) {
                const nftRepositoryId = sessionStorage.getItem('nftRepositoryId');
                _confirmUseCoupon(nftRepositoryId);
            }
            //URL 이동 버튼
            if (is.isEqual(thisId, "urlBtn")) {
                is.goPage(url, true);
            }
            //복사 버튼
            if (is.isEqual(thisId, "copyBtn")) {
                is.copyToClipboard(couponCode);

            }
        }
    });

    _searchDetailNftRepository();

}(jQuery, window, document));




