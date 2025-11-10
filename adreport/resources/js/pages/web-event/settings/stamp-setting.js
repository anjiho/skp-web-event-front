(function ($, window, document, undefined) {

    let SETTING_KEY = "STAMP_";

    let search = function () {
        if (!$("#key").val()) {
            alert("KEY 를 입력해주세요");
            return;
        }

        $.ajax({
            url: "/api/v1/web-event-spot/stamp/" + convertKey(),
            method: "GET",
            contentType: "application/json;charset=UTF-8"
        }).done(function (res, text, xhr) {

            //console.log(">>> " +  JSON.stringify(res));

            if (xhr.status === 200) {
                let resultCode = res.resultCode;
                // 정상조회일때
                if (resultCode === 200) {

                    let result = res.result;
                    console.log("result >>" + JSON.stringify(result));

                    $("#value").val(result.value);
                    $("#add").hide();
                    $("#update").data("id", result.id);
                    $("#update").show();

                } else {
                    alert("조회 실패");
                    return;
                }
            }
            // 에러 팝업
            if (xhr.status !== 200) {
                alert("조회 실패");
                return;
            }

        }).fail(function (err) {
            console.log(err.resultMessage);
            alert("조회 실패");
            return;
        });
    };

    let add = function () {
        if (!$("#key").val()) {
            alert("KEY 를 입력해주세요");
            return;
        }

        $.ajax({
            url: "/api/v1/web-event-spot/stamp/upsert",
            data: JSON.stringify(is.webEventRequestParams(getAddParams())),
            method: "POST",
            contentType: "application/json;charset=UTF-8"
        }).done(function (res, text, xhr) {

            //console.log(">>> " +  JSON.stringify(res));

            if (xhr.status === 200) {
                let resultCode = res.resultCode;
                // 정상조회일때
                if (resultCode === 200) {

                    let result = res.result;
                    console.log("result >>" + JSON.stringify(result));

                    alert("등록 성공");

                    $("#key").val("");
                    $("#value").val("");

                } else {
                    alert("등록 실패");
                    return;
                }
            }
            // 에러 팝업
            if (xhr.status !== 200) {
                alert("등록 실패");
                return;
            }

        }).fail(function (err) {
            console.log(err.resultMessage);
            alert("등록 실패");
            return;
        });
    };

    let getAddParams = function () {
        let params = {};
        params.key = convertKey();
        params.value = $("#value").val();

        params.value = params.value.replace(/\s+/g, "");

        return params;
    };

    let update = function () {
        if (!$("#key").val()) {
            alert("KEY 를 입력해주세요");
            return;
        }

        if(!$("#update").data("id")){
            alert("수정할 수 없습니다.");
            return;
        }

        $.ajax({
            url: "/api/v1/web-event-spot/stamp/upsert",
            data: JSON.stringify(is.webEventRequestParams(getUpdateParams())),
            method: "POST",
            contentType: "application/json;charset=UTF-8"
        }).done(function (res, text, xhr) {

            //console.log(">>> " +  JSON.stringify(res));

            if (xhr.status === 200) {
                let resultCode = res.resultCode;
                // 정상조회일때
                if (resultCode === 200) {

                    let result = res.result;
                    console.log("result >>" + JSON.stringify(result));

                    alert("수정 성공");

                    $("#update").data("id", "");
                    $("#key").val("");
                    $("#value").val("");
                    $("#add").show();
                    $("#update").hide();

                } else {
                    alert("수정 실패");
                    return;
                }
            }
            // 에러 팝업
            if (xhr.status !== 200) {
                alert("수정 실패");
                return;
            }

        }).fail(function (err) {
            console.log(err.resultMessage);
            alert("수정 실패");
            return;
        });
    };

    let getUpdateParams = function () {
        let params = {};
        params.id = $("#update").data("id");
        params.key = convertKey();
        params.value = $("#value").val();

        params.value = params.value.replace(/\s+/g, "");

        return params;
    };

    let convertKey = function (){
        return SETTING_KEY + $("#key").val();
    };

    $(document).on("click", "#search", function () {
        search();
    });

    $(document).on("click", "#add", function () {
        add();
    });

    $(document).on("click", "#update", function (){
        update();
    });

    $(document).ready(function () {
        $("#add").show();
        $("#update").hide();
    });

}(jQuery, window, document));
