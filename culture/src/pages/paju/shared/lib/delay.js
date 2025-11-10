export const delay = (ms, controller) => {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      resolve();
      clearTimeout(timer);
    }, ms);
    if (controller) {
      controller.signal.addEventListener('abort', () => {
        clearTimeout(timer);
        reject(new Error('clear error'));
      });
    }
  });
};
