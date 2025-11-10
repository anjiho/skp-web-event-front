if (!window.main) {
    window.main = {};
}
(function ($, window, document) {
    // alert(" lang : " + is.getLang());

    const EVENT_KEY = "PCITY_EVENT_ID_";

    let goPcityEvent = function () {

        let language = is.getLang();
        let selectKey;

        // alert("language : " + language);

        if (language === "ko" || language.startsWith("ko-")) {
            // 한국어
            selectKey = EVENT_KEY + "KO";
        } else if (language === "en" || language.startsWith("en-")) {
            // 영어
            selectKey = EVENT_KEY + "EN";
        } else if (language != null && language.toLowerCase().startsWith("zh-cn")) {
            // 중국어 zh-cn
            selectKey = EVENT_KEY + "ZH_CN";
        } else if (language === "ja" || language.startsWith("ja-")) {
            // 일본어
            selectKey = EVENT_KEY + "JA";
        } else {
            selectKey = EVENT_KEY + "ETC";
        }

        $.ajax({
            url: "/api/v1/web-event-spot/select/" + selectKey,
            method: "GET",
            contentType: "application/json;charset=UTF-8"
        }).done(function (res, text, xhr) {

            //console.log(">>> " +  JSON.stringify(res));

            if (xhr.status === 200) {
                let resultCode = res.resultCode;
                // 정상조회일때
                if (resultCode === 200) {

                    let result = res.result;
                    // console.log("result >>" + JSON.stringify(result));

                    if(result) {
                        location.replace("/web-event/main.html?eventId=" + result.value);
                    }
                } else {
                    console.log("조회 실패 : " + resultCode);
                    return;
                }
            }
            // 에러 팝업
            if (xhr.status !== 200) {
                console.log("조회 실패");
                return;
            }

        }).fail(function (err) {
            console.log(err.resultMessage);
            return;
        });


    };

    $(document).ready(function() {
        goPcityEvent();
    });


}(jQuery, window, document));
