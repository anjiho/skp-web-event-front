var isPage = true;
function getMobileInfo() {
    var userAgent = navigator.userAgent || navigator.vendor || window.opera;
    if (/windows phone/i.test(userAgent)) {
        return "Windows Phone";
    }
 
    if (/android|Android/.test(userAgent)) {
        return "Android";
    }
 
    if (/iPad|iPhone|iPod/.test(userAgent) && !window.MSStream) {
        return "iOS";
    }
 
    return "";
}
 
function goApp() {
    let qs = is.parseQuery();
    let eventId = qs.eventId; 
    let targetUrl = 'playar.syrup.co.kr/web-event/main.html?eventId=' + eventId;
    var device = getMobileInfo();
    var url = "";
 
    if (device == "iOS") {
        url = "googlechromes://" + targetUrl;
    } else {
        url = location.href = "intent://" + targetUrl +"#Intent;scheme=https;package=com.android.chrome;end";
    }
 
    var now = new Date().valueOf();
 
    var userAgent = navigator.userAgent.toLowerCase();
    if (device == "iOS" && userAgent.indexOf("safari") == -1) {
        setTimeout(function() {
            if (new Date().valueOf() - now > 100) return;
            if (device == "iOS") {
                window.location.href = "https://apps.apple.com/kr/app/google-chrome/id535886823";
            }
        }, 50);
    }
 
    window.location.href = url;
 
    if (device == "iOS" && userAgent.indexOf("safari") > -1 && isPage) {
        /* 사파리일 경우 3초 기다렸다가 이동 시킴, 너무 빠르면 onblur가 안 먹힘 */
        setTimeout(function(){
            if (isPage) window.location.href = "https://apps.apple.com/kr/app/google-chrome/id535886823";
        }, 3000);
    }
}
 
window.onblur = function() {
    isPage = false;
};
 
window.onfocus = function() {
    isPage = true;
};

//$(document).on("click", "#checkAppBtn", function() {
    window.onload = function(){ 
    goApp();
    };
//})