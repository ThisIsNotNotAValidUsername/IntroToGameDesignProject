class HotbarGameObject extends GameObject {
    constructor() {
        super("HotbarGameObject")

        this.width = 500
        this.height = 120
        
        let x = -200
        let y = 0

        this.addComponent(new HotbarComponent())
        this.addComponent(new Polygon(), {
        })

        this.addComponent(new Polygon(), {
            points: [
                new Vector2(0 + x, -20 + y),
                new Vector2(40 + x, -40 + y),
                new Vector2(40 + x, 0 + y),
                new Vector2(70 + x, 20 + y),
                new Vector2(20 + x, 40 + y),
                new Vector2(0 + x, 20 + y),
                new Vector2(0 + x, -20 + y),
            ],
            fillStyle: "lightblue",
            strokeStyle: "black",
            lineWidth: 1,
        })
    }
}