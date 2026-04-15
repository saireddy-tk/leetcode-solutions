function Node(val = 0, left = null, right = null) {
  this.val = val;
  this.left = left;
  this.right = right;
}

function isSameTree(p, q) {
  if (!p && !q) return true; //checking null
  if (!p || !q) return false; //checking null
  if (p.val !== q.val) return false;

  let left = recursion(p.left, q.left);
  if (!left) return false; //checking true/false

  let right = recursion(p.right, q.right);
  if (!right) return false; //checking true/false

  return true;
}
