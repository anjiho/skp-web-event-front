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
      anchor: new naver.maps.Point(19, 58),
    };
  };
  const getImageMarkerIcon = ({ title, imageUrl }) => {
    return {
      title: title,
      content: selectedContentMarkerTemplate({
        imageUrl: imageUrl,
      }),
      size: new naver.maps.Size(38, 58),
      anchor: new naver.maps.Point(26, 75),
    };
  };

  return {
    getLogoMarkerIcon,
    getImageMarkerIcon,
  };
};
export default useMarker;
