class Scene {
    gameObjects = []

    // Create new gameObject in the scene, What and Where?
    instantiate(gameObject, position) {
        this.gameObjects.push(gameObject)
        // Component 0 is the Transform
        gameObject.components[0].position = position
    }

    update() {
        for(const gameObject of this.gameObjects) {
            gameObject.update()
        }
    }

    draw(ctx) {
        for(const gameObject of this.gameObjects) {
            gameObject.draw(ctx)
        }
    }
}