/*
 * ADReport Mobile
 * common javascript file
 * License: SK planet wholly owned
 */
(function ($, window, document, undefined) {
    $(document).ready(function () {
        const isApp = is.isApp();
        //OCB 앱일때
        if (isApp) {
            setTimeout(function() {
                ocbApp.requestCloseWindow();
            }, 1000); 
            
        }
    });
   
}(jQuery, window, document));
