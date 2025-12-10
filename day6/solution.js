import testData from './testData.js';
import realData from './realData.js';

const solve = (data) =>{
    let solution = 0

    let matrix = data.split("\n").map(line => line.trim().split(/ +/))

    for(let col = 0; col < matrix[0].length; col++){
        let res = parseInt(matrix[0][col]);
        let op = matrix[matrix.length - 1][col]

        for(let row= 1; row < matrix.length - 1; row++){
            let val = parseInt(matrix[row][col])
            switch (op) {
                case "+":
                        res += val;
                    break;
                case "*":
                    res *= val;
                    break;
                default:
                    console.log(`Something is wrong here`, op);
            }
        }

        solution += res
    }

    return solution
}

console.log(`The solution is: ${solve(realData)}`)