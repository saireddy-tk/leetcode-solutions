function Node(val, left, right) {
  this.val = val === undefined ? 0 : val;
  this.left = left === undefined ? null : left;
  this.right = right === undefined ? null : right;
}

function traverse(p, q) {
  if (!p && !q) return true; //checking null
  if (!p || !q) return false; //checking null
  if (p.val !== q.val) return false;

  let left = traverse(p.left, q.right);
  if (!left) return false; //checking true/false
  let right = traverse(p.right, q.left);
  if (!right) return false; //checking true/false

  return true;
}

var isSymmetric = function (root) {
  return traverse(root.left, root.right);
};

let root = new Node(1);

root.left = new Node(2);
root.right = new Node(2);

root.left.left = new Node(3);
root.left.right = new Node(4);
root.right.left = new Node(4);
root.right.right = new Node(3);
