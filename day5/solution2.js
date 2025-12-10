import testData from "./testData.js";
import realData from "./realData.js";

const solve = (data) => {
    let solution = 0;
    let freshIds = {}
    let freshRanges = {}

    const [ranges, ids] = data.split(("\n\n"))
        .map(
            p => p.split("\n")
                .map(l => {
                    const r = l.split("-").map(d => parseInt(d));
                    return r[1] ? r : r[0]
                })
        );

    const sortedRanges = ranges.toSorted((a, b) => a[0] - b[0])

    console.log({sortedRanges})

    const mergedRanges = sortedRanges.reduce((mergedRanges, currentRange) => {
        const [curFrom, curTo] = currentRange;

        // if there is no first item just accept the current range
        if (mergedRanges.length === 0)
            return [currentRange]

        const lastRange = mergedRanges[mergedRanges.length - 1]

        let lastFrom = lastRange[0];
        let lastTo = lastRange[1];

        if (curFrom > lastTo) { // if currentRange From is larger than the last range end push new range
            mergedRanges.push(currentRange)
        } else if (curFrom <= lastTo && curTo >= lastTo) {
            lastRange[1] = curTo
        } else if (curFrom >= lastFrom && curTo <= lastTo) {
            console.log("included", lastRange, currentRange)
        } else {
            console.log("something not caught", lastRange, currentRange)
        }

        return mergedRanges
    }, [])

    for (let r of mergedRanges) {
        const [from, to] = r;

        for (let id of ids) {
            id = parseInt(id)
            if (id >= from && id <= to) {
                freshIds[id] = id;
                freshRanges[`${from}-${to}`] = to - from + 1
            }
        }
    }

    // console.log({freshRanges}, Object.keys(freshIds).length)

    solution = 0
    Object.values(freshRanges).forEach(r => {
        solution += r
    })

    return solution
}

// 364673221158571 is wrong and to low // did not add + 1
// 364673221158649 is wrong and to low
console.log(`The solution is: ${solve(realData)}`)

console.log(`The solution is: ${solve(testData)}`)