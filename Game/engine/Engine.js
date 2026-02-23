class Engine {
    static currentScene

    static canvas
    static ctx

    static lastTimestamp

    static start() {
        Engine.canvas = document.querySelector("#canv")
        Engine.ctx = Engine.canvas.getContext("2d")

        addEventListener("keydown", Input.keyDown)
        addEventListener("keyup", Input.keyUp)
        addEventListener("mousemove", Input.mouseMove)

        Engine.gameLoop(undefined)
    }

    /**
     * 
     * @param {Number} time 
     */
    static gameLoop(time) {
        // console.log(time)
        if (Engine.lastTimestamp){
            const diff = time - Engine.lastTimestamp
            const diffInSeconds = diff / 1000
            Time.deltaTime = diffInSeconds
            Engine.lastTimestamp = time
        }
        else {
            Engine.lastTimestamp = time
        }
        Engine.update()
        Engine.draw()
        requestAnimationFrame(Engine.gameLoop)
    }

    static update() {
        Engine.currentScene.update()
    }

    static draw() {
        Engine.canvas.width = window.innerWidth
        Engine.canvas.height = window.innerHeight
        Engine.currentScene.draw(Engine.ctx)
    }

    //Experimental Curve Function
    static generateCurveLinePoints(cX, cY, nX, nY, curveEffect, smoothness, flip = false) {
        let points = []
        
        // Program
        let dX = cX - nX
        let dY = cY - nY

        for (let i = 0; i <= smoothness; i++) {
            let t = i / smoothness
            let curvedT
            
            if (flip) {
                curvedT = 1 - (1 - t) ** curveEffect
            } 
            else {
                curvedT = t ** curveEffect
            }

            let x = cX - dX * curvedT
            let y = cY - dY * t
            
            points.push(new Vector2(x, y))
        }
        return points
    }
}