<script setup>
import { storeToRefs } from 'pinia';
import { useSoundStore } from '../../../app/store/useSoundStore';
import SpeakerIcon from '../../../shared/icons/SpeakerIcon.vue';
import MuteIcon from '../../../shared/icons/MuteIcon.vue';
import Button from '../../../shared/components/Button.vue';
const soundStore = useSoundStore();
const { isMuted } = storeToRefs(soundStore);
const { toggleMute } = soundStore;
</script>
<template>
  <Button
    class="button mute-button"
    @click="toggleMute"
    :icon="isMuted ? MuteIcon : SpeakerIcon"
    :icon-size="'icon-lg'"
  />
</template>
