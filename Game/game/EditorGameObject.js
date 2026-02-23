class EditorGameObject extends GameObject {
    constructor() {
        super("EditorGameObject")

        let width = 200
        let height = 500
        
        let offsetX = 0
        let offsetY = 0

        this.addComponent(new Polygon(), {
            points: [
                new Vector2(0 + offsetX, 0 + offsetY),
                new Vector2(width + offsetX, 0 + offsetY),
                new Vector2(width + offsetX, height + offsetY),
                new Vector2(0 + offsetX, height + offsetY),
                new Vector2(0 + offsetX, 0 + offsetY),
            ],
            fillStyle: "lightblue",
            strokeStyle: "black",
            lineWidth: 1,
        })
    }
}