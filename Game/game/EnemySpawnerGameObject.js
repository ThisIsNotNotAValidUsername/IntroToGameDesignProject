class EnemySpawnerGameObject extends GameObject {
    constructor() {
        super("EnemySpawnerGameObject")
        this.addComponent(new EnemySpawnerComponent())
    }
}