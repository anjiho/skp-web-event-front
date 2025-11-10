<template>
  <BasicPhotoCard v-if="isBasicComponentActive" />
  <Dance v-if="isDanceComponentActive" />
  <div class="flicking-container" v-show="isFlickingComponentActive" :style="containerStyle">
    <div class="flicking-image-container">
      <img src="https://dt-static.syrup.co.kr/starbucks/img/mini_logo.png" class="flicking-top-image">
    </div>
    <div id="flick" class="flicking-viewport" style=" height: calc(80 * var(--vh)); top:calc(15 * var(--vh));">
      <div class=" flicking-camera">
        <div class="panel" :class="{ 'selected': selectedPanel == 0 }" key="0">
          <button v-show="!isMute" class="soundButton" @click="muteToggle()">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
              <mask id="mask0_24_1387" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="0" y="0" width="24"
                height="24">
                <rect width="24" height="24" fill="#D9D9D9" />
              </mask>
              <g mask="url(#mask0_24_1387)">
                <path
                  d="M8.99986 15H5.99986C5.71653 15 5.47903 14.9041 5.28736 14.7125C5.0957 14.5208 4.99986 14.2833 4.99986 14V9.99998C4.99986 9.71664 5.0957 9.47914 5.28736 9.28748C5.47903 9.09581 5.71653 8.99998 5.99986 8.99998H8.99986L12.2999 5.69998C12.6165 5.38331 12.979 5.31248 13.3874 5.48748C13.7957 5.66248 13.9999 5.97498 13.9999 6.42498V17.575C13.9999 18.025 13.7957 18.3375 13.3874 18.5125C12.979 18.6875 12.6165 18.6166 12.2999 18.3L8.99986 15ZM18.4999 12C18.4999 12.7 18.3415 13.3625 18.0249 13.9875C17.7082 14.6125 17.2915 15.125 16.7749 15.525C16.6082 15.625 16.4374 15.6291 16.2624 15.5375C16.0874 15.4458 15.9999 15.3 15.9999 15.1V8.84998C15.9999 8.64998 16.0874 8.50414 16.2624 8.41248C16.4374 8.32081 16.6082 8.32498 16.7749 8.42498C17.2915 8.84164 17.7082 9.36664 18.0249 9.99998C18.3415 10.6333 18.4999 11.3 18.4999 12Z"
                  fill="#C9C9C9" />
              </g>
            </svg>
          </button>
          <button v-show="isMute" class="soundButton2" @click="muteToggle()">
            <svg xmlns="http://www.w3.org/2000/svg" width="13" height="15" viewBox="0 0 13 15" fill="none">
              <g clip-path="url(#clip0_36_192)">
                <path
                  d="M7.04308 10.0057C6.25846 9.17752 6.23077 7.87198 6.92308 6.99513C6.60923 6.59567 6.42462 6.09879 6.42462 5.56294C6.42462 4.96863 6.64615 4.40354 7.04308 3.97486C7.56923 3.41952 8.31692 3.22466 9 3.39029V1.10073C9 0.116708 7.86462 -0.370433 7.20923 0.331049L3.95077 3.81897H0.978462C0.433846 3.81897 0 4.27689 0 4.85171V9.14829C0 9.72311 0.433846 10.181 0.978462 10.181H3.95077L7.20923 13.669C7.86462 14.3704 9 13.8833 9 12.8993V10.6097C8.85231 10.6487 8.70462 10.6682 8.54769 10.6682C7.98462 10.6682 7.44923 10.4343 7.04308 10.0154V10.0057Z"
                  fill="#C9C9C9" />
                <path
                  d="M11.85 7.24004L12.75 6.34004C13.06 6.03004 13.06 5.52004 12.75 5.21004C12.44 4.90004 11.93 4.90004 11.62 5.21004L10.72 6.11004L9.82002 5.21004C9.82002 5.21004 9.77002 5.18004 9.75002 5.16004C9.44002 4.91004 8.98002 4.92004 8.69002 5.21004C8.38002 5.52004 8.38002 6.03004 8.69002 6.34004L9.59002 7.24004L8.69002 8.14004C8.38002 8.45004 8.38002 8.96004 8.69002 9.27004C8.85002 9.43004 9.05002 9.50004 9.26002 9.50004C9.44002 9.50004 9.61002 9.43004 9.75002 9.32004C9.77002 9.30004 9.80002 9.29004 9.82002 9.27004L10.72 8.37004L11.62 9.27004C11.78 9.43004 11.98 9.50004 12.19 9.50004C12.4 9.50004 12.6 9.42004 12.76 9.27004C13.07 8.96004 13.07 8.45004 12.76 8.14004L11.86 7.24004H11.85Z"
                  fill="#C9C9C9" />
              </g>
              <defs>
                <clipPath id="clip0_36_192">
                  <rect width="12.99" height="14.36" fill="white" />
                </clipPath>
              </defs>
            </svg>
          </button>
          <div class="panel1-top">
            <img src="https://dt-static.syrup.co.kr/starbucks/img/red_mini_bear.png" class="event-image">
            <div id="typingText1"></div>
          </div>
          <div class="panel1-bottom">
            <div class="text-container">
              <p class="bigText">베어리스타와 함께 만나는</p>
              <p class="bigText">블루밍 모먼트</p>
              <p class="smallText">기간 : 3/14(목) ~ 4/10(수)</p>
            </div>
            <img src="https://dt-static.syrup.co.kr/starbucks/0229/main1.png" class="loading-gif">
            <button class="panel-button1" @click="startEvent(1)">시작하기</button>
          </div>
        </div>
        <div class="panel" :class="{ 'selected': selectedPanel == 1 }" key="1">
          <button v-show="!isMute" class="soundButton" @click="muteToggle()">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
              <mask id="mask0_24_1387" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="0" y="0" width="24"
                height="24">
                <rect width="24" height="24" fill="#D9D9D9" />
              </mask>
              <g mask="url(#mask0_24_1387)">
                <path
                  d="M8.99986 15H5.99986C5.71653 15 5.47903 14.9041 5.28736 14.7125C5.0957 14.5208 4.99986 14.2833 4.99986 14V9.99998C4.99986 9.71664 5.0957 9.47914 5.28736 9.28748C5.47903 9.09581 5.71653 8.99998 5.99986 8.99998H8.99986L12.2999 5.69998C12.6165 5.38331 12.979 5.31248 13.3874 5.48748C13.7957 5.66248 13.9999 5.97498 13.9999 6.42498V17.575C13.9999 18.025 13.7957 18.3375 13.3874 18.5125C12.979 18.6875 12.6165 18.6166 12.2999 18.3L8.99986 15ZM18.4999 12C18.4999 12.7 18.3415 13.3625 18.0249 13.9875C17.7082 14.6125 17.2915 15.125 16.7749 15.525C16.6082 15.625 16.4374 15.6291 16.2624 15.5375C16.0874 15.4458 15.9999 15.3 15.9999 15.1V8.84998C15.9999 8.64998 16.0874 8.50414 16.2624 8.41248C16.4374 8.32081 16.6082 8.32498 16.7749 8.42498C17.2915 8.84164 17.7082 9.36664 18.0249 9.99998C18.3415 10.6333 18.4999 11.3 18.4999 12Z"
                  fill="#C9C9C9" />
              </g>
            </svg>
          </button>
          <button v-show="isMute" class="soundButton2" @click="muteToggle()">
            <svg xmlns="http://www.w3.org/2000/svg" width="13" height="15" viewBox="0 0 13 15" fill="none">
              <g clip-path="url(#clip0_36_192)">
                <path
                  d="M7.04308 10.0057C6.25846 9.17752 6.23077 7.87198 6.92308 6.99513C6.60923 6.59567 6.42462 6.09879 6.42462 5.56294C6.42462 4.96863 6.64615 4.40354 7.04308 3.97486C7.56923 3.41952 8.31692 3.22466 9 3.39029V1.10073C9 0.116708 7.86462 -0.370433 7.20923 0.331049L3.95077 3.81897H0.978462C0.433846 3.81897 0 4.27689 0 4.85171V9.14829C0 9.72311 0.433846 10.181 0.978462 10.181H3.95077L7.20923 13.669C7.86462 14.3704 9 13.8833 9 12.8993V10.6097C8.85231 10.6487 8.70462 10.6682 8.54769 10.6682C7.98462 10.6682 7.44923 10.4343 7.04308 10.0154V10.0057Z"
                  fill="#C9C9C9" />
                <path
                  d="M11.85 7.24004L12.75 6.34004C13.06 6.03004 13.06 5.52004 12.75 5.21004C12.44 4.90004 11.93 4.90004 11.62 5.21004L10.72 6.11004L9.82002 5.21004C9.82002 5.21004 9.77002 5.18004 9.75002 5.16004C9.44002 4.91004 8.98002 4.92004 8.69002 5.21004C8.38002 5.52004 8.38002 6.03004 8.69002 6.34004L9.59002 7.24004L8.69002 8.14004C8.38002 8.45004 8.38002 8.96004 8.69002 9.27004C8.85002 9.43004 9.05002 9.50004 9.26002 9.50004C9.44002 9.50004 9.61002 9.43004 9.75002 9.32004C9.77002 9.30004 9.80002 9.29004 9.82002 9.27004L10.72 8.37004L11.62 9.27004C11.78 9.43004 11.98 9.50004 12.19 9.50004C12.4 9.50004 12.6 9.42004 12.76 9.27004C13.07 8.96004 13.07 8.45004 12.76 8.14004L11.86 7.24004H11.85Z"
                  fill="#C9C9C9" />
              </g>
              <defs>
                <clipPath id="clip0_36_192">
                  <rect width="12.99" height="14.36" fill="white" />
                </clipPath>
              </defs>
            </svg>
          </button>
          <div class="panel1-top">
            <img src="https://dt-static.syrup.co.kr/starbucks/img/blue_mini_bear.png" class="event-image">
            <div id="typingText2"></div>
          </div>
          <div class="panel2-bottom">
            <div class="text-container">
              <p class="bigText">베어리스타</p>
              <p class="bigText">댄스 챌린지</p>
              <p class="smallText">기간 : 3/14(목) ~ 4/10(수)</p>
            </div>
            <img src="https://dt-static.syrup.co.kr/starbucks/0229/main2.png" class="loading-gif">
            <button class="panel-button2" @click="startEvent(2)">시작하기</button>
          </div>
        </div>
        <div class="panel" :class="{ 'selected': selectedPanel == 2 }" key="2">
          <button v-show="!isMute" class="soundButton" @click="muteToggle()">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
              <mask id="mask0_24_1387" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="0" y="0" width="24"
                height="24">
                <rect width="24" height="24" fill="#D9D9D9" />
              </mask>
              <g mask="url(#mask0_24_1387)">
                <path
                  d="M8.99986 15H5.99986C5.71653 15 5.47903 14.9041 5.28736 14.7125C5.0957 14.5208 4.99986 14.2833 4.99986 14V9.99998C4.99986 9.71664 5.0957 9.47914 5.28736 9.28748C5.47903 9.09581 5.71653 8.99998 5.99986 8.99998H8.99986L12.2999 5.69998C12.6165 5.38331 12.979 5.31248 13.3874 5.48748C13.7957 5.66248 13.9999 5.97498 13.9999 6.42498V17.575C13.9999 18.025 13.7957 18.3375 13.3874 18.5125C12.979 18.6875 12.6165 18.6166 12.2999 18.3L8.99986 15ZM18.4999 12C18.4999 12.7 18.3415 13.3625 18.0249 13.9875C17.7082 14.6125 17.2915 15.125 16.7749 15.525C16.6082 15.625 16.4374 15.6291 16.2624 15.5375C16.0874 15.4458 15.9999 15.3 15.9999 15.1V8.84998C15.9999 8.64998 16.0874 8.50414 16.2624 8.41248C16.4374 8.32081 16.6082 8.32498 16.7749 8.42498C17.2915 8.84164 17.7082 9.36664 18.0249 9.99998C18.3415 10.6333 18.4999 11.3 18.4999 12Z"
                  fill="#C9C9C9" />
              </g>
            </svg>
          </button>
          <button v-show="isMute" class="soundButton2" @click="muteToggle()">
            <svg xmlns="http://www.w3.org/2000/svg" width="13" height="15" viewBox="0 0 13 15" fill="none">
              <g clip-path="url(#clip0_36_192)">
                <path
                  d="M7.04308 10.0057C6.25846 9.17752 6.23077 7.87198 6.92308 6.99513C6.60923 6.59567 6.42462 6.09879 6.42462 5.56294C6.42462 4.96863 6.64615 4.40354 7.04308 3.97486C7.56923 3.41952 8.31692 3.22466 9 3.39029V1.10073C9 0.116708 7.86462 -0.370433 7.20923 0.331049L3.95077 3.81897H0.978462C0.433846 3.81897 0 4.27689 0 4.85171V9.14829C0 9.72311 0.433846 10.181 0.978462 10.181H3.95077L7.20923 13.669C7.86462 14.3704 9 13.8833 9 12.8993V10.6097C8.85231 10.6487 8.70462 10.6682 8.54769 10.6682C7.98462 10.6682 7.44923 10.4343 7.04308 10.0154V10.0057Z"
                  fill="#C9C9C9" />
                <path
                  d="M11.85 7.24004L12.75 6.34004C13.06 6.03004 13.06 5.52004 12.75 5.21004C12.44 4.90004 11.93 4.90004 11.62 5.21004L10.72 6.11004L9.82002 5.21004C9.82002 5.21004 9.77002 5.18004 9.75002 5.16004C9.44002 4.91004 8.98002 4.92004 8.69002 5.21004C8.38002 5.52004 8.38002 6.03004 8.69002 6.34004L9.59002 7.24004L8.69002 8.14004C8.38002 8.45004 8.38002 8.96004 8.69002 9.27004C8.85002 9.43004 9.05002 9.50004 9.26002 9.50004C9.44002 9.50004 9.61002 9.43004 9.75002 9.32004C9.77002 9.30004 9.80002 9.29004 9.82002 9.27004L10.72 8.37004L11.62 9.27004C11.78 9.43004 11.98 9.50004 12.19 9.50004C12.4 9.50004 12.6 9.42004 12.76 9.27004C13.07 8.96004 13.07 8.45004 12.76 8.14004L11.86 7.24004H11.85Z"
                  fill="#C9C9C9" />
              </g>
              <defs>
                <clipPath id="clip0_36_192">
                  <rect width="12.99" height="14.36" fill="white" />
                </clipPath>
              </defs>
            </svg>
          </button>
          <div class="panel1-top">
            <img src="https://dt-static.syrup.co.kr/starbucks/img/green_mini_bear.png" class="event-image">
            <div id="typingText3"></div>
          </div>
          <div class="panel3-bottom">
            <div class="text-container">
              <p class="bigText">숨겨진</p>
              <p class="bigText">황금 벚꽃잎을 찾아라!</p>
              <p class="smallText">기간 : 3/14(목) ~ 3/27(수)</p>
            </div>
            <img src="https://dt-static.syrup.co.kr/starbucks/0229/main3.png" class="loading-gif">
            <button class="panel-button3">이벤트 종료</button>
          </div>
        </div>
      </div>
    </div>
    <div class="dots-container">
      <span class="dot" :class="{ 'selected-dot': selectedPanel == 0 }" @click="moveToFlicking(0)"></span>
      <span class="dot" :class="{ 'selected-dot': selectedPanel == 1 }" @click="moveToFlicking(1)"></span>
      <span class="dot" :class="{ 'selected-dot': selectedPanel == 2 }" @click="moveToFlicking(2)"></span>
    </div>
  </div>
</template>

<script>
import { ref, onMounted, computed, watch } from "vue";
import BasicPhotoCard from "../../../components/starbucks/BasicPhotoCard.vue";
import Dance from "../../../components/starbucks/Dance.vue";


const texts = [
  ["화면에 보이는 테이블을 터치하면", "벚꽃나무와 베어리스타가", "나타날 거야! 얼마나 귀여울까? ♡"],
  ["베어리스타와 함께 춤을!", "베어리스타 댄스를 함께 추고", "챌린지에도 참여해 봐! ♬"],
  ["숨겨진 황금 벚꽃잎을 찾아라!", "베어리스타가 주는 행운,", "지금 찾아보자!"],
];

export default {
  name: 'main',
  components: {
    BasicPhotoCard,
    Dance
  },
  setup() {
    const flickingcontainer = ref(null);
    const selectedPanel = ref(-1);
    const isFlickingComponentActive = ref(true);
    const isBasicComponentActive = ref(false);
    const isDanceComponentActive = ref(false);
    const isMute = ref(true);
    const typingSound = new Audio("https://cdn.jsdelivr.net/gh/HEOJUNFO/model@main/talkSound1.wav");
    const typingSound2 = new Audio("https://cdn.jsdelivr.net/gh/HEOJUNFO/model@main/talkSound2.wav");
    const typingSound3 = new Audio("https://cdn.jsdelivr.net/gh/HEOJUNFO/model@main/talkSound.wav");
    const buttonSound = new Audio("https://dt-static.syrup.co.kr/starbucks/0229/F_UI_Button.wav");
    let currentSound = typingSound;

    const muteToggle = () => {
      isMute.value = !isMute.value;
      if (isMute.value) {
        currentSound.muted = true;
      } else {
        currentSound.muted = false;
      }

      if (currentSound.paused) {

        typingSound.muted = true;
        typingSound2.muted = true;
        typingSound3.muted = true;
        typingSound.play();
        typingSound2.play();
        typingSound3.play();
        if (isMute.value) {
          currentSound.muted = true;
        } else {
          currentSound.muted = false;
        }
        currentSound.play();
      }
    };

    const containerStyle = computed(() => {
      switch (selectedPanel.value) {
        case 0:
          return { backgroundColor: '#F5E9E9' };
        case 1:
          return { backgroundColor: '#E6F0EA' };
        case 2:
          return { backgroundColor: '#FFF2CC' };
        default:
          return { backgroundColor: "#ffffff" };
      }
    });

    const handleChanged = (e) => {
      selectedPanel.value = e.index;
      currentSound.pause();
      currentSound.currentTime = 0;
      if (e.index === 0) {
        currentSound = typingSound;
        currentSound.play();
      } else if (e.index === 1) {
        currentSound = typingSound2;
        currentSound.play();
      } else if (e.index === 2) {
        currentSound = typingSound3;
        currentSound.play();
      }
      if (isMute.value) {
        currentSound.muted = true;
      } else {
        currentSound.muted = false;
      }
    };

    const handleSelect = async (e) => {
      try {
        await flickingcontainer.value.moveTo(e.index);
        selectedPanel.value = e.index;
      } catch (error) {
        console.error('Error selecting panel:', error.message);
      }
    };

    const moveToFlicking = async (index) => {
      try {
        await flickingcontainer.value.moveTo(index);
        selectedPanel.value = index;
      } catch (error) {
        console.error('Error moving to panel:', error.message);
      }
    };

    const isLocal = window.location.port !== ""

    const getDomain = () => {
      const protocol = window.location.protocol;
      const hostName = window.location.hostname;

      if (isLocal) return protocol + "//" + hostName + ":" + window.location.port;

      return protocol + "//" + hostName;
    }

    const startEvent = (index) => {
      let value = index;
      sessionStorage.setItem('index', value - 1);

      const three = window.THREE;
      if (three === undefined) {
        try {
          setTimeout(() => startEvent(index), 100);
        }
        catch (e) {
          alert(e);
        }
        return;
      }
      if (index === 1) {
        buttonSound.play();
        isBasicComponentActive.value = true;
        isFlickingComponentActive.value = false;
      } else if (index === 2) {
        buttonSound.play();
        isDanceComponentActive.value = true;
        isFlickingComponentActive.value = false;
      } else if (index === 3) {
        buttonSound.play();
        const currentUrl = window.top.location.href;


        let eventId = null;

        if (currentUrl.includes('eventId=')) {
          const matches = currentUrl.match(/eventId=(\d{6})/);
          if (matches && matches.length > 1) {
            eventId = matches[1];
          }
        }
        const arDataKey = "arData=";
        const startIndex = currentUrl.indexOf(arDataKey) + arDataKey.length;
        let arData = "";
        if (currentUrl.indexOf(arDataKey) !== -1) {
          arData = currentUrl.slice(startIndex);
        }

        let arUrlPath = `/webar/index.html#/?eventId=${encodeURIComponent(eventId)}&arData=${arData}&photocard=Y`;
        arUrlPath = `${getDomain()}${arUrlPath}`;

        window.top.location.href = arUrlPath;
      }
    }

    const typingEffect = (textArray, panelIndex) => {

      let lineIndex = 0;
      let charIndex = 0;
      let fullText = '';
      let currentLine = '';
      let isTyping = true;

      const typeLine = () => {

        if (selectedPanel.value !== panelIndex || !isTyping) {
          isTyping = false;

          if (panelIndex === 0) {
            document.getElementById('typingText1').innerText = '';
          } else if (panelIndex === 1) {
            document.getElementById('typingText2').innerText = '';
          } else if (panelIndex === 2) {
            document.getElementById('typingText3').innerText = '';
          }
          return;
        }

        currentLine = textArray[panelIndex][lineIndex];
        fullText += currentLine.slice(charIndex, ++charIndex);

        if (panelIndex === 0) {
          document.getElementById('typingText1').innerText = fullText;
        } else if (panelIndex === 1) {
          document.getElementById('typingText2').innerText = fullText;
        } else if (panelIndex === 2) {
          document.getElementById('typingText3').innerText = fullText;
        }

        if (charIndex < currentLine.length) {
          setTimeout(typeLine, 50);
        } else {
          if (lineIndex < textArray[panelIndex].length - 1) {
            lineIndex++;
            charIndex = 0;
            fullText += '\n';
            setTimeout(typeLine, 100);
          }
        }
      };

      typeLine();
    };

    watch(selectedPanel, (newVal) => {
      typingEffect(texts, newVal);
    });

    const setVH = () => {
      document.body.style.overflow = 'hidden';
      let vh = window.innerHeight * 0.01;

      document.documentElement.style.setProperty('--vh', `${vh}px`);
    }

    onMounted(() => {
      let index = sessionStorage.getItem('index');
      let pageIndex = sessionStorage.getItem('pageIndex');

      currentSound.muted = true;

      const flicking = new window.Flicking("#flick", {
        circular: true,
        interruptable: false,
        defaultIndex: index,
      }).on({
        changed: function (e) {
          handleChanged(e);
        },
        select: function (e) {
          handleSelect(e);
        }
      });

      flickingcontainer.value = flicking;

      setVH();
      window.addEventListener('resize', setVH);

      if (index == 0 || index == null) {
        selectedPanel.value = 0;
        typingEffect(texts, 0);
      } else if (index == 1) {
        selectedPanel.value = 1;
        typingEffect(texts, 1);
      } else if (index == 2) {
        selectedPanel.value = 2;
        typingEffect(texts, 2);
      }


      history.pushState(null, null, location.href);
      history.pushState(null, null, location.href);

      window.addEventListener('popstate', function (event) {
        event.preventDefault();

        const Url = window.top.location.href;

        let eventId = null;

        if (Url.includes('eventId=')) {
          const matches = Url.match(/eventId=(\d{6})/);
          if (matches && matches.length > 1) {
            eventId = matches[1];
          }
        }

        let arUrlPath = `/web-event/main.html?eventId=${encodeURIComponent(eventId)}&photocard=Y`
        arUrlPath = `${getDomain()}${arUrlPath}`;
        pageIndex = sessionStorage.getItem('pageIndex');
        if (index === '2' || pageIndex === '2') {
          sessionStorage.setItem('index', 0);
          sessionStorage.setItem('pageIndex', 0);
          window.top.location.href = arUrlPath;
        }
        this.history.go(1)
      });
    });

    return {
      selectedPanel,
      isFlickingComponentActive,
      isBasicComponentActive,
      isDanceComponentActive,
      containerStyle,
      moveToFlicking,
      startEvent,
      flickingcontainer,
      muteToggle,
      isMute
    };
  }
}
</script>

<style scoped>
.flicking-container {
  width: 100%;
  height: 100%;
  justify-content: center;
  align-items: center;
}

.panel {
  width: 80%;
  margin: 0 2.5px;
  transform: scale(0.9);
  transition: transform 0.1s ease-in-out;
}

.selected {
  transform: scale(1)
}

.panel1-top {
  border-radius: 20px 20px 0px 0px;
  height: calc(15 * var(--vh));
  background-color: white;
  width: 100%;
  display: flex;
  align-items: center;
  text-align: center;
  justify-content: flex-start;
  margin-right: -200px;
}

.panel1-bottom {
  border-radius: 0px 0px 20px 20px;
  height: calc(65 * var(--vh));
  background-color: #D95151;
  width: 100%;
}

.panel2-bottom {
  border-radius: 0px 0px 20px 20px;
  height: calc(65 * var(--vh));
  background-color: #9FBAAA;
  width: 100%;

}

.panel3-bottom {
  border-radius: 0px 0px 20px 20px;
  height: calc(65 * var(--vh));
  background-color: #EAB854;
  width: 100%;
}

.flicking-image-container {
  position: absolute;
  top: calc(2.5 * var(--vh));
  left: 50%;
  transform: translateX(-50%);
  z-index: 10;
}

.flicking-top-image {
  width: auto;
  height: calc(10 * var(--vh));
}

.dots-container {
  display: flex;
  justify-content: center;
  align-items: center;
  position: absolute;
  bottom: 10px;
  width: 100%;
}

.dot {
  height: 10px;
  width: 10px;
  background-color: rgba(0, 0, 0, 0.1);
  border-radius: 50%;
  display: inline-block;
  margin: 0 5px;
}

.selected-dot {
  background-color: #696969;
}

.panel-button1 {
  position: absolute;
  bottom: calc(3 * var(--vh));
  left: 50%;
  transform: translateX(-50%);
  width: 80%;
  padding: 15px;
  border: none;
  border-radius: 50px;
  background: #AD0C0C;
  color: #FFF;
  font-size: 16px;
  text-align: center;
  font-family: Pretendard;
  font-size: 16px;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
}

.panel-button2 {
  position: absolute;
  bottom: calc(3 * var(--vh));
  left: 50%;
  transform: translateX(-50%);
  width: 80%;
  padding: 15px;
  border: none;
  border-radius: 50px;
  background: #2B7F4D;
  color: #fff;
  font-size: 16px;
  text-align: center;
  font-family: Pretendard;
  font-size: 16px;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
}

.panel-button3 {
  position: absolute;
  bottom: calc(3 * var(--vh));
  left: 50%;
  transform: translateX(-50%);
  width: 80%;
  padding: 15px;
  border: none;
  border-radius: 50px;
  background: #E38945;
  color: #fff;
  font-size: 16px;
  text-align: center;
  font-family: Pretendard;
  font-size: 16px;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
  filter: grayscale(100%);
  opacity: 0.5;
}

.event-image {
  display: block;
  margin: 0 0 0 20px;
  width: 50px;
  height: auto;

}

#typingText1,
#typingText2,
#typingText3 {
  color: #000;
  font-family: Pretendard;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 20px;
  margin-left: 10px;
  text-align: left;
  white-space: nowrap;
}

.text-container {
  display: flex;
  flex-direction: column;
  align-items: left;
  padding-top: 20px;
  padding-left: 20px;
}

.bigText {
  color: #FFF;
  font-family: Pretendard;
  font-size: 24px;
  font-style: normal;
  font-weight: 700;
  line-height: 30px;
}

.smallText {
  color: #FFF;
  font-family: Pretendard;
  font-size: 12px;
  font-style: normal;
  font-weight: 400;
  line-height: 20px;
}

.loading-gif {
  position: absolute;
  height: calc(35 * var(--vh));
  width: auto;
  margin-top: calc(2 * var(--vh));
  margin-bottom: calc(0 * var(--vh));
  left: 50%;
  transform: translateX(-50%);
}

.flicking-camera {
  width: 100%;
  height: 100%;
  display: flex;
  position: relative;
  flex-direction: row;
  z-index: 1;
}

.flicking-viewport {
  margin-bottom: 10px;
  position: absolute;

}

.soundButton {
  position: absolute;
  right: 10px;
  top: 10px;
}

.soundButton2 {
  position: absolute;
  right: 15px;
  top: 15px;
}
</style>
