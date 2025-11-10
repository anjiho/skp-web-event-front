import { watch, ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import { defineStore } from 'pinia';

export const useOnboardingStore = defineStore('onboarding', () => {
  const router = useRouter();
  const stepRef = ref(+localStorage.getItem('step') || 0);
  const nameRef = ref('');
  const typeListRef = ref([]);
  const isComplateRef = ref(localStorage.getItem('isComplate') === 'true' || false);
  const isOnboarding = computed(() => {
    if (isComplateRef.value) {
      return false;
    } else {
      return stepRef.value !== 0;
    }
  });

  const nextStep = () => {
    if (stepRef.value < 4) {
      stepRef.value++;
    }
    localStorage.setItem('step', +stepRef.value);
  };

  const prevStep = () => {
    if (stepRef.value > 0) {
      stepRef.value--;
    }
    localStorage.setItem('step', +stepRef.value);
  };

  watch(stepRef, (newValue) => {
    if (newValue === 0) {
      router.push('/welcome');
    } else if (newValue === 1) {
      router.push('/onboarding/name');
    } else if (newValue === 2) {
      router.push('/onboarding/keyword');
    } else if (newValue === 3) {
      router.push('/onboarding/complate');
    } else if (newValue === 4) {
      isComplateRef.value = true;
      localStorage.setItem('isComplate', 'true');
      router.push('/content/chat');
    }
  });

  const initUser = () => {
    nameRef.value = '';
    stepRef.value = 0;
    isComplateRef.value = false;
  };

  return { stepRef, nameRef, typeListRef, nextStep, prevStep, isComplateRef, isOnboarding, initUser };
});
