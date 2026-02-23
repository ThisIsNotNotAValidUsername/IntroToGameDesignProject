class TriangleComponent extends Component {
    speed = 120

    timeSinceLastFire = 0
    timeBetweenFire = 1

    start() {

    }
    update() {
        if(Input.keysDown.includes("ArrowRight") || Input.keysDown.includes("KeyD")) {
            this.transform.position.x += Time.deltaTime * this.speed
        }
        if(Input.keysDown.includes("ArrowLeft") || Input.keysDown.includes("KeyA")) {
            this.transform.position.x -= Time.deltaTime * this.speed
        }
        if(Input.keysDown.includes("ArrowUp") || Input.keysDown.includes("KeyW")) {
            this.transform.position.y -= Time.deltaTime * this.speed
        }
        if(Input.keysDown.includes("ArrowDown") || Input.keysDown.includes("KeyS")) {
            this.transform.position.y += Time.deltaTime * this.speed
        }

        this.timeSinceLastFire += Time.deltaTime
        if(this.timeSinceLastFire >= this.timeBetweenFire) {
            this.timeSinceLastFire = 0
            instantiate(new LaserGameObject(), this.transform.position.clone())
        }
    }
}