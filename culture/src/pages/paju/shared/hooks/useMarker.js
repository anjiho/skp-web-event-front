import { defaultContentMarkerTemplate, selectedContentMarkerTemplate } from '../lib/createMarkerTemplate';

const { naver } = window;
const useMarker = () => {
  const getLogoMarkerIcon = ({ title, isTagging }) => {
    return {
      title: title,
      content: defaultContentMarkerTemplate({
        detailedLocation: title || '전체',
        isTagging: isTagging,
      }),
      size: new naver.maps.Size(38, 58),
      anchor: new naver.maps.Point(15, 20),
    };
  };
  const getImageMarkerIcon = ({ title, imageUrl }) => {
    return {
      title: title,
      content: selectedContentMarkerTemplate({
        imageUrl: imageUrl,
      }),
      size: new naver.maps.Size(38, 58),
      anchor: new naver.maps.Point(26, 20),
    };
  };

  return {
    getLogoMarkerIcon,
    getImageMarkerIcon,
  };
};
export default useMarker;
