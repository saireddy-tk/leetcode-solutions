class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

class Solution:
    def preorderTraversal(self, root):
        if not root:
            return None

        result = []
        self.preorder(root, result)

        return result

    def preorder(self, node, result):
        if not node:
            return None

        result.append(node.val)
        self.preorder(node.left, result)
        self.preorder(node.right, result)

sol = Solution()
d = sol.preorderTraversal([3,9,20,None,None,15,7])
print(d)