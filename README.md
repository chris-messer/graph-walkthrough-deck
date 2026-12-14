# Context, ontologies, and graphs — a walkthrough

A self-contained, interactive HTML slide deck (73 slides) that builds a shared vocabulary for adding context to AI agents, and walks through when and how to use graphs on Databricks.

**Live deck:** https://chris-messer.github.io/graph-walkthrough-deck/

## What it covers

- **A common vocabulary:** three layers of context (data estate, business semantics, domain data), and the difference between a graph, an ontology and a knowledge graph.
- **Two ways to get more context:** interpreting the data you already have better, or uncovering new structure inside it, and why the two are independent decisions.
- **Graphs on Databricks:** the four parts of working with a graph (extraction, storage, retrieval and analysis, visualization), why a graph does not require a graph database, and where partner graph databases fit.
- **How-tos:** adding an enterprise ontology to agents, adding a domain ontology such as SNOMED CT, and powering agents with a deep domain knowledge graph.
- **Appendix:** agent mode, GraphRAG, attribute lenses, storage patterns for taxonomies and hierarchies, and an ontology thesis: graph RAG over a small hand-built ontology versus loading all of it into context, and what a managed ontology adds.

All example data in the deck is synthetic.

## Navigating

- **Right arrow, Space or Page Down:** next slide. **Left arrow or Page Up:** previous slide.
- **Home / End:** first / last slide.
- Use the progress rail at the top right to jump between sections, and click the buttons inside interactive figures to explore them.
- Each slide has its own URL fragment (for example `#agenda`), so you can link to a specific slide.

To run it locally, serve the folder with any static web server (for example `python3 -m http.server`) and open the address it prints.

## Disclaimer

This is a personal walkthrough by Christopher Messer. It is not official Databricks material, and product names, features and availability may change. Refer to the [Databricks documentation](https://docs.databricks.com/) for authoritative information.

## Credits

- [D3](https://d3js.org) v7 (ISC license) renders the interactive figures.
- [DM Sans](https://github.com/googlefonts/dm-fonts) and [DM Mono](https://github.com/googlefonts/dm-mono) are used under the SIL Open Font License 1.1; see `fonts/OFL.txt`.
- [Relate](https://github.com/chris-messer/relate-graph-viewer-poc) is the open-source embedded Cypher proof of concept referenced in the deck.
