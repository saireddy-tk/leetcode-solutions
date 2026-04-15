function Node(val = 0, left = null, right = null) {
  this.val = val;
  this.left = left;
  this.right = right;
}

function traverse(node, level) {
  if (!node) return level;
  let left = traverse(node.left, level + 1);
  let right = traverse(node.right, level + 1);

  return Math.min(left, right);
}

function minDepth(root) {
  if (!root) return 0;
  return traverse(root, 1);
}

let root = new Node(3);
root.left = new Node(9);
root.right = new Node(20);
root.right.left = new Node(15);
root.right.right = new Node(7);

console.log(minDepth(root));
