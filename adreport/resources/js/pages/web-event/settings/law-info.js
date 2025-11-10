(function ($, window, document, undefined) {
    var lawInfoListTemplate = Handlebars.compile($("#lawInfoListTemplate").html());
    
    let qs = is.parseQuery();
    let lawType = qs.lawType;
    if (!lawType) {
        lawType = "ALL";
    }

    _getLawInfoList = function(lawType) {
        const apiUrl = "/api/v1/web-event-law/law-type/" + lawType;
        is.getFetch(apiUrl, _getLawInfoListCallback);
    }

    _getLawInfoListCallback = function(res) {
        if (res.resultCode === 200) {
            $.showElement(".container_wrap");
            $("#lawInfoListTableView").html(lawInfoListTemplate(res.result));
        } else if (res.resultCode === "1203" || res.resultCode === "999") {
            const siteType = is.getCookieValue('SITETYPE');

            const domain = is.getDomain();

            let targetUrl = "";

            switch (domain) {
                
                case domain.indexOf("playardev") > -1 :
                    if      (siteType === "MA")      targetUrl = "https://sodardev.syrup.co.kr/index.html";
                    else if (siteType === "IA")      targetUrl = "https://sodaradmindev.syrup.co.kr/index.html";
                break;

                case domain.indexOf("playaralp") > -1 :
                    if      (siteType === "MA")      targetUrl = "https://sodaralp.syrup.co.kr/index.html";
                    else if (siteType === "IA")      targetUrl = "https://sodaradminalp.syrup.co.kr/index.html";
                break;

                case domain.indexOf("playar") > -1 :
                    if      (siteType === "MA")      targetUrl = "https://sodar.syrup.co.kr/index.html";
                    else if (siteType === "IA")      targetUrl = "https://sodaradmin.syrup.co.kr/index.html";
                break;
                
                default: 
                    if      (siteType === "MA")      targetUrl = "https://sodardev.syrup.co.kr/index.html";
                    else if (siteType === "IA")      targetUrl = "https://sodaradmindev.syrup.co.kr/index.html";
                break;

            }
            if (siteType) {
                alert(siteType + " 로그인이 필요합니다.");
                window.open(targetUrl, "_blank");
            } else {
                alert("MA 또는 IA 로그인이 필요합니다.");
            }
            return;
        }
    }

    jQuery.searchLawType = function(lawType) {
        location.href = "/web-event/settings/law-info.html?lawType=" + lawType;
    }


    jQuery.goEditorPage = function(idx) {
        location.href = "/web-event/settings/law-detail.html?idx=" + idx;
    }

    jQuery.goPreviewPage = function(idx, selLawType) {
        popupOpen("/web-event/settings/law-preview.html?idx=" + idx + "&lawType=" + selLawType, idx, 0, 0, 500, 1000);
    }

    jQuery.goNewPage = function() {
        location.href = "/web-event/settings/law-save.html";
    }

    jQuery.allCheck = function() {
        if($("#allChk").is(":checked")) {
            $("input[name=chk]").prop("checked", true);
        } else {
            $("input[name=chk]").prop("checked", false);
        }
    }

    jQuery.delete = function() {
        const checkedLen = $("input:checkbox[name=chk]:checked").length;
        if (checkedLen === 0) {
            alert("삭제 할 항목을 선택해주세요.")
        } else {
            if (confirm("삭제하시겠습니까?")) {
                $("input:checkbox[name=chk]:checked").each(function() {
                    const idx = $(this).val();
        
                    const apiUrl = "/api/v1/web-event-law/delete";
                    const param = {
                        idx: idx
                    };
                    is.postFetch(apiUrl, param, _deleteCallback)
                });
            }
        }
    }

    _deleteCallback = function(res) {
        if (res.resultCode === 200) {
            location.reload();
        } 
    }

    function popupOpen( url, popWinName, popupTop, popupLeft, popupWidth, popupHeight ){

        var option = "fullscreen=no,toolbar=no,location=no,directories=no,status=no,menubar=no,scrollbars=no,resizable=no";
 
        var Top = popupTop;
        var Left = popupLeft;
        if (Top < 0) Top = 0;
        if (Left < 0) Left = 0;
        if(popupWidth<1) popupWidth = 1;
        if(popupHeight<1) popupHeight = 1;
        option = option + ",width=" + popupWidth + ",height=" + popupHeight+",left=" + Left + ",top=" + Top;
        return window.open(url, popWinName, option);
    }

    $(document).ready(function () {
        _getLawInfoList(lawType);
        $("#selLawType").val(lawType);
        // $("#selLawType > option[@value=" + lawType + "]").attr("selected", "true");
    });

}(jQuery, window, document));
