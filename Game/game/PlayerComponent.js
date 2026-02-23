class PlayerComponent extends Component {
    speed = 150

    timeSinceLastFire = 0
    timeBetweenFire = 1

    timeSinceDash = 0
    timeBetweenDash = 3
    dashDuration = 0.1
    dashDistance = 150

    dashSpeed = this.dashDistance / this.dashDuration

    start() {

    }
    update() {
        this.timeSinceDash += Time.deltaTime
        if(Input.keysDown.includes("ShiftLeft") && this.timeSinceDash >= this.timeBetweenDash) {
            this.timeSinceDash = 0
            let tempSpeed = this.speed
            this.speed = this.dashSpeed
            setTimeout(() => {
                this.speed = tempSpeed
            }, this.dashDuration * 1000)

        }

        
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
        if(this.timeSinceLastFire >= this.timeBetweenFire && Input.keysDown.includes("Space")) {
            this.timeSinceLastFire = 0
            let projectile = new ArcaneBallGameObject()
            projectile.getComponent(ArcaneBallComponent).speed = 200

            // Calculate the direction from the player to the mouse position
            const mousePos = Input.mousePosition
            const playerPos = this.transform.position
            const direction = mousePos.subtract(playerPos).normalized()
            projectile.getComponent(ArcaneBallComponent).direction = direction

            instantiate(projectile, this.transform.position.clone())
        }
    }
}