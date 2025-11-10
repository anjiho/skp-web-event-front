if (!window.is) {
    window.is = {};
}
(function ($, window, document, undefined) {
    /**
     * 브라우저 언어셋 가져오기
     * 한국어 : ko, ko-*
     * 영어 : en, en-*
     * 일본어 : ja, ja-*
     * 중국어(대만-번체) : zh-tw
     * 중국어(중국-간체) : zh-cn
     * 독일어 : de, de-*
     * 태국어 : tn, tn-*
     */

    /**
     * !! String 관련 정리 !!
     * <용어 정리>
     * 단순 사용 : 데이터 조합이 없는 TEXT
     * 복합 사용 : 데이터 조합형 TEXT
     *
     * <string 추가하기>
     * 1) String 시트에 있는 KEY 기준으로 사용합니다. 신규 TEXT 사용시 시트에 등록하고 번역요청을 하여 번역 후 사용하시기 바랍니다.
     * 2) 복합 사용 String 의 경우, 어순문제로 인하여 데이터 처리는 다음과 같이 합니다.
     * 예시) 총 3개 중 2개 정답! -> 총 %1$s개 중 %2$s개 정답!
     * ' %숫자$s ' 로 구분하며 숫자 부분이 뒤에 삽입될 데이터의 순서가 됩니다. 숫자는 1부터 시작합니다.
     *
     * <사용방법>
     * 1) javascript 사용시
     *  - 단순 사용 : is.getString("stringKey");
     *  - 복합 사용 : is.getStringData("stringKey", Data1, Data2, Data3 ...);
     *
     * 2) HTML 사용시`
     *  - 단순 사용 : 해당하는 태그 영역에 data-string-key="stringKey" 추가
     *  - 복합 사용 : 해당하는 태그 영역에 data-string-key="stringKey" data-string-data="DATA1,DATA2,DATA3" 추가 (복합사용시 stringData 는 "," 로 구분합니다)
     *  - document.ready 최상단에 is.getStringAll(); 추가할 것 - 이 부분이 없으면 TEXT 가 처리되지 않습니다.
     *
     * 2-1) HTML 에서 placeHolder 사용시
     *  - 단순 사용 : 해당되는 태그 영역에 data-string-hint-key="stringKey" 추가
     *
     *  3) HTML Handlebars 안에서 사용시
     *  - 단순 사용 : \{{getString 'stringKey'}}
     *  - 복합 사용 : \{{getString 'stringKey' Data1 Data2 Data3}} 또는 \{{getString 'stringKey' 'Data1' 'Data2' Data3}} - stringKey 이후 사용할 데이터를 넣습니다
     *  - Handlebars 적용 시점에 TEXT 가 함께 적용되기 때문에 is.getStringAll() 작업이 추가로 필요하지 않습니다.
     *
     *  3-1) HTML Handlebars 안에서 placeHolder 사용시
     *   - 단순 사용 : placeholder="\{{getString 'stringKey'}}" 와 같이 사용
     *
    */

    let langSortData = "";
    let langSortDataKo = "";

    const _getLang = function () {
        return navigator.language;
    };

    const _isLangKo = function () {
        if (_getLang() === "ko" || _getLang().startsWith("ko-")) {
            return false;
        }
        return true;
    };

    const _getString = function (stringKey) {
        if (!stringKey) {
            return "";
        }

        let langData = getStringList();
        let resultString = "";

        resultString = findString(stringKey, langData);

        if (!resultString) {
            resultString = findString(stringKey, langSortDataKo);
        }

        return resultString;
    };

    const _getStringData = function (stringKey, ...dataArray) {
        return _getStringDataArray(stringKey, dataArray);
    };

    const _getStringDataArray = function (stringKey, dataArray) {
        let str = _getString(stringKey);

        return _getCustomStringDataArray(str, dataArray);
    };

    const _getCustomStringData = function (string, ...dataArray) {
        return _getCustomStringDataArray(string, dataArray);
    };

    const _getCustomStringDataArray = function (string, dataArray) {
        let str = string;

        if (!dataArray || dataArray.length === 0) {
            return str;
        }

        let regexp = /\%(\d{1,2})\$s/; // % + 뒤에 1자리부터 2자리 숫자까지 + $s

        while (regexp.test(str)) {
            let regResult = str.match(regexp);
            let targetStr = regResult[0];
            let position = targetStr.replace("%", "").replace("$s", "") - 1;
            if (dataArray.length > position) {
                str = str.replace(targetStr, dataArray[position]);
            } else {
                str = str.replace(targetStr, "");
                break;
            }
        }
        return str;
    };

    const findString = function (stringKey, langArray) {
        let min = 0;
        let max = langArray.length - 1;
        let cnt = 0;

        while (min <= max) {
            cnt += 1;
            let mid = Math.floor((min + max) / 2);

            if (langArray[mid].key.toLowerCase() === stringKey.toLowerCase()) {
                return langArray[mid].value;
            } else {
                if (langArray[mid].key.toLowerCase() < stringKey.toLowerCase()) {
                    min = mid + 1;
                } else {
                    max = mid - 1;
                }
            }
        }

        return "";
    };

    const getStringList = function () {
        if (langSortData) {
            return langSortData;
        }

        let langData = is.enData;
        let language = _getLang();

        console.log("language : " + language);

        // 언어셋 추가시 이곳에 조건 추가
        if (language === "ko" || language.startsWith("ko-")) {
            // 한국어
            langData = is.koData;
        }
        else if (language === "en" || language.startsWith("en-")) {
            // 영어
            langData = is.enData;
        } else if (language === "de" || language.startsWith("de-")) {
            // 독일어
            langData = is.deData;
        } else if (language === "ja" || language.startsWith("ja-")) {
            // 일본어
            langData = is.jaData;
        } else if (language === "th" || language.startsWith("th-")) {
            // 태국어
            langData = is.thData;
        } else if(language && language.toLowerCase().startsWith("zh-cn")){
            langData = is.zhCnData;
        }
        else {
            langData = is.enData;
        }

        langSortData = langData.sort((a, b) => a.key.toLowerCase() < b.key.toLowerCase() ? -1 : 1);

        if (_isLangKo()) {
            langSortDataKo = langSortData;
        } else {
            langSortDataKo = is.koData.sort((a, b) => a.key.toLowerCase() < b.key.toLowerCase() ? -1 : 1);
        }

        return langSortData;
    };


    const _getStringAll = function () {
        $("[data-string-key]").each(function () {
            let $this = $(this);
            let stringKey = $this.data("stringKey");
            let stringData = $this.data("stringData");

            if (!stringKey) {
                return "";
            }

            if (stringKey && !stringData) {
                $this.html(_getString(stringKey));
                return;
            }

            let stringDataArray = stringData.split(",");
            $this.html(_getStringDataArray(stringKey, stringDataArray));
        });

        $("[data-string-hint-key]").each(function () {
            let $this = $(this);
            let stringKey = $this.data("stringHintKey");

            if (!stringKey) {
                return "";
            }

            $this.attr("placeholder", _getString(stringKey));
            return;
        });

    };

    Handlebars.registerHelper("getString", function (stringKey, ...dataArray) {
        let str = "";

        if (!dataArray) {
            return "";
        }

        if (dataArray.length === 1) {   // 1개 밖에 없는 경우 getString 이 들어옴
            str = _getString(stringKey);
            return str;
        }

        dataArray.pop(); // 가장 마지막에 들어오는 getString 오브젝트 요소 제거
        str = _getStringDataArray(stringKey, dataArray);

        return str;
    });

    is.getStringAll = _getStringAll;
    is.getString = _getString;
    is.getStringData = _getStringData;
    is.getCustomStringData = _getCustomStringData;
    is.getLang = _getLang;


}(jQuery, window, document));