import './record-button.css'
import {configure, getConfig} from './capture-config'
import {drawWatermark} from './watermark'
import { EventBus } from '../EventBus.js'

const ACTIVE_TIMEOUT = 300
let captureMode = 'standard'

let status = 'waiting'
let activeTimeout = null
let isDown = false

// This is used to keep track of if the preview video has been generated, but the final video has
// not yet completed
let isWaitingOnFinal = false

let container
let flashElement
let progressBar

const clearDisplayState = () => {
  container.classList.remove('fade-container')
  container.classList.remove('active')
  container.classList.remove('recording')
  container.classList.remove('loading')
  container.classList.remove('fixed-mode')
  flashElement.classList.remove('flashing')

  clearTimeout(activeTimeout)
  isDown = false
  status = 'waiting'
}

const clearState = () => {
  clearDisplayState()
  isWaitingOnFinal = false
}

const previewOpened = () => {
  sessionStorage.setItem('pageIndex', 1);

  EventBus.emit('soundOne', 'stop')
  EventBus.emit('soundTwo', 'stop')
  EventBus.emit('soundThree', 'stop')
  EventBus.emit('soundFour', 'stop')
 
  // Wait for preview to be shown before clearing the loading state
  clearDisplayState()
  container.classList.add('fade-container')
}

const previewClosed = () => {
  // If we're waiting on finalization of the media recording when the preview closes, we can't start
  // a new recording yet, so the record button must remain in a loading state.
  if (isWaitingOnFinal) {
    // container.classList.add('loading')
    container.classList.remove('fade-container')
    status = 'finalize-blocked'
  } else {
    clearState()
  }
}

const takeScreenshot = () => {
  const textPanel = document.getElementById('text-panel2');
  textPanel.style.display = 'none';
  EventBus.emit('videoReady',true)
  
  const currentConfig = getConfig()
  status = 'flash'
  flashElement.classList.add('flashing')
  window.XR8.CanvasScreenshot.takeScreenshot({
    onProcessFrame: ({ctx}) => {
      if (currentConfig.onProcessFrame) {
        currentConfig.onProcessFrame({ctx})
      }
      drawWatermark(ctx)
    },
  }).then(
    (data) => {
      const bytes = atob(data)
      const buffer = new ArrayBuffer(bytes.length)
      const array = new Uint8Array(buffer)

      for (let i = 0; i < bytes.length; i++) {
        array[i] = bytes.charCodeAt(i)
      }

      const blob = new Blob([buffer], {type: 'image/jpeg'})

      clearState()
      window.dispatchEvent(new CustomEvent('mediarecorder-photocomplete', {detail: {blob}}))
    }
  ).catch(() => {
    clearState()
  })
}

const showLoading = () => {
  if (status !== 'recording') {
    return
  }
  container.classList.remove('fixed-mode')
  container.classList.remove('recording')
  // container.classList.add('loading')
  status = 'loading'
}

const endRecording = () => {
  if (status !== 'recording') {
    return
  }
  window.XR8.MediaRecorder.stopRecording()
  showLoading()
}

const cancelRecording = () => {
  if (status !== 'recording') {
    return
  }
  document.getElementById('previewContainer').style.display = 'none';
  window.XR8.MediaRecorder.stopRecording()

  setTimeout(() => {
  EventBus.emit('closePreview')
  document.getElementById('previewContainer').style.display = 'flex';
  sessionStorage.setItem('pageIndex', 0);
  }, 500);

  clearState()
}

const startRecording = () => {
  EventBus.emit('videoReady',false)
  if (status !== 'active') {
    return
  }

  const currentConfig = getConfig()
  status = 'recording'
  container.classList.add('recording')

  window.XR8.MediaRecorder.recordVideo({
    onVideoReady: (result) => {
      isWaitingOnFinal = false
      if (status === 'finalize-blocked') {
        clearState()
      }
      window.dispatchEvent(new CustomEvent('mediarecorder-recordcomplete', {detail: result}))
      EventBus.emit('videoReady',true)
    },
    onStart: (result) => {
      window.dispatchEvent(new CustomEvent('mediarecorder-recordstart', {detail: result}))
    },
    onStop: (result) => {
      window.dispatchEvent(new CustomEvent('mediarecorder-recordstop', {detail: result}))
      showLoading()
    },
    onError: (result) => {
      window.dispatchEvent(new CustomEvent('mediarecorder-recorderror', {detail: result}))
      clearState()
    },
    onProcessFrame: (frameInfo) => {
      const {elapsedTimeMs, maxRecordingMs, ctx} = frameInfo
      const timeLeft = (1 - elapsedTimeMs / maxRecordingMs)
      progressBar.style.strokeDashoffset = `${100 * timeLeft}`
      if (currentConfig.onProcessFrame) {
        currentConfig.onProcessFrame(frameInfo)
      }
      drawWatermark(ctx)
    },
    onPreviewReady: (result) => {
      isWaitingOnFinal = true
      window.dispatchEvent(new CustomEvent('mediarecorder-previewready', {detail: result}))
    },
    onFinalizeProgress: result => window.dispatchEvent(
      new CustomEvent('mediarecorder-finalizeprogress', {detail: result})
    ),
  })
}

const goActive = () => {
  if (status !== 'waiting') {
    return
  }

  status = 'active'

  container.classList.add('active')

  activeTimeout = setTimeout(startRecording, ACTIVE_TIMEOUT)
}

const cancelActive = () => {
  if (status !== 'active') {
    return
  }

  clearTimeout(activeTimeout)
  takeScreenshot()
}

const down = (e) => {
  e.preventDefault()
  if (isDown) {
    return
  }
  isDown = true
 
  if (captureMode === 'fixed') {
    if (status === 'waiting') {
      status = 'active'
      container.classList.add('fixed-mode')
      container.classList.add('active')
      startRecording()
    } else if (status === 'recording') {
      endRecording()
    } else {
      alert('이전 비디오가 처리 중입니다. 잠시 후 다시 시도해주세요.')
    }
  } else if (captureMode === 'photo') {
    container.classList.add('active')
 
    takeScreenshot()
  } else if (status === 'waiting') {
    // Standard mode down starts active state
    goActive()
  } 
}

const up = () => {
  if (!isDown) {
    return
  }
  isDown = false

  if (captureMode !== 'standard') {
    return
  }

  if (status === 'active') {
    cancelActive()
  }

  if (status === 'recording') {
    endRecording()
  }
}

const initRecordButton = () => {
  window.XR8.addCameraPipelineModule(window.XR8.MediaRecorder.pipelineModule())

  container = document.querySelector('#recorder')
  flashElement = document.querySelector('#flashElement')
  progressBar = document.querySelector('#progressBar')

  const button = document.querySelector('#recorder-button')
 
  button.addEventListener('touchstart', down)
  button.addEventListener('mousedown', down)

  window.addEventListener('mouseup', up)
  window.addEventListener('touchend', up)

  window.addEventListener('mediarecorder-previewclosed', previewClosed)
  window.addEventListener('mediarecorder-previewopened', previewOpened)
 
  

  // Initialize with default configuration
  configure()
}

const removeRecordButton = () => {
  window.XR8.removeCameraPipelineModule(window.XR8.MediaRecorder.pipelineModule().name)
  container.parentNode.removeChild(container)
  flashElement.parentNode.removeChild(flashElement)

  window.removeEventListener('mouseup', up)
  window.removeEventListener('touchend', up)

  window.removeEventListener('mediarecorder-previewclosed', previewClosed)
  window.removeEventListener('mediarecorder-previewopened', previewOpened)
  clearState()
  container = null
  flashElement = null
  progressBar = null
}

const setCaptureMode = (mode) => {
  const button = document.querySelector('#recorder-button')

  switch (mode) {
    case 'photo':
      captureMode = mode;
      button.style.background = 'white';
      break;
    case 'fixed':
      captureMode = mode;
      button.style.background = 'red';
      break
    default:
      captureMode = 'standard'
      button.style.background = 'white';
  }
}

export {
  initRecordButton,
  removeRecordButton,
  setCaptureMode,
  cancelRecording,
  status,
}
