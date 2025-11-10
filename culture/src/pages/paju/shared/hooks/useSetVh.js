import { setVh } from '../lib/setViewPort';
import { onMounted, ref } from 'vue';
const useSetVh = () => {
  const vhRef = ref(null);
  onMounted(() => {
    const vh = setVh();
    vhRef.value = vh;
    window.addEventListener('resize', setVh);
  });

  return { vhRef };
};
export default useSetVh;
