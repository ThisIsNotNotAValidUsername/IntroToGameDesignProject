class LaserComponent extends Component {
    start() {
        console.log("Laser Component Started")
        this.lifespan = 3
        this.age = 0
    }
    update() {
        console.log("Laser Component Updated")
        this.transform.position.y -= Time.deltaTime * 120

        this.age += Time.deltaTime
        if(this.age > this.lifespan || this.transform.position.y < -100) {
            this.gameObject.destroy()
            //Globals.points++
            GameObject.find("PointsGameObject").getComponent(PointsComponent).points++
        }
    }
    onDestroy() {
        console.log("Laser Component Destroyed")

    }
}