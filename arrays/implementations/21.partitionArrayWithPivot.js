
function pivotArray(nums, pivot) {
    let lessThanPivot = [];
    let greaterThanPivot = [];
    let equalToPivot = [];
    for (let i = 0; i < nums.length; i++) {
        if (nums[i] < pivot) {
            lessThanPivot.push(nums[i])
        }
        else if (nums[i] == pivot) {
            equalToPivot.push(nums[i])
        }
        else {
            greaterThanPivot.push(nums[i])
        }
    }
    return lessThanPivot.concat(equalToPivot, greaterThanPivot)
};
let arr= [9,12,5,10,14,3,10]
let pivot=10

console.log(pivotArray(arr,pivot))