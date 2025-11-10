/*
 * ADReport Mobile
 * common javascript file
 * License: SK planet wholly owned
 */
if (!window.main) { window.main = {}; }
(function ($, window, document, undefined) {

    let osType = 'aos';
    let tmpAppTypeHeader = navigator.userAgent;
    if( tmpAppTypeHeader.indexOf("iPhone") > 0 || tmpAppTypeHeader.indexOf("iPad") > 0 ){
        osType = 'ios'; 
    }
        

    const _isPossibleArBrowser = function() {
        let isPossible = true;
        const agent = navigator.userAgent.toLowerCase();
	
        if (osType === "aos") {
            if (agent.indexOf("chrome") == -1) {
                if (agent.match(/inapp|NAVER|SamsungBrowser\/[^1-9]/) == null) {
                    isPossible = false;
                }
            }
            
        } else if (osType === "ios") {
            alert(agent.indexOf("chrome"));
            if (agent.indexOf("chrome") == -1 && agent.indexOf("safari") == -1) {
                if (agent.match(/inapp|NAVER/) == null) {
                    isPossible = false;
                }
            }
        } else {
            isPossible = false;
        }
        return isPossible;
    }

    function openChromeOrRedirect() {
        // // Chrome URL 스킴
        // const chromeUrl = "googlechromes://playardev.syrup.co.kr/web-event/main.html?eventId=001011";
        // // iOS에서 Chrome 앱 다운로드 링크
        // const appStoreUrl = "https://apps.apple.com/app/google-chrome/id535886823";
    
        // // 임시 iframe을 만들어 URL 호출 시도
        // const iframe = document.createElement("iframe");
        // iframe.style.display = "none";
        // iframe.src = chromeUrl;
    
        // document.body.appendChild(iframe);
    
        // // 1초 후에도 Chrome이 열리지 않으면 앱 스토어로 이동
        // setTimeout(() => {
        //     window.location.href = appStoreUrl;
        //     document.body.removeChild(iframe);
        // }, 1000);
        let targetUrl = "playardev.syrup.co.kr/web-event/main.html?eventId=001011";
        var visitedAt = (new Date()).getTime(); // 방문 시간
            setTimeout(
                function() {
                    if ((new Date()).getTime() - visitedAt < 2000) {
                        location.href = "https://apps.apple.com/kr/app/google-chrome/id535886823";
                    } else {
                        setTimeout(function() { 
                            location.href = "googlechromes://" + targetUrl;
                            }, 0);
                    }
            }, 1000);
    }

    $(document).on("click", "#chrome", function() {
        openChromeOrRedirect();
    });

}(jQuery, window, document));
