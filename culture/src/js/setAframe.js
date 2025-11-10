import { postprocessingComponent } from './postprocessingComponent.js'

export function setAframe() {
    window.AFRAME.registerComponent('postprocessing', postprocessingComponent)

}
