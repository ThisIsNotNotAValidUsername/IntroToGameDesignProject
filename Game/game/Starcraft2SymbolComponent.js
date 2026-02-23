class Starcraft2SymbolComponent extends Component {
    start() {

    }

    update() {
        this.transform.position.x += Time.deltaTime * 60
        this.transform.position.y += Time.deltaTime * 60
    }

    draw(ctx) {

    }
}