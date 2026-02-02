class TemplateGameObject extends GameObject {
    constructor() {
        super()
        this.addComponent(new TemplateComponent())
    }
}