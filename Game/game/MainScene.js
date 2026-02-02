class MainScene extends Scene {
    constructor() {
        super()
        this.instantiate(new Starcraft2SymbolGameObject(), new Vector2(0, 0))
        this.instantiate(new TriangleGameObject(), new Vector2(300, 300))
        this.instantiate(new Starcraft2SymbolGameObject(), new Vector2(0, 100))
    }
}