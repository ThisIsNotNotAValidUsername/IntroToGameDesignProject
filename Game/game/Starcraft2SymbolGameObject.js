class Starcraft2SymbolGameObject extends GameObject {
    constructor() {
        super("Starcraft2SymbolGameObject")
        this.addComponent(new Starcraft2SymbolComponent())

        // X for S/C
        let xLeft = 100
        let xRight = xLeft + 10

        // x for S/C
        let xS = 60
        let xC = xS + 50

        // y-Characters
        let yC = 20

        // Generate Curves
        let curve1 = Engine.generateCurveLinePoints(xC+10, 37, xC+40, 80, 3, 10)
        let curve2 = Engine.generateCurveLinePoints(xC+40, 80, xC+20, 85, 3, 10)
        let curve3 = Engine.generateCurveLinePoints(xC+20, 85, xC-5, 50, 3, 10, true)
        let curve4 = Engine.generateCurveLinePoints(xC-5, 50, xC, 30, 3, 10)

        this.addComponent(new Polygon(), {
            points: [
                new Vector2(xLeft, 20),
                new Vector2(xLeft, 100),
                new Vector2(xLeft-20, 80),
                new Vector2(xLeft-20, 20),
                new Vector2(xLeft-40, 15),
                new Vector2(xLeft-10, 10),
                new Vector2(xLeft, 20),
            ],
            fillStyle: "silver",
            strokeStyle: "black",
            lineWidth: 1,
        })
        this.addComponent(new Polygon(), {
            points: [
                new Vector2(xRight, 20),
                new Vector2(xRight, 100),
                new Vector2(xRight+20, 80),
                new Vector2(xRight+20, 20),
                new Vector2(xRight+40, 15),
                new Vector2(xRight+10, 10),
                new Vector2(xRight, 20),
            ],
            fillStyle: "silver",
            strokeStyle: "black",
            lineWidth: 1,
        })
        this.addComponent(new Polygon(), {
            points: [
                new Vector2(xS-5, 30),
                new Vector2(xS+40, 30),
                new Vector2(xS+35, 40),
                new Vector2(xS+32, 37),
                new Vector2(xS+10, 37),
                new Vector2(xS+40, 80),
                new Vector2(xS-5, 80),
                new Vector2(xS+5, 70),
                new Vector2(xS+8, 75),
                new Vector2(xS+25, 75),
                new Vector2(xS-5, 30),
            ],
            fillStyle: "lightgray",
            strokeStyle: "black",
            lineWidth: 1,
        })
        this.addComponent(new Polygon(), {
            points: [
                new Vector2(xC, 30),
                new Vector2(xC+40, 30),
                new Vector2(xC+30, 40),
                new Vector2(xC+25, 37),
                new Vector2(xC+10, 37),
                ...curve1,
                ...curve2,
                ...curve3,
                ...curve4,
            ],
            fillStyle: "lightgray",
            strokeStyle: "black",
            lineWidth: 1,
        })
    }
}