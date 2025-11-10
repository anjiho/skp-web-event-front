<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';

import GameHeader from '../../features/game/GameHeader.vue';
import StoneIntro from '../../features/game/stone/StoneIntro.vue';
import StoneMain from '../../features/game/stone/StoneMain.vue';
import StoneEnd from '../../features/game/stone/StoneEnd.vue';
import { useGameStore } from '../../app/store/useGameStore';

const route = useRoute();
const id = computed(() => +route?.params?.id);

const { getGameById } = useGameStore();

const getStonePage = computed(() => {
  switch (id.value) {
    case 1:
      return StoneIntro;
    case 2:
      return StoneMain;
    case 3:
      return StoneEnd;
    default:
      return StoneIntro;
  }
});
</script>
<template>
  <main class="stone-page">
    <GameHeader :title="getGameById({ id: 4 })?.title" :content-id="'4'" />
    <Transition name="fade">
      <component :is="getStonePage" />
    </Transition>
  </main>
</template>
<style scoped></style>
