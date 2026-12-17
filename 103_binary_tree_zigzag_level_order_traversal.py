class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


class Solution:
    def zigzagLevelOrder(self, root):
        result = []
        
        self.dfs(root, result, 0)
        return result

    def dfs(self, node, result, level):
        if not node:
            return result

        if len(result) == level:
            result.append([])

        result[level].append(node.val)

        self.dfs(node.right, result, level + 1)
        self.dfs(node.left, result, level + 1)
