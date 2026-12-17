class Solution:
    def findJudge(self, n: int, trust: list[list[int]]) -> int:
        trustee = {}
        trusted = {}

        for i in range(1, n+1):
            trustee[i] = 0
            trusted[i] = 0

        for i in trust:
            trustee[i[0]] += 1
            trusted[i[1]] += 1

        for key, val in trusted.items():
            if val == n -1 and trustee[key] == 0:
                return key

        return -1
                

sol = Solution()
d=sol.findJudge(3, [[1,3],[2,3]])
# d=sol.findJudge(3, [[1,3],[2,3],[3,1]])

print(d)