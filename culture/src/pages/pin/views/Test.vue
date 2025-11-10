<script setup>

</script>

<template>
    <div>
        <iframe allow="camera;gyroscope;accelerometer;magnetometer;xr-spatial-tracking;microphone;" id="vpsModule"
            src="https://culturecon.8thwall.app/pajusky/" class="vps-module"></iframe>
    </div>
</template>

<style scoped>
.vps-module {
    width: 100%;
    height: 100vh;
    border: none;
}

#camerafeed {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: -1;
}

.bottom-bar {
    position: absolute;
    bottom: -20px;
    left: -20px;
    width: 100%;
    height: 12.5%;
    background-color: #ffffff;
    display: flex;
    justify-content: space-around;
    align-items: center;
}

.bottom-button {
    background: none;
    border: none;
    display: flex;
    flex-direction: column;
    align-items: center;
    cursor: pointer;
    color: #000;
    text-align: center;
    font-family: Pretendard;
    font-size: 14px;
    font-style: normal;
    font-weight: 700;
    line-height: 20px;
}

.bottom-button svg {
    width: 24px;
    height: 24px;
    margin-bottom: 4px;
    transition: fill 0.3s;
}

.bottom-button:focus {
    outline: none;
}

.modal-overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1000;
}

.modal-content {
    position: relative;
    background: white;
    padding: 20px;
    border-radius: 4px;
    text-align: center;
    width: 80%;
    max-width: 300px;
}

.modal-header {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    padding: 15px 20px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    background-color: #5569b2;
    color: white;
    box-sizing: border-box;
    text-align: left;
    border-radius: 4px 4px 0 0;
}

.modal-header p {
    padding-left: 10px;
    text-align: left;
}

.modal-text {
    margin-top: 50px;
    margin-left: 10px;
    text-align: left;
}

.modal-content progress {
    width: 100%;
    height: 20px;
    margin-bottom: 20px;
}

.hashtags-container {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin: 20px 0;
}

.hashtag {
    background-color: #ebedf5;
    color: #5569b2;
    padding: 8px 12px;
    border-radius: 20px;
    font-size: 14px;
}

.copy-button {
    width: 70vw;
    min-width: 248px;
    height: 24px;
    display: flex;
    align-items: center;
    justify-content: flex-start;
    gap: 10px;
}

.copy-button-text {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 3px;
}

.copy-text {
    /* 해시태그 복사하기 */

    font-style: normal;
    font-weight: 700;
    font-size: 14px;
    line-height: 24px;
    /* identical to box height, or 171% */
    text-decoration-line: underline;

    color: #5569b2;
}

.share-button {
    width: 70vw;
    min-width: 248px;
    height: 48px;
    padding: 10px 20px;
    background-color: #5569b2;
    border: none;
    color: white;
    border-radius: 20px;
    cursor: pointer;
}

.share-action {
    margin-top: 20px;
    display: flex;
    justify-content: center;
    align-items: center;
}

.share-action progress {
    width: 100%;
    height: 20px;
}
</style>
