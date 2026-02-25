let a = [
    [1, 0, 0, 1, 1, 0, 0, 1],
    [0, 1, 0, 1, 0, 1, 0, 1]
],
b = [
    [0, 0, 0, 0, 0, 0, 0, 0],
    [1, 1, 1, 1, 1, 1, 1, 1]
];

// Example 1;
console.log('Test 1: ', and(a[0][0], b[0][0]));
console.log('Test 2: ', or(a[0][0], b[0][0]));

function and(a = 0, b = 0) {
    return a && b;
}

function or(a = 0, b = 0) {
    return a || b;
}

// Example 2;
result = [];
resultOr = [];

for(i = 0; i < a.length; i++) {
    result[i] = [];
    resultOr[i] = [];
    for(j = 0; j < a[i].length; j++) {
        result[i][j] = a[i][j] && b[i][j];
        resultOr[i][j] = a[i][j] || b[i][j];
    }
}

console.log('resultAnd: ', result);
console.log('resultOr: ', resultOr);