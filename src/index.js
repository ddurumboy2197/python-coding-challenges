class Node {
    constructor(val, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}

class Solution {
    findTilt(root) {
        let tilt = 0;
        function dfs(node) {
            if (!node) return 0;
            let left = dfs(node.left);
            let right = dfs(node.right);
            tilt += Math.abs(left - right);
            return node.val + left + right;
        }
        dfs(root);
        return tilt;
    }
}

// Test
let root = new Node(1);
root.left = new Node(2);
root.right = new Node(3);
root.left.left = new Node(4);
root.left.right = new Node(5);
root.right.left = new Node(6);
root.right.right = new Node(7);

let solution = new Solution();
console.log(solution.findTilt(root));
```

```javascript
class Solution {
    findTargetSumWays(nums, S) {
        let memo = new Map();
        function dfs(i, sum) {
            if (i === nums.length) return sum === S ? 1 : 0;
            if (memo.has(`${i},${sum}`)) return memo.get(`${i},${sum}`);
            let include = dfs(i + 1, sum + nums[i]);
            let exclude = dfs(i + 1, sum - nums[i]);
            memo.set(`${i},${sum}`, include + exclude);
            return memo.get(`${i},${sum}`);
        }
        return dfs(0, 0);
    }
}

// Test
let nums = [1, 1, 1, 1, 1];
let S = 3;
let solution = new Solution();
console.log(solution.findTargetSumWays(nums, S));
```

```javascript
class Solution {
    findMinArrowShots(points) {
        points.sort((a, b) => a[1] - b[1]);
        let count = 1;
        let end = points[0][1];
        for (let i = 1; i < points.length; i++) {
            if (points[i][0] > end) {
                count++;
                end = points[i][1];
            }
        }
        return count;
    }
}

// Test
let points = [[10,16],[2,8],[1,6],[7,12]];
let solution = new Solution();
console.log(solution.findMinArrowShots(points));
```

```javascript
class Solution {
    findDiagonalOrder(nums) {
        let map = new Map();
        for (let i = 0; i < nums.length; i++) {
            let diagonal = i + nums[i].length;
            if (!map.has(diagonal)) map.set(diagonal, []);
            map.get(diagonal).push(nums[i]);
        }
        let result = [];
        for (let diagonal of map.keys().sort((a, b) => a - b)) {
            for (let i = 0; i < map.get(diagonal).length; i++) {
                result.push(map.get(diagonal)[i]);
            }
        }
        return result;
    }
}

// Test
let nums = [[1,2,3],[4,5,6],[7,8,9]];
let solution = new Solution();
console.log(solution.findDiagonalOrder(nums));
```

```javascript
class Solution {
    findLadders(beginWord, endWord, wordList) {
        let wordSet = new Set(wordList);
        if (!wordSet.has(endWord)) return [];
        let queue = [[beginWord]];
        let visited = new Set();
        while (queue.length) {
            let path = queue.shift();
            let word = path[path.length - 1];
            if (word === endWord) {
                return path;
            }
            for (let i = 0; i < word.length; i++) {
                for (let c of 'abcdefghijklmnopqrstuvwxyz') {
                    let nextWord = word.slice(0, i) + c + word.slice(i + 1);
                    if (wordSet.has(nextWord) && !visited.has(nextWord)) {
                        visited.add(nextWord);
                        queue.push([...path, nextWord]);
                    }
                }
            }
        }
        return [];
    }
}

// Test
let beginWord = "hit";
let endWord = "cog";
let wordList = ["hot","dot","dog","lot","log","cog"];
let solution = new Solution();
console.log(solution.findLadders(beginWord, endWord, wordList));
```

```javascript
class Solution {
    findShortestPathBinaryMatrix(grid) {
        let m = grid.length;
        let n = grid[0].length;
        let queue = [];
        let visited = new Set();
        if (grid[0][0] === 1) return -1;
        queue.push([0, 0, 1]);
        visited.add('0,0');
        let directions = [[-1, 0], [1, 0], [0, -1], [0, 1], [-1, -1], [-1, 1], [1, -1], [1, 1]];
        while (queue.length) {
            let [x, y, step] = queue.shift();
            if (x === m - 1 && y === n - 1) return step;
            for (let [dx, dy] of directions) {
                let nx = x + dx;
                let ny = y + dy;
                if (nx >= 0 && nx < m && ny >= 0 && ny < n && grid[nx][ny] === 0 && !visited.has(`${nx},${ny}`)) {
                    queue.push([nx, ny, step + 1]);
                    visited.add(`${nx},${ny}`);
                }
            }
        }
        return -1;
    }
}

// Test
let grid = [[0,0,0],[0,1,0],[1,1,1]];
let solution = new Solution();
console.log(solution.findShortestPathBinaryMatrix(grid));
