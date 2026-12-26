const firstRow = 'Slow and steady wins the race';
const secondRow = 'You can say that again';

function countLetter(str, letter) {
    let count = 0;
    for (let i = 0; i < str.length; i++) {
        if (str.charAt(i) === letter) {
            count++;
        }
    }
    return count;
}

function getRow(firstRow, secondRow) {
    let count1 = countLetter(firstRow, 'a');
    let count2 = countLetter(secondRow, 'a');
    if (count1 >= count2) {
        return firstRow;
    } else {
        return secondRow;
    }
}

let result = getRow(firstRow, secondRow);
console.log(result);
document.getElementById('result').textContent = result;
