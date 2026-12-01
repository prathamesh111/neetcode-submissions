class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum(numbers: number[], target: number): number[] {
        const seen: Map<number, number> = new Map();

        for (let [index, num] of numbers.entries()) {
            let diff: number = target - num;
            if (seen.has(diff)) {
                return [seen.get(diff) + 1, index + 1]
            }
            seen.set(num, index);

            
        }
        return []

    }
}
