class GameObject {
    components = []
    hasStarted = false
    markedForDestroy = false
    name
    physicsStatic = false

    constructor(name) {
        this.addComponent(new Transform)
        this.name = name
    }

    addComponent(component, options) {
        Object.assign(component, options)
        this.components.push(component)
        component.gameObject = this
        component.start?.()
        return component
    }

    broadCastMessage(message) {
        for(const component of this.components) {
            component[message]?.()
        }
    }

    update() {
        if(!this.hasStarted) {
            this.hasStarted = true
            this.broadCastMessage("start")
        }
        this.broadCastMessage("update")
    }

    draw(ctx) {
        for(const component of this.components) {
            component.draw?.(ctx)
        }
    }

    destroy() {
        this.markedForDestroy = true
    }

    getComponent(type) {
        return this.components.find(c => c instanceof type)
    }

    get transform() {
        return this.components[0]
    }

    static find(name) {
        // If there is an error it is likely that a name is mispelled
        return Engine.currentScene.gameObjects.find(go => go.name === name)
    }
}