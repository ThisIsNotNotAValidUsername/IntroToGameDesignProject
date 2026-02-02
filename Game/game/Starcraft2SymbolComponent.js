class Starcraft2SymbolComponent extends Component {
    start() {

    }

    update() {
        this.transform.position.x += 0.1
        this.transform.position.y += 0.1
    }

    draw(ctx) {
        // X for S/C
        let xLeft = 100
        let xRight = xLeft + 10

        // x for S/C
        let xS = 60
        let xC = xS + 50

        // y-Characters
        let yC = 20

        ctx.save()
        ctx.translate(this.transform.position.x, this.transform.position.y)

        // Start Drawing
        ctx.beginPath()

        // Draw Left Line
        ctx.moveTo(xLeft, 20)
        ctx.lineTo(xLeft, 100)
        ctx.lineTo(xLeft-20, 80)
        ctx.lineTo(xLeft-20, 20)
        ctx.lineTo(xLeft-40, 15)
        ctx.lineTo(xLeft-10, 10)
        ctx.lineTo(xLeft, 20)

        // Draw Right Line
        ctx.moveTo(xRight, 20)
        ctx.lineTo(xRight, 100)
        ctx.lineTo(xRight+20, 80)
        ctx.lineTo(xRight+20, 20)
        ctx.lineTo(xRight+40, 15)
        ctx.lineTo(xRight+10, 10)
        ctx.lineTo(xRight, 20)

        // Draw Lines
        ctx.strokeStyle = "black"
        ctx.lineWidth = 2
        ctx.stroke()

        ctx.fillStyle = "silver"
        ctx.fill()

        // Draw Starcraft S
        ctx.beginPath()
        ctx.moveTo(xS-5, 30)
        ctx.lineTo(xS+40, 30)
        ctx.lineTo(xS+35, 40)
        ctx.lineTo(xS+32, 37)
        ctx.lineTo(xS+10, 37)
        ctx.lineTo(xS+40, 80)
        ctx.lineTo(xS-5, 80)
        ctx.lineTo(xS+5, 70)
        ctx.lineTo(xS+8, 75)
        ctx.lineTo(xS+25, 75)
        ctx.lineTo(xS-5, 30)

        // Draw Starcraft C
        ctx.moveTo(xC, 30)
        ctx.lineTo(xC+40, 30)
        ctx.lineTo(xC+30, 40)
        ctx.lineTo(xC+25, 37)
        ctx.lineTo(xC+10, 37)
        //ctx.lineTo(xC+40, 80)
        Engine.curveLineTo(xC+10, 37, xC+40, 80, 3, 10)
        Engine.curveLineTo(xC+40, 80, xC+20, 85, 3, 10)
        Engine.curveLineTo(xC+20, 85, xC-5, 50, 3, 10, true)
        Engine.curveLineTo(xC-5, 50, xC, 30, 3, 10)

        // Draw Characters
        ctx.stroke()

        ctx.fillStyle = "lightgray"
        ctx.fill()

        ctx.restore()
    }
}