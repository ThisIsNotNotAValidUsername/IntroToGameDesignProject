class EnemyBasicComponent extends Component {
    speed = 100
    direction = new Vector2(0, 0)

    start() {

    }
    update() {
        // Move toward player
        let player = Engine.currentScene.gameObjects.find(go => go instanceof PlayerGameObject)
        if (player) {
            let directionToPlayer = player.transform.position.subtract(this.gameObject.transform.position)
            directionToPlayer = directionToPlayer.add(player.centerOffset).subtract(this.gameObject.centerOffset)
            directionToPlayer = directionToPlayer.normalized()
            this.direction = directionToPlayer
        }


        this.transform.position.x += Time.deltaTime * this.speed * this.direction.x
        this.transform.position.y += Time.deltaTime * this.speed * this.direction.y
    }
}