# Everything Is Connected: Network Science for Social Work Research

SSWR 2027 Research Methods Workshop | San Francisco, California | January 20 to 24, 2027
Gia Elise Barboza-Salerno, JD, MA, MS, PhD | The Ohio State University | ISSUES Lab

This folder holds everything a participant needs to follow the workshop and to repeat the analyses afterward.

## Important: all data are simulated

No file in `data/` describes a real person, school, or place. Each dataset was built by `data-raw/simulate_data.R` to have the same *structure* as a published study, so the methods can be taught without any confidentiality risk. Numbers you compute will be close to, but not the same as, the published results. Each notebook lists the published results next to the simulated ones.

## Quick start

1. Install R (4.3 or newer) and RStudio or Positron. To render the notebooks yourself, also install Quarto (<https://quarto.org>).
2. Open this folder as a project, or set it as your working directory.
3. Run `source("install_packages.R")` once.
4. Open `01_social_networks.qmd` and run the chunks from top to bottom, or click Render.

No R on your laptop? Open the three `.html` files in any browser. They contain all of the code, output, and figures.

## What is in this folder

| File | What it is |
|---|---|
| `01_social_networks.qmd` / `.html` | Social network analysis of a six-house recovery housing agency |
| `02_spatial_networks.qmd` / `.html` | Gun violence exposure and segregation along walkable streets |
| `03_psychological_networks.qmd` / `.html` | Networks of co-occurring health conditions, and of parental risk factors |
| `install_packages.R` | Installs every package the notebooks use |
| `data/` | Simulated datasets (CSV) |
| `data/precomputed/` | Saved bootstrap results for Notebook 03, so slow steps load instantly |
| `data-raw/simulate_data.R` | The code that created the simulated data |
| `data-raw/precompute_bootstraps.R` | The code that created the saved bootstrap results (about 15 to 25 minutes) |
| `slides/` | Code and figures used to build the workshop slides |
| `callouts.css` | Styling for the pre-rendered HTML files |

## How each notebook is organized

Every notebook has the same parts:

- **Learning objectives** and the **research question**
- **Published research spotlight**: the study the notebook is built on and what it found
- **Data dictionary**: every variable explained
- **Workshop pathway**: the steps demonstrated live
- **Extended pathway**: further methods for self-study
- **Common mistakes**, **Try it yourself** exercises with solutions, and a **Writing it up** example for Methods and Results

Colored boxes mark five kinds of notes: *Theory*, *Under the hood*, *Social work application*, *Interpret with caution*, and *Published research spotlight*.

## The published studies behind each notebook

**Notebook 01**
Warren, K., Harrington, T., Barboza-Salerno, G., Broman, M., Cranmer, S., Wernekinck, U., & Helms, E. (2026). Social network structure in a recovery housing agency: Influence of multiple houses. *Journal of Social Work Practice in the Addictions, 26*(4), 430 to 443. <https://doi.org/10.1080/1533256X.2026.2715116>

**Notebook 02**
Barboza-Salerno, G. E., & Meshelemiah, J. C. A. (2023). Gun violence on walkable routes to and from school: Recommendations for policy and practice. *Journal of Urban Health, 100*, 1102 to 1117. <https://doi.org/10.1007/s11524-023-00802-2>
Barboza-Salerno, G., Duhaney, S., & Yang, H. (2024). Spatial accessibility to gun violence exposure on walkable routes to and from school. *SSM Population Health, 28*, 101730. <https://doi.org/10.1016/j.ssmph.2024.101730>
Barboza-Salerno, G. E., Thurston, H., & Freisthler, B. (2025). The spatial scale and spread of child victimization. *Journal of Interpersonal Violence, 40*(1-2), 121 to 152. <https://doi.org/10.1177/08862605241245388>

**Notebook 03**
Barboza-Salerno, G. E., Kosloski, A., Weir, H., Thompson, D., & Bukreyev, A. (2023). A network analysis of the relationship between mental and physical health in unsheltered homeless persons in Los Angeles County. *Journal of Interpersonal Violence, 38*(7-8), 5902 to 5936. <https://doi.org/10.1177/08862605221127222>
Zhang, Y., Johnson-Motoyama, M., Yoon, S., & Barboza-Salerno, G. (2026). Rethinking parental risk factors of harsh parenting: The perspective of psychometric networks. *Child & Family Social Work*. <https://doi.org/10.1111/cfs.70160>

## The simulated datasets

| File | Rows | Modeled on |
|---|---|---|
| `recovery_nodes.csv`, `recovery_edges.csv` | 92 resident-waves, 312 ties | Six houses, three waves, about one third turnover between waves |
| `street_nodes.csv`, `street_edges.csv` | 221 intersections, 380 segments | A grid neighborhood with a rail corridor crossed by three streets |
| `schools.csv` | 12 | Schools on both sides of the corridor |
| `gunshots.csv` | 610 | Englewood counts by time of day: 76 morning commute, 320 afternoon commute |
| `blocks.csv` | 180 | Block populations by group, different on each side of the corridor |
| `homeless_health.csv` | 4,446 | Twelve yes/no items; 1,220 women and 3,226 men; item frequencies close to the published table |
| `parenting_risk.csv` | 3,003 | Eight risk factors for each of two parents |

To create the data again from scratch: `Rscript data-raw/simulate_data.R`

## Glossary

| Term | Meaning |
|---|---|
| Node (vertex) | One entity in a network: a person, an intersection, a health condition |
| Edge (tie, link) | A connection between two nodes |
| Directed edge | An edge with a direction: A names B |
| Weight | A number on an edge: strength, length, or cost |
| Degree | Number of edges a node has. In-degree counts edges coming in; out-degree counts edges going out |
| Strength | Sum of the weights of a node's edges |
| Betweenness | How often a node lies on the shortest path between two other nodes |
| Closeness | How short the paths are from a node to all the others |
| Density | Share of all possible edges that exist |
| Reciprocity | Share of directed edges that are returned |
| Transitivity (clustering) | Share of connected triples that close into triangles |
| Component | A set of nodes that can all reach each other |
| Isolate | A node with no edges |
| Community | A group of nodes with more edges inside the group than chance would give |
| Modularity | A score for how well a set of communities divides a network (above about 0.3 suggests real structure) |
| Small world | High clustering together with short paths |
| Shortest path | The route between two nodes with the lowest total weight |
| Network K-function | Compares the number of events within a walking distance of each other with random placement on the same streets |
| Network kernel density | A smoothed count of events along streets |
| Location quotient | A group's share in a neighborhood divided by its share in the region |
| Entropy | How evenly a neighborhood's residents are spread across groups |
| Divergence | How different a neighborhood's mix is from the region's mix |
| Knox test | Tests whether events that are close in space are also close in time |
| Conditional association | The relationship between two variables after accounting for all the others in the model |
| Ising model | A network model for yes/no variables |
| Mixed graphical model | A network model for a mix of variable types |
| LASSO | A penalty that shrinks weak coefficients to zero, leaving a sparser network |
| EBIC | The criterion used to choose how strong the LASSO penalty should be |
| Bridge node | A node with strong edges to communities other than its own |
| CS-coefficient | The share of the sample that can be dropped while the centrality ranking stays about the same (aim for above 0.5; below 0.25 is not interpretable) |
| Network Comparison Test | A permutation test of whether two groups have the same network |
| Directed acyclic graph | A network of one-way arrows with no loops, used to propose possible directions of influence |

## Recommended reading

- Borsboom, D., & Cramer, A. O. J. (2013). Network analysis: An integrative approach to the structure of psychopathology. *Annual Review of Clinical Psychology, 9*, 91 to 121.
- Epskamp, S., Borsboom, D., & Fried, E. I. (2018). Estimating psychological networks and their accuracy: A tutorial paper. *Behavior Research Methods, 50*(1), 195 to 212.
- Granovetter, M. S. (1973). The strength of weak ties. *American Journal of Sociology, 78*(6), 1360 to 1380.
- Okabe, A., & Sugihara, K. (2012). *Spatial analysis along networks*. Wiley.
- Wasserman, S., & Faust, K. (1994). *Social network analysis: Methods and applications*. Cambridge University Press.
- Watts, D. J. (1999). *Small worlds*. Princeton University Press.

## Technical notes

- The notebooks were run from start to finish in R 4.3.3 with igraph 1.6.0, tidygraph 1.3.0, ggraph 2.1.0, sf 1.0-15, sfnetworks 0.6.6, spNetwork 0.4.4.7, qgraph 1.9.8, bootnet 1.9.1, IsingFit 0.4, networktools 1.6.0, NetworkComparisonTest 2.2.4, mgm 1.2-15, bnlearn 4.9.4. Newer package versions may print slightly different numbers.
- The `.html` files in this folder were produced with rmarkdown. Rendering the `.qmd` files with Quarto gives the same content with Quarto's own styling.
- `renv` is not set up in this folder. To lock package versions, run `renv::init()` after installing the packages.

Contact: Gia Elise Barboza-Salerno, barboza-salerno.1@osu.edu
