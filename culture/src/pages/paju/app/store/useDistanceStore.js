import { computed, ref } from 'vue';
import { defineStore } from 'pinia';

export const useDistanceStore = defineStore('distance', () => {
  const distanceRef = ref(null);
  const directionRef = ref(null);
  const thetaRef = ref(null);

  const isNearby = computed(() => {
    return distanceRef.value <= 20;
  });
  const setDistance = (distance) => {
    distanceRef.value = distance;
  };
  const getDistance = () => {
    return distanceRef.value;
  };

  const setDirection = ({ direction, theta }) => {
    directionRef.value = direction;
    thetaRef.value = theta;
  };

  return { distanceRef, setDistance, getDistance, directionRef, thetaRef, setDirection, isNearby };
});
