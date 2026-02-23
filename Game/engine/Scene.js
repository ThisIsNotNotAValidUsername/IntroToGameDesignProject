class Scene {
    gameObjects = []

    // Create new gameObject in the scene, What and Where?
    instantiate(gameObject, position) {
        this.gameObjects.push(gameObject)
        // Component 0 is the Transform
        gameObject.components[0].position = position
        return gameObject
    }

    update() {
        for(const gameObject of this.gameObjects) {
            gameObject.update()
        }

        //Call destroy on game objects marked for destroy
        this.gameObjects.filter(go => go.markedForDestroy).forEach(go => go.broadCastMessage("onDestroy"))
        //Destroy game objects
        this.gameObjects = this.gameObjects.filter(go => !go.markedForDestroy)
    }

    draw(ctx) {
        for(const gameObject of this.gameObjects) {
            gameObject.draw(ctx)
        }
    }
}

function instantiate(gameObject, position) {
    Engine.currentScene.instantiate(gameObject, position)
}