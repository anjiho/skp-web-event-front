import { ref, onMounted } from 'vue';
import { UAParser } from 'ua-parser-js';
const useCheckUserAgent = () => {
  let appVersion = window.navigator.userAgent;
  const parser = new UAParser(appVersion);

  const osName = parser.getOS().name;
  const osVersionString = parser.getOS().version;
  const majorMinorVersion = osVersionString.split('.').slice(0, 2).join('.');
  const osVersion = parseFloat(majorMinorVersion);

  const isBlock = ref(false);

  onMounted(() => {
    if (osName === 'Android' && osVersion < 9) {
      isBlock.value = true;
    }

    if (osName === 'iOS' && osVersion < 14) {
      isBlock.value = true;
    }
  });

  return { isBlock };
};

export default useCheckUserAgent;
