import { CDN } from './CONFIG';

const src = {};
const IMAGE_LIST = [
  'MAIN_BG',
  'INTRO_BG',
  'INTRO_BG_2',
  'PEACE_TEXT',
  'PEACE_TEXT_2',
  'PEACE_TEXT_3',
  'PEACE_START',
  'PEACE_TEXT_4',
  'MAIN_TITLE',
  'PIN_WITH_BEAR',
  'PHONE_MOCK',
  'SS_LOGO',
  'GCA_LOGO',
  'STORY_1',
  'STORY_2',
  'STORY_3',
  'SUB_BACKGROUND',
  'INTRO_MAIN_TITLE',
];

IMAGE_LIST.forEach((name) => {
  src[name] = `${CDN}INTRO/${name}.webp`;
});

const getAllImage = (imageList) => {
  const promises = imageList.map((src) => {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.src = src;
      img.onload = () => resolve(src);
      img.onerror = (error) => reject(error);
    });
  });
  return Promise.all(promises);
};

export const loadImage = async () => {
  const imageSrcList = Object.values(src);

  try {
    await getAllImage(imageSrcList);
    console.log('all image load');
  } catch (error) {
    console.error('image load failed', error);
  }
};

export default src;
