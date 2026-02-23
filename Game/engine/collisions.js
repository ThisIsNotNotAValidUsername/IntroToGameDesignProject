class Collisions {
    static isOverlapPointVertices(point, vertices) {
        return point >= Math.min(...vertices) && point <= Math.max(...vertices)
    }

    static isOverlapPointVerticesDirerction(point, vertices, direction) {
        const pointProjection = point.dot(direction)
        const vertexProjections = []
        for (const vertex of vertices) {
            vertexProjections.push(vertex.dot(direction))
        }
        return Collisions.isOverlapPointVertices(pointProjection, vertexProjections)
    }

    static isOverlap(point, vertices) {
        for (let i = 0; i < vertices.length; i++) {
            const one = vertices[i]
            const two = vertices[(i+1) % vertices.length]
            const edge = one.subtract(two)
            const edgeNormalized = edge.normalized()
            const direction = edgeNormalized.orthogonal()

            const result = Collisions.isOverlapPointVerticesDirerction(point, vertices, direction)
            if (!result) return false
        }
        return true
    }

    static isCollision(point, gameObject) {
        const polygon = gameObject.getComponent(Polygon)
        const transformedPoints = []
        for(const point of polygon.points) {
            transformedPoints.push(point.add(gameObject.transform.position))
        }
        return Collisions.isOverlap(point, transformedPoints)
    }
}

console.log(Collisions.isOverlapPointVertices(0, [1, 2, 3, 5, 4, 6, 7]))
console.log(Collisions.isOverlapPointVerticesDirerction(
    new Vector2(0, 5), 
    [new Vector2(0, 0), new Vector2(10, 0), new Vector2(5, 5)], 
    new Vector2(0, 1)
))