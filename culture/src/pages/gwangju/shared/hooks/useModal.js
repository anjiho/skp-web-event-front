import { computed } from 'vue';
import { storeToRefs } from 'pinia';
import { useLanguageStore } from '../../app/store/useLanguageStore';

const useModal = ({ toggleModal }) => {
  const { isKorean } = storeToRefs(useLanguageStore());

  return (type) =>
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
                click: () => {
                  toggleModal();
                },
                style: 'modal-button black button',
              },
            ],
            backgroundClick: () => {
              toggleModal();
            },
          };

        case 'confirmation':
          return {
            modalTextList: isKorean.value
              ? ['정말 삭제하시겠습니까?', '이 작업은 되돌릴 수 없습니다.']
              : ['Are you sure you want to delete?', 'This action cannot be undone.'],
            buttonConfigList: [
              {
                label: isKorean.value ? '취소' : 'Cancel',
                click: () => {
                  toggleModal();
                },
                style: 'md black',
              },
              {
                label: isKorean.value ? '삭제' : 'Delete',
                click: () => {
                  toggleModal();
                },
                style: 'md red',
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
};
export default useModal;
