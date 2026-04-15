function Node(val = 0, left = null, right = null) {
  this.val = val;
  this.left = left;
  this.right = right;
}

function traverse(node, level, res) {
  if (!node) return [];
  if (res.length <= level) res.push([]);
  if (level % 2 == 0) res[level].push(node.val);
  else res[level].unshift(node.val);

  traverse(node.left, level + 1, res);
  traverse(node.right, level + 1, res);

  return res;
}

function zigzagLevelOrder(root) {
  return traverse(root, 0, []);
}

let root = new Node(1);
root.left = new Node(2);
root.right = new Node(3);
root.left.left = new Node(4);
root.left.right = new Node(5);
root.right.left = new Node(6);
root.right.right = new Node(7);

console.log(zigzagLevelOrder(root));
