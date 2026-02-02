class Engine {
    static currentScene

    static canvas
    static ctx

    static start() {
        Engine.canvas = document.querySelector("#canv")
        Engine.ctx = Engine.canvas.getContext("2d")

        addEventListener("keydown", Input.keyDown)
        addEventListener("keyup", Input.keyUp)

        Engine.gameLoop()
    }

    static gameLoop() {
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

    // Curve Function
    static curveLineTo(cX, cY, nX, nY, curveEffect, smoothness, flip = false) {
        if (flip) {
            let temp = nX
            nX = cX
            cX = temp
            temp = nY
            nY = cY
            cY = temp
            this.ctx.moveTo(cX, cY)
        }
        
        // Program
        let dX = cX - nX
        let dY = cY - nY

        for (let i = 0; i <= smoothness; i++) {
            let t = i / smoothness
            let curvedT = t
            for (let j = 1; j < curveEffect; j++) {
                curvedT *= t
            }

            let x = cX - dX * curvedT
            let y = cY - dY * t
            
            this.ctx.lineTo(x, y);
            
        }

        if (flip) {
            this.ctx.moveTo(nX, nY)
        }
    }
}