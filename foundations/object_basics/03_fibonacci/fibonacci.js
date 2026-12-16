const fibonacci = function(number) {
    if (number <= 0 || !Number.isInteger(number)) {
        return "OOPS";
    }

    let previous = 1;
    let current = 1;

    for (let i = 3; i <= number; i++) {
        let next = previous + current;
        previous = current;
        current =next
    }
    return current;
};

// Do not edit below this line
module.exports = fibonacci;
