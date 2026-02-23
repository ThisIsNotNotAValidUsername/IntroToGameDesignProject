class EnemySpawnerComponent extends Component {
    maxEnemies = 5
    currentEnemies = 0
    roundEnemies = 20

    spawnInterval = 1
    spawnTimer = 0

    start() {

    }
    update() {
        this.spawnTimer += Time.deltaTime
        this.currentEnemies = Engine.currentScene.gameObjects.filter(go => go instanceof EnemyBasicGameObject).length
        if (this.spawnTimer >= this.spawnInterval && this.currentEnemies < this.maxEnemies && this.roundEnemies > 0) {
            this.spawnTimer = 0

            let player = Engine.currentScene.gameObjects.find(go => go instanceof PlayerGameObject)
            let playerPosition = player.transform.position

            // Random position at least 100 pixels away from the player
            let x = Math.random() * 300 + 100
            if (Math.random() < 0.5) x = -x
            let y = Math.random() * 300 + 100
            if (Math.random() < 0.5) y = -y

            x = x + playerPosition.x
            y = y + playerPosition.y

            let spawnPosition = new Vector2(x, y)

            // Spawn an enemy
            Engine.currentScene.instantiate(new EnemyBasicGameObject(), spawnPosition)
            this.roundEnemies--
        }
    }
}