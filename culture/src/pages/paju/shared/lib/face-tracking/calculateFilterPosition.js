const facePoint = {
  leftEye: 33,
  rightEye: 263,
  forehead: 10,
  chin: 152,
};
export const calculateFilterPosition = (keypoints) => {
  const xPadding = 0;
  const yPadding = 60; // yPadding 값을 30으로 증가

  const x = keypoints[facePoint.leftEye].x - xPadding;
  const y = keypoints[facePoint.forehead].y - yPadding; // -30을 -50으로 수정하여 더 아래로 이동
  const width = keypoints[facePoint.rightEye].x - keypoints[facePoint.leftEye].x + xPadding * 2;
  const height = keypoints[facePoint.chin].y - keypoints[facePoint.forehead].y + yPadding * 2 - 50;

  return {
    x,
    y,
    width,
    height,
  };
};
