function largestNumber(nums) {
    nums = nums.map(String);

    nums.sort((a, b) => {
        if (a + b > b + a) {
            return -1;
        } else {
            return 1;
        }
    });

    let result = nums.join("");

    return result[0] === "0" ? "0" : result;
}

console.log(largestNumber([10, 2, 9, 39, 17]));