import testData from "./testData.js";
import realData from "./realData.js";

function solve(data, IS_STEP_2 = false) {
    let solution = 0
    for (let dataset of data) {
        const [from, to] = dataset[0].split("-").map(d => parseInt(d));

        for (let i = from; i <= to; i++){
            let iStr = i.toString();

            let iLen = iStr.length;
            let isEvenLength = iLen % 2;

            if(isEvenLength)
                continue;

            const left = iStr.substring(0, iLen / 2)
            const right = iStr.substring(iLen / 2, iLen)

            if(left === right)
                solution += i;
        }
    }

    return solution
}

console.log(solve(realData, false))