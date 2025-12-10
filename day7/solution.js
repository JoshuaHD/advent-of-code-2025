import testData from './testData.js';
import realData from './realData.js';

const solve = (data) => {

    let solution = 0

    let matrix = data.split("\n").map(l => l.split(""))

    console.log(matrix)

    for (let i = 0; i < matrix.length; i++) {
        let row = matrix[i];
        for (let c = 0; c < row.length; c++) {
            let cell = row[c];

            let left = row[c - 1]
            let right = row[c + 1]
            let top = matrix[i - 1]?.[c]

            if (top === "|" && cell === "^") {
                solution++;
                continue
            }

            if (left === "^" || right === "^" || top === "|" || top === "S") {
                matrix[i][c] = "|"
            }
        }

        console.log(row.join(""))
    }


    return solution
}

console.log(`The solution is: ${solve(realData)}`)