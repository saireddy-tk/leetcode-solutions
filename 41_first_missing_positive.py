class Solution:
    def firstMissingPositive(self, nums: list[int]) -> int:
        numSet = set(nums)

        result = 1

        while result in numSet:
            result += 1

        return result