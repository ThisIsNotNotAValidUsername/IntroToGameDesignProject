class EditorGameObjectHolderGameObject extends GameObject {
    constructor() {
        super("EditorGameObjectHolderGameObject")


        // Temp variable matching EditorGameObject as
        // We have not yet learned how to connect
        // GameObjects Together
        let parentWidth = 200
        let margin = 20

        let height = 50
        
        // Offset variables
        let offsetX = 0
        let offsetY = 0

        this.addComponent(new Polygon(), {
            points: [
                new Vector2(margin + offsetX, margin + offsetY),
                new Vector2(parentWidth - margin + offsetX, margin + offsetY),
                new Vector2(parentWidth - margin + offsetX, height + margin + offsetY),
                new Vector2(margin + offsetX, height + margin + offsetY),
                new Vector2(margin + offsetX, margin + offsetY),
            ],
            fillStyle: "white",
            strokeStyle: "black",
            lineWidth: 5,
        })

        // Not positioned properly, might need to turn this into its own GameObject
        // and transform based on that
        this.addComponent(new TextLabel(), {
            text: "Holder",
            font: "20px Arial",
        })
    }
}