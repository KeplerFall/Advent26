import input from "./input.js"

const splittedInput = input.trim().split('\n')

const mainSet = new Map();

for(let i = 0; i < splittedInput.length; i++){
    let current = splittedInput[i]
    mainSet.has(current) ? mainSet.set(current, mainSet.get(current) + 1) : mainSet.set(current, 1)
}
const top3 = new Map(
    [...mainSet.entries()]
        .sort((a, b) => a[1] - b[1])
        .slice(0, 3)
)

let result = 1;

for (const id of top3.keys()) {
    result *= Number(id)
}

console.log(result)