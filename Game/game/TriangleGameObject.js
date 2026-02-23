class TriangleGameObject extends GameObject {
    constructor() {
        super("TriangleGameObject")
        this.addComponent(new TriangleComponent())
        this.addComponent(new Polygon(), {
            points: [
                new Vector2(0,0), 
                new Vector2(50,100), 
                new Vector2(-50,100)
            ],
            fillStyle: "green"
        })
    }
}