<template>
    <div v-show="isModal" class="modal" style="background-color:#fdeded;">
        <button class="closeButton1" @click="close()">
            <svg xmlns="http://www.w3.org/2000/svg" width="31" height="31" viewBox="0 0 42 42" fill="none">
                <path d="M31.5 10.5L10.5 31.5M10.5 10.5L31.5 31.5" stroke="black" stroke-width="2" stroke-linecap="round"
                    stroke-linejoin="round" />
            </svg>
        </button>
        <div class="print-text-container">
            <p class="print-text">나만의</p>
            <p class="print-text">스타벅스</p>
            <p class="print-text2">블루밍</p>
            <p class="print-text">포토카드 <span class="print-text2">만들기!</span></p>
        </div>
        <div class="img-container">
            <div class="img-container2">
                <p class="print-text3">앞면 인쇄</p>
                <img :src="imageUrl" class="print-img">
            </div>
            <div class="img-container2">
                <p class="print-text3">뒷면 인쇄</p>
                <img src="https://dt-static.syrup.co.kr/starbucks/0229/starbucksCard2.jpg" class="print-img">
            </div>
        </div>
        <button class="panel-button5" @click="close()">다시 촬영</button>
        <button class="panel-button4 bev" @click="showDeviceModal = true">출력하기</button>
        <p class="print-text3">*포토카드는 스타벅스 서울숲역점에서만 출력가능합니다</p>
    </div>
    <div v-if="showDeviceModal" class="modal2">
        <button class="closeButton1" @click="showDeviceModal = false">
            <svg xmlns="http://www.w3.org/2000/svg" width="31" height="31" viewBox="0 0 42 42" fill="none">
                <path d="M31.5 10.5L10.5 31.5M10.5 10.5L31.5 31.5" stroke="black" stroke-width="2" stroke-linecap="round"
                    stroke-linejoin="round" />
            </svg>
        </button>
        <div class="print-text-container2">
            <p class="print-text4">키오스크 사진 출력을 위해</p>
            <p class="print-text4">사진 전송 코드 4자리를 입력해주세요.</p>
            <input class="device-number-input" type="text" v-model="deviceNumber" placeholder="휴대폰 뒷번호 4자리 입력" />
            <div class="red-line"></div>
            <button class="panel-button4" @click="print()">확인</button>
        </div>
    </div>
    <div v-if="showErrorModal" class="modal3">
        <button class="closeButton1" @click="showErrorModal = false">
            <svg xmlns="http://www.w3.org/2000/svg" width="31" height="31" viewBox="0 0 42 42" fill="none">
                <path d="M31.5 10.5L10.5 31.5M10.5 10.5L31.5 31.5" stroke="black" stroke-width="2" stroke-linecap="round"
                    stroke-linejoin="round" />
            </svg>
        </button>
        <div class="print-text-container2">
            <p class="print-text">휴대폰 번호 형식 불일치</p>
            <p class="print-text5">휴대폰 번호를 확인후 다시 입력해주세요.</p>
            <input class="device-number-input" type="text" v-model="deviceNumber" placeholder="휴대폰 뒷번호 4자리 입력" />
            <div class="red-line"></div>
            <button class="panel-button4" @click="print()">확인</button>
        </div>
    </div>
    <div v-if="showPrintWaitModal" class="modal4">
        <div class="print-text-container2">
            <p class="print-text6">사진을 키오스크에 전송하고 있습니다.</p>
            <div class="spinner-container">
                <img id="spinner" src="../../assets/icon/spinning3.png" />
                <span class="spinner-text">전송중</span>
            </div>
        </div>
    </div>
    <div v-if="showPrintFailureModal" class="modal4">
        <div class="print-text-container3">
            <svg xmlns="http://www.w3.org/2000/svg" width="42" height="42" viewBox="0 0 42 42" fill="none">
                <path
                    d="M21 18.375V12.25M21 24.5H21.0175M17.325 33.6L19.88 37.0067C20.26 37.5133 20.4499 37.7666 20.6828 37.8572C20.8868 37.9365 21.1132 37.9365 21.3172 37.8572C21.5501 37.7666 21.74 37.5133 22.12 37.0067L24.675 33.6C25.188 32.916 25.4445 32.574 25.7574 32.3129C26.1745 31.9647 26.667 31.7185 27.1959 31.5936C27.5925 31.5 28.02 31.5 28.875 31.5C31.3212 31.5 32.5443 31.5 33.5091 31.1004C34.7955 30.5675 35.8175 29.5455 36.3504 28.2591C36.75 27.2943 36.75 26.0712 36.75 23.625V13.65C36.75 10.7097 36.75 9.23959 36.1778 8.11655C35.6744 7.1287 34.8713 6.32555 33.8834 5.82222C32.7604 5.25 31.2903 5.25 28.35 5.25H13.65C10.7097 5.25 9.23959 5.25 8.11655 5.82222C7.1287 6.32555 6.32555 7.1287 5.82222 8.11655C5.25 9.23959 5.25 10.7097 5.25 13.65V23.625C5.25 26.0712 5.25 27.2943 5.64963 28.2591C6.18248 29.5455 7.20451 30.5675 8.49091 31.1004C9.45571 31.5 10.6788 31.5 13.125 31.5C13.98 31.5 14.4075 31.5 14.8041 31.5936C15.333 31.7185 15.8255 31.9647 16.2426 32.3129C16.5555 32.574 16.812 32.916 17.325 33.6Z"
                    stroke="#EE4848" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
            <p></p>
            <br />
            <p class="print-text2">네트워크 오류로</p>
            <p class="print-text2">전송이 불가능 합니다.</p>
            <div class="white-line"></div>
            <button class="panel-button4" @click="showPrintFailureModal = false">확인</button>
        </div>
    </div>
    <div v-if="showPrintSuccessModal" class="modal4">
        <div class="print-text-container3">
            <p class="print-text">전송완료</p>
            <br />
            <p class="print-text2">출력 디바이스에서 </p>
            <p class="print-text2">포토카드를 출력하세요.</p>
            <div class="white-line"></div>
        </div>
        <button class="panel-button6" @click="showPrintSuccessModal = false">확인</button>
    </div>
</template>

<script>

import { onMounted, ref } from 'vue';

export default {
    name: "Print",
    setup() {
        const isModal = ref(false);
        const imageUrl = ref(null);

        const showDeviceModal = ref(false);
        const showErrorModal = ref(false);
        const showPrintWaitModal = ref(false);
        const showPrintSuccessModal = ref(false);
        const showPrintFailureModal = ref(false);
        const deviceNumber = ref('');

        const open = (url) => {
            sessionStorage.setItem('pageIndex', 3);
            isModal.value = true;
            imageUrl.value = url;
        }

        const close = () => {
            isModal.value = false;
        }

        const print = async () => {
            if (!/^\d{4}$/.test(deviceNumber.value)) {
                showErrorModal.value = true;
                return;
            }

            imgUpload();
        };

        const imgUpload = async () => {
            try {
                showPrintWaitModal.value = true;
                const response = await fetch(imageUrl.value);
                if (!response.ok) throw new Error('이미지를 불러올 수 없습니다.');

                const blob = await response.blob();
                const file = new File([blob], "img.jpeg", { type: "image/jpeg" });
                const formData = new FormData();

                formData.append('image', file);
                formData.append('resolver', "moderation");
                formData.append('username', deviceNumber.value);

                const uploadResponse = await fetch('https://api.hashsnap.net/posts/upload/f43176ec-2199-40fc-ac16-bd5a94caaa9d', {
                    method: 'POST',
                    body: formData,
                });
                const data = await uploadResponse.json();

                if (data.status === 0) {
                    showPrintWaitModal.value = false;
                    showDeviceModal.value = false;
                    showErrorModal.value = false;
                    showPrintSuccessModal.value = true;
                } else {
                    showPrintWaitModal.value = false;
                    showPrintFailureModal.value = true;
                }

            } catch (error) {
                showPrintWaitModal.value = false;
                showPrintFailureModal.value = true;
            }
        };

        const setVH = () => {
            document.body.style.overflow = 'hidden';
            let vh = window.innerHeight * 0.01;

            document.documentElement.style.setProperty('--vh', `${vh}px`);
        }

        onMounted(() => {
            setVH();
            window.addEventListener('resize', setVH);

            history.pushState(null, null, location.href);
            history.pushState(null, null, location.href);

            window.addEventListener('popstate', function (event) {
                event.preventDefault();

                if (showDeviceModal.value || showErrorModal.value || showPrintWaitModal.value || showPrintSuccessModal.value || showPrintFailureModal.value) {
                    setTimeout(() => {
                        showDeviceModal.value = false;
                        showErrorModal.value = false;
                        showPrintWaitModal.value = false;
                        showPrintSuccessModal.value = false;
                        showPrintFailureModal.value = false;
                    }, 100);
                } else {
                    close()

                    setTimeout(() => {
                        sessionStorage.setItem('pageIndex', 1);
                    }, 100);
                }
                history.go(1);
            });
        })

        return {
            open,
            close,
            print,
            isModal,
            imageUrl,
            showDeviceModal,
            deviceNumber,
            showErrorModal,
            showPrintWaitModal,
            showPrintSuccessModal,
            showPrintFailureModal,
        };
    }
}

</script>

<style>
.modal {
    display: flex;
    flex-direction: column;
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

.print-text-container {
    align-self: flex-start;
    margin-top: calc(7 * var(--vh));
    margin-left: calc(7 * var(--vh));
}

.img-container {
    height: calc(15 * var(--vh));
    background-color: #fdeded;
    display: flex;
    align-items: center;
    text-align: center;
    justify-content: flex-start;
    margin-top: calc(10 * var(--vh));
    margin-bottom: calc(20 * var(--vh));
    gap: 16px;
}

.img-container2 {
    align-items: center;
    text-align: center;
    justify-content: center;
    margin-top: calc(7.5 * var(--vh));
}

.print-img {
    height: calc(26 * var(--vh));
    width: auto;
    outline: 0.1px solid #000;
}

.print-text {
    color: var(--D95151, #D95151);
    font-family: Pretendard;
    font-size: 28px;
    font-style: normal;
    font-weight: 800;
    line-height: 34px;
    text-align: left;
}

.print-text2 {
    color: var(--D95151, #D95151);
    font-family: Pretendard;
    font-size: 28px;
    font-style: normal;
    font-weight: 400;
    line-height: 34px;
    text-align: left;
}

.print-text3 {
    color: #7F7F7F;
    font-family: Pretendard;
    font-size: 12px;
    font-style: normal;
    font-weight: 400;
    line-height: 18px;
    text-align: left;
}

.panel-button4 {
    width: 75%;
    padding: 15px;
    border: none;
    border-radius: 50px;
    background: #D95151;
    color: #fff;
    text-align: center;
    font-family: Pretendard;
    font-size: 16px;
    font-style: normal;
    font-weight: 700;
    line-height: normal;
    cursor: pointer;
    margin-bottom: calc(4 * var(--vh));

}

.panel-button5 {
    width: 75%;
    padding: 15px;
    border: none;
    border-radius: 50px;
    background: #D9D9D9;
    color: #000;
    text-align: center;
    font-family: Pretendard;
    font-size: 16px;
    font-style: normal;
    font-weight: 700;
    line-height: normal;
    cursor: pointer;
    margin-bottom: calc(2 * var(--vh));
}

.panel-button6 {
    width: 70%;
    padding: 15px;
    border: none;
    border-radius: 50px;
    background: #D95151;
    color: #fff;
    text-align: center;
    font-family: Pretendard;
    font-size: 16px;
    font-style: normal;
    font-weight: 700;
    line-height: normal;
    cursor: pointer;
    margin-bottom: calc(2 * var(--vh));
}

.closeButton1 {
    position: absolute;
    right: 10px;
    top: 10px;
}


.modal2 {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-self: center;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(255, 255, 255, 1);
    z-index: 1001;
    font-size: 2em;
}

.print-text-container2 {
    align-self: flex-start;
    margin-top: calc(30 * var(--vh));
    margin-left: calc(10 * var(--vh));

}

.print-text4 {
    color: #000;
    font-family: Pretendard;
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    line-height: 22px;
    text-align: left;
}

.device-number-input {
    width: 80%;
    border: none;
    margin-top: calc(3 * var(--vh));
}

.red-line {
    width: 80%;
    height: 1px;
    background-color: #D95151;
    margin-bottom: calc(25 * var(--vh));
}

.modal3 {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-self: center;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(255, 255, 255, 1);
    z-index: 1002;
    font-size: 2em;
}

.print-text5 {
    color: var(--D95151, #D95151);
    font-family: Pretendard;
    font-size: 14px;
    font-style: normal;
    font-weight: 800;
    line-height: 34px;
    text-align: left;
}

.modal4 {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-self: center;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(255, 255, 255, 1);
    z-index: 1003;
    font-size: 2em;
}


@keyframes spin {
    0% {
        transform: rotate(360deg);
    }

    100% {
        transform: rotate(0deg);
    }
}

#spinner {
    width: 100%;
    animation: spin 2s linear infinite;
}

.spinner-container {
    position: absolute;
    top: 55%;
    left: 50%;
    transform: translate(-50%, -50%);
}

.spinner-text {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    color: #ee4848;
    text-align: center;
    font-family: NanumSquare Neo OTF;
    font-size: 18px;
    font-style: normal;
    font-weight: 400;
    line-height: 140%;
}

.print-text6 {
    color: var(--D95151, #D95151);
    font-family: Pretendard;
    font-size: 18px;
    font-style: normal;
    font-weight: 800;
    line-height: 34px;
    text-align: left;
}

.white-line {
    width: 80%;
    height: 1px;
    background-color: #fff;
    margin-bottom: calc(25 * var(--vh));
}

.print-text-container3 {
    align-self: flex-start;
    margin-top: calc(20 * var(--vh));
    margin-left: calc(10 * var(--vh));

}
</style>