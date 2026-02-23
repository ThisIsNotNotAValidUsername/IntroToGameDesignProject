/*
    Editor scene created to make creating
    visuals for gameObjects easier

    Plan: Have an Editor Menu that lets you easily
    making lines and polygon components, and make it
    easily exportable as a string to paste into a
    component
*/

class EditorScene extends Scene {
    constructor() {
        super()
        /*
            Order determines rendering order (lower orders render first, higher orders render on top)
            0 - Background
            1 - World
            2 - UI
        */
        // Generate Background GameObjects


        // Generate World GameObjects


        // Generate UI GameObjects
        // IMPORTANT: UI GameObjects should be instantiated at position (0,0). Their components will handle positioning.
        this.instantiate(new EditorGameObject(), new Vector2(100, 100))
        this.instantiate(new EditorGameObjectHolderGameObject(), new Vector2(100, 100))
    }
}