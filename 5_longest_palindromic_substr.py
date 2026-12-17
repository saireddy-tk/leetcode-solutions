class Solution:
    def longestPalindrome(self, s: str) -> str:
      strLen = len(s)

      if len(s) <= 1:
        return s

      curLen = 0
      str = ""

      def recursive(left, right):
        while left>=0 and right<strLen and s[left] == s[right]:
          presentLen = right-left+1
          nonlocal curLen
          nonlocal str
          if presentLen > curLen:
            curLen= presentLen
            str = s[left:right+1]

          left -= 1
          right += 1


      for ele in range(len(s)):
        recursive(ele, ele)
        recursive(ele, ele+1)

      return str



res = Solution()
d = res.longestPalindrome("babad")
print(d)

