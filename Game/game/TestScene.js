class TestScene extends Scene {
    constructor() {
        super()
        /*
            Order determines rendering order (lower orders render first, higher orders render on top)
            0 - Background
            1 - World
            2 - UI
        */
        // Generate Background GameObjects


        // Generate World GameObjects
        this.instantiate(new TriangleGameObject(), new Vector2(0, 0))
        this.instantiate(new Starcraft2SymbolGameObject(), new Vector2(0, 0))
        this.instantiate(new Starcraft2SymbolGameObject(), new Vector2(0, 100))

        // Generate UI GameObjects
        // IMPORTANT: UI GameObjects should be instantiated at position (0,0). Their components will handle positioning.
        

        // Example of an anonymous game object
        const title = this.instantiate(new GameObject("TitleTextGameObject"), new Vector2(300, 300))
        title.addComponent(new TextLabel(), {text:"My Awesome Game", font:"30px Arial", fillStyle:"blue"})

        this.instantiate(new PointsGameObject(), new Vector2(20,20))
    }
}