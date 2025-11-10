(function ($, window, document, undefined) {

    const lawResultTemplate = Handlebars.compile($("#lawResultTemplate").html());
    const lawHistoryTemplate = Handlebars.compile($("#lawHistoryTemplate").html());

    const qs = is.parseQuery();
    const idx = qs.idx;
    const lawType = qs.lawType;

    _callLawDetail = function (idx) {
        const apiUrl = "/api/v1/web-event-front/event-law/idx/" + idx;
        //콜백
        is.getFetch(apiUrl, _makeLawDetailData);
    };
    
    _makeLawDetailData = function (resultObj) {
        console.log(resultObj.result.contents);
        $("#lawSection").html(lawResultTemplate(resultObj.result.contents));
        _getData();
    };

    // _getData = function() {
    //     const apiUrl = "/api/v1/web-event-front/event-law/event-type/AR/law-type/" + lawType;
    //     //콜백
    //     is.getFetch(apiUrl, _makeLawData);
    // };

    // //api 콜백 함수
    // _makeLawData = function(resultObj) {
    //     if (resultObj) {
    //         let resultCode = resultObj.resultCode;
    //         //결과 코드가 정상이면
    //         if (resultCode === 200) {
    //             console.log(resultObj.result.hyperLinkInfo);
    //             //개인정보처리방침
    //             $(".terms_detail").append(lawHistoryTemplate(resultObj.result.hyperLinkInfo));
    //         }
    //     }
    // };

    $(document).ready(function () {
        _callLawDetail(idx);
    });
    
    

}(jQuery, window, document));

