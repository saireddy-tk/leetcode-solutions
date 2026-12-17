class Solution:
    def twoSum(self, nums, target):
        seen = {}

        for idx, num in enumerate(nums):
            result = target - num
            if result in seen:
                return [idx, seen[result]]
            seen[num] = idx

        return []
            


sol = Solution()
res = sol.twoSum([2,7,11,15], 9)
print(res)