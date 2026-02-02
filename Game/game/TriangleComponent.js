class TriangleComponent extends Component {
    start() {

    }
    update() {
        let moveSpeed = 5

        if(Input.keysDown.includes("ArrowRight") || Input.keysDown.includes("KeyD")) {
            this.transform.position.x += moveSpeed
        }
        if(Input.keysDown.includes("ArrowLeft") || Input.keysDown.includes("KeyA")) {
            this.transform.position.x -= moveSpeed
        }
        if(Input.keysDown.includes("ArrowUp") || Input.keysDown.includes("KeyW")) {
            this.transform.position.y -= moveSpeed
        }
        if(Input.keysDown.includes("ArrowDown") || Input.keysDown.includes("KeyS")) {
            this.transform.position.y += moveSpeed
        }
    }
    draw(ctx) {
        ctx.save()
        ctx.translate(this.transform.position.x, this.transform.position.y)

        ctx.beginPath()

        let x = 0
        let y = 0

        ctx.moveTo(x, y)
        ctx.lineTo(x+100, y)
        ctx.lineTo(x+50, y-100)
        ctx.closePath()

        ctx.stroke()
        ctx.restore()
    }
}