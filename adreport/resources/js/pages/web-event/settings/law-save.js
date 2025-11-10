(function ($, window, document, undefined) {
    let oEditors = [];

    //달력구현
    $.initDatePicker("#datepicker");
    $.initDatePicker("#datepicker2");

    jQuery.saveLawInfo = function() {
        let content = $('#summernote').summernote('code');
        
        const lawType = $.getValueById("selLawType");
        
        if(!content) { //비어있어도 기본 P태그가 붙더라.
            alert("내용을 입력해주세요.")
            return;
        } else {
            if (!lawType) {
                alert("법적종류를 선택하세요.");
                return;
            }
            let apiUrl = "/api/v1/web-event-law/save";
            let newContent = null;
            if (content) {
                if (lawType === "PRIVACY") {
                    newContent = "<div class=\"terms_detail\"><h1>Play AR개인정보처리방침</h1>" + content + "</div>";
                } else {
                    newContent = "<div class=\"terms_detail\"><h1>Play AR서비스이용약관</h1>" + content + "</div>";
                }
            }   
            
            const params = {
                lawType : lawType,
                contents: newContent,
                startDate: is.formatDate("-", is.getValueById("datepicker"), "yyyymmdd"),
                endDate: is.formatDate("-", is.getValueById("datepicker2"), "yyyymmdd")
            };
            
            if (confirm("해당 내용으로 신규저장 하시겠습니까?")) {
                is.postFetch(apiUrl, params, _saveLawInfoCallback);
            }
        }
    }

    _saveLawInfoCallback = function(res) {
        console.log(res);
    }

    $(document).ready(function () {
        var fontList = ['맑은 고딕','NotoSansKR'];
        $('#summernote').summernote({
            lang: 'ko-KR',
            fontNames: fontList,
            fontNamesIgnoreCheck: fontList,
            height: 500
        });
    });

}(jQuery, window, document));
