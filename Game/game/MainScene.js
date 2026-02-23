class MainScene extends Scene {
    constructor() {
        super()
        /*
            Order determines rendering order (lower orders render first, higher orders render on top)
            0 - Background
            1 - World
            2 - UI
        */
        // Generate Background GameObjects
        this.instantiate(new EnemySpawnerGameObject(), new Vector2(0, 0))


        // Generate World GameObjects
        this.instantiate(new PlayerGameObject(), new Vector2(200, 200))

        // Generate UI GameObjects
        // IMPORTANT: UI GameObjects should be instantiated at position (0,0). Their components will handle positioning.
        this.instantiate(new HotbarGameObject(), new Vector2(0, 0))
    }
}