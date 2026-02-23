class PlayerGameObject extends GameObject {
    constructor() {
        super("PlayerGameObject")
        this.addComponent(new PlayerComponent())

        this.centerOffset = new Vector2(0, 30)
        this.addComponent(new Polygon(), {
            points: [
                new Vector2(0,0), 
                new Vector2(30, 30), 
                new Vector2(0, 60),
                new Vector2(-30, 30),
            ],
            fillStyle: "teal",
            strokeStyle: "black",
            lineWidth: 3,
        })
    }
}