function formattedPhone(phone) {
    return phone.slice(0, 3) + ' (' + phone.slice(3, 6) + ') ' + phone.slice(6, 9) + '-' + phone.slice(9, 11) + '-' + phone.slice(11, 13);
}

let result = formattedPhone('+380664567890');
console.log(result);
document.getElementById('result').textContent = result;
