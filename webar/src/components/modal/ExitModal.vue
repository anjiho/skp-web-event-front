<template>
  <div v-if="exitModalVisible" class="modal">
    <div class="modal-content2">
      <p style="margin-top: 7.5vh">AR을 종료하고</p>
      <p>메인 페이지로 이동합니다.</p>
      <div class="button-container2">
        <button class="round-button" style="margin-top: 7vh" @click="exit">{{ $t("BUTTON.EXIT") }}</button>
        <button class="round-button2" style="margin-top: 2vh" @click="exitModalVisible = false">{{ $t("BUTTON.CANCEL") }}</button>
      </div>
    </div>
  </div>
</template>

<script>
import { ref } from "vue";
import { useStore } from "vuex";

export default {
  name: "ExitModal",
  setup() {
    const { dispatch } = useStore();
    const exitModalVisible = ref(false);

    const exit = () => {
      if (window.top.location.hash.indexOf("photocard") > -1) {
        window.top.location.hash = "#/photocard" + window.top.location.hash.substring(2);
        sessionStorage.setItem("index", 2);
      } else if (window.top.location.hostname.indexOf("starbucks") > -1) {
        window.top.location.hash = "#/starbucks" + window.top.location.hash.substring(2);
        sessionStorage.setItem("index", 2);
      } else {
        dispatch("url/redirectToMain");
      }
      return;
    };

    return {
      exitModalVisible,
      exit,
    };
  },
};
</script>

<style scoped>
.modal {
  position: fixed;
  z-index: 9999;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  top: 0;
}

.modal-content2 {
  position: relative;
  background-color: rgba(0, 0, 0, 0);
  border-radius: 20px;
  width: 88%;
  height: 40vh;
  background-color: #fff;
  color: #000;
  text-align: center;
  font-family: NanumSquare Neo OTF;
  font-size: 18px;
  font-style: normal;
  font-weight: 400;
  line-height: 140%;
}

.round-button {
  display: inline-block;
  border-radius: 24px;
  width: 49%;
  height: 6vh;
  border: 1px solid var(--black-50, #757575);
  background-color: #fff;
  color: #000;
  color: var(--black, #111);
  font-family: Inter;
  font-size: 16px;
  font-style: normal;
  font-weight: 500;
  line-height: 0%;
}

.round-button2 {
  display: inline-block;
  border-radius: 24px;
  width: 49%;
  height: 6vh;
  background-color: #000;
  color: #fff;
  font-family: Inter;
  font-size: 16px;
  font-style: normal;
  font-weight: 500;
  line-height: 0%;
}

.button-container2 {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 100%;
}
</style>
