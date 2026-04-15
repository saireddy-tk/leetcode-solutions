function Node(val = 0, left = null, right = null) {
  this.val = val;
  this.left = left;
  this.right = right;
}

function traverse(node, targetSum, actualSum) {
  if (!node) return;
  actualSum += node.val;
  if (!node.left && !node.right) return actualSum == targetSum;

  let left = traverse(node.left, targetSum, actualSum);
  let right = traverse(node.right, targetSum, actualSum);

  return left || right;
}

function hasPathSum(root, targetSum) {
  return traverse(root, targetSum, 0);
}

let root = new Node(5);

root.left = new Node(4);
root.right = new Node(8);

root.left.left = new Node(11);
root.right.left = new Node(13);
root.right.right = new Node(4);

root.left.left.left = new Node(7);
root.left.left.right = new Node(2);
root.right.right.right = new Node(1);

console.log(hasPathSum(root, 22));
