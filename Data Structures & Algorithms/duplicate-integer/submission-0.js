class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        let numbers = new Set()
       
        nums.map((num)=>{
            numbers.add(num)
        })
        return numbers.size !== nums.length
    }
}
