/*
 * ADReport Mobile
 * common javascript file
 * License: SK planet wholly owned
 */
(function ($, window, document, undefined) {
    
    var attendCodeHistoryTemplate = Handlebars.compile($("#attendCodeHistoryTemplate").html());
    var attendCodeHistoryTemplate2 = Handlebars.compile($("#attendCodeHistoryTemplate2").html());
    const qs = is.parseQuery();
    const eventId = qs.eventId;

    var _searchAttendCodeHistory = function () {
        const attendCode = $.getValueById('attendCode');
        if (!eventId) {
            alert('이벤트ID가 없습니다.');
            return;
        }
        if (!attendCode) {
            alert('검색할 참여코드를 입력하세요.');
            return;
        }

        var isStamp = false;
        if (eventId.indexOf("S") > -1) {
            isStamp = true;
        }

        //접속통계 시작
        var url = '/api/v1/web-event-open/attend-code/' + attendCode + '/event-id/' + eventId;
        if (isStamp) {
            url = '/api/v1/web-event-open/stamp/event-id/' + eventId + "/attend-code/" + attendCode;
        }

        $.ajax({
            url : url,
            method : "GET",
            contentType: "application/json;charset=UTF-8"
        }).done(function(res, textStatus, xhr) {
            if (res.resultCode === 200) {
                var result = res.result;
                if (!isStamp) {
                    $("#attendCodeHistoryTable").remove();
                    $("#attendCodeHistoryView").html(attendCodeHistoryTemplate(result));    
                } else {
                    $("#attendCodeHistoryTable2").remove();
                    $("#attendCodeHistoryView2").html(attendCodeHistoryTemplate2(result));    
                }
                
            }
        }) .fail(function(error){
            console.log(">> " + error);
        });
        //접속통계 끝

    };

    $(document).on('click', '#searchBtn', function() {
        _searchAttendCodeHistory();
    });
}(jQuery, window, document));
