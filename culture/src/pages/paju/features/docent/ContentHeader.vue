<script setup>
import Button from '../../shared/components/Button.vue';
import CloseIcon from '../../shared/icons/CloseIcon.vue';
import SpeakerButton from '../../shared/components/SpeakerButton.vue';
import { defineProps, ref } from 'vue';
import { useRouter } from 'vue-router';

import useModal from '../../shared/hooks/useModal';
import Modal from '../../shared/components/Modal.vue';

const router = useRouter();

const props = defineProps({
  title: String,
  contentId: String,
});

const isModal = ref(false);

const navigateToRoute = () => {
  router.push({
    name: 'MainChat',
    query: { incompleteId: props.contentId },
  });
};

const openModal = () => {
  isModal.value = true;
};

const closeModal = () => {
  isModal.value = false;
};

const { getModalOption } = useModal({ toggleModal: closeModal, otherFunction: navigateToRoute });
const modalOption = getModalOption('exit-docent');
</script>

<template>
  <header class="content-header title-16px">
    <Button class="content-header-button button" :icon="CloseIcon" :icon-size="'icon-lg'" @click="openModal" />
    <div class="content-header-title-container">
      <p class="content-header-title">{{ props.title }}</p>
    </div>
    <SpeakerButton class="content-header-button" />
  </header>
  <transition name="fade">
    <Modal
      v-if="isModal"
      :modal-text-list="modalOption.modalTextList"
      :button-config-list="modalOption.buttonConfigList"
      :background-click="modalOption.backgroundClick"
    />
  </transition>
</template>

<style scoped>
.content-header {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: black;
  background-color: white;
  z-index: 1000;
}

.content-header-title-container {
  color: black;
  overflow: hidden;
  position: relative;
  align-items: center;
  justify-content: center;
}

.content-header-title {
  white-space: nowrap;
  display: inline-block;
}

.content-header-button {
  padding: 12px;
}
</style>
