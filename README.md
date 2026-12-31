# Campus Network Design using Kruskal's Algorithm

A small web app that finds the cheapest way to connect every building on a campus with network cable. You list the possible links and their costs, and it uses Kruskal's algorithm with Union-Find to pick the links to install.

Built for the Analysis of Algorithms project-based learning (PBL) assignment.

![The app showing the main campus example: chosen links in green, skipped links in dashed red, total cost 10](screenshot-main.png)

## Features 

- Shows the chosen links, the total cost and whether every building is connected
- Runs all at once or one decision at a time
- Draws the network and logs why each link was added or skipped
- Reports buildings that cannot be reached
- Rejects invalid input and names the line at fault
- Runs entirely in the browser, with nothing to install

## Getting started

```bash
git clone https://github.com/fahad-001/Analysis-of-Algorithm-PBL.git
cd Analysis-of-Algorithm-PBL
```

Then open `index.html` in any modern web browser.

## Using the app

1. Enter one possible link per line as `Building Building Cost`, or choose one of the three examples.
2. Select **Find cheapest network** for the full result, or **Show next step** to follow the algorithm link by link.

```text
Admin Library 4
Admin Lab 2
Library Lab 1
```

| Rule | Detail |
| --- | --- |
| Building names | No spaces, so write `MainHall` rather than `Main Hall`. Names are case-sensitive. |
| Costs | Zero or more. Decimals are allowed. |
| Separators | Spaces or commas |
| Direction | Links work both ways, so list each one once |

In the diagram, thick green lines are chosen links, dashed red lines are skipped links and pale grey lines have not been checked yet.

## How it works

Buildings are the vertices of a graph, possible links are its edges and costs are the edge weights. The cheapest network that connects everything is a **minimum spanning tree**.

1. Sort the links from cheapest to most expensive.
2. For each link, use Union-Find to check whether its two buildings are already connected.
3. If they are not, add the link. If they are, skip it, because it would form a cycle.

A connected campus with V buildings always ends up with V − 1 links. If some buildings cannot be reached, the result is the cheapest network for each separate part.

### Worked example

This is the **Main campus** example shown in the screenshot above.

| Step | Link | Cost | Decision | Total |
| ---: | --- | ---: | --- | ---: |
| 1 | Library – Lab | 1 | Add | 1 |
| 2 | Admin – Lab | 2 | Add | 3 |
| 3 | Cafe – Hostel | 2 | Add | 5 |
| 4 | Admin – Library | 4 | Skip (cycle) | 5 |
| 5 | Library – Cafe | 5 | Add | 10 |
| 6 | Lab – Cafe | 8 | Skip (cycle) | 10 |
| 7 | Lab – Hostel | 10 | Skip (cycle) | 10 |

### Complexity

V is the number of buildings and E is the number of links.

| Part | Time |
| --- | --- |
| Set up Union-Find | O(E) |
| Sort the links | O(E log E) |
| Find and union for every link | O(E α(V)) |
| **Total** | **O(E log E)** |

Sorting dominates, because α, the inverse Ackermann function, is practically constant. The algorithm uses O(V + E) space. Drawing the diagram adds O(E²) display time, which is negligible for campus-sized inputs.

## Tests

The test script, `test.js`, is inside `kruskal-project.zip`. With [Node.js](https://nodejs.org/) installed, extract the archive and run:

```bash
unzip kruskal-project.zip -d kruskal-project
cd kruskal-project
node test.js
```

It prints `All tests passed`. The script tests the copy of `index.html` in the extracted folder and covers these cases, plus the rejection of a negative cost:

| Example | Input | Result |
| --- | --- | --- |
| Main campus | 5 buildings, 7 links | 4 links, cost 10 |
| Equal costs | 4 buildings, 5 links | 3 links, cost 9 |
| Isolated block | 5 buildings, 3 links | 3 links, cost 13, not fully connected |

<details>
<summary>Screenshots of the other two examples</summary>

**Equal costs**

![Equal costs example with a total cost of 9](screenshot-equal.png)

**Isolated block**

![Isolated block example, where Hostel and Gym cannot be reached from the other buildings](screenshot-isolated.png)

</details>

## Project files

| File | Contents |
| --- | --- |
| [`index.html`](index.html) | The whole app: interface, input checks and algorithm |
| [`kruskal-project.zip`](kruskal-project.zip) | Download bundle with the app, screenshots and `test.js` |
| [Project report](PBL%20Report%20Campus%20Network%20Design%20using%20Kruskal's%20Algorithm.docx) | Problem definition, analysis and results (Word) |
| [Presentation](Campus%20Network%20Design%20using%20Kruskal.pptx) | Project slides (PowerPoint) |

## Limitations

The app minimises cost only. A spanning tree has no backup links, so one failed cable splits the network.

## Team

- Ali Javed
- Fahad Hassan
- Sarmad Hayat
- Muhammad Tayyab

## References

- T. H. Cormen, C. E. Leiserson, R. L. Rivest and C. Stein, *Introduction to Algorithms*, 4th ed., MIT Press, 2022.
- J. B. Kruskal, "On the shortest spanning subtree of a graph and the traveling salesman problem," *Proceedings of the American Mathematical Society*, vol. 7, no. 1, pp. 48–50, 1956.
