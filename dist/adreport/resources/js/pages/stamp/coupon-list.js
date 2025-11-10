/*
 * ADReport Mobile
 * common javascript file
 * License: SK planet wholly owned
 */
(function ($, window, document, undefined) {
    
    const couponListsUlTemplate = Handlebars.compile($("#couponListsUlTemplate").html());
    const bannerListUlTemplate = Handlebars.compile($("#bannerListUlTemplate").html());
    const qs = is.parseQuery();
    const isApp = is.isApp();
    
    const stampEventInfo = JSON.parse($.jStorage.get("stampEventBaseInfo"));
    const winningType = "NFTCP";
    let eventId = stampEventInfo.eventId;
    let smsAuthInfo = null;
    let eventSessionDataParser = null;

    const _getStampList = function() {
        const authData = is.confirmAuth(eventId, qs);
        if (isApp) {
            eventSessionDataParser = authData;
        } else {
            if (!authData) {
                is.showCommonPopup(1, "commonError", is.createCommonPopupBtnOpt(undefined, function() { history.back(); } ));
                return;
            }
            smsAuthInfo = authData;
        }
        const apiUrl = is.stampApiUrl.COUPON_LIST;

        let reqParam = {};
        reqParam.winningType = winningType;
        reqParam.eventId = stampEventInfo.eventId;

        if (isApp) {
            if (eventSessionDataParser) {
                //핸드폰 검색
                if (eventSessionDataParser.isPhoneNumber) {
                    reqParam.userPhoneNumber = eventSessionDataParser.phoneNumber;
                }
                //참여코드 검색
                if (eventSessionDataParser.isAttendCode) {
                    reqParam.attendCode = eventSessionDataParser.attendCode;
                }
            }
        } else {
            if (smsAuthInfo) {
                //핸드폰번호 인증일때
                if (is.isEqual(smsAuthInfo.attendType, "MDN")) {
                    reqParam.userPhoneNumber = smsAuthInfo.mdn;
                }
                //참여코드 인증일때
                if (is.isEqual(smsAuthInfo.attendType, "ATTEND")) {
                    reqParam.attendCode = smsAuthInfo.attendCode;
                }
            }
        }
        is.postFetch(apiUrl, reqParam, _getStampListCallback);
    }

    const _getStampListCallback = function(res) {
        if (is.isEqual(res.resultCode, 200)) {
            //쿠폰 뷰
            const couponList = res.result.couponRepositoryInfo;
            if (couponList.length > 0) {
                $.showElement(".heading_dsc");
                $('#couponListsUl').html(couponListsUlTemplate(couponList));
                $.showElement("#couponListsUl");
                
                //전체보기 버튼 영역 뷰
                if (couponList.length > 6) {
                    $.showElement(".coupon_list_btn");
                }
            } else {
                $.showElement(".c_guide");
            }
            
            //배너 뷰
            const bannerList = res.result.nftBannerInfo;
            if (bannerList) {
                $('#bannerList').html(bannerListUlTemplate(bannerList));
                // banner swiper
                new Swiper('.swiper', {
                    pagination: {
                        el: ".swiper-pagination",
                    },
                    // autoplay: {
                    //     delay : 2000,
                    //     disableOnInteraction: false
                    // },
                    // loof: true
                });
            }
        } else {
            //에러 알림창
            is.showCommonPopup(1, "commonError");
            return;
        }
    }

    //쿠폰 상세 페이지 이동
    jQuery.goCouponDetail = function (repositoryId) {
        let targetUrl = "coupon-detail.html";
        let paramData = null;
        if (isApp) {
            paramData = {
                nftRepositoryId : repositoryId
            };
        } else {
            sessionStorage.setItem('nftRepositoryId', repositoryId);
        }
        is.goPage(targetUrl, null, paramData, null);
    }

    //배너 클릭
    $(document).on("click", ".swiper-slide a", function() {
        const targetUrl = $(this).data("url");
        is.goPage(targetUrl, true, null, null);
    })
    
    // 쿠폰 더보기
    const btnMore = document.querySelector('.btn_expand');
    const btnMoreTxt = document.querySelector('.btn_expand .txt');
    const couponItems = document.querySelector('.coupon_lists');

    btnMore.onclick = function() {
        btnMore.classList.toggle('expand');
        couponItems.classList.toggle('expand');
        if (btnMoreTxt.innerHTML === "전체보기") {
            btnMoreTxt.innerHTML = "접기";
        } else {
            btnMoreTxt.innerHTML = "전체보기";
        }
    }

    _getStampList();

}(jQuery, window, document));




