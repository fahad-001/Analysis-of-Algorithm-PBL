const assert = require('assert');
// Load the algorithm straight from index.html
const html = require('fs').readFileSync(__dirname + '/index.html', 'utf8');
const code = html.split('<script id="algo">')[1].split('</script>')[0];
const {kruskal, parseEdges} = new Function('module', code + 'return module.exports;')({});
const run = t => kruskal(parseEdges(t));
const a = run('Admin Library 4\nAdmin Lab 2\nLibrary Lab 1\nLibrary Cafe 5\nLab Cafe 8\nLab Hostel 10\nCafe Hostel 2');
assert.deepStrictEqual([a.total, a.mst.length, a.connected], [10, 4, true]);
const b = run('A B 3\nB C 3\nC D 3\nD A 3\nA C 3');
assert.deepStrictEqual([b.total, b.mst.length, b.connected], [9, 3, true]);
const c = run('Admin Library 4\nLibrary Lab 6\nHostel Gym 3');
assert.deepStrictEqual([c.total, c.mst.length, c.connected], [13, 3, false]);
assert.throws(() => parseEdges('A B -1'));
console.log('All tests passed');
