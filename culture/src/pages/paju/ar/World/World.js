import Experience from '../Experience.js'
import Environment from './Environment.js'
import Model from './Model.js'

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

    setCharacter(id){
        if(this.model){
            this.scene.remove(this.model.model)
            this.model = null
        }
        if(id == 0){
            this.model  = new Model('bellModel')
        } else if(id == 1){
        this.model  = new Model('sorinaModel')
        } else if(id == 2){
            this.model = new Model('unoModel')
        }
    }

    removeCharacter(){
        if(!this.model) return
        this.model.scene.remove(this.model.model)
    }   
    
    update() {
       if(this.model){
        this.model.update()
       }
  
    }
    dispose(){
  
        
    }
}