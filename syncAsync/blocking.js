const crypto = require('crypto');
console.log('Hello World');

var a = 10;
var b = 20;

crypto.pbkdf2Sync('password', 'salt', 5000000, 50, 'sha512');
console.log('First Key is Generated');
crypto.pbkdf2('password', 'salt', 5000000, 50, 'sha512', (err, ind) => {
    console.log('second Key is Generated');
});

function multiply() {
    const result = a * b;
    console.log(result);
}

var ans = multiply(a, b);

// console.log(ans);

