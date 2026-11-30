let alphabet:string[] = [
    "a", "b", "c", "d", "e", "f",
    "g", "h", "i", "j", "k", "l",
    "m", "n", "o", "p", "q", "r",
    "s", "t", "u", "v", "w", "x",
    "y", "z",
]

let max_score:number = 0
let highest_word:string = ''
let offset_count:number = 0

function offsetAlphabet(offset_count:number):string[] {
    let new_alphabet:string[] = alphabet
    for(let i=0;i<offset_count;i++) {
        let first_letter = new_alphabet[0]
        new_alphabet.splice(0, 1)
        new_alphabet.push(first_letter)
    }
    return new_alphabet
}

function getScore(word:string) {
    let word_score:number = 0
    let word_offset_count:number = 0 

    for(let w=0;w<26;w++) {
        let this_offset_score:number = 0
        word.split("").forEach((letter:string, index:number) => {
            if(letter === offsetAlphabet(w)[index]) {
                this_offset_score++
            }
        })

        if(this_offset_score > word_score) {
            word_score = this_offset_score
            word_offset_count = w
        }
    }

    return [word_score, word_offset_count]
}

async function getScores() {
    try {
        const response = await fetch("https://random-word-api.herokuapp.com/all")

        const body = await response!.json()
        
        body.forEach((word:string) => {
            let [word_score, word_offset_count] = getScore(word)
            if(word_score > max_score) {
                highest_word = word
                max_score = word_score
                offset_count = word_offset_count
            }
        })
        console.log("MAX: ", max_score)
        console.log("WORD: ", highest_word)
        console.log("OFFSET COUNT:", offset_count)
    } catch (error) {
        console.error(error)
    }
}

getScores()

// npx tsc alphabet_test.ts --target es2020 --outDir dist
// node dist/alphabet_test.js