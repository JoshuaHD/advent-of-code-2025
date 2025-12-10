import testData from "./testData.js";
import realData from "./realData.js";

const solve = (data) => {
    let solution = 0;
    let freshIds = {}

    const [ranges, ids] = data.split(("\n\n")).map(p => p.split("\n").map(l => l.trim()));

    for( let r of ranges) {
        const [from, to] = r.split("-").map(d => parseInt(d));

        for(let id of ids){
            id = parseInt(id)
            if(id >= from && id <= to) {
                for (let i = from; i <= to; i++){
                    freshIds[i] = i
                }
            }
        }
    }

    //console.log(freshIds)

    solution = Object.keys(freshIds).length

    return solution
}

console.log(`The solution is: ${solve(testData)}`)