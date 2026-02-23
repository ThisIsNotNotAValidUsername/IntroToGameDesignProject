class PointsGameObject extends GameObject {
    constructor() {
        super("PointsGameObject")
        this.addComponent(new TextLabel(), {
            Text:"Points: 0",
            font:"20px Arial",
        })
        this.addComponent(new PointsComponent())
        this.transform.position = new Vector2(10, 10)
    }
}