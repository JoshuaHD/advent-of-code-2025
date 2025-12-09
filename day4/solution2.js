import realData from "./realData.js";
import testData from "./testData.js";

const solve = (data) => {
    let solution = 0

    let shelf = data.split("\n").map(l => [".", ...l.split(""), "."])

    const getAdjacent = (y, x) => {
        let adj = [
            // upper adjacent
            shelf[y - 1]?.[x - 1] ?? ".",
            shelf[y - 1]?.[x] ?? ".",
            shelf[y - 1]?.[x + 1] ?? ".",

            // same row
            shelf[y]?.[x - 1] ?? ".",
            ".",
            shelf[y]?.[x + 1] ?? ".",

            // lower adjacent
            shelf[y + 1]?.[x - 1] ?? ".",
            shelf[y + 1]?.[x] ?? ".",
            shelf[y + 1]?.[x + 1] ?? "."
        ]

        return adj
    }
    console.log(shelf)

    for (let i = 0; i < 100; i++) {
        const freeUp = []
        let shelfWidth = shelf[0].length
        let shelfHeight = shelf.length;
        for (let y = 0; y < shelfHeight; y++) {
            for (let x = 0; x < shelfWidth; x++) {
                if (shelf[y][x] !== "@")
                    continue

                let adj = getAdjacent(y, x)

                let occupied = adj.reduce((prev, cur) => {
                    if (cur === "@")
                        return prev + 1

                    return prev
                }, 0)

                console.log(getAdjacent(y, x))
                console.log({occupied})

                if (occupied < 4) {
                    freeUp.push([y,x])
                    solution++
                }
            }
        }

        freeUp.forEach(s => {
            shelf[s[0]][s[1]] = "x"
        })

        if(freeUp.length === 0){
            console.log(`Nothing to free up at stage ${i}`)
            break;
        }
    }
    return solution
}

console.log(`The solution is ${solve(realData)}`)