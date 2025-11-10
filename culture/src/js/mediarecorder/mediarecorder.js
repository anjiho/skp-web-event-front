import {initMediaPreview, removeMediaPreview, showVideoHandler,closePreview,downloadFile,videoPending,videoPendingCheck,share} from './media-preview'
import {initRecordButton, removeRecordButton, setCaptureMode,cancelRecording,status} from './record-button'
import {configure} from './capture-config'

const create = () => ({
  initMediaPreview,
  removeMediaPreview,
  initRecordButton,
  removeRecordButton,
  configure,
  setCaptureMode,
  showVideoHandler,
  cancelRecording,
  closePreview,
  downloadFile,
  videoPendingCheck,
  share,
  status,
  videoPending
})

let mediaRecorder = null

const MediaRecorderFactory = () => {
  if (mediaRecorder === null) {
    mediaRecorder = create()
  }

  return mediaRecorder
}

// TODO: export MediaRecorderFactory
const MediaRecorder = MediaRecorderFactory()
export {
  MediaRecorder,
}
