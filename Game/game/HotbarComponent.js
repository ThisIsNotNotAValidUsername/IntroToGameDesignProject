class HotbarComponent extends Component {
    start() {

    }
    update() {
        let DistanceFromBottom = 100

        const width = this.gameObject.width
        const height = this.gameObject.height

        this.transform.position.x = window.innerWidth / 2
        this.transform.position.y = window.innerHeight - DistanceFromBottom
    }
    draw(ctx) {
        const width = this.gameObject.width
        const height = this.gameObject.height

        ctx.save()

        // Center hotbar element at the center of its position
        ctx.translate(-width/2 + this.transform.position.x, -height/2 +this.transform.position.y)

        ctx.beginPath()

        let x = 0
        let y = 0

        // Draw Here
        ctx.moveTo(x, y)
        ctx.lineTo(x+width, y)
        ctx.lineTo(x+width, y+height)
        ctx.lineTo(x, y+height)
        ctx.closePath()

        ctx.stroke()
        ctx.restore()
    }
}