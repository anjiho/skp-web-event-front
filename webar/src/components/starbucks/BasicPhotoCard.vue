<template>
    <BasicLoading ref="basicLoadingRef" :bgcolor="'#F5E9E9'" :textIndex="0" :thWall="true" :textColor="'#D95151'" />
    <Print ref="printRef" />
    <button class="closeButton2" @click="closePanelToggle(true)">
        <img src="//cdn.8thwall.com/web/img/mediarecorder/close-v2.svg">
    </button>
    <div v-if="isClosePanelOpen || isClosePanelOpen2 || isDownloadPannelOpen" class="block"></div>
    <div id="previewContainer" style="background-color:#FDEDED;">
        <div class="top-bar">
            <div class="preview-box">
                <button id="closePreviewButton" class="icon" @click="closePanelToggle2(true)">
                    <img src="//cdn.8thwall.com/web/img/mediarecorder/close-v2.svg">
                </button>
                <img id="imagePreview">
                <video id="videoPreview" playsinline loop></video>
                <button id="toggleMuteButton" class="icon">
                    <img id="muteButtonImg" src="//cdn.8thwall.com/web/img/mediarecorder/sound-on-v1.svg">
                </button>
                <div class="finalize-container">
                    <div id="finalizeText"></div>
                    <progress id="finalizeProgressBar" value="0" max="100"></progress>
                </div>
            </div>
        </div>
        <div class="bottom-bar">
            <div id="close-container" @click="initPlaceGroundScenePipelineModule()">
                <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none">
                    <mask id="mask0_16_2998" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="0" y="0" width="24"
                        height="24">
                        <rect width="24" height="24" fill="#D9D9D9" />
                    </mask>
                    <g mask="url(#mask0_16_2998)">
                        <path
                            d="M12 22C10.75 22 9.57917 21.7625 8.4875 21.2875C7.39583 20.8125 6.44583 20.1708 5.6375 19.3625C4.82917 18.5542 4.1875 17.6042 3.7125 16.5125C3.2375 15.4208 3 14.25 3 13C3 12.7167 3.09583 12.4792 3.2875 12.2875C3.47917 12.0958 3.71667 12 4 12C4.28333 12 4.52083 12.0958 4.7125 12.2875C4.90417 12.4792 5 12.7167 5 13C5 14.95 5.67917 16.6042 7.0375 17.9625C8.39583 19.3208 10.05 20 12 20C13.95 20 15.6042 19.3208 16.9625 17.9625C18.3208 16.6042 19 14.95 19 13C19 11.05 18.3208 9.39585 16.9625 8.03751C15.6042 6.67918 13.95 6.00001 12 6.00001H11.85L12.7 6.85001C12.9 7.05001 12.9958 7.28335 12.9875 7.55001C12.9792 7.81668 12.8833 8.05001 12.7 8.25001C12.5 8.45001 12.2625 8.55418 11.9875 8.56251C11.7125 8.57085 11.475 8.47501 11.275 8.27501L8.7 5.70001C8.5 5.50001 8.4 5.26668 8.4 5.00001C8.4 4.73335 8.5 4.50001 8.7 4.30001L11.275 1.72501C11.475 1.52501 11.7125 1.42918 11.9875 1.43751C12.2625 1.44585 12.5 1.55001 12.7 1.75001C12.8833 1.95001 12.9792 2.18335 12.9875 2.45001C12.9958 2.71668 12.9 2.95001 12.7 3.15001L11.85 4.00001H12C13.25 4.00001 14.4208 4.23751 15.5125 4.71251C16.6042 5.18751 17.5542 5.82918 18.3625 6.63751C19.1708 7.44585 19.8125 8.39585 20.2875 9.48751C20.7625 10.5792 21 11.75 21 13C21 14.25 20.7625 15.4208 20.2875 16.5125C19.8125 17.6042 19.1708 18.5542 18.3625 19.3625C17.5542 20.1708 16.6042 20.8125 15.5125 21.2875C14.4208 21.7625 13.25 22 12 22Z"
                            fill="#1C1B1F" />
                    </g>
                </svg>
                <p class="button-text">다시 촬영</p>
            </div>
            <button id="downloadButton" @click="downloadPannelToggle(true)" style="background-color:#FDEDED;"
                class="bev">
                <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 73 73" fill="none">
                    <circle cx="36.5" cy="36.5" r="36.5" fill="#D95151" />
                    <mask id="mask0_1_2" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="16" y="16" width="40"
                        height="40">
                        <rect x="16" y="16" width="40" height="40" fill="#D9D9D9" />
                    </mask>
                    <g mask="url(#mask0_1_2)">
                        <path
                            d="M35.9963 42.2915C35.8135 42.2915 35.6435 42.2614 35.4861 42.2013C35.3287 42.1411 35.1759 42.0369 35.0278 41.8888L28.8333 35.6943C28.5555 35.4115 28.4236 35.0815 28.4375 34.7044C28.4513 34.3273 28.5889 33.9999 28.8502 33.7221C29.1352 33.4443 29.4699 33.3031 29.8541 33.2985C30.2384 33.2938 30.5694 33.4304 30.8472 33.7082L34.6111 37.4999V24.0554C34.6111 23.6619 34.7447 23.332 35.0118 23.0658C35.2789 22.7996 35.6099 22.6665 36.0048 22.6665C36.3997 22.6665 36.7291 22.7996 36.993 23.0658C37.2569 23.332 37.3888 23.6619 37.3888 24.0554V37.4999L41.1805 33.7082C41.4546 33.4304 41.7801 33.2984 42.1569 33.3123C42.5338 33.3262 42.8647 33.4721 43.1497 33.7498C43.411 34.0276 43.5439 34.3563 43.5486 34.736C43.5532 35.1156 43.4166 35.4443 43.1388 35.722L36.9722 41.8888C36.824 42.0369 36.67 42.1411 36.5101 42.2013C36.3503 42.2614 36.179 42.2915 35.9963 42.2915ZM25.4444 49.3332C24.6944 49.3332 24.0439 49.0577 23.493 48.5068C22.9421 47.9559 22.6666 47.3054 22.6666 46.5554V42.3054C22.6666 41.9119 22.8002 41.582 23.0673 41.3158C23.3345 41.0496 23.6655 40.9165 24.0604 40.9165C24.4553 40.9165 24.7847 41.0496 25.0485 41.3158C25.3124 41.582 25.4444 41.9119 25.4444 42.3054V46.5554H46.5555V42.3054C46.5555 41.9119 46.6891 41.582 46.9563 41.3158C47.2234 41.0496 47.5544 40.9165 47.9493 40.9165C48.3442 40.9165 48.6736 41.0496 48.9375 41.3158C49.2013 41.582 49.3333 41.9119 49.3333 42.3054V46.5554C49.3333 47.3054 49.0578 47.9559 48.5069 48.5068C47.956 49.0577 47.3055 49.3332 46.5555 49.3332H25.4444Z"
                            fill="white" />
                    </g>
                </svg>
                <p class="button-text">저장</p>
            </button>
            <div id="openSafariText" class="style-reset">Downloading is only available in Safari</div>
            <div id="tapAndHoldText" class="style-reset">Tap + Hold to Share</div>
            <div v-if="isPhotoCard" id="close-container2" class="bev" @click="printModal()">
                <svg xmlns="http://www.w3.org/2000/svg" width="34" height="34" viewBox="0 0 34 34" fill="none">
                    <path
                        d="M7.77143 27.9286C7.04286 27.9286 6.43571 27.4429 6.31429 26.7143L2.18571 7.04288C2.18571 6.67859 2.18571 6.19288 2.42857 5.82859C2.67143 5.46431 3.03571 5.22145 3.4 5.22145L14.6929 2.91431C14.8143 2.91431 14.9357 2.91431 15.0571 2.91431C15.7857 2.91431 16.3929 3.40002 16.5143 4.12859L20.6429 23.6786C20.7643 24.5286 20.2786 25.2572 19.4286 25.5L8.13571 27.8072C8.01429 27.9286 7.89286 27.9286 7.77143 27.9286Z"
                        fill="white" />
                    <path
                        d="M15.0571 3.7643C15.3 3.7643 15.5429 3.88573 15.6643 4.25001L19.7929 23.9214C19.9143 24.2857 19.6714 24.5286 19.3071 24.65L8.01429 26.9572H7.89286C7.65 26.9572 7.40715 26.8357 7.28572 26.4714L3.15715 6.80001C3.03572 6.55716 3.27857 6.19287 3.64286 6.07144L14.9357 3.7643C14.9357 3.7643 14.9357 3.7643 15.0571 3.7643ZM15.0571 1.94287C14.9357 1.94287 14.6929 1.94287 14.5714 1.94287L3.15715 4.37144C1.94286 4.6143 1.09286 5.95001 1.33572 7.1643L5.46429 26.8357C5.70715 27.9286 6.67858 28.7786 7.89286 28.7786C8.01429 28.7786 8.25715 28.7786 8.37857 28.7786L19.6714 26.4714C21.0071 26.2286 21.8571 24.8929 21.6143 23.5572L17.3643 3.88573C17.1214 2.67144 16.15 1.94287 15.0571 1.94287Z"
                        fill="black" />
                    <path
                        d="M16.3929 22.8285L9.95715 24.1642C9.35001 24.2856 8.74286 23.9213 8.62144 23.3142L5.70715 9.10705C5.58572 8.49991 5.95001 7.89276 6.55715 7.77133L12.9929 6.43562C13.6 6.31419 14.2072 6.67848 14.3286 7.28562L17.2429 21.4928C17.3643 22.0999 16.8786 22.707 16.3929 22.8285Z"
                        fill="#D95151" />
                    <g opacity="0.1">
                        <path
                            d="M25.0143 32.0572L11.05 28.2929C10.5643 28.1715 10.2 27.5643 10.3214 27.0786L16.0286 5.70718C16.15 5.22147 16.7571 4.85718 17.2429 4.97861L31.2071 8.7429C31.6929 8.86433 32.0571 9.47147 31.9357 9.95718L26.2286 31.3286C26.1071 31.8143 25.5 32.1786 25.0143 32.0572Z"
                            fill="black" />
                    </g>
                    <path
                        d="M25.1357 30.9645C25.0143 30.9645 24.8929 30.9645 24.7714 30.9645L13.6 27.9288C13.2357 27.8074 12.8714 27.5645 12.6286 27.2002C12.3857 26.8359 12.3857 26.4717 12.5071 26.1074L17.7286 6.67879C17.85 6.07165 18.4571 5.58594 19.1857 5.58594C19.3071 5.58594 19.4286 5.58594 19.55 5.58594L30.7214 8.62165C31.5714 8.86451 32.0571 9.71451 31.8143 10.4431L26.5929 29.8717C26.4714 30.6002 25.8643 30.9645 25.1357 30.9645Z"
                        fill="white" />
                    <path
                        d="M19.0643 6.55727H19.1857L30.3571 9.59298C30.7214 9.71441 30.8429 9.95727 30.8429 10.3216L25.6214 29.7501C25.5 30.1144 25.2571 30.2358 25.0143 30.2358H24.8929L13.7214 27.2001C13.3571 27.0787 13.2357 26.8358 13.2357 26.4716L18.4571 7.04298C18.5786 6.6787 18.9429 6.55727 19.0643 6.55727ZM19.0643 4.73584C17.9714 4.73584 17 5.46441 16.7571 6.55727L11.5357 25.9858C11.1714 27.3216 12.0214 28.6573 13.2357 28.9001L24.4071 31.9358C24.65 31.9358 24.7714 32.0573 25.0143 32.0573C26.1071 32.0573 27.0786 31.3287 27.3214 30.2358L32.5429 10.8073C32.9071 9.47155 32.0571 8.13584 30.8429 7.89298L19.6714 4.85727C19.55 4.73584 19.3071 4.73584 19.0643 4.73584Z"
                        fill="black" />
                </svg>
                <p class="button-text">포토카드</p>
            </div>
            <button id="actionButton" @click="sharePanelToggle(true)" style="background-color:#FDEDED;" class="bev">
                <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none">
                    <mask id="mask0_24_91" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="0" y="0" width="24"
                        height="24">
                        <rect width="24" height="24" fill="#D9D9D9" />
                    </mask>
                    <g mask="url(#mask0_24_91)">
                        <path
                            d="M18 22C17.1667 22 16.4583 21.7083 15.875 21.125C15.2917 20.5417 15 19.8333 15 19C15 18.8833 15.0083 18.7625 15.025 18.6375C15.0417 18.5125 15.0667 18.4 15.1 18.3L8.05 14.2C7.76667 14.45 7.45 14.6458 7.1 14.7875C6.75 14.9292 6.38333 15 6 15C5.16667 15 4.45833 14.7083 3.875 14.125C3.29167 13.5417 3 12.8333 3 12C3 11.1667 3.29167 10.4583 3.875 9.875C4.45833 9.29167 5.16667 9 6 9C6.38333 9 6.75 9.07083 7.1 9.2125C7.45 9.35417 7.76667 9.55 8.05 9.8L15.1 5.7C15.0667 5.6 15.0417 5.4875 15.025 5.3625C15.0083 5.2375 15 5.11667 15 5C15 4.16667 15.2917 3.45833 15.875 2.875C16.4583 2.29167 17.1667 2 18 2C18.8333 2 19.5417 2.29167 20.125 2.875C20.7083 3.45833 21 4.16667 21 5C21 5.83333 20.7083 6.54167 20.125 7.125C19.5417 7.70833 18.8333 8 18 8C17.6167 8 17.25 7.92917 16.9 7.7875C16.55 7.64583 16.2333 7.45 15.95 7.2L8.9 11.3C8.93333 11.4 8.95833 11.5125 8.975 11.6375C8.99167 11.7625 9 11.8833 9 12C9 12.1167 8.99167 12.2375 8.975 12.3625C8.95833 12.4875 8.93333 12.6 8.9 12.7L15.95 16.8C16.2333 16.55 16.55 16.3542 16.9 16.2125C17.25 16.0708 17.6167 16 18 16C18.8333 16 19.5417 16.2917 20.125 16.875C20.7083 17.4583 21 18.1667 21 19C21 19.8333 20.7083 20.5417 20.125 21.125C19.5417 21.7083 18.8333 22 18 22ZM18 6C18.2833 6 18.5208 5.90417 18.7125 5.7125C18.9042 5.52083 19 5.28333 19 5C19 4.71667 18.9042 4.47917 18.7125 4.2875C18.5208 4.09583 18.2833 4 18 4C17.7167 4 17.4792 4.09583 17.2875 4.2875C17.0958 4.47917 17 4.71667 17 5C17 5.28333 17.0958 5.52083 17.2875 5.7125C17.4792 5.90417 17.7167 6 18 6ZM6 13C6.28333 13 6.52083 12.9042 6.7125 12.7125C6.90417 12.5208 7 12.2833 7 12C7 11.7167 6.90417 11.4792 6.7125 11.2875C6.52083 11.0958 6.28333 11 6 11C5.71667 11 5.47917 11.0958 5.2875 11.2875C5.09583 11.4792 5 11.7167 5 12C5 12.2833 5.09583 12.5208 5.2875 12.7125C5.47917 12.9042 5.71667 13 6 13ZM18 20C18.2833 20 18.5208 19.9042 18.7125 19.7125C18.9042 19.5208 19 19.2833 19 19C19 18.7167 18.9042 18.4792 18.7125 18.2875C18.5208 18.0958 18.2833 18 18 18C17.7167 18 17.4792 18.0958 17.2875 18.2875C17.0958 18.4792 17 18.7167 17 19C17 19.2833 17.0958 19.5208 17.2875 19.7125C17.4792 19.9042 17.7167 20 18 20Z"
                            fill="#1C1B1F" />
                    </g>
                </svg>
                <p class="button-text">공유</p>
            </button>

        </div>
    </div>
    <canvas id="camerafeed"></canvas>
    <div v-show="isTextPanelOpen2" class="text-panel2" id="text-panel2">
        <div class="text-container2">
            <span>"꼭꼭 숨어라 베어리스타 귀 보일라! >_&lt;</span>
            <span>벚꽃나무를 눌러봐!</span>
        </div>
    </div>
    <div v-if="isTextPanelOpen" class="text-panel">
        <img src="https://dt-static.syrup.co.kr/starbucks/img/green_mini_bear.png" class="event-image">
        <div class="text-container">
            <p>화면에 보이는 테이블을 터치하면</p>
            <p>벚꽃나무가 나타날 거야!</p>
        </div>
        <button class="closeButton3" @click="textPanelToggle(false)">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                <mask id="mask0_24_420" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="0" y="0" width="20"
                    height="20">
                    <rect width="20" height="20" fill="#D9D9D9" />
                </mask>
                <g mask="url(#mask0_24_420)">
                    <path
                        d="M9.99998 11.1663L5.91665 15.2497C5.76387 15.4025 5.56942 15.4788 5.33331 15.4788C5.0972 15.4788 4.90276 15.4025 4.74998 15.2497C4.5972 15.0969 4.52081 14.9025 4.52081 14.6663C4.52081 14.4302 4.5972 14.2358 4.74998 14.083L8.83331 9.99967L4.74998 5.91634C4.5972 5.76356 4.52081 5.56912 4.52081 5.33301C4.52081 5.0969 4.5972 4.90245 4.74998 4.74967C4.90276 4.5969 5.0972 4.52051 5.33331 4.52051C5.56942 4.52051 5.76387 4.5969 5.91665 4.74967L9.99998 8.83301L14.0833 4.74967C14.2361 4.5969 14.4305 4.52051 14.6666 4.52051C14.9028 4.52051 15.0972 4.5969 15.25 4.74967C15.4028 4.90245 15.4791 5.0969 15.4791 5.33301C15.4791 5.56912 15.4028 5.76356 15.25 5.91634L11.1666 9.99967L15.25 14.083C15.4028 14.2358 15.4791 14.4302 15.4791 14.6663C15.4791 14.9025 15.4028 15.0969 15.25 15.2497C15.0972 15.4025 14.9028 15.4788 14.6666 15.4788C14.4305 15.4788 14.2361 15.4025 14.0833 15.2497L9.99998 11.1663Z"
                        fill="#999999" />
                </g>
            </svg>
        </button>
    </div>
    <div v-show="!isTextPanelOpen" class="texts-container" @touchstart="handleTouchStart" @touchmove="handleTouchMove"
        @touchend="handleTouchEnd">
        <p class="photo-text" :style="{ gridColumn: photoTextColumn }" @click="switchGrid(1)">사진</p>
        <p class="video-text" :style="{ gridColumn: videoTextColumn }" @click="switchGrid(2)">동영상</p>
    </div>
    <div id="recorder" class="recorder-container">

        <svg viewBox="0 0 38 38" class="progress-container">
            <circle class="progress-track" r="16" cx="19" cy="19"></circle>
            <circle id="progressBar" class="progress-bar" r="16" cx="19" cy="19"></circle>
            <circle class="loading-circle" r="16" cx="19" cy="19"></circle>
        </svg>

        <button id="recorder-button" class="style-reset">
            Record
        </button>
    </div>
    <div id="flashElement" class="flash-element"></div>
    <div v-show="isSharePanelOpen" class="panel">
        <div class="panel1-top">
            <p class="paneltop-text">SNS 공유</p>
            <button class="closeButton1" @click="sharePanelToggle(false)">
                <img src="//cdn.8thwall.com/web/img/mediarecorder/close-v2.svg">
            </button>
        </div>
        <div class="panel1-bottom">
            <div class="share-text-container1">
                <p class="share-text2">SNS에 아래 해시태그와 함께</p>
                <p class="share-text2">댄스 챌린지를 공유해 보세요!</p>
            </div>
            <div class="button-grid">
                <button class="grid-button">#블루밍모먼트</button>
                <button class="grid-button">#베어리스타</button>
                <button class="grid-button">#스타벅스AR</button>
                <button class="grid-button2">#스타벅스AR</button>
                <button class="copy-button" @click="copyToClipboard()"><svg xmlns="http://www.w3.org/2000/svg"
                        width="14" height="14" viewBox="0 0 14 16" fill="none">
                        <path
                            d="M4.5 13C4.0875 13 3.73438 12.8531 3.44062 12.5594C3.14687 12.2656 3 11.9125 3 11.5V1.5C3 1.0875 3.14687 0.734376 3.44062 0.440626C3.73438 0.146876 4.0875 0 4.5 0H12.5C12.9125 0 13.2656 0.146876 13.5594 0.440626C13.8531 0.734376 14 1.0875 14 1.5V11.5C14 11.9125 13.8531 12.2656 13.5594 12.5594C13.2656 12.8531 12.9125 13 12.5 13H4.5ZM4.5 11.5H12.5V1.5H4.5V11.5ZM1.5 16C1.0875 16 0.734375 15.8531 0.440625 15.5594C0.146875 15.2656 0 14.9125 0 14.5V3.75C0 3.5375 0.0714514 3.35937 0.214354 3.21562C0.357271 3.07187 0.534354 3 0.745604 3C0.956868 3 1.13542 3.07187 1.28125 3.21562C1.42708 3.35937 1.5 3.5375 1.5 3.75V14.5H10.25C10.4625 14.5 10.6406 14.5715 10.7844 14.7144C10.9281 14.8573 11 15.0344 11 15.2456C11 15.4569 10.9281 15.6354 10.7844 15.7812C10.6406 15.9271 10.4625 16 10.25 16H1.5Z"
                            fill="#D95151" />
                    </svg>해시태그 복사하기</button>
            </div>
            <div v-show="!videoReady" class="spinner-container2">
                <img id="spinner" src="../../assets/icon/spinning3.png" />
            </div>
            <button v-show="videoReady" id="actionButton2" class="panel-button1 bev" @click="share()">공유하기</button>
        </div>
    </div>
    <div v-if="isClosePanelOpen" class="close-pannel">
        <button class="closeButton1" @click="closePanelToggle(false)">
            <svg xmlns="http://www.w3.org/2000/svg" width="31" height="31" viewBox="0 0 31 31" fill="none">
                <g filter="url(#filter0_d_16_3264)">
                    <mask id="mask0_16_3264" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="0" y="0" width="24"
                        height="24">
                        <rect width="24" height="24" fill="#D9D9D9" />
                    </mask>
                    <g mask="url(#mask0_16_3264)">
                        <path
                            d="M12 13.3998L7.10005 18.2998C6.91672 18.4831 6.68338 18.5748 6.40005 18.5748C6.11672 18.5748 5.88338 18.4831 5.70005 18.2998C5.51672 18.1165 5.42505 17.8831 5.42505 17.5998C5.42505 17.3165 5.51672 17.0831 5.70005 16.8998L10.6 11.9998L5.70005 7.0998C5.51672 6.91647 5.42505 6.68314 5.42505 6.3998C5.42505 6.11647 5.51672 5.88314 5.70005 5.6998C5.88338 5.51647 6.11672 5.4248 6.40005 5.4248C6.68338 5.4248 6.91672 5.51647 7.10005 5.6998L12 10.5998L16.9 5.6998C17.0834 5.51647 17.3167 5.4248 17.6 5.4248C17.8834 5.4248 18.1167 5.51647 18.3 5.6998C18.4834 5.88314 18.575 6.11647 18.575 6.3998C18.575 6.68314 18.4834 6.91647 18.3 7.0998L13.4 11.9998L18.3 16.8998C18.4834 17.0831 18.575 17.3165 18.575 17.5998C18.575 17.8831 18.4834 18.1165 18.3 18.2998C18.1167 18.4831 17.8834 18.5748 17.6 18.5748C17.3167 18.5748 17.0834 18.4831 16.9 18.2998L12 13.3998Z"
                            fill="black" />
                    </g>
                </g>
            </svg>
        </button>
        <div class="share-text-container2">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path
                    d="M0 20V2C0 1.45 0.195833 0.979167 0.5875 0.5875C0.979167 0.195833 1.45 0 2 0H18C18.55 0 19.0208 0.195833 19.4125 0.5875C19.8042 0.979167 20 1.45 20 2V14C20 14.55 19.8042 15.0208 19.4125 15.4125C19.0208 15.8042 18.55 16 18 16H4L0 20ZM10 13C10.2833 13 10.5208 12.9042 10.7125 12.7125C10.9042 12.5208 11 12.2833 11 12C11 11.7167 10.9042 11.4792 10.7125 11.2875C10.5208 11.0958 10.2833 11 10 11C9.71667 11 9.47917 11.0958 9.2875 11.2875C9.09583 11.4792 9 11.7167 9 12C9 12.2833 9.09583 12.5208 9.2875 12.7125C9.47917 12.9042 9.71667 13 10 13ZM9 9H11V3H9V9Z"
                    fill="#D95151" />
            </svg>
            <p class="share-text">잠깐만요!</p>
            <p class="share-text">촬영 후 저장, 공유를 하셨나요?</p>
            <p class="share-text">지금 페이지를 나가면</p>
            <p class="share-text">촬영한 기록이 사라집니다.</p>
            <p class="share-text">저장,공유는 촬영 결과 페이지에서</p>
            <p class="share-text">확인할 수 있습니다.</p>
        </div>
        <button class="panel-button1" @click="back()">페이지 나가기</button>
        <button class="panel-button2" @click="relaod()">처음부터 다시시작</button>
    </div>
    <div v-show="isClosePanelOpen2" class="close-pannel">
        <button class="closeButton1" @click="closePanelToggle2(false)">
            <svg xmlns="http://www.w3.org/2000/svg" width="31" height="31" viewBox="0 0 31 31" fill="none">
                <g filter="url(#filter0_d_16_3264)">
                    <mask id="mask0_16_3264" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="0" y="0" width="24"
                        height="24">
                        <rect width="24" height="24" fill="#D9D9D9" />
                    </mask>
                    <g mask="url(#mask0_16_3264)">
                        <path
                            d="M12 13.3998L7.10005 18.2998C6.91672 18.4831 6.68338 18.5748 6.40005 18.5748C6.11672 18.5748 5.88338 18.4831 5.70005 18.2998C5.51672 18.1165 5.42505 17.8831 5.42505 17.5998C5.42505 17.3165 5.51672 17.0831 5.70005 16.8998L10.6 11.9998L5.70005 7.0998C5.51672 6.91647 5.42505 6.68314 5.42505 6.3998C5.42505 6.11647 5.51672 5.88314 5.70005 5.6998C5.88338 5.51647 6.11672 5.4248 6.40005 5.4248C6.68338 5.4248 6.91672 5.51647 7.10005 5.6998L12 10.5998L16.9 5.6998C17.0834 5.51647 17.3167 5.4248 17.6 5.4248C17.8834 5.4248 18.1167 5.51647 18.3 5.6998C18.4834 5.88314 18.575 6.11647 18.575 6.3998C18.575 6.68314 18.4834 6.91647 18.3 7.0998L13.4 11.9998L18.3 16.8998C18.4834 17.0831 18.575 17.3165 18.575 17.5998C18.575 17.8831 18.4834 18.1165 18.3 18.2998C18.1167 18.4831 17.8834 18.5748 17.6 18.5748C17.3167 18.5748 17.0834 18.4831 16.9 18.2998L12 13.3998Z"
                            fill="black" />
                    </g>
                </g>
            </svg>
        </button>
        <div class="share-text-container2">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path
                    d="M0 20V2C0 1.45 0.195833 0.979167 0.5875 0.5875C0.979167 0.195833 1.45 0 2 0H18C18.55 0 19.0208 0.195833 19.4125 0.5875C19.8042 0.979167 20 1.45 20 2V14C20 14.55 19.8042 15.0208 19.4125 15.4125C19.0208 15.8042 18.55 16 18 16H4L0 20ZM10 13C10.2833 13 10.5208 12.9042 10.7125 12.7125C10.9042 12.5208 11 12.2833 11 12C11 11.7167 10.9042 11.4792 10.7125 11.2875C10.5208 11.0958 10.2833 11 10 11C9.71667 11 9.47917 11.0958 9.2875 11.2875C9.09583 11.4792 9 11.7167 9 12C9 12.2833 9.09583 12.5208 9.2875 12.7125C9.47917 12.9042 9.71667 13 10 13ZM9 9H11V3H9V9Z"
                    fill="#D95151" />
            </svg>
            <p class="share-text">잠깐만요!</p>
            <p class="share-text">촬영 후 저장, 공유를 하셨나요?</p>
            <p class="share-text">지금 페이지를 나가면</p>
            <p class="share-text">촬영한 기록이 사라집니다.</p>
            <p class="share-text">저장,공유는 촬영 결과 페이지에서</p>
            <p class="share-text">확인할 수 있습니다.</p>
        </div>
        <button id="closePreviewButton2" class="panel-button1"
            @click="initPlaceGroundScenePipelineModule(), closePanelToggle2(false)">촬영 결과 페이지
            나가기</button>
        <button class="panel-button3" @click="closePanelToggle2(false)">나가기 취소</button>
    </div>

    <div v-show="isDownloadPannelOpen" class="close-pannel2">
        <button class="closeButton1" @click="downloadPannelToggle(false)">
            <svg xmlns="http://www.w3.org/2000/svg" width="31" height="31" viewBox="0 0 31 31" fill="none">
                <g filter="url(#filter0_d_16_3264)">
                    <mask id="mask0_16_3264" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="0" y="0" width="24"
                        height="24">
                        <rect width="24" height="24" fill="#D9D9D9" />
                    </mask>
                    <g mask="url(#mask0_16_3264)">
                        <path
                            d="M12 13.3998L7.10005 18.2998C6.91672 18.4831 6.68338 18.5748 6.40005 18.5748C6.11672 18.5748 5.88338 18.4831 5.70005 18.2998C5.51672 18.1165 5.42505 17.8831 5.42505 17.5998C5.42505 17.3165 5.51672 17.0831 5.70005 16.8998L10.6 11.9998L5.70005 7.0998C5.51672 6.91647 5.42505 6.68314 5.42505 6.3998C5.42505 6.11647 5.51672 5.88314 5.70005 5.6998C5.88338 5.51647 6.11672 5.4248 6.40005 5.4248C6.68338 5.4248 6.91672 5.51647 7.10005 5.6998L12 10.5998L16.9 5.6998C17.0834 5.51647 17.3167 5.4248 17.6 5.4248C17.8834 5.4248 18.1167 5.51647 18.3 5.6998C18.4834 5.88314 18.575 6.11647 18.575 6.3998C18.575 6.68314 18.4834 6.91647 18.3 7.0998L13.4 11.9998L18.3 16.8998C18.4834 17.0831 18.575 17.3165 18.575 17.5998C18.575 17.8831 18.4834 18.1165 18.3 18.2998C18.1167 18.4831 17.8834 18.5748 17.6 18.5748C17.3167 18.5748 17.0834 18.4831 16.9 18.2998L12 13.3998Z"
                            fill="#D95151" />
                    </g>
                </g>
                <defs>
                    <filter id="filter0_d_16_3264" x="1.42505" y="1.4248" width="29.1499" height="29.1499"
                        filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
                        <feFlood flood-opacity="0" result="BackgroundImageFix" />
                        <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                            result="hardAlpha" />
                        <feOffset dx="4" dy="4" />
                        <feGaussianBlur stdDeviation="4" />
                        <feComposite in2="hardAlpha" operator="out" />
                        <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0" />
                        <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_16_3264" />
                        <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_16_3264" result="shape" />
                    </filter>
                </defs>
            </svg>
        </button>
        <div class="share-text-container2">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path
                    d="M0 20V2C0 1.45 0.195833 0.979167 0.5875 0.5875C0.979167 0.195833 1.45 0 2 0H18C18.55 0 19.0208 0.195833 19.4125 0.5875C19.8042 0.979167 20 1.45 20 2V14C20 14.55 19.8042 15.0208 19.4125 15.4125C19.0208 15.8042 18.55 16 18 16H4L0 20ZM10 13C10.2833 13 10.5208 12.9042 10.7125 12.7125C10.9042 12.5208 11 12.2833 11 12C11 11.7167 10.9042 11.4792 10.7125 11.2875C10.5208 11.0958 10.2833 11 10 11C9.71667 11 9.47917 11.0958 9.2875 11.2875C9.09583 11.4792 9 11.7167 9 12C9 12.2833 9.09583 12.5208 9.2875 12.7125C9.47917 12.9042 9.71667 13 10 13ZM9 9H11V3H9V9Z"
                    fill="#D95151" />
            </svg>
            <p class="share-text">아이폰에서 저장할 경우</p>
            <p class="share-text">웹 보안정책에 따라 '파일'에 저장됩니다.</p>
            <br />
            <p class="share-text">앨범에 저장을 원하시면</p>
            <p class="share-text">'공유하기' 클릭 후 공유창에서</p>
            <p class="share-text">'이미지/비디오 저장'을 눌러주세요.</p>
        </div>
        <button id="downloadButton2" class="panel-button1" @click="downloadPannelToggle(false)">파일에 저장하기</button>
    </div>

    <div class="modal-content3" id="download-progress">
        <div class="spinner-container">
            <img id="spinner" src="../../assets/icon/spinning3.png" />
            <span class="spinner-text">다운중</span>
        </div>
    </div>
    <div v-if="isCardModal" class="modal-content">
        <div class="spinner-container">
            <img id="spinner" src="../../assets/icon/spinning3.png" />
            <span class="spinner-text">생성중</span>
        </div>
    </div>
</template>

<script>

import { onMounted, ref } from 'vue';
import { MediaRecorder } from '../../js/photocard/mediarecorder.js'
import { placegroundScenePipelineModule } from '../../js/placeground-scene-module.js'
import BasicLoading from './BasicLoading.vue'
import Print from './Print.vue'
import { EventBus } from '../../js/EventBus.js'

import './style.css';

export default {
    name: 'plane',
    components: {
        BasicLoading,
        Print,
    },
    setup() {
        const isPhotoCard = ref(true);
        const isCardModal = ref(false);

        const basicLoadingRef = ref(null);
        const printRef = ref(null);
        const soundEffect = ref(null);
        const soundEffect2 = ref(null);

        const photoTextColumn = ref(3);
        const videoTextColumn = ref(4);

        const startX = ref(0);
        const endX = ref(0);

        const handleTouchStart = (event) => {
            startX.value = event.touches[0].clientX;
        };

        const handleTouchMove = (event) => {
            endX.value = event.touches[0].clientX;
        };

        const handleTouchEnd = () => {
            const diffX = endX.value - startX.value;
            if (Math.abs(diffX) > 50) {
                if (diffX > 0) {
                    switchGrid(1);
                } else {
                    switchGrid(2);
                }
            }
        };

        const switchGrid = (index) => {
            const photoText = document.querySelector('.photo-text');
            const videoText = document.querySelector('.video-text');
            if (index === 1) {
                photoTextColumn.value = 3;
                videoTextColumn.value = 4;
                photoText.style.fontSize = '14px';
                videoText.style.fontSize = '12px';
                photoText.style.fontWeight = '700';
                videoText.style.fontWeight = '400';
                MediaRecorder.cancelRecording();
                MediaRecorder.setCaptureMode('photo')

                photoCardToggle(true);
                const bottomBar = document.querySelector('.bottom-bar');
                bottomBar.style.gridTemplateColumns = '1fr 1fr 1fr 1fr';
            } else {
                photoTextColumn.value = 2;
                videoTextColumn.value = 3;
                photoText.style.fontSize = '12px';
                videoText.style.fontSize = '14px';
                photoText.style.fontWeight = '400';
                videoText.style.fontWeight = '700';
                MediaRecorder.cancelRecording();
                MediaRecorder.setCaptureMode('fixed')
                photoCardToggle(false);
                const bottomBar = document.querySelector('.bottom-bar');
                bottomBar.style.gridTemplateColumns = '1fr 1fr 1fr';
            }
        }

        const isSharePanelOpen = ref(false);
        const isClosePanelOpen = ref(false);
        const isClosePanelOpen2 = ref(false);
        const isTextPanelOpen = ref(true);
        const isTextPanelOpen2 = ref(false);
        const isDownloadPannelOpen = ref(false);
        const videoReady = ref(false);

        const sharePanelToggle = (index) => {
            isSharePanelOpen.value = index
        }

        const closePanelToggle = (index) => {
            isClosePanelOpen.value = index
        }

        const closePanelToggle2 = (index) => {
            isClosePanelOpen2.value = index
        }

        const textPanelToggle = (index) => {
            isTextPanelOpen.value = index;
        }

        const textPanelToggle2 = (index) => {
            isTextPanelOpen2.value = index;
            if (index) {
                const textPanel = document.getElementById('text-panel2');
                textPanel.style.display = 'inline';
            }
        }

        const downloadPannelToggle = (index) => {
            if (window.XR8.XrDevice.deviceEstimate().os === 'iOS') {
                isDownloadPannelOpen.value = index
            }
        }

        const photoCardToggle = (index) => {
            isPhotoCard.value = index;
        }

        const videoReadyToggle = (index) => {
            videoReady.value = index;
        }

        EventBus.on('videoReady', videoReadyToggle)

        const share = () => {
            sharePanelToggle(false);
        }

        const copyToClipboard = async () => {
            try {
                const text = '#블루밍모먼트 #베어리스타 #스타벅스AR';
                await navigator.clipboard.writeText(text);
                console.log('Text copied to clipboard');
            } catch (err) {
                console.error('Failed to copy: ', err);
            }

            const copyButton = document.querySelector('.copy-button');
            copyButton.style.filter = 'grayscale(100%)';

            setTimeout(() => {
                copyButton.style.filter = 'grayscale(0%)';
            }, 2500);
        }

        const back = () => {
            sessionStorage.setItem('index', 0);
            sessionStorage.setItem('pageIndex', 2);

            window.location.reload();
        }

        const relaod = () => {
            closePanelToggle(false)
            initPlaceGroundScenePipelineModule();
        }

        const loadingEnd = () => {
            basicLoadingRef.value.loadingEnd();
        }

        const printModal = () => {
            isCardModal.value = true;

            const img = new Image();
            let url = sessionStorage.getItem('image-preview-url')
            img.src = url;
            img.onload = () => {
                const canvas = document.createElement('canvas');
                const ctx = canvas.getContext('2d');

                const outputWidth = 1800;
                const outputHeight = 2840;

                let sourceX, sourceY, sourceWidth, sourceHeight;
                const originalRatio = img.width / img.height;
                const targetRatio = outputWidth / outputHeight;

                if (originalRatio > targetRatio) {
                    sourceHeight = img.height;
                    sourceWidth = img.height * targetRatio;
                    sourceX = (img.width - sourceWidth) / 2;
                    sourceY = 0;
                } else {
                    sourceWidth = img.width;
                    sourceHeight = img.width / targetRatio;
                    sourceX = 0;
                    sourceY = (img.height - sourceHeight) / 2;
                }

                canvas.width = outputWidth;
                canvas.height = outputHeight;

                ctx.filter = 'brightness(110%)';
                ctx.drawImage(img, sourceX, sourceY, sourceWidth, sourceHeight, 0, 0, canvas.width, canvas.height);

                canvas.toBlob((blob) => {
                    isCardModal.value = false;
                    printRef.value.open(URL.createObjectURL(blob));
                }, 'image/jpeg', 1);

            }

        }

        const placeGroundScenePipelineModuleInstance = placegroundScenePipelineModule({
            textPanelToggle: textPanelToggle,
            textPanelToggle2: textPanelToggle2,
            loadingEnd: loadingEnd
        })

        const initPlaceGroundScenePipelineModule = () => {
            placeGroundScenePipelineModuleInstance.removeCurrentModel();
            sessionStorage.setItem('pageIndex', 0);
            textPanelToggle2(false);
            MediaRecorder.cancelRecording();

            setTimeout(() => {
                textPanelToggle(true);
            }, 1000);
        }

        const soundThree = (index) => {
            if (index === 'play') {
                soundEffect.value.play();

            } else if (index === 'stop') {
                soundEffect.value.stop();
            }
        }

        const soundFour = (index) => {
            if (index === 'play') {
                soundEffect2.value.play();

            } else if (index === 'stop') {
                soundEffect2.value.stop();
            }
        }

        EventBus.on('soundThree', soundThree)
        EventBus.on('soundFour', soundFour)

        const setVH = () => {
            document.body.style.overflow = 'hidden';
            let vh = window.innerHeight * 0.01;

            document.documentElement.style.setProperty('--vh', `${vh}px`);
        }
        onMounted(() => {
            sessionStorage.setItem('pageIndex', 0);

            setVH();
            window.addEventListener('resize', setVH);

            const onxrloaded = () => {

                const userConfiguredAudioOutput = ({ microphoneInput, audioProcessor }) => {
                    const audioContext = audioProcessor.context

                    const listener = new window.THREE.AudioListener()

                    listener.gain.connect(audioProcessor)
                    listener.gain.connect(audioContext.destination)

                    soundEffect.value = new window.THREE.Audio(listener)
                    const audioLoader = new window.THREE.AudioLoader()
                    audioLoader.load("https://dt-static.syrup.co.kr/starbucks/0311/FINAL_animation_01.wav", (buffer) => {
                        soundEffect.value.setBuffer(buffer)
                        soundEffect.value.setVolume(0.3)
                        soundEffect.value.setLoop(false)
                    })

                    soundEffect2.value = new window.THREE.Audio(listener)
                    audioLoader.load("https://dt-static.syrup.co.kr/starbucks/0311/FINAL_animation_02.wav", (buffer) => {
                        soundEffect2.value.setBuffer(buffer)
                        soundEffect2.value.setVolume(0.3)
                        soundEffect2.value.setLoop(false)
                    })

                    return microphoneInput
                }
                const threejsAudioContext = window.THREE.AudioContext.getContext();
                MediaRecorder.initRecordButton();
                MediaRecorder.initMediaPreview();
                MediaRecorder.configure({
                    maxDimension: 2840,
                    maxDurationMs: 30000,
                    configureAudioOutput: userConfiguredAudioOutput,
                    audioContext: threejsAudioContext,
                    requestMic: window.XR8.MediaRecorder.RequestMicOptions.MANUAL,
                })
                MediaRecorder.setCaptureMode('photo')

                try {
                    window.XR8.addCameraPipelineModules([  // Add camera pipeline modules.
                        window.XR8.GlTextureRenderer.pipelineModule(),      // Draws the camera feed.
                        window.XR8.Threejs.pipelineModule(),
                        window.XR8.CanvasScreenshot.pipelineModule(),
                        window.XR8.XrController.pipelineModule(),           // Enables SLAM tracking.
                        window.XRExtras.AlmostThere.pipelineModule(),       // Detects unsupported browsers and gives hints.
                        window.XRExtras.FullWindowCanvas.pipelineModule(),  // Modifies the canvas to fill the window.
                        window.XRExtras.Loading.pipelineModule(),           // Manages the loading screen on startup.
                        window.XRExtras.RuntimeError.pipelineModule(),      // Shows an error image on runtime error.
                        placeGroundScenePipelineModuleInstance
                    ])
                } catch (error) {
                    alert(error)
                }


                // Open the camera and start running the camera run loop.
                window.XR8.run({ canvas: document.getElementById('camerafeed') })


            }

            // Show loading screen before the full XR library has been loaded.
            const load = () => {
                window.XRExtras.Loading.showLoading({
                    onxrloaded: () => {
                        onxrloaded();
                    }
                })

            }
            load()

            history.pushState(null, null, location.href);
            history.pushState(null, null, location.href);

            window.addEventListener('popstate', function (event) {
                event.preventDefault();



                let pageIndex = sessionStorage.getItem('pageIndex');
                if (pageIndex == 0) {
                    closePanelToggle(true);
                } else if (pageIndex == 1) {
                    closePanelToggle2(true);
                    sharePanelToggle(false);
                }
                history.go(1);
            });

        })

        return {
            basicLoadingRef,
            printRef,
            photoTextColumn,
            videoTextColumn,
            switchGrid,
            isSharePanelOpen,
            isClosePanelOpen,
            isClosePanelOpen2,
            isTextPanelOpen,
            isTextPanelOpen2,
            isDownloadPannelOpen,
            isPhotoCard,
            isCardModal,
            videoReady,
            sharePanelToggle,
            closePanelToggle,
            closePanelToggle2,
            textPanelToggle,
            textPanelToggle2,
            downloadPannelToggle,
            share,
            copyToClipboard,
            back,
            relaod,
            handleTouchEnd,
            handleTouchMove,
            handleTouchStart,
            initPlaceGroundScenePipelineModule,
            printModal,
        }
    }
}
</script>

<style scoped>
#camerafeed {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 0;
}

.texts-container {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    justify-items: center;
    align-items: center;
    width: 100%;
    position: absolute;
    bottom: calc(17.5 * var(--vh));
    z-index: 20;
}


.photo-text {
    grid-column: 3;
    color: #FFF;
    text-shadow: 0.5px 0.5px 1px rgba(0, 0, 0, 0.50);
    font-family: Pretendard;
    font-size: 14px;
    font-weight: 700;
    line-height: 20px;
}

.video-text {
    grid-column: 4;
    color: #FFF;
    text-shadow: 0.5px 0.5px 1px rgba(0, 0, 0, 0.50);
    font-family: Pretendard;
    font-size: 14px;
    font-weight: 700;
    line-height: 20px;
}

.button-text {
    color: #000;
    text-align: center;
    font-family: Pretendard;
    font-size: 14px;
    font-style: normal;
    font-weight: 700;
    line-height: 20px;
    margin-top: calc(1 * var(--vh));
}

.panel {
    position: absolute;
    width: 80%;
    height: calc(50 * var(--vh));
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    z-index: 999;
}

.panel1-top {
    border-radius: 20px 20px 0px 0px;
    height: calc(10 * var(--vh));
    background-color: #D95151;
    width: 100%;
    display: flex;
    align-items: center;
    text-align: center;
    justify-content: flex-start;
    color: #FFF;
    font-family: Pretendard;
    font-size: 16px;
    font-style: normal;
    font-weight: 700;
    line-height: 30px;
}

.paneltop-text {
    margin-left: 30px;
    color: #FFF;
    text-align: center;
    font-family: Pretendard;
    font-size: 16px;
    font-style: normal;
    font-weight: 700;
    line-height: 30px;
}

.panel1-bottom {
    border-radius: 0px 0px 20px 20px;
    height: calc(40 * var(--vh));
    background-color: #fff;
    width: 100%;
}

.panel-button1 {
    position: absolute;
    bottom: calc(3 * var(--vh));
    left: 50%;
    transform: translateX(-50%);
    width: 75%;
    padding: 15px;
    border: none;
    border-radius: 50px;
    background: #D95151;
    color: #fff;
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
    bottom: calc(min(13 * var(--vh), 90px));
    left: 50%;
    transform: translateX(-50%);
    width: 75%;
    padding: 15px;
    border: none;
    border-radius: 50px;
    border: 1px solid var(--D95151, #D95151);
    background: #fff;
    color: var(--D95151, #D95151);
    text-align: center;
    font-family: Pretendard;
    font-size: 16px;
    font-style: normal;
    font-weight: 700;
    line-height: normal;
    cursor: pointer;
}

.panel-button3 {
    position: absolute;
    bottom: calc(min(13 * var(--vh), 90px));
    left: 50%;
    transform: translateX(-50%);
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
}

.closeButton1 {
    position: absolute;
    right: 15px;
    top: 20px;
}

.closeButton2 {
    position: absolute;
    right: 20px;
    top: 20px;
    z-index: 29;
}

.closeButton3 {
    position: absolute;
    right: 10px;
    top: 10px;
}

.closeButton1 img,
.closeButton2 img,
.closeButton3 img {
    width: 24px;
    height: 24px;
}

.share-text-container1 {
    text-align: left;
    padding-left: 32px;
    padding-top: 20px;
    padding-bottom: 20px;
}

.share-text-container2 {
    text-align: left;
    padding-left: 32px;
    padding-top: 44px;
    padding-bottom: 20px;
}

.share-text {
    color: #000;
    font-family: Pretendard;
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: 22px;
}

.share-text2 {
    color: #000;
    font-family: Pretendard;
    font-size: 16px;
    font-style: normal;
    font-weight: 500;
    line-height: 22px;
}

.button-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
    padding: 0 20px;
    margin-bottom: 20px;
}

.grid-button {
    border-radius: 100px;
    background: #F5E9E9;
    color: #D95151;
    font-family: Pretendard;
    font-size: 14px;
    font-style: normal;
    font-weight: 700;
    line-height: 24px;
}

.grid-button2 {
    color: #FFF;
}

.copy-button {
    position: absolute;
    bottom: calc(12.5 * var(--vh));
    left: 50%;
    transform: translateX(-50%);
    background-color: #FFF;
    color: var(--D95151, #D95151);
    text-align: center;
    font-family: Pretendard;
    font-size: 14px;
    font-style: normal;
    font-weight: 700;
    line-height: 24px;
    text-decoration-line: underline;
    text-align: left;
}

.close-pannel {
    position: absolute;
    width: 80%;
    height: calc(55 * var(--vh));
    max-height: 350px;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    z-index: 998;
    border-radius: 20px 20px 20px 20px;
    background-color: #fff;
}

.close-pannel2 {
    position: absolute;
    width: 80%;
    height: calc(45 * var(--vh));
    max-height: 350px;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    z-index: 998;
    border-radius: 20px 20px 20px 20px;
    background-color: #fff;
}

#close-container {
    padding: 0.3em 0.3em 0.3em 0.3em;
    user-select: none;
    -webkit-user-select: none;
    font-family: 'Nunito', sans-serif;
    text-align: right;
    color: white;
    background-color: #fdeded;
    border-radius: 0.5em;
    font-size: 3vmin;
    min-width: 3.25em;
    justify-content: center;
    align-items: center;
    display: flex;
    flex-direction: column;

}

#close-container2 {
    padding: 0.3em 0.3em 0.3em 0.3em;
    user-select: none;
    -webkit-user-select: none;
    font-family: 'Nunito', sans-serif;
    text-align: right;
    color: white;
    background-color: #fdeded;
    border-radius: 0.5em;
    font-size: 3vmin;
    min-width: 3.25em;
    justify-content: center;
    align-items: center;
    display: flex;
    flex-direction: column;

}

.text-panel {
    position: absolute;
    top: calc(82.5 * var(--vh));
    border-radius: 20px 20px 20px 20px;
    height: calc(15 * var(--vh));
    background-color: white;
    width: 80%;
    display: flex;
    align-items: center;
    text-align: center;
    justify-content: flex-start;
    z-index: 900;
    left: 50%;
    transform: translateX(-50%);
}

.event-image {
    display: block;
    margin: 0 0 0 20px;
    width: 50px;
    height: auto;
}

.text-container {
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

.text-panel2 {
    position: absolute;
    top: calc(10 * var(--vh));
    border-radius: 50px 50px 50px 50px;
    height: calc(12.5 * var(--vh));
    background-color: rgba(0, 0, 0, 0.50);
    width: 80%;
    display: flex;
    align-items: center;
    text-align: center;
    justify-content: center;
    z-index: 10;
    left: 50%;
    transform: translateX(-50%);
}

.text-container2 {
    color: #FFF !important;
    text-align: center;
    font-family: Pretendard;
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    line-height: 20px;
    text-align: center;
    z-index: 9999;
}

.text-container2 span {
    display: block;
}

.modal-content3 {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: calc(100 * var(--vh));
    background-color: rgba(0, 0, 0, 0.0);
    justify-content: center;
    align-items: center;
    z-index: 9999;
    display: none;
}

.modal-content {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: calc(100 * var(--vh));
    background-color: rgba(0, 0, 0, 0.0);
    justify-content: center;
    align-items: center;
    z-index: 9999;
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
    animation: spin 2s linear infinite;
}

.spinner-container {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
}

.spinner-container2 {
    position: absolute;
    top: 85%;
    left: 50%;
    width: 25%;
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

.icon {
    position: absolute;
    margin: 10px;
    width: 24px;
    height: 24px;
    z-index: 1;
}

.block::after {
    content: '';
    display: flex;
    justify-content: center;
    align-items: center;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(0, 0, 0, 0);
    color: white;
    font-size: 20px;
    z-index: 997;
    white-space: pre-wrap;
}
</style>