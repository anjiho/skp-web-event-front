(function ($, window, document, undefined) {
    let qs = is.parseQuery();
    let idx = qs.idx;
    let oEditors = [];
    let lawType = null;

    jQuery.saveLawInfo = function(type) {
        let content = is.getValueById("summernote");
        
        if(!content) {
            alert("내용을 입력해주세요.")
            return;
        } else {
            let ment = "";
            let apiUrl = "/api/v1/web-event-law";
            if (type === "save") {
                idx = null;
                apiUrl += "/save"
                ment = "현재 내용을 복사 신규저장 하시겠습니까?";
            } else {
                apiUrl += "/update";
                ment = "수정 하시겠습니까?";
            }
            
            const params = {
                idx : idx,
                lawType : lawType,
                contents: content,
                startDate: is.formatDate("-", is.getValueById("datepicker"), "yyyymmdd"),
                endDate: is.formatDate("-", is.getValueById("datepicker2"), "yyyymmdd")
            };
            
            if (confirm(ment)) {
                is.postFetch(apiUrl, params, _saveLawInfoCallback);
            }
        }
    }

    _saveLawInfoCallback = function(res) {
        console.log(res);
        if (res.resultCode === 200) {
            const idx = res.result.idx;
            location.href = "/web-event/settings/law-detail.html?idx=" + idx;
        } else {
            alert("에러가 발생했습니다. 관리자에게 문의부탁드리겠습니다.");
        }
    }

    _getLawInfo = function() {
        const apiUrl = "/api/v1/web-event-front/event-law/idx/" + idx;
        is.getFetch(apiUrl, _getLawInfoCallback)
    }

    _getLawInfoCallback = function(res) {
        const resultCode = res.resultCode;

        if (is.isEqual(resultCode, "1203")) {
            alert("로그인이 필요합니다.");

            let MAUrl = "";
            let IAUrl = "";
            
            if (is.getDomain().indexOf("playardev.syrup.co.kr") > -1) {
                MAUrl = "https://sodardev.syrup.co.kr/index.html";
                IAUrl = "https://sodaradmindev.syrup.co.kr/index.html";
            } else if (is.getDomain().indexOf("playaralp.syrup.co.kr") > -1) {
                MAUrl = "https://sodaralp.syrup.co.kr/index.html";
                IAUrl = "https://sodaradminalp.syrup.co.kr/index.html";
            } else if (is.getDomain().indexOf("playar.syrup.co.kr") > -1) {
                MAUrl = "https://sodar.syrup.co.kr/index.html";
                IAUrl = "https://sodaradmin.syrup.co.kr/index.html";
            } else {
                MAUrl = "https://sodardev.syrup.co.kr/index.html";
                IAUrl = "https://sodaradmindev.syrup.co.kr/index.html";
            }

            const siteType = is.getCookieValue('SITETYPE');
            if (siteType === "MA") {
                window.open(MAUrl, "_blank");
            } else if (siteType === "IA") {
                window.open(IAUrl, "_blank");
            }
            return;
        } else {
            const resultObj = res.result;

            lawType = resultObj.lawType;

            // $.innerHtmlById("version", resultObj.version);
            $("#version").html(resultObj.version);

            const content = resultObj.contents;
            $('#summernote').summernote('code', content);

            const startDate = is.splitValue(resultObj.startDate, "-");
            $("#datepicker").val(startDate[0] + startDate[1] + startDate[2]);

            const endDate = is.splitValue(resultObj.endDate, "-");
            $("#datepicker2").val(endDate[0] + endDate[1] + endDate[2]);

        }
    }

    _initDatePicker = function (element) {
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

    $(document).ready(function () {
        _getLawInfo();

        //달력구현
        _initDatePicker("#datepicker");
        _initDatePicker("#datepicker2");

        var fontList = ['맑은 고딕','NotoSansKR'];
        $('#summernote').summernote({
            lang: 'ko-KR',
            fontNames: fontList,
            fontNamesIgnoreCheck: fontList,
        });
    });

}(jQuery, window, document));
