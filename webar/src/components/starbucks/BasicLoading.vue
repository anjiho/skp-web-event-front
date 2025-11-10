<template>
  <div id="loadingScreen" class="loading-screen" :style="fillerStyles">
    <div class="flicking-image-container">
      <!-- <img src="https://dt-static.syrup.co.kr/starbucks/img/mini_logo.png" class="flicking-top-image" /> -->
    </div>
    <p class="text-style-0" :style="textStyles">{{ texts[textIndex][0] }}</p>
    <p class="text-style-1" :style="textStyles">{{ texts[textIndex][1] }}</p>
    <p class="text-style-1" :style="textStyles">{{ texts[textIndex][2] }}</p>
    <p v-if="textIndex === 3" class="text-style-pad" :style="textStyles">.</p>
    <img v-if="textIndex === 0" src="https://dt-static.syrup.co.kr/starbucks/0229/flower.gif" class="loading-gif" />
    <img v-if="textIndex === 1" src="https://dt-static.syrup.co.kr/starbucks/0229/dance.gif" class="loading-gif" />
    <img v-if="textIndex === 2" src="https://dt-static.syrup.co.kr/starbucks/0229/loading33.gif" class="loading-gif" />
    <div>
      <img v-if="textIndex === 3" src="../../assets/img/Mission03_Back.png" class="loading-background" />
      <!-- <img v-if="textIndex === 3" src="../../assets/img/tree.png" class="loading-background" /> -->
    </div>
    <img v-if="textIndex === 3" src="../../assets/img/santa.gif" class="loading-gif" />
    <p class="text-style-2" :style="textStyles">{{ texts[textIndex][3] }}</p>
    <p class="text-style-3" :style="textStyles">{{ texts[textIndex][4] }}</p>
    <ProgressBar :bgcolor="textColor" :completed="completed" />
    <p class="text-style-4" :style="textStyles">{{ texts[textIndex][5] }}</p>
    <img v-if="thWall" class="foreground-image poweredby-img" src="//cdn.8thwall.com/web/img/almostthere/v2/poweredby-horiz-white-4.svg" />
  </div>
</template>

<script>
import { onMounted, ref, computed } from "vue";
import ProgressBar from "./ProgressBar.vue";
import { useI18n } from "vue-i18n";

export default {
  name: "BasicLoading",
  props: {
    bgcolor: String,
    textIndex: Number,
    thWall: Boolean,
    textColor: String,
  },
  components: {
    ProgressBar,
  },
  setup(props) {
    const completed = ref(0);

    const { t } = useI18n();
    const texts = [
      ["MEET THE BLOOMING MOMENT", "베어리스타와 함께 만나는", "블루밍 모먼트", "벚꽃이 피는 계절엔", "슈크림 라떼와 함께!", "베어리스타를 부르는 중입니다..."],
      ["DANCE CHALLENGE", "베어리스타", "댄스 챌린지", "베어리스타 댄스", "따라할테면 따라해봐", "헛둘헛둘 베어리스타가 몸을 푸는 중입니다..."],
      [
        "GOLDEN BLOSSOM EVENT",
        "숨겨진",
        "황금 벚꽃잎을 찾아라!",
        "떨어지는 벚꽃잎 중",
        "황금 벚꽃잎을 찾아 눌러보세요!",
        "행운의 벚꽃잎이 당신을 찾아오는 중입니다...",
      ],
      ["", t("MESSAGE.PARADISE_SANTA_TEXT1"), t("MESSAGE.PARADISE_SANTA_TEXT2"), "", "", ""],
    ];

    const incrementProgress = () => {
      const intervalId = setInterval(() => {
        if (completed.value < 100) {
          completed.value++;
        } else {
          clearInterval(intervalId);
        }
      }, 30);
    };

    const fillerStyles = computed(() => {
      return {
        backgroundColor: props.bgcolor,
      };
    });

    const textStyles = computed(() => {
      return {
        color: props.textColor,
      };
    });

    const setVH = () => {
      document.body.style.overflow = "hidden";
      let vh = window.innerHeight * 0.01;

      document.documentElement.style.setProperty("--vh", `${vh}px`);
    };

    const loadingEnd = () => {
      document.getElementById("loadingScreen").style.display = "none";
    };
    onMounted(() => {
      setVH();
      window.addEventListener("resize", setVH);

      incrementProgress();

      setTimeout(() => {
        loadingEnd();
      }, 9000);
    });

    return {
      loadingEnd,
      completed,
      fillerStyles,
      textStyles,
      texts,
    };
  },
};
</script>

<style scoped>
.loading-screen {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(255, 255, 255, 1);
  z-index: 1000;
  font-size: 2em;
}

.text-style-0 {
  color: var(--F5E9E9, #f5e9e9);
  text-align: center;
  font-family: Pretendard;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 20px;
  text-transform: uppercase;
  margin-top: calc(10 * var(--vh));
}

.text-style-1 {
  color: #fff;
  text-align: center;
  font-family: Pretendard;
  /* font-size: 24px; */
  font-size: 20px;
  font-style: normal;
  font-weight: 700;
  line-height: 30px;
  max-width: 70%;
}

.text-style-pad {
  color: #fff;
  text-align: center;
  font-family: Pretendard;
  font-size: 0px;
  font-style: normal;
  font-weight: 700;
  line-height: calc(20 * var(--vh));
  max-width: 70%;
}

.text-style-2 {
  color: #fff;
  text-align: center;
  font-family: Pretendard;
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: 24px;
}

.text-style-3 {
  color: #fff;
  font-family: Pretendard;
  font-size: 16px;
  font-style: normal;
  font-weight: 700;
  line-height: 24px;
}

.text-style-4 {
  color: var(--F5E9E9, #f5e9e9);
  text-align: center;
  font-family: Pretendard;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 20px;
}

.flicking-image-container {
  position: absolute;
  top: calc(5 * var(--vh));
  left: 50%;
  transform: translateX(-50%);
  z-index: 10;
}

.flicking-top-image {
  width: auto;
  height: calc(10 * var(--vh));
}

.loading-gif {
  height: calc(40 * var(--vh));
  width: auto;
}

.loading-background {
  z-index: -1;
  height: 100%;
  width: 100%;
  position: absolute;
  top: 0;
  left: 0;
  object-fit: cover;
}
</style>
