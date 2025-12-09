import testData from "./testData.js";
import realData from "./realData.js";

function solve(data, IS_STEP_2 = false) {
    let solution = 0
    for (let dataset of data) {
        const [from, to] = dataset[0].split("-").map(d => parseInt(d));

        for (let i = from; i <= to; i++){
            let iStr = i.toString();

            let iLen = iStr.length;
            if(iLen < 2)
                continue;

            let isOddLength = iLen % 2;

            const testIsSameDigits = () => {

                let allEven = true;
                // test if all digits are the same
                for (let j = 1; j < iLen; j++){
                    if(iStr[0] !== iStr[j]) {
                        allEven = false;
                        break;
                    }
                }

                if(allEven) {
                    solution += i;
                    console.log(`even ${i}`)
                    return true
                }
            }

            if(testIsSameDigits() ) {
                continue;
            }

            let res = false

            for (let k = 2; k < iLen; k++){
                if (res) break;
                if(iLen % k) {
                    continue;
                }

                let chunkSize = iLen / k

                for (let n = 1; n < k; n++){
                    if(res) break
                    const first = iStr.substring(0, chunkSize);
                    const next = iStr.substring(chunkSize * n, chunkSize * n + chunkSize)

                    if(first !== next) {
                        break;
                    } else if(n === k-1){
                        solution += i
                        res = true
                        console.log(`same ${i} = ${first} * ${k}`)
                        break;
                    }
                }
            }

        }
    }

    return solution
}

// wrong 34512560324
// wrong 34421651234 to high
console.log("Solution: " + solve(realData, false))