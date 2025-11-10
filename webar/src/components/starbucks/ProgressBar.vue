<template>
    <div class="container">
        <div :style="fillerStyles">
        </div>
    </div>
</template>
  
<script>
import { computed, onMounted } from "vue";
export default {
    name: "ProgressBar",
    props: {
        bgcolor: String,
        completed: Number,
    },
    setup(props) {
        const fillerStyles = computed(() => {
            return {
                height: "100%",
                width: `${props.completed}%`,
                backgroundColor: props.bgcolor,
                transition: "width 1s ease-in-out",
                borderRadius: "inherit",
            };
        });

        const setVH = () => {
            document.body.style.overflow = 'hidden';
            let vh = window.innerHeight * 0.01;

            document.documentElement.style.setProperty('--vh', `${vh}px`);
        }
        onMounted(() => {
            setVH();
            window.addEventListener('resize', setVH);
        })

        return { fillerStyles };
    },
};
</script>
  
<style scoped>
.container {
    height: calc(1 * var(--vh));
    width: 80%;
    background-color: rgba(0, 0, 0, 0.1);
    border-radius: 50px;
    margin-top: calc(7.5 * var(--vh));
    margin-bottom: calc(2.5 * var(--vh));
}
</style>
  