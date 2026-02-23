class ArcaneBallGameObject extends GameObject {
    constructor() {
        super("ArcaneBallGameObject")
        this.addComponent(new ArcaneBallComponent())

        let curve1 = Engine.generateCurveLinePoints(0, 0, 15, 15, 3, 10, true)
        let curve2 = Engine.generateCurveLinePoints(15, 15, 0, 30, 3, 10)
        let curve3 = Engine.generateCurveLinePoints(0, 30, -15, 15, 3, 10, true)
        let curve4 = Engine.generateCurveLinePoints(-15, 15, 0, 0, 3, 10)
        
        this.addComponent(new Polygon(), {
            points: [
                ...curve1,
                ...curve2,
                ...curve3,
                ...curve4,
            ],
            fillStyle: "lightblue",
            strokeStyle: "black",
            lineWidth: 2,
        })
    }
}