import Experience from '../Experience.js'
import Environment from './Environment.js'
import Sticker from './Sticker.js'

export default class World
{
    constructor()
    {
        this.experience = new Experience()
        this.scene = this.experience.scene
        this.resources = this.experience.resources
        this.camera = this.experience.camera.instance
        this.renderer = this.experience.renderer.instance

      
        // Wait for resources
        this.resources.on('ready', () =>
        {
            this.environment = new Environment()

        })
    }

    setSticker()
    {
        this.sticker = new Sticker()
        this.sticker.setTextures()
    }
    dispose(){
        if(this.sticker){
            this.sticker.dispose()
        }
    }

    update() {
       if(this.model){
        this.model.update()
       }
       if(this.sticker){
        this.sticker.update()
       }

    }

}