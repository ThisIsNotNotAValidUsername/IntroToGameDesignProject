class EnemyBasicGameObject extends GameObject {
    constructor() {
        super("EnemyBasicGameObject")
        this.addComponent(new EnemyBasicComponent())
        
        this.centerOffset = new Vector2(10, 10)
        this.addComponent(new Polygon(), {
            points: [
                new Vector2(0, 0),
                new Vector2(20, 0),
                new Vector2(20, 20),
                new Vector2(0, 20)
            ],
            fillStyle: "red",
            strokeStyle: "black",
            lineWidth: 2,
        })
    }
}