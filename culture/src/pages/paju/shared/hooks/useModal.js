import { computed } from 'vue';
import { storeToRefs } from 'pinia';
import { useLanguageStore } from '../../app/store/useLanguageStore';

const useModal = ({ toggleModal, otherFunction }) => {
  const { isKorean } = storeToRefs(useLanguageStore());

  const getModalOption = (type) =>
    computed(() => {
      switch (type) {
        case 'position':
          return {
            modalTextList: isKorean.value
              ? ['위치 서비스를 이용할 수 없어요.', '설정에서 브라우저의 위치 권한을 허용해주세요.']
              : ['Location access needed. ', 'Enable it in settings to use navigation.'],
            buttonConfigList: [
              {
                label: isKorean.value ? '확인' : 'OK',
                labelSize: 'text-semi-bold',
                click: () => {
                  toggleModal();
                },
                style: 'modal-button main button',
              },
            ],
            backgroundClick: () => {
              toggleModal();
            },
          };

        case 'exit-docent':
          return {
            modalTextList: isKorean.value
              ? ['도슨트를 완료하지 못했어요.', '도슨트를 중단하시겠습니까?']
              : ['The docent has not been completed.', 'Would you like to discontinue?'],
            buttonConfigList: [
              {
                label: isKorean.value ? '종료' : 'exit',
                labelSize: 'text-semi-bold',
                click: () => {
                  otherFunction();
                },
                style: 'modal-button white button',
              },
              {
                label: isKorean.value ? '계속 듣기' : 'Continue',
                labelSize: 'text-semi-bold',
                click: () => {
                  toggleModal();
                },
                style: 'modal-button main button',
              },
            ],
            backgroundClick: () => {
              toggleModal();
            },
          };
        case 'exit-game':
          return {
            modalTextList: isKorean.value
              ? ['게임을 완료하지 못했어요.', '게임을 중단하시겠습니까?']
              : ['The game has not been completed.', 'Would you like to discontinue?'],
            buttonConfigList: [
              {
                label: isKorean.value ? '종료' : 'exit',
                labelSize: 'text-semi-bold',
                click: () => {
                  otherFunction();
                },
                style: 'modal-button white button',
              },
              {
                label: isKorean.value ? '계속하기' : 'Continue',
                labelSize: 'text-semi-bold',
                click: () => {
                  toggleModal();
                },
                style: 'modal-button main button',
              },
            ],
            backgroundClick: () => {
              toggleModal();
            },
          };
        case 'ios-sound':
          return {
            modalTextList: isKorean.value
              ? ['도슨트를 재생하시겠습니까?']
              : ['The game has not been completed.', 'Would you like to discontinue?'],
            buttonConfigList: [
              {
                label: isKorean.value ? '종료' : 'exit',
                labelSize: 'text-semi-bold',
                click: () => {
                  toggleModal();
                },
                style: 'modal-button white button',
              },
              {
                label: isKorean.value ? '재생' : 'Continue',
                labelSize: 'text-semi-bold',
                click: () => {
                  otherFunction();
                },
                style: 'modal-button main button',
              },
            ],
            backgroundClick: () => {
              toggleModal();
            },
          };

        default:
          return {
            modalTextList: ['Unknown modal type.'],
            buttonConfigList: [
              {
                label: 'OK',
                click: () => {
                  toggleModal();
                },
                style: 'md black',
              },
            ],
            backgroundClick: () => {
              toggleModal();
            },
          };
      }
    });

  return { getModalOption };
};
export default useModal;
