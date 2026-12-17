import heapq
class Solution:
    def findKthLargest(self, nums: list[int], k: int) -> int:
        minHeap = []

        for num in nums:
            heapq.heappush(minHeap, num)

            if len(minHeap)>k:
                heapq.heappop(minHeap)

        return minHeap[0]

sol = Solution()
d = sol.findKthLargest([3,2,1,5,6,4], 2)
print(d)