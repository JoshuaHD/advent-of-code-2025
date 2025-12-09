import testData from './testData.js'
import realData from "./realData.js";

const solve = (data) => {
    let solution = 0

    const batteryLines = data.split("\n").map(l => l.trim())

    for (let bank of batteryLines) {
        let bankParts = bank.split("");
        let a = bankParts[0]
        let b = bankParts [1]

        for (let i = 2; i < bankParts.length; i++) {
            let c = bankParts[i]
            let max = Math.max(parseInt(`${a}${b}`), Math.max(parseInt(`${a}${c}`), parseInt(`${b}${c}`))).toString();
            a = max[0]
            b = max[1]
        }

        solution += parseInt(`${a}${b}`);
    }
    return solution;
}

console.log(`The solution is ${solve(realData)}`)