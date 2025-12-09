import testData from './testData.js'
import realData from "./realData.js";

const solve = (data) => {
    let solution = 0

    const batteryLines = data.split("\n").map(l => l.trim())

    const findLargestNumber = (digtstring) => {



    }
    for (let bank of batteryLines) {
        let bankParts = bank.split("").map(d => parseInt(d));

        let res = []

        // find largest number that is before len - 11
        // then find next largest number before len - 10, ....

        let endOffset = 11;
        let startOffset = 0;

        for (let i = 0; i < 12; i++) {
            let largest = bankParts.slice(startOffset, bankParts.length - endOffset).reduce((prev, cur, currentIndex) => {
                let prevMax = prev[0];

                if (prevMax >= cur)
                    return prev

                return [cur, currentIndex]

            }, [null, null])

            endOffset--;
            startOffset = startOffset + largest[1] + 1
            res.push(largest[0])
            console.log({largest});
        }

        console.log(res.join(""))
        solution += parseInt(res.join(""))
    }

    return solution;
}

console.log(`The solution is ${solve(realData)}`)