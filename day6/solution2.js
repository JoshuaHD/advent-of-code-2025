import testData from './testData.js';
import realData from './realData.js';

const solve = (data) => {
    let solution = 0

    let matrix = data.split("\n").map(line => line.split(""));

    // helper function to turn array columns into a string
    function joinColumns(matrix) {
        const columns = matrix[0].length;
        return Array.from({length: columns}, (_, col) =>
            matrix.map(row => row[col]).join("")
        );
    }

    const cols = joinColumns(matrix)

    let op = ""
    let res = 0
    for (let i = 0; i < cols.length; i++) {
        let val = cols[i];
        // check if end is + OR *
        if (!val.trim()){
            op = ""
            solution += res

            console.log('new intermediate result', res)
            res = 0
        } else if (val.endsWith("+") || val.endsWith("*")) {
            op = val[val.length - 1];
            val = val.substring(0, val.length - 1)
            res = parseInt(val)
        } else {
            val = parseInt(val)

            switch (op) {
                case "+":
                    res += val
                    break;
                case "*":
                    res *= val
                    break
                default:
                    console.log('something wrong')
            }
        }
    }

    // add last result to solution
    solution += res
    return solution
}

console.log(`The solution is: ${solve(realData)}`)