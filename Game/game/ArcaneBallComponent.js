class ArcaneBallComponent extends Component {
    speed = 100
    direction = new Vector2(0, 0)

    start() {

    }
    update() {
        this.transform.position.x += Time.deltaTime * this.speed * this.direction.x
        this.transform.position.y += Time.deltaTime * this.speed * this.direction.y
    }
}