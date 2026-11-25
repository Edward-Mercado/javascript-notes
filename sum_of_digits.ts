function sum_of_digits(n:number):number {
    let sum_digits_n = 0
    let list_nums_n = n.toString().split("")
    list_nums_n.forEach((digit) => {
        sum_digits_n += parseInt(digit)
    })
    return sum_digits_n
}

let sums:number[] = []

function sum_of_first_n(x:number) {
    let sum_digits:number = 0
    for(let n = 0; n<=x;n++) {
        sum_digits += sum_of_digits(n);
    }
    sums.push(sum_digits)
}

sum_of_first_n(9)
sum_of_first_n(99)
sum_of_first_n(999)
sum_of_first_n(9999)
sum_of_first_n(99999)

console.log(sums)

// npx tsc sum_of_digits.ts --target es2020 --outDir dist
// node dist/sum_of_digits.js