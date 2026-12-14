window.DK_EXPLORER = {
  "meta": {
    "source": "synthetic claims network schema notes §4 (tier, derivation, parent_ids; §4.10 virtual parents) and 01–07 metric handbooks",
    "nRoot": 1,
    "nBases": 26,
    "nProjections": 66,
    "nDerived": 24,
    "nRegistry": 117,
    "tierCounts": {
      "0": 1,
      "1": 26,
      "2": 66,
      "3": 24
    },
    "derivationCounts": {
      "0": {
        "root": 1
      },
      "1": {
        "base_collapse": 22,
        "hyperedge_marginal": 2,
        "promoted_relation": 1,
        "role_split": 1
      },
      "2": {
        "strict": 36,
        "filtered": 16,
        "mixed_relation": 4,
        "aggregated": 1,
        "cross_mode": 9
      },
      "3": {
        "temporal": 6,
        "knn_similarity": 4,
        "quotient": 4,
        "diff": 5,
        "induced_subgraph": 1,
        "symmetrization": 1,
        "partition_comparison": 1,
        "blocked_similarity": 1,
        "state_graph": 1
      }
    },
    "familyCounts": {
      "care": {
        "bases": 2,
        "projections": 8,
        "derived": 4,
        "baseMetrics": 53,
        "projMetrics": 52,
        "derivedMetrics": 26
      },
      "org": {
        "bases": 2,
        "projections": 9,
        "derived": 5,
        "baseMetrics": 84,
        "projMetrics": 52,
        "derivedMetrics": 21
      },
      "ref": {
        "bases": 2,
        "projections": 5,
        "derived": 7,
        "baseMetrics": 44,
        "projMetrics": 22,
        "derivedMetrics": 35
      },
      "pp": {
        "bases": 5,
        "projections": 9,
        "derived": 1,
        "baseMetrics": 104,
        "projMetrics": 48,
        "derivedMetrics": 5
      },
      "code": {
        "bases": 3,
        "projections": 6,
        "derived": 4,
        "baseMetrics": 75,
        "projMetrics": 52,
        "derivedMetrics": 24
      },
      "adj": {
        "bases": 5,
        "projections": 15,
        "derived": 2,
        "baseMetrics": 113,
        "projMetrics": 50,
        "derivedMetrics": 14
      },
      "rx": {
        "bases": 7,
        "projections": 14,
        "derived": 1,
        "baseMetrics": 116,
        "projMetrics": 61,
        "derivedMetrics": 3
      }
    },
    "coreBase": "core.whole_graph",
    "note": "`bases` holds the Tier 0 root and the Tier 1 bases; `projections` holds every Tier 2 projection and Tier 3 derived view (see `tier`)."
  },
  "tiers": [
    {
      "tier": 0,
      "name": "root",
      "short": "The whole heterogeneous graph itself (core.whole_graph).",
      "full": "core.whole_graph, the heterogeneous graph itself."
    },
    {
      "tier": 1,
      "name": "base",
      "short": "A relation-typed network read straight off graph_edges: a bipartite or k-partite collapse, a promoted relation, a hyperedge marginal, or a role split.",
      "full": "relation-typed networks read directly off graph_edges, with every relation and layer they carry listed: bipartite and k-partite collapses (base_collapse), a derived relation promoted to its own edge type (promoted_relation), hyperedges and their marginals (hyperedge_marginal), and role-split representations (role_split). Bases are §4.9."
    },
    {
      "tier": 2,
      "name": "projection",
      "short": "A graph whose edges mean “shares a neighbor” in a parent: strict, filtered, cross-mode, mixed-relation, or aggregated.",
      "full": "one-mode or bipartite graphs whose edges mean \"shares a neighbor\" in a parent, built by composing a relation with its inverse (strict), composing two different relations (mixed_relation), linking two different end types through a middle type (cross_mode), restricting the middle or the pairs (filtered), or contracting a Tier 2 view (aggregated). A kNN or significance backbone on a stored weighted projection is pruning; the view stays Tier 2."
    },
    {
      "tier": 3,
      "name": "derived view",
      "short": "Any other operator: time order, kNN or blocked similarity, diffs, quotients, subgraphs, state graphs. Not counted as projections.",
      "full": "everything whose edge is not a shared neighbor: time-ordered sequences (temporal), similarity graphs built only by kNN or blocking (knn_similarity, blocked_similarity), diffs, quotients of a base or Tier 3 view, induced subgraphs, symmetrizations, state graphs, and partition comparisons. They are not counted as projections."
    }
  ],
  "families": [
    {
      "id": "01",
      "key": "care",
      "name": "Care",
      "doc": "01-care-network.md",
      "pair": "Member–Provider care relationships",
      "owns": "Who actually takes care of each member, vs who the plan assigned.",
      "types": [
        "Member",
        "Provider",
        "BillingEntity"
      ],
      "edges": [
        "CARE_FROM",
        "ASSIGNED_PCP",
        "FOR_MEMBER",
        "RENDERED_BY"
      ],
      "nBase": 2,
      "nProj": 8,
      "nDer": 4
    },
    {
      "id": "02",
      "key": "org",
      "name": "Provider organization",
      "doc": "02-provider-organization-network.md",
      "pair": "Provider–TIN–Site structure",
      "owns": "Who practices where, and bills under whom — declared vs observed.",
      "types": [
        "Provider",
        "BillingEntity",
        "ServiceLocation"
      ],
      "edges": [
        "AFFILIATED_WITH",
        "PRACTICES_AT",
        "BILLS_AT"
      ],
      "nBase": 2,
      "nProj": 9,
      "nDer": 5
    },
    {
      "id": "03",
      "key": "ref",
      "name": "Referral",
      "doc": "03-referral-network.md",
      "pair": "Directed Provider → Provider",
      "owns": "Who refers to whom, and who participates in which plan.",
      "types": [
        "Provider",
        "Plan",
        "BillingEntity"
      ],
      "edges": [
        "REFERS_TO",
        "REFERRED_BY",
        "PARTICIPATES_IN"
      ],
      "nBase": 2,
      "nProj": 5,
      "nDer": 7
    },
    {
      "id": "04",
      "key": "pp",
      "name": "Practice pattern",
      "doc": "04-practice-pattern-network.md",
      "pair": "Provider–Procedure / Diagnosis fingerprints",
      "owns": "What each provider bills, and for which problems.",
      "types": [
        "Provider",
        "Procedure",
        "Diagnosis",
        "BillingEntity"
      ],
      "edges": [
        "BILLS_PROC",
        "CODES_DX",
        "BILLS_PAIR"
      ],
      "nBase": 5,
      "nProj": 9,
      "nDer": 1
    },
    {
      "id": "05",
      "key": "code",
      "name": "Clinical coding",
      "doc": "05-clinical-coding-network.md",
      "pair": "Claim–Diagnosis–Procedure",
      "owns": "Which codes occur together on a claim, a member, or in sequence.",
      "types": [
        "Claim",
        "Diagnosis",
        "Procedure",
        "Member"
      ],
      "edges": [
        "HAS_DX",
        "HAS_PROC"
      ],
      "nBase": 3,
      "nProj": 6,
      "nDer": 4
    },
    {
      "id": "06",
      "key": "adj",
      "name": "Adjudication",
      "doc": "06-adjudication-network.md",
      "pair": "PA → Claim → Denial → Appeal",
      "owns": "Where authorization, denial, and appeal create unexplained friction.",
      "types": [
        "PriorAuth",
        "Claim",
        "DenialReason",
        "Appeal",
        "Provider"
      ],
      "edges": [
        "UNDER_AUTH",
        "DENIED_FOR",
        "CONTESTS",
        "REQUESTED_BY"
      ],
      "nBase": 5,
      "nProj": 15,
      "nDer": 2
    },
    {
      "id": "07",
      "key": "rx",
      "name": "Pharmacy",
      "doc": "07-pharmacy-network.md",
      "pair": "Member–Prescriber–Pharmacy–Drug",
      "owns": "Who prescribed it, where it was dispensed, and to whom.",
      "types": [
        "Member",
        "Provider",
        "Pharmacy",
        "Drug"
      ],
      "edges": [
        "PRESCRIBED_BY",
        "DISPENSED_AT",
        "HAS_DRUG",
        "ON_DRUG"
      ],
      "nBase": 7,
      "nProj": 14,
      "nDer": 1
    }
  ],
  "bases": [
    {
      "id": "core.whole_graph",
      "family": null,
      "tier": 0,
      "derivation": "root",
      "derivationLabel": "root",
      "viewKind": "root",
      "parentIds": [],
      "shape": "whole-graph",
      "nodeTypes": [
        "Member",
        "Provider",
        "Claim",
        "BillingEntity",
        "ServiceLocation",
        "Plan",
        "Pharmacy",
        "Diagnosis",
        "Procedure",
        "Drug",
        "PriorAuth",
        "Appeal",
        "DenialReason"
      ],
      "edgeTypes": [
        "graph_edges"
      ],
      "rel": "graph_edges",
      "relPairs": null,
      "relHub": null,
      "relAlt": null,
      "edgeMeaning": "Every canonical typed edge in graph.graph_edges (00 §2.3).",
      "directed": false,
      "restricted": false,
      "notes": "00 §4.5 health aggregates only",
      "tellsUs": "Every canonical typed edge in graph.graph_edges (00 §2.3).",
      "tellsUsSource": "edge definition",
      "metrics": [],
      "doc": "00",
      "parents": [],
      "edgeParents": [],
      "virtualParents": [],
      "inst": {
        "layout": "kg"
      }
    },
    {
      "id": "care.base_mem_prov",
      "family": "care",
      "tier": 1,
      "derivation": "base_collapse",
      "derivationLabel": "bipartite / k-partite collapse",
      "viewKind": "base",
      "parentIds": [
        "edge:CARE_FROM",
        "edge:ASSIGNED_PCP"
      ],
      "shape": "bipartite",
      "nodeTypes": [
        "Member",
        "Provider"
      ],
      "edgeTypes": [
        "CARE_FROM",
        "ASSIGNED_PCP"
      ],
      "rel": "CARE_FROM + ASSIGNED_PCP",
      "relPairs": null,
      "relHub": null,
      "relAlt": [
        "ASSIGNED_PCP"
      ],
      "edgeMeaning": "Member -CARE_FROM-> Provider: the member had a claim rendered by the provider in the window. Member -ASSIGNED_PCP-> Provider is the plan's time-bounded PCP assignment, the second edge type (01 §2.2).",
      "directed": false,
      "restricted": false,
      "notes": "variant = V1 (default), V2, V4a, V5, V6 (01 §2.7). ASSIGNED_PCP is time-bounded and bitemporal. At a snapshot ASSIGNED_PCP alone projects to one clique per panel (Member side) and to an empty graph (Provider side); 01 §4.0 lists the rescuing views",
      "tellsUs": "Member -CARE_FROM-> Provider: the member had a claim rendered by the provider in the window. Member -ASSIGNED_PCP-> Provider is the plan's time-bounded PCP assignment, the second edge type (01 §2.2).",
      "tellsUsSource": "edge definition",
      "metrics": [
        {
          "name": "Degree (distinct providers)",
          "high": "Many providers: complex needs or dispersed care",
          "low": "0 = eligible with no care (non-utilizer); 1 = single-provider care",
          "meaning": null,
          "use": "Complexity flag; non-utilizer outreach",
          "caveat": "Rises with visits and local supply. Residualize by risk and visit band",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member-node metrics"
        },
        {
          "name": "In/out degree",
          "high": "Same as degree (members only have outgoing CARE_FROM edges)",
          "low": "—",
          "meaning": null,
          "use": "—",
          "caveat": "Direction only matters in 4.4–4.6",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member-node metrics"
        },
        {
          "name": "Strength (distinct dates; allowed)",
          "high": "Heavy utilization",
          "low": "Light utilization",
          "meaning": null,
          "use": "High-cost targeting",
          "caveat": "Paid weight misses capitated encounters. Dialysis and therapy inflate dates",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member-node metrics"
        },
        {
          "name": "Distinct specialties / TINs / locations",
          "high": "Care spans many disciplines or organizations",
          "low": "Single practice",
          "meaning": null,
          "use": "Fragmentation",
          "caveat": "TIN count is the better unit for FQHC-served members",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member-node metrics"
        },
        {
          "name": "UPC (share of visits with the most-seen provider)",
          "high": "One usual source of care",
          "low": "No usual provider",
          "meaning": null,
          "use": "Continuity KPI; identifies the de facto PCP",
          "caveat": "Unstable when N < 3. Compute on E/M visits",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member-node metrics"
        },
        {
          "name": "Bice–Boxerman COC = (Σ n_j² − N) / (N(N − 1)); HHI",
          "high": "Concentrated care",
          "low": "Dispersed care",
          "meaning": null,
          "use": "Continuity. Kern 2019: higher fragmentation (reversed index) associated with more ED visits in Medicaid",
          "caveat": "Depends on N; require a minimum visit count",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member-node metrics"
        },
        {
          "name": "SECON (share of consecutive visits with the same provider)",
          "high": "Visits stay with the same provider",
          "low": "Ping-pong between providers",
          "meaning": null,
          "use": "Care management",
          "caveat": "Needs dates. Same-day multi-provider days add noise",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member-node metrics"
        },
        {
          "name": "Assigned-PCP share (APS) (assigned vs seen)",
          "high": "Assigned PCP delivers the member's primary care",
          "low": "0 with other primary care = attribution leakage. 0 with no primary care = unengaged",
          "meaning": null,
          "use": "Leakage, HEDIS routing, capitation",
          "caveat": "Compute at TIN grain too (clinic assignment). Missing capitated encounters produce false zeros",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member-node metrics"
        },
        {
          "name": "De facto PCP (argmax primary-care E/M) + agreement flag",
          "high": "—",
          "low": "—",
          "meaning": null,
          "use": "Reassignment recommendation",
          "caveat": "Break ties by most recent visit, as MSSP assignment does",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member-node metrics"
        },
        {
          "name": "Care density (needs 4.1)",
          "high": "The member's providers share many patients: an established team",
          "low": "Providers rarely share patients: uncoordinated team",
          "meaning": null,
          "use": "Coordination. Pollack et al. 2013: highest tertile had lower total cost and hospitalization (CHF, diabetes)",
          "caveat": "Volume bias: high-volume pairs dominate (Engels et al. 2024). Also compute with hub-discounted weights",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member-node metrics"
        },
        {
          "name": "Provider-community count (needs 4.1 communities)",
          "high": "Care spans several natural care communities: fragmentation across systems",
          "low": "One community",
          "meaning": null,
          "use": "Dual fragmentation (CARE-2)",
          "caveat": "Communities follow geography; a member who moved looks fragmented",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member-node metrics"
        },
        {
          "name": "Betweenness",
          "high": "Member bridges otherwise separate provider clusters",
          "low": "Embedded in one cluster",
          "meaning": null,
          "use": "Fragmentation proxy",
          "caveat": "Expensive and degree-correlated. Community count says the same thing more cheaply; prefer it",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member-node metrics"
        },
        {
          "name": "Bipartite clustering (Latapy et al. 2008 neighborhood overlap)",
          "high": "The member's providers serve overlapping populations",
          "low": "The member's providers have nothing else in common",
          "meaning": null,
          "use": "Team cohesion",
          "caveat": "Near-duplicate of care density. Pick one for the handbook",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member-node metrics"
        },
        {
          "name": "k-core / (α,β)-core number",
          "high": "Embedded in a dense core of heavy users and their providers",
          "low": "Periphery",
          "meaning": null,
          "use": "High-utilizer clusters; SIU dense bicliques",
          "caveat": "Coreness rises with degree. Compare within LOB",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member-node metrics"
        },
        {
          "name": "Global PageRank",
          "high": "—",
          "low": "—",
          "meaning": null,
          "use": "Not useful",
          "caveat": "On an undirected graph the random-walk stationary distribution is proportional to degree; at standard damping PageRank stays highly correlated with it",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member-node metrics"
        },
        {
          "name": "Personalized PageRank seeded at the member",
          "high": "Ranks providers in the member's care neighborhood, including ones not yet seen",
          "low": "—",
          "meaning": null,
          "use": "Care-team expansion; likely next provider; outreach channel",
          "caveat": "Reproduces historical access patterns",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member-node metrics"
        },
        {
          "name": "Closeness / harmonic",
          "high": "—",
          "low": "—",
          "meaning": null,
          "use": "Not useful",
          "caveat": "Distances in the giant component are 2–6 hops and mostly reflect being in an urban core. Use pathfinding to the nearest in-network specialist instead (03)",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member-node metrics"
        },
        {
          "name": "Component / isolate",
          "high": "In the giant component (normal)",
          "low": "Isolate = eligible with no care",
          "meaning": null,
          "use": "HEDIS and outreach",
          "caveat": "Isolates exist only if eligible members are loaded as nodes. Load them",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member-node metrics"
        },
        {
          "name": "Link prediction (member → provider; resource allocation or PPR)",
          "high": "High probability of a future edge",
          "low": "—",
          "meaning": null,
          "use": "Suggested PCP for auto-assignment; likely next specialist",
          "caveat": "Validate over time (train on W_t, test on W_t+1). Feedback-loop risk",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member-node metrics"
        },
        {
          "name": "Degree (distinct members; in-degree of CARE_FROM)",
          "high": "Large treated panel",
          "low": "0 for a directory-listed in-network provider = paper capacity (\"ghost\" listing)",
          "meaning": null,
          "use": "Adequacy; panel size",
          "caveat": "Volume. Residualize by specialty × county. The zero itself is the adequacy signal",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.2 Provider-node metrics"
        },
        {
          "name": "Strength (dates; allowed)",
          "high": "High intensity",
          "low": "—",
          "meaning": null,
          "use": "Cost",
          "caveat": "Recurrent-visit specialties (dialysis, PT, behavioral therapy, ABA) dominate",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.2 Provider-node metrics"
        },
        {
          "name": "Assigned panel size (in-degree of ASSIGNED_PCP)",
          "high": "Many assigned members",
          "low": "—",
          "meaning": null,
          "use": "Capacity",
          "caveat": "Auto-assignment can overload a panel",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.2 Provider-node metrics"
        },
        {
          "name": "Engagement rate (share of assigned members seen in W12)",
          "high": "Assigned members actually come",
          "low": "The panel exists on paper",
          "meaning": null,
          "use": "Attribution, capitation, HEDIS",
          "caveat": "Exposure-adjust; recent assignments have not had time. Check encounter completeness",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.2 Provider-node metrics"
        },
        {
          "name": "Panel fidelity (share of the PCP's treated primary-care patients who are assigned to it)",
          "high": "Serves its own panel",
          "low": "De facto PCP for members assigned elsewhere (FQHC, urgent care, popular practice)",
          "meaning": null,
          "use": "Reassignment; value-based attribution",
          "caveat": "Low is expected for urgent care",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.2 Provider-node metrics"
        },
        {
          "name": "Dominance (mean share of its members' care it provides)",
          "high": "Main provider for its members",
          "low": "Peripheral or one-off contact",
          "meaning": null,
          "use": "Continuity; termination impact",
          "caveat": "Specialists run low naturally; compare within specialty",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.2 Provider-node metrics"
        },
        {
          "name": "Global PageRank / eigenvector / HITS authority",
          "high": "—",
          "low": "—",
          "meaning": null,
          "use": "Not useful stand-alone",
          "caveat": "PageRank tracks degree. Eigenvector and HITS authority localize on the densest market, and the bipartite spectrum is symmetric (±λ), so plain power iteration oscillates. Compute per market if at all, then residualize",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.2 Provider-node metrics"
        },
        {
          "name": "Personalized PageRank seeded at the provider",
          "high": "Providers and members most entangled with this provider's patients",
          "low": "—",
          "meaning": null,
          "use": "Termination impact (who absorbs its members); SIU lead expansion",
          "caveat": "Association, not evidence",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.2 Provider-node metrics"
        },
        {
          "name": "Betweenness (hub layer excluded, per market, sampled pivots)",
          "high": "Connects member populations otherwise served separately: regional specialist, cross-system bridge, or telehealth artifact",
          "low": "Embedded in one population",
          "meaning": null,
          "use": "Network design; SIU broker signature after residualization",
          "caveat": "Residualize against degree. National telehealth vendors inflate it",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.2 Provider-node metrics"
        },
        {
          "name": "Bipartite redundancy (Latapy)",
          "high": "Its members stay linked through other providers: replaceable",
          "low": "Sole common provider for its members; removal fragments access",
          "meaning": null,
          "use": "Adequacy; termination planning",
          "caveat": "Low is normal in thin rural markets, which is the point. Read with county supply",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.2 Provider-node metrics"
        },
        {
          "name": "Articulation point (within a county × specialty-group subgraph)",
          "high": "Removal disconnects a group of members",
          "low": "—",
          "meaning": null,
          "use": "Sole-bridge detection",
          "caveat": "Trivially true for any provider with degree-1 members. Count members disconnected and threshold (e.g., ≥ 50)",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.2 Provider-node metrics"
        },
        {
          "name": "k-core / (α,β)-core",
          "high": "Sits in a dense core of heavy users",
          "low": "Periphery",
          "meaning": null,
          "use": "Specialists for complex members; SIU bicliques",
          "caveat": "Degree-correlated",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.2 Provider-node metrics"
        },
        {
          "name": "Community id, within-community degree z, participation coefficient (Guimerà & Amaral 2005)",
          "high": "High participation: members spread across many communities (connector)",
          "low": "Participation ≈ 0: serves one community",
          "meaning": null,
          "use": "Value-based network boundaries; broker providers",
          "caveat": "Depends on partition stability. Record the resolution parameter",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.2 Provider-node metrics"
        },
        {
          "name": "Member mix (dual share, LOB share, mean risk)",
          "high": "Serves complex or dual members disproportionately",
          "low": "—",
          "meaning": null,
          "use": "Specialization vs access steering",
          "caveat": "Composition, not quality",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.2 Provider-node metrics"
        },
        {
          "name": "Bipartite clustering",
          "high": "Its members also share other providers (embedded in teams)",
          "low": "Isolated practice",
          "meaning": null,
          "use": "Coordination",
          "caveat": "Volume-sensitive",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.2 Provider-node metrics"
        }
      ],
      "doc": "01",
      "parents": [],
      "edgeParents": [
        "CARE_FROM",
        "ASSIGNED_PCP"
      ],
      "virtualParents": [],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "m104",
            "col": "L"
          },
          {
            "id": "m221",
            "col": "L"
          },
          {
            "id": "m387",
            "col": "L"
          },
          {
            "id": "m412",
            "col": "L"
          },
          {
            "id": "m530",
            "col": "L"
          },
          {
            "id": "pat",
            "col": "R"
          },
          {
            "id": "oka",
            "col": "R"
          },
          {
            "id": "lin",
            "col": "R"
          },
          {
            "id": "rey",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "m104",
            "t": "pat",
            "rel": "CARE_FROM",
            "label": "CARE_FROM · 1 claim",
            "short": "1 claim",
            "w": 1
          },
          {
            "s": "m104",
            "t": "oka",
            "rel": "CARE_FROM",
            "label": "CARE_FROM · 1 claim",
            "short": "1 claim",
            "w": 1
          },
          {
            "s": "m104",
            "t": "lin",
            "rel": "CARE_FROM",
            "label": "CARE_FROM · 1 claim",
            "short": "1 claim",
            "w": 1
          },
          {
            "s": "m221",
            "t": "pat",
            "rel": "CARE_FROM",
            "label": "CARE_FROM · 1 claim",
            "short": "1 claim",
            "w": 1
          },
          {
            "s": "m221",
            "t": "oka",
            "rel": "CARE_FROM",
            "label": "CARE_FROM · 1 claim",
            "short": "1 claim",
            "w": 1
          },
          {
            "s": "m221",
            "t": "rey",
            "rel": "CARE_FROM",
            "label": "CARE_FROM · 1 claim",
            "short": "1 claim",
            "w": 1
          },
          {
            "s": "m387",
            "t": "oka",
            "rel": "CARE_FROM",
            "label": "CARE_FROM · 1 claim",
            "short": "1 claim",
            "w": 1
          },
          {
            "s": "m412",
            "t": "rey",
            "rel": "CARE_FROM",
            "label": "CARE_FROM · 1 claim",
            "short": "1 claim",
            "w": 1
          },
          {
            "s": "m412",
            "t": "lin",
            "rel": "CARE_FROM",
            "label": "CARE_FROM · 1 claim",
            "short": "1 claim",
            "w": 1
          },
          {
            "s": "m104",
            "t": "pat",
            "rel": "ASSIGNED_PCP",
            "label": "ASSIGNED_PCP"
          },
          {
            "s": "m221",
            "t": "pat",
            "rel": "ASSIGNED_PCP",
            "label": "ASSIGNED_PCP · to day 7",
            "mid": "ASSIGNED_PCP",
            "valid": [
              null,
              7
            ]
          },
          {
            "s": "m221",
            "t": "rey",
            "rel": "ASSIGNED_PCP",
            "label": "ASSIGNED_PCP · from day 7",
            "mid": "ASSIGNED_PCP",
            "valid": [
              7,
              null
            ]
          },
          {
            "s": "m387",
            "t": "pat",
            "rel": "ASSIGNED_PCP",
            "label": "ASSIGNED_PCP"
          },
          {
            "s": "m412",
            "t": "rey",
            "rel": "ASSIGNED_PCP",
            "label": "ASSIGNED_PCP"
          },
          {
            "s": "m530",
            "t": "rey",
            "rel": "ASSIGNED_PCP",
            "label": "ASSIGNED_PCP"
          }
        ],
        "note": "C-2291…C-2390 from the canonical KG; M-221 moves from Dr. Patel to Dr. Reyes on day 7"
      },
      "legend": [
        {
          "rel": "CARE_FROM"
        },
        {
          "rel": "ASSIGNED_PCP"
        }
      ]
    },
    {
      "id": "care.base_mem_be",
      "family": "care",
      "tier": 1,
      "derivation": "base_collapse",
      "derivationLabel": "bipartite / k-partite collapse",
      "viewKind": "base",
      "parentIds": [
        "edge:FOR_MEMBER",
        "edge:BILLED_BY",
        "edge:ASSIGNED_PCP"
      ],
      "shape": "bipartite",
      "nodeTypes": [
        "Member",
        "BillingEntity"
      ],
      "edgeTypes": [
        "FOR_MEMBER + BILLED_BY",
        "ASSIGNED_PCP"
      ],
      "rel": "BILLED_BY via Claim",
      "relPairs": null,
      "relHub": null,
      "relAlt": null,
      "edgeMeaning": "Claim -FOR_MEMBER-> Member joined to Claim -BILLED_BY-> BillingEntity, collapsed over the window (01 §2, variant V3).",
      "directed": false,
      "restricted": false,
      "notes": "variant = V3 (all billing entities), V4b (facility BillingEntity) (01 §2.7). The care edge is claims FOR_MEMBER joined to BILLED_BY, not a graph_edges type. ASSIGNED_PCP lands here where a state assigns members to a clinic (01 §2.2, assumption)",
      "tellsUs": "Claim -FOR_MEMBER-> Member joined to Claim -BILLED_BY-> BillingEntity, collapsed over the window (01 §2, variant V3).",
      "tellsUsSource": "edge definition",
      "metrics": [
        {
          "name": "Degree (distinct providers)",
          "high": "Many providers: complex needs or dispersed care",
          "low": "0 = eligible with no care (non-utilizer); 1 = single-provider care",
          "meaning": null,
          "use": "Complexity flag; non-utilizer outreach",
          "caveat": "Rises with visits and local supply. Residualize by risk and visit band",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member-node metrics"
        },
        {
          "name": "In/out degree",
          "high": "Same as degree (members only have outgoing CARE_FROM edges)",
          "low": "—",
          "meaning": null,
          "use": "—",
          "caveat": "Direction only matters in 4.4–4.6",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member-node metrics"
        },
        {
          "name": "Strength (distinct dates; allowed)",
          "high": "Heavy utilization",
          "low": "Light utilization",
          "meaning": null,
          "use": "High-cost targeting",
          "caveat": "Paid weight misses capitated encounters. Dialysis and therapy inflate dates",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member-node metrics"
        },
        {
          "name": "Distinct specialties / TINs / locations",
          "high": "Care spans many disciplines or organizations",
          "low": "Single practice",
          "meaning": null,
          "use": "Fragmentation",
          "caveat": "TIN count is the better unit for FQHC-served members",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member-node metrics"
        },
        {
          "name": "UPC (share of visits with the most-seen provider)",
          "high": "One usual source of care",
          "low": "No usual provider",
          "meaning": null,
          "use": "Continuity KPI; identifies the de facto PCP",
          "caveat": "Unstable when N < 3. Compute on E/M visits",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member-node metrics"
        },
        {
          "name": "Bice–Boxerman COC = (Σ n_j² − N) / (N(N − 1)); HHI",
          "high": "Concentrated care",
          "low": "Dispersed care",
          "meaning": null,
          "use": "Continuity. Kern 2019: higher fragmentation (reversed index) associated with more ED visits in Medicaid",
          "caveat": "Depends on N; require a minimum visit count",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member-node metrics"
        },
        {
          "name": "SECON (share of consecutive visits with the same provider)",
          "high": "Visits stay with the same provider",
          "low": "Ping-pong between providers",
          "meaning": null,
          "use": "Care management",
          "caveat": "Needs dates. Same-day multi-provider days add noise",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member-node metrics"
        },
        {
          "name": "Assigned-PCP share (APS) (assigned vs seen)",
          "high": "Assigned PCP delivers the member's primary care",
          "low": "0 with other primary care = attribution leakage. 0 with no primary care = unengaged",
          "meaning": null,
          "use": "Leakage, HEDIS routing, capitation",
          "caveat": "Compute at TIN grain too (clinic assignment). Missing capitated encounters produce false zeros",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member-node metrics"
        },
        {
          "name": "De facto PCP (argmax primary-care E/M) + agreement flag",
          "high": "—",
          "low": "—",
          "meaning": null,
          "use": "Reassignment recommendation",
          "caveat": "Break ties by most recent visit, as MSSP assignment does",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member-node metrics"
        },
        {
          "name": "Care density (needs 4.1)",
          "high": "The member's providers share many patients: an established team",
          "low": "Providers rarely share patients: uncoordinated team",
          "meaning": null,
          "use": "Coordination. Pollack et al. 2013: highest tertile had lower total cost and hospitalization (CHF, diabetes)",
          "caveat": "Volume bias: high-volume pairs dominate (Engels et al. 2024). Also compute with hub-discounted weights",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member-node metrics"
        },
        {
          "name": "Provider-community count (needs 4.1 communities)",
          "high": "Care spans several natural care communities: fragmentation across systems",
          "low": "One community",
          "meaning": null,
          "use": "Dual fragmentation (CARE-2)",
          "caveat": "Communities follow geography; a member who moved looks fragmented",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member-node metrics"
        },
        {
          "name": "Betweenness",
          "high": "Member bridges otherwise separate provider clusters",
          "low": "Embedded in one cluster",
          "meaning": null,
          "use": "Fragmentation proxy",
          "caveat": "Expensive and degree-correlated. Community count says the same thing more cheaply; prefer it",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member-node metrics"
        },
        {
          "name": "Bipartite clustering (Latapy et al. 2008 neighborhood overlap)",
          "high": "The member's providers serve overlapping populations",
          "low": "The member's providers have nothing else in common",
          "meaning": null,
          "use": "Team cohesion",
          "caveat": "Near-duplicate of care density. Pick one for the handbook",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member-node metrics"
        },
        {
          "name": "k-core / (α,β)-core number",
          "high": "Embedded in a dense core of heavy users and their providers",
          "low": "Periphery",
          "meaning": null,
          "use": "High-utilizer clusters; SIU dense bicliques",
          "caveat": "Coreness rises with degree. Compare within LOB",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member-node metrics"
        },
        {
          "name": "Global PageRank",
          "high": "—",
          "low": "—",
          "meaning": null,
          "use": "Not useful",
          "caveat": "On an undirected graph the random-walk stationary distribution is proportional to degree; at standard damping PageRank stays highly correlated with it",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member-node metrics"
        },
        {
          "name": "Personalized PageRank seeded at the member",
          "high": "Ranks providers in the member's care neighborhood, including ones not yet seen",
          "low": "—",
          "meaning": null,
          "use": "Care-team expansion; likely next provider; outreach channel",
          "caveat": "Reproduces historical access patterns",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member-node metrics"
        },
        {
          "name": "Closeness / harmonic",
          "high": "—",
          "low": "—",
          "meaning": null,
          "use": "Not useful",
          "caveat": "Distances in the giant component are 2–6 hops and mostly reflect being in an urban core. Use pathfinding to the nearest in-network specialist instead (03)",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member-node metrics"
        },
        {
          "name": "Component / isolate",
          "high": "In the giant component (normal)",
          "low": "Isolate = eligible with no care",
          "meaning": null,
          "use": "HEDIS and outreach",
          "caveat": "Isolates exist only if eligible members are loaded as nodes. Load them",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member-node metrics"
        },
        {
          "name": "Link prediction (member → provider; resource allocation or PPR)",
          "high": "High probability of a future edge",
          "low": "—",
          "meaning": null,
          "use": "Suggested PCP for auto-assignment; likely next specialist",
          "caveat": "Validate over time (train on W_t, test on W_t+1). Feedback-loop risk",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member-node metrics"
        }
      ],
      "doc": "01",
      "parents": [],
      "edgeParents": [
        "FOR_MEMBER",
        "BILLED_BY",
        "ASSIGNED_PCP"
      ],
      "virtualParents": [],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "m104",
            "col": "L"
          },
          {
            "id": "m221",
            "col": "L"
          },
          {
            "id": "m387",
            "col": "L"
          },
          {
            "id": "m412",
            "col": "L"
          },
          {
            "id": "be1",
            "col": "R"
          },
          {
            "id": "be2",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "m104",
            "t": "be1",
            "rel": "BILLED_BY via Claim",
            "label": "BILLED_BY via Claim · 2 claims",
            "mid": "BILLED_BY · 2 claims",
            "short": "2 claims",
            "w": 2
          },
          {
            "s": "m104",
            "t": "be2",
            "rel": "BILLED_BY via Claim",
            "label": "BILLED_BY via Claim C-2317",
            "mid": "BILLED_BY · 1 claim",
            "short": "1 claim",
            "w": 1
          },
          {
            "s": "m221",
            "t": "be1",
            "rel": "BILLED_BY via Claim",
            "label": "BILLED_BY via Claim · 2 claims",
            "mid": "BILLED_BY · 2 claims",
            "short": "2 claims",
            "w": 2
          },
          {
            "s": "m221",
            "t": "be2",
            "rel": "BILLED_BY via Claim",
            "label": "BILLED_BY via Claim C-2372",
            "mid": "BILLED_BY · 1 claim",
            "short": "1 claim",
            "w": 1
          },
          {
            "s": "m387",
            "t": "be1",
            "rel": "BILLED_BY via Claim",
            "label": "BILLED_BY via Claim C-2381",
            "mid": "BILLED_BY · 1 claim",
            "short": "1 claim",
            "w": 1
          },
          {
            "s": "m412",
            "t": "be2",
            "rel": "BILLED_BY via Claim",
            "label": "BILLED_BY via Claim · 2 claims",
            "mid": "BILLED_BY · 2 claims",
            "short": "2 claims",
            "w": 2
          }
        ]
      }
    },
    {
      "id": "org.base_tripartite",
      "family": "org",
      "tier": 1,
      "derivation": "base_collapse",
      "derivationLabel": "bipartite / k-partite collapse",
      "viewKind": "base",
      "parentIds": [
        "org.base_triple",
        "edge:AFFILIATED_WITH",
        "edge:PRACTICES_AT",
        "edge:BILLS_AT"
      ],
      "shape": "tripartite",
      "nodeTypes": [
        "Provider",
        "BillingEntity",
        "ServiceLocation"
      ],
      "edgeTypes": [
        "AFFILIATED_WITH",
        "PRACTICES_AT",
        "BILLS_AT"
      ],
      "rel": "AFFILIATED_WITH + PRACTICES_AT + BILLS_AT",
      "relPairs": {
        "Provider|BillingEntity": "AFFILIATED_WITH",
        "Provider|ServiceLocation": "PRACTICES_AT",
        "BillingEntity|ServiceLocation": "BILLS_AT"
      },
      "relHub": null,
      "relAlt": null,
      "edgeMeaning": "Pairwise marginals of the claim triple: Provider -AFFILIATED_WITH-> BillingEntity, Provider -PRACTICES_AT-> ServiceLocation, BillingEntity -BILLS_AT-> ServiceLocation (02 §2.2).",
      "directed": false,
      "restricted": false,
      "notes": "variant = observed, declared; professional, institutional layers. Observed layers are the pairwise marginals of org.base_triple",
      "tellsUs": "Pairwise marginals of the claim triple: Provider -AFFILIATED_WITH-> BillingEntity, Provider -PRACTICES_AT-> ServiceLocation, BillingEntity -BILLS_AT-> ServiceLocation (02 §2.2).",
      "tellsUsSource": "edge definition",
      "metrics": [
        {
          "name": "Degree to BE (distinct BillingEntities, W12)",
          "high": "Multi-affiliated: floater, locum, moonlighter, or TIN-hopper",
          "low": "Single affiliation (typical)",
          "meaning": null,
          "use": "Credentialing scope; TIN-hopping screen when residual is high",
          "caveat": "Hospital-based specialties dominate the raw ranking",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider nodes"
        },
        {
          "name": "Degree to SL (distinct sites)",
          "high": "Multi-site: circuit rider, multi-site group, or implausible spread",
          "low": "One site",
          "meaning": null,
          "use": "Directory listings to verify; observed adequacy",
          "caveat": "Address normalization errors inflate it",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider nodes"
        },
        {
          "name": "Strength (members, service-days)",
          "high": "High activity",
          "low": "Low or silent",
          "meaning": null,
          "use": "Silence of a declared provider is the ghost-listing signal",
          "caveat": "Plan market share in the county drives expected volume",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider nodes"
        },
        {
          "name": "BE entropy / primary-BE share",
          "high": "Activity spread evenly across BEs",
          "low": "Concentrated in one",
          "meaning": null,
          "use": "An even split across unrelated BEs is unusual outside hospital-based work",
          "caveat": "Unstable below ~20 claims",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider nodes"
        },
        {
          "name": "Geographic dispersion (radius of gyration of sites, miles)",
          "high": "Sites far apart",
          "low": "Local",
          "meaning": null,
          "use": "Plausibility; same-day impossible travel",
          "caveat": "Border counties; multi-state systems",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider nodes"
        },
        {
          "name": "Affiliation churn (BE episodes started + ended per 12 months)",
          "high": "Frequent moves",
          "low": "Stable",
          "meaning": null,
          "use": "Core TIN-hopping feature",
          "caveat": "Acquisitions move providers en masse (§4.9 signature table)",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider nodes"
        },
        {
          "name": "Declared–observed Jaccard (BE set; SL set)",
          "high": "Directory matches activity",
          "low": "Directory and claims disagree",
          "meaning": null,
          "use": "Directory accuracy; credentialing gaps",
          "caveat": "Low-volume providers can be correctly listed and silent; use silence probability (§4.11)",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider nodes"
        },
        {
          "name": "Triple consistency (share of observed triples whose P–B, P–L, B–L edges are all declared)",
          "high": "Practice structure fully declared",
          "low": "Activity in undeclared combinations",
          "meaning": null,
          "use": "Credentialing gap; unlisted site",
          "caveat": "Depends on declared BE–SL data, often weak",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider nodes"
        },
        {
          "name": "PageRank (undirected tripartite)",
          "high": "Tracks degree",
          "low": "Tracks degree",
          "meaning": null,
          "use": "Do not use for decisions",
          "caveat": "On an undirected graph PageRank restates degree",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider nodes"
        },
        {
          "name": "Personalized PageRank (seeds: excluded, terminated, or SIU-substantiated entities)",
          "high": "Structurally close to adverse seeds via shared BEs and sites",
          "low": "Far from seeds",
          "meaning": null,
          "use": "Rank review queues and prepayment-review candidates",
          "caveat": "Guilt by association; hubs leak score — compute on the pruned graph; never a sole criterion",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider nodes"
        },
        {
          "name": "Betweenness (node, pruned graph)",
          "high": "Connects organizations that otherwise share nothing",
          "low": "Embedded in one organization",
          "meaning": null,
          "use": "Floaters bridging systems vs hoppers bridging shells",
          "caveat": "Dominated by hospital-based floaters until residualized",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider nodes"
        },
        {
          "name": "Closeness / harmonic",
          "high": "Near many organizations in its component",
          "low": "Peripheral or isolated",
          "meaning": null,
          "use": "Little",
          "caveat": "The graph is many small components plus one giant component; closeness mostly reports component membership. Use harmonic, within component, if at all",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider nodes"
        },
        {
          "name": "Eigenvector",
          "high": "Near the largest system",
          "low": "Elsewhere",
          "meaning": null,
          "use": "None",
          "caveat": "Concentrates on the single biggest hub; meaningless here",
          "doNotInterpret": true,
          "missing": false,
          "group": "3.1 Provider nodes"
        },
        {
          "name": "Triangles / clustering (tripartite P–B–L triangles)",
          "high": "The provider's BE bills at the provider's sites: a coherent practice",
          "low": "Open wedges: the provider renders under B at L where B otherwise never bills",
          "meaning": null,
          "use": "Rent-a-provider and undeclared arrangements",
          "caveat": "Pure bipartite layers have no triangles; use tripartite triangles or bipartite (Latapy) clustering",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider nodes"
        },
        {
          "name": "k-core (pruned tripartite)",
          "high": "Inside a densely interlocked set of entities and sites",
          "low": "Periphery",
          "meaning": null,
          "use": "Membership in an interlock worth profiling",
          "caveat": "Large systems form the main core legitimately",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider nodes"
        },
        {
          "name": "Articulation point",
          "high": "Only link between two organizational sub-structures",
          "low": "—",
          "meaning": null,
          "use": "Termination impact: losing this provider separates sites or entities",
          "caveat": "Most are single-provider practices; keep only those joining two multi-node parts",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider nodes"
        },
        {
          "name": "Component id / size",
          "high": "Part of a large interlocked organization",
          "low": "Isolated solo practice",
          "meaning": null,
          "use": "Candidate connected organization",
          "caveat": "Floaters weld unrelated organizations into one giant component; prune floaters first",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider nodes"
        },
        {
          "name": "Neighborhood risk share (attribute assortativity at node level)",
          "high": "Neighbors carry adverse flags",
          "low": "Clean neighborhood",
          "meaning": null,
          "use": "Risk feature for SIU models",
          "caveat": "Base rates differ by specialty and region; residualize",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider nodes"
        },
        {
          "name": "Link-prediction score for a missing P–B edge (Adamic–Adar on the bipartite layer)",
          "high": "Likely real but undeclared affiliation, or likely next move",
          "low": "—",
          "meaning": null,
          "use": "Credentialing outreach; successor prediction",
          "caveat": "A score is not evidence; confirm with claims",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider nodes"
        },
        {
          "name": "Degree to Provider (distinct rendering providers)",
          "high": "Large group or system",
          "low": "Solo or shell",
          "meaning": null,
          "use": "Size band for the peer model; contracting tier",
          "caveat": "Size; residualize everything else on it",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.2 BillingEntity nodes"
        },
        {
          "name": "Degree to SL",
          "high": "Multi-site footprint",
          "low": "Single site",
          "meaning": null,
          "use": "Footprint for contracting and adequacy",
          "caveat": "Missing facility collapses to billing address",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.2 BillingEntity nodes"
        },
        {
          "name": "Rendering concentration (HHI of provider shares)",
          "high": "One provider renders nearly all volume",
          "low": "Spread across roster",
          "meaning": null,
          "use": "A \"group\" that is effectively one provider plus a padded roster",
          "caveat": "Small groups are naturally concentrated",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.2 BillingEntity nodes"
        },
        {
          "name": "Unattributed rendering share",
          "high": "Claims without a type 1 rendering NPI",
          "low": "Fully attributed",
          "meaning": null,
          "use": "Encounter quality; payment-integrity edit",
          "caveat": "Legitimate for FQHC, facility, and home-based services in some states",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.2 BillingEntity nodes"
        },
        {
          "name": "Unaffiliated rendering share (observed_only P–B edges / all)",
          "high": "Bills for providers not on its roster",
          "low": "Roster covers billing",
          "meaning": null,
          "use": "Credentialing gap; possible identity misuse",
          "caveat": "Roster lag for new hires; check observed_before_effective",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.2 BillingEntity nodes"
        },
        {
          "name": "Roster churn (share of providers new or departed in 6 months)",
          "high": "High turnover",
          "low": "Stable",
          "meaning": null,
          "use": "Shell signature when combined with young age",
          "caveat": "Staffing-model groups (urgent care, locums) churn legitimately",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.2 BillingEntity nodes"
        },
        {
          "name": "Entity age (months since first claim)",
          "high": "Established",
          "low": "New",
          "meaning": null,
          "use": "Young + immediate high volume triggers the succession check (00 §6.3 new-entity ramp)",
          "caveat": "Mergers create new TINs for old practices",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.2 BillingEntity nodes"
        },
        {
          "name": "Address risk mix (share of sites residential, CMRA, PO-box-like)",
          "high": "Bills from non-clinical addresses",
          "low": "Clinical addresses",
          "meaning": null,
          "use": "Site-visit trigger",
          "caveat": "Telehealth-only and home-based agencies may use administrative offices legitimately",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.2 BillingEntity nodes"
        },
        {
          "name": "PageRank",
          "high": "Tracks degree",
          "low": "Tracks degree",
          "meaning": null,
          "use": "None",
          "caveat": "As for Provider",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.2 BillingEntity nodes"
        },
        {
          "name": "Personalized PageRank (adverse seeds)",
          "high": "Shares providers or sites with adverse entities",
          "low": "Distant",
          "meaning": null,
          "use": "SIU queue; enhanced credentialing for new entities",
          "caveat": "Hub leakage; prune staffing hubs",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.2 BillingEntity nodes"
        },
        {
          "name": "Betweenness",
          "high": "Links otherwise separate provider / site clusters",
          "low": "—",
          "meaning": null,
          "use": "Staffing companies, management services organizations, IPAs",
          "caveat": "Hospitals bridge legitimately; residualize by org type",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.2 BillingEntity nodes"
        },
        {
          "name": "Articulation point; bridge edges",
          "high": "Removal disconnects sites or providers from any billing route",
          "low": "—",
          "meaning": null,
          "use": "Contract termination impact",
          "caveat": "Interpret only on the pruned graph",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.2 BillingEntity nodes"
        },
        {
          "name": "Bipartite redundancy (Latapy) on the P–B layer",
          "high": "Its providers also co-occur under other shared BEs",
          "low": "Its providers share no other BE",
          "meaning": null,
          "use": "Sister-entity signal",
          "caveat": "Requires multi-affiliated providers",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.2 BillingEntity nodes"
        },
        {
          "name": "Roster precision / recall (declared vs observed)",
          "high": "Accurate roster",
          "low": "Low precision = padded or stale roster; low recall = unrostered billing",
          "meaning": null,
          "use": "Delegated-roster QA",
          "caveat": "Low-volume specialties look padded unless silence probability is applied",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.2 BillingEntity nodes"
        },
        {
          "name": "Community / org_family_id (from §4.3, §4.4)",
          "high": "Member of a multi-TIN cluster",
          "low": "Standalone",
          "meaning": null,
          "use": "True-organization candidate",
          "caveat": "Communities need a profile to mean anything (§7)",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.2 BillingEntity nodes"
        },
        {
          "name": "Degree to BE at suite level (co-tenants)",
          "high": "Many entities bill from one suite",
          "low": "Single tenant",
          "meaning": null,
          "use": "Address-clustering screen",
          "caveat": "Building-level degree is high for medical office buildings and campuses by design; compare suite-level degree within building type",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 ServiceLocation nodes"
        },
        {
          "name": "Degree to Provider",
          "high": "Large site",
          "low": "Small or silent",
          "meaning": null,
          "use": "Observed site capacity for adequacy",
          "caveat": "Campuses dwarf everything; keep them in the institutional layer",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 ServiceLocation nodes"
        },
        {
          "name": "Tenant churn (BEs starting or ending at the suite per 12 months)",
          "high": "Address reuse",
          "low": "Stable tenancy",
          "meaning": null,
          "use": "Successive shells at one address",
          "caveat": "Shared-office leasing churns legitimately",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 ServiceLocation nodes"
        },
        {
          "name": "Declared-only share (listings with no observed activity)",
          "high": "Ghost location",
          "low": "Listings confirmed",
          "meaning": null,
          "use": "Directory accuracy; adequacy recount",
          "caveat": "Run-out; low-volume specialties",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 ServiceLocation nodes"
        },
        {
          "name": "Address-type flags (CMRA, residential, PO-box-like)",
          "high": "Non-clinical address",
          "low": "Clinical",
          "meaning": null,
          "use": "Risk feature; enrollment site visit",
          "caveat": "Bounded by standardization quality",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 ServiceLocation nodes"
        },
        {
          "name": "Betweenness / articulation",
          "high": "Site joins two otherwise separate organizations",
          "low": "—",
          "meaning": null,
          "use": "Shared facility (ASC, imaging center) linking systems, or a common-control hub",
          "caveat": "Hospital campuses dominate unless separated",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 ServiceLocation nodes"
        },
        {
          "name": "Personalized PageRank",
          "high": "Near adverse seeds",
          "low": "Far",
          "meaning": null,
          "use": "Site-visit prioritization",
          "caveat": "Leakage through large buildings",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 ServiceLocation nodes"
        },
        {
          "name": "P–B–L triangle closure at the site",
          "high": "Tenants' providers are on tenants' rosters",
          "low": "Providers render here under BEs that do not otherwise use the site",
          "meaning": null,
          "use": "Arrangements to inspect",
          "caveat": "Locums and hospital-based groups create open wedges legitimately",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 ServiceLocation nodes"
        }
      ],
      "doc": "02",
      "parents": [
        "org.base_triple"
      ],
      "edgeParents": [
        "AFFILIATED_WITH",
        "PRACTICES_AT",
        "BILLS_AT"
      ],
      "virtualParents": [],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "be1",
            "col": "L"
          },
          {
            "id": "be2",
            "col": "L"
          },
          {
            "id": "be3",
            "col": "L"
          },
          {
            "id": "pat",
            "col": "C"
          },
          {
            "id": "oka",
            "col": "C"
          },
          {
            "id": "lin",
            "col": "C"
          },
          {
            "id": "rey",
            "col": "C"
          },
          {
            "id": "slE",
            "col": "R"
          },
          {
            "id": "slM",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "pat",
            "t": "be1",
            "rel": "AFFILIATED_WITH",
            "label": "AFFILIATED_WITH · 1 member",
            "short": "1 member",
            "w": 1
          },
          {
            "s": "oka",
            "t": "be1",
            "rel": "AFFILIATED_WITH",
            "label": "AFFILIATED_WITH · 2 members",
            "short": "2 members",
            "w": 2
          },
          {
            "s": "lin",
            "t": "be2",
            "rel": "AFFILIATED_WITH",
            "label": "AFFILIATED_WITH · 1 member",
            "short": "1 member",
            "w": 1
          },
          {
            "s": "rey",
            "t": "be2",
            "rel": "AFFILIATED_WITH",
            "label": "AFFILIATED_WITH · 1 member",
            "short": "1 member",
            "w": 1
          },
          {
            "s": "rey",
            "t": "be3",
            "rel": "AFFILIATED_WITH",
            "label": "AFFILIATED_WITH · 1 member",
            "short": "1 member",
            "w": 1
          },
          {
            "s": "lin",
            "t": "be3",
            "rel": "AFFILIATED_WITH",
            "label": "AFFILIATED_WITH · 1 member",
            "short": "1 member",
            "w": 1
          },
          {
            "s": "pat",
            "t": "slE",
            "rel": "PRACTICES_AT",
            "label": "PRACTICES_AT · 1 service-day",
            "short": "1 service-day",
            "w": 1
          },
          {
            "s": "oka",
            "t": "slE",
            "rel": "PRACTICES_AT",
            "label": "PRACTICES_AT · 1 service-day",
            "short": "1 service-day",
            "w": 1
          },
          {
            "s": "oka",
            "t": "slM",
            "rel": "PRACTICES_AT",
            "label": "PRACTICES_AT · 1 service-day",
            "short": "1 service-day",
            "w": 1
          },
          {
            "s": "lin",
            "t": "slM",
            "rel": "PRACTICES_AT",
            "label": "PRACTICES_AT · 2 service-days",
            "short": "2 service-days",
            "w": 2
          },
          {
            "s": "rey",
            "t": "slM",
            "rel": "PRACTICES_AT",
            "label": "PRACTICES_AT · 2 service-days",
            "short": "2 service-days",
            "w": 2
          },
          {
            "s": "be1",
            "t": "slE",
            "rel": "BILLS_AT",
            "label": "BILLS_AT · 2 service-days",
            "short": "2 service-days",
            "w": 2
          },
          {
            "s": "be1",
            "t": "slM",
            "rel": "BILLS_AT",
            "label": "BILLS_AT · 1 service-day",
            "short": "1 service-day",
            "w": 1
          },
          {
            "s": "be2",
            "t": "slM",
            "rel": "BILLS_AT",
            "label": "BILLS_AT · 2 service-days",
            "short": "2 service-days",
            "w": 2
          },
          {
            "s": "be3",
            "t": "slM",
            "rel": "BILLS_AT",
            "label": "BILLS_AT · 2 service-days",
            "short": "2 service-days",
            "w": 2
          }
        ],
        "note": "observed from claims C-3101…C-3108"
      },
      "legend": [
        {
          "rel": "AFFILIATED_WITH"
        },
        {
          "rel": "PRACTICES_AT"
        },
        {
          "rel": "BILLS_AT"
        }
      ]
    },
    {
      "id": "org.base_triple",
      "family": "org",
      "tier": 1,
      "derivation": "hyperedge_marginal",
      "derivationLabel": "hyperedge marginal",
      "viewKind": "hyperedge",
      "parentIds": [
        "edge:RENDERED_BY",
        "edge:BILLED_BY",
        "edge:AT_LOCATION"
      ],
      "shape": "hyperedge",
      "nodeTypes": [
        "Provider",
        "BillingEntity",
        "ServiceLocation"
      ],
      "edgeTypes": [
        "RENDERED_BY + BILLED_BY + AT_LOCATION"
      ],
      "rel": "RENDERED_BY + BILLED_BY + AT_LOCATION",
      "relPairs": {
        "Claim|Provider": "RENDERED_BY",
        "Claim|BillingEntity": "BILLED_BY",
        "Claim|ServiceLocation": "AT_LOCATION"
      },
      "relHub": "Claim",
      "relAlt": null,
      "edgeMeaning": "One hyperedge per claim: Claim -RENDERED_BY-> Provider, -BILLED_BY-> BillingEntity, -AT_LOCATION-> ServiceLocation (02 §2.2).",
      "directed": false,
      "restricted": false,
      "notes": "One row per claim triple (hyperedge; ctx = ServiceLocation). Source of truth for the pairwise layers",
      "tellsUs": "One hyperedge per claim: Claim -RENDERED_BY-> Provider, -BILLED_BY-> BillingEntity, -AT_LOCATION-> ServiceLocation (02 §2.2).",
      "tellsUsSource": "edge definition",
      "metrics": [
        {
          "name": "Degree to BE (distinct BillingEntities, W12)",
          "high": "Multi-affiliated: floater, locum, moonlighter, or TIN-hopper",
          "low": "Single affiliation (typical)",
          "meaning": null,
          "use": "Credentialing scope; TIN-hopping screen when residual is high",
          "caveat": "Hospital-based specialties dominate the raw ranking",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider nodes"
        },
        {
          "name": "Degree to SL (distinct sites)",
          "high": "Multi-site: circuit rider, multi-site group, or implausible spread",
          "low": "One site",
          "meaning": null,
          "use": "Directory listings to verify; observed adequacy",
          "caveat": "Address normalization errors inflate it",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider nodes"
        },
        {
          "name": "Strength (members, service-days)",
          "high": "High activity",
          "low": "Low or silent",
          "meaning": null,
          "use": "Silence of a declared provider is the ghost-listing signal",
          "caveat": "Plan market share in the county drives expected volume",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider nodes"
        },
        {
          "name": "BE entropy / primary-BE share",
          "high": "Activity spread evenly across BEs",
          "low": "Concentrated in one",
          "meaning": null,
          "use": "An even split across unrelated BEs is unusual outside hospital-based work",
          "caveat": "Unstable below ~20 claims",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider nodes"
        },
        {
          "name": "Geographic dispersion (radius of gyration of sites, miles)",
          "high": "Sites far apart",
          "low": "Local",
          "meaning": null,
          "use": "Plausibility; same-day impossible travel",
          "caveat": "Border counties; multi-state systems",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider nodes"
        },
        {
          "name": "Affiliation churn (BE episodes started + ended per 12 months)",
          "high": "Frequent moves",
          "low": "Stable",
          "meaning": null,
          "use": "Core TIN-hopping feature",
          "caveat": "Acquisitions move providers en masse (§4.9 signature table)",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider nodes"
        },
        {
          "name": "Declared–observed Jaccard (BE set; SL set)",
          "high": "Directory matches activity",
          "low": "Directory and claims disagree",
          "meaning": null,
          "use": "Directory accuracy; credentialing gaps",
          "caveat": "Low-volume providers can be correctly listed and silent; use silence probability (§4.11)",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider nodes"
        },
        {
          "name": "Triple consistency (share of observed triples whose P–B, P–L, B–L edges are all declared)",
          "high": "Practice structure fully declared",
          "low": "Activity in undeclared combinations",
          "meaning": null,
          "use": "Credentialing gap; unlisted site",
          "caveat": "Depends on declared BE–SL data, often weak",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider nodes"
        },
        {
          "name": "PageRank (undirected tripartite)",
          "high": "Tracks degree",
          "low": "Tracks degree",
          "meaning": null,
          "use": "Do not use for decisions",
          "caveat": "On an undirected graph PageRank restates degree",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider nodes"
        },
        {
          "name": "Personalized PageRank (seeds: excluded, terminated, or SIU-substantiated entities)",
          "high": "Structurally close to adverse seeds via shared BEs and sites",
          "low": "Far from seeds",
          "meaning": null,
          "use": "Rank review queues and prepayment-review candidates",
          "caveat": "Guilt by association; hubs leak score — compute on the pruned graph; never a sole criterion",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider nodes"
        },
        {
          "name": "Betweenness (node, pruned graph)",
          "high": "Connects organizations that otherwise share nothing",
          "low": "Embedded in one organization",
          "meaning": null,
          "use": "Floaters bridging systems vs hoppers bridging shells",
          "caveat": "Dominated by hospital-based floaters until residualized",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider nodes"
        },
        {
          "name": "Closeness / harmonic",
          "high": "Near many organizations in its component",
          "low": "Peripheral or isolated",
          "meaning": null,
          "use": "Little",
          "caveat": "The graph is many small components plus one giant component; closeness mostly reports component membership. Use harmonic, within component, if at all",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider nodes"
        },
        {
          "name": "Eigenvector",
          "high": "Near the largest system",
          "low": "Elsewhere",
          "meaning": null,
          "use": "None",
          "caveat": "Concentrates on the single biggest hub; meaningless here",
          "doNotInterpret": true,
          "missing": false,
          "group": "3.1 Provider nodes"
        },
        {
          "name": "Triangles / clustering (tripartite P–B–L triangles)",
          "high": "The provider's BE bills at the provider's sites: a coherent practice",
          "low": "Open wedges: the provider renders under B at L where B otherwise never bills",
          "meaning": null,
          "use": "Rent-a-provider and undeclared arrangements",
          "caveat": "Pure bipartite layers have no triangles; use tripartite triangles or bipartite (Latapy) clustering",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider nodes"
        },
        {
          "name": "k-core (pruned tripartite)",
          "high": "Inside a densely interlocked set of entities and sites",
          "low": "Periphery",
          "meaning": null,
          "use": "Membership in an interlock worth profiling",
          "caveat": "Large systems form the main core legitimately",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider nodes"
        },
        {
          "name": "Articulation point",
          "high": "Only link between two organizational sub-structures",
          "low": "—",
          "meaning": null,
          "use": "Termination impact: losing this provider separates sites or entities",
          "caveat": "Most are single-provider practices; keep only those joining two multi-node parts",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider nodes"
        },
        {
          "name": "Component id / size",
          "high": "Part of a large interlocked organization",
          "low": "Isolated solo practice",
          "meaning": null,
          "use": "Candidate connected organization",
          "caveat": "Floaters weld unrelated organizations into one giant component; prune floaters first",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider nodes"
        },
        {
          "name": "Neighborhood risk share (attribute assortativity at node level)",
          "high": "Neighbors carry adverse flags",
          "low": "Clean neighborhood",
          "meaning": null,
          "use": "Risk feature for SIU models",
          "caveat": "Base rates differ by specialty and region; residualize",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider nodes"
        },
        {
          "name": "Link-prediction score for a missing P–B edge (Adamic–Adar on the bipartite layer)",
          "high": "Likely real but undeclared affiliation, or likely next move",
          "low": "—",
          "meaning": null,
          "use": "Credentialing outreach; successor prediction",
          "caveat": "A score is not evidence; confirm with claims",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider nodes"
        },
        {
          "name": "Degree to Provider (distinct rendering providers)",
          "high": "Large group or system",
          "low": "Solo or shell",
          "meaning": null,
          "use": "Size band for the peer model; contracting tier",
          "caveat": "Size; residualize everything else on it",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.2 BillingEntity nodes"
        },
        {
          "name": "Degree to SL",
          "high": "Multi-site footprint",
          "low": "Single site",
          "meaning": null,
          "use": "Footprint for contracting and adequacy",
          "caveat": "Missing facility collapses to billing address",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.2 BillingEntity nodes"
        },
        {
          "name": "Rendering concentration (HHI of provider shares)",
          "high": "One provider renders nearly all volume",
          "low": "Spread across roster",
          "meaning": null,
          "use": "A \"group\" that is effectively one provider plus a padded roster",
          "caveat": "Small groups are naturally concentrated",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.2 BillingEntity nodes"
        },
        {
          "name": "Unattributed rendering share",
          "high": "Claims without a type 1 rendering NPI",
          "low": "Fully attributed",
          "meaning": null,
          "use": "Encounter quality; payment-integrity edit",
          "caveat": "Legitimate for FQHC, facility, and home-based services in some states",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.2 BillingEntity nodes"
        },
        {
          "name": "Unaffiliated rendering share (observed_only P–B edges / all)",
          "high": "Bills for providers not on its roster",
          "low": "Roster covers billing",
          "meaning": null,
          "use": "Credentialing gap; possible identity misuse",
          "caveat": "Roster lag for new hires; check observed_before_effective",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.2 BillingEntity nodes"
        },
        {
          "name": "Roster churn (share of providers new or departed in 6 months)",
          "high": "High turnover",
          "low": "Stable",
          "meaning": null,
          "use": "Shell signature when combined with young age",
          "caveat": "Staffing-model groups (urgent care, locums) churn legitimately",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.2 BillingEntity nodes"
        },
        {
          "name": "Entity age (months since first claim)",
          "high": "Established",
          "low": "New",
          "meaning": null,
          "use": "Young + immediate high volume triggers the succession check (00 §6.3 new-entity ramp)",
          "caveat": "Mergers create new TINs for old practices",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.2 BillingEntity nodes"
        },
        {
          "name": "Address risk mix (share of sites residential, CMRA, PO-box-like)",
          "high": "Bills from non-clinical addresses",
          "low": "Clinical addresses",
          "meaning": null,
          "use": "Site-visit trigger",
          "caveat": "Telehealth-only and home-based agencies may use administrative offices legitimately",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.2 BillingEntity nodes"
        },
        {
          "name": "PageRank",
          "high": "Tracks degree",
          "low": "Tracks degree",
          "meaning": null,
          "use": "None",
          "caveat": "As for Provider",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.2 BillingEntity nodes"
        },
        {
          "name": "Personalized PageRank (adverse seeds)",
          "high": "Shares providers or sites with adverse entities",
          "low": "Distant",
          "meaning": null,
          "use": "SIU queue; enhanced credentialing for new entities",
          "caveat": "Hub leakage; prune staffing hubs",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.2 BillingEntity nodes"
        },
        {
          "name": "Betweenness",
          "high": "Links otherwise separate provider / site clusters",
          "low": "—",
          "meaning": null,
          "use": "Staffing companies, management services organizations, IPAs",
          "caveat": "Hospitals bridge legitimately; residualize by org type",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.2 BillingEntity nodes"
        },
        {
          "name": "Articulation point; bridge edges",
          "high": "Removal disconnects sites or providers from any billing route",
          "low": "—",
          "meaning": null,
          "use": "Contract termination impact",
          "caveat": "Interpret only on the pruned graph",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.2 BillingEntity nodes"
        },
        {
          "name": "Bipartite redundancy (Latapy) on the P–B layer",
          "high": "Its providers also co-occur under other shared BEs",
          "low": "Its providers share no other BE",
          "meaning": null,
          "use": "Sister-entity signal",
          "caveat": "Requires multi-affiliated providers",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.2 BillingEntity nodes"
        },
        {
          "name": "Roster precision / recall (declared vs observed)",
          "high": "Accurate roster",
          "low": "Low precision = padded or stale roster; low recall = unrostered billing",
          "meaning": null,
          "use": "Delegated-roster QA",
          "caveat": "Low-volume specialties look padded unless silence probability is applied",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.2 BillingEntity nodes"
        },
        {
          "name": "Community / org_family_id (from §4.3, §4.4)",
          "high": "Member of a multi-TIN cluster",
          "low": "Standalone",
          "meaning": null,
          "use": "True-organization candidate",
          "caveat": "Communities need a profile to mean anything (§7)",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.2 BillingEntity nodes"
        },
        {
          "name": "Degree to BE at suite level (co-tenants)",
          "high": "Many entities bill from one suite",
          "low": "Single tenant",
          "meaning": null,
          "use": "Address-clustering screen",
          "caveat": "Building-level degree is high for medical office buildings and campuses by design; compare suite-level degree within building type",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 ServiceLocation nodes"
        },
        {
          "name": "Degree to Provider",
          "high": "Large site",
          "low": "Small or silent",
          "meaning": null,
          "use": "Observed site capacity for adequacy",
          "caveat": "Campuses dwarf everything; keep them in the institutional layer",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 ServiceLocation nodes"
        },
        {
          "name": "Tenant churn (BEs starting or ending at the suite per 12 months)",
          "high": "Address reuse",
          "low": "Stable tenancy",
          "meaning": null,
          "use": "Successive shells at one address",
          "caveat": "Shared-office leasing churns legitimately",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 ServiceLocation nodes"
        },
        {
          "name": "Declared-only share (listings with no observed activity)",
          "high": "Ghost location",
          "low": "Listings confirmed",
          "meaning": null,
          "use": "Directory accuracy; adequacy recount",
          "caveat": "Run-out; low-volume specialties",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 ServiceLocation nodes"
        },
        {
          "name": "Address-type flags (CMRA, residential, PO-box-like)",
          "high": "Non-clinical address",
          "low": "Clinical",
          "meaning": null,
          "use": "Risk feature; enrollment site visit",
          "caveat": "Bounded by standardization quality",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 ServiceLocation nodes"
        },
        {
          "name": "Betweenness / articulation",
          "high": "Site joins two otherwise separate organizations",
          "low": "—",
          "meaning": null,
          "use": "Shared facility (ASC, imaging center) linking systems, or a common-control hub",
          "caveat": "Hospital campuses dominate unless separated",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 ServiceLocation nodes"
        },
        {
          "name": "Personalized PageRank",
          "high": "Near adverse seeds",
          "low": "Far",
          "meaning": null,
          "use": "Site-visit prioritization",
          "caveat": "Leakage through large buildings",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 ServiceLocation nodes"
        },
        {
          "name": "P–B–L triangle closure at the site",
          "high": "Tenants' providers are on tenants' rosters",
          "low": "Providers render here under BEs that do not otherwise use the site",
          "meaning": null,
          "use": "Arrangements to inspect",
          "caveat": "Locums and hospital-based groups create open wedges legitimately",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 ServiceLocation nodes"
        }
      ],
      "doc": "02",
      "parents": [],
      "edgeParents": [
        "RENDERED_BY",
        "BILLED_BY",
        "AT_LOCATION"
      ],
      "virtualParents": [],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "pat",
            "col": "L"
          },
          {
            "id": "oka",
            "col": "L"
          },
          {
            "id": "lin",
            "col": "L"
          },
          {
            "id": "rey",
            "col": "L"
          },
          {
            "id": "c3101",
            "col": "C",
            "hub": 1
          },
          {
            "id": "c3103",
            "col": "C",
            "hub": 1
          },
          {
            "id": "c3104",
            "col": "C",
            "hub": 1
          },
          {
            "id": "c3105",
            "col": "C",
            "hub": 1
          },
          {
            "id": "c3106",
            "col": "C",
            "hub": 1
          },
          {
            "id": "c3107",
            "col": "C",
            "hub": 1
          },
          {
            "id": "c3108",
            "col": "C",
            "hub": 1
          },
          {
            "id": "be1",
            "col": "R"
          },
          {
            "id": "be2",
            "col": "R"
          },
          {
            "id": "be3",
            "col": "R"
          },
          {
            "id": "slE",
            "col": "R"
          },
          {
            "id": "slM",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "c3101",
            "t": "pat",
            "rel": "RENDERED_BY",
            "label": "RENDERED_BY"
          },
          {
            "s": "c3101",
            "t": "be1",
            "rel": "BILLED_BY",
            "label": "BILLED_BY"
          },
          {
            "s": "c3101",
            "t": "slE",
            "rel": "AT_LOCATION",
            "label": "AT_LOCATION"
          },
          {
            "s": "c3103",
            "t": "oka",
            "rel": "RENDERED_BY",
            "label": "RENDERED_BY"
          },
          {
            "s": "c3103",
            "t": "be1",
            "rel": "BILLED_BY",
            "label": "BILLED_BY"
          },
          {
            "s": "c3103",
            "t": "slE",
            "rel": "AT_LOCATION",
            "label": "AT_LOCATION"
          },
          {
            "s": "c3104",
            "t": "oka",
            "rel": "RENDERED_BY",
            "label": "RENDERED_BY"
          },
          {
            "s": "c3104",
            "t": "be1",
            "rel": "BILLED_BY",
            "label": "BILLED_BY"
          },
          {
            "s": "c3104",
            "t": "slM",
            "rel": "AT_LOCATION",
            "label": "AT_LOCATION"
          },
          {
            "s": "c3105",
            "t": "lin",
            "rel": "RENDERED_BY",
            "label": "RENDERED_BY"
          },
          {
            "s": "c3105",
            "t": "be2",
            "rel": "BILLED_BY",
            "label": "BILLED_BY"
          },
          {
            "s": "c3105",
            "t": "slM",
            "rel": "AT_LOCATION",
            "label": "AT_LOCATION"
          },
          {
            "s": "c3106",
            "t": "rey",
            "rel": "RENDERED_BY",
            "label": "RENDERED_BY"
          },
          {
            "s": "c3106",
            "t": "be2",
            "rel": "BILLED_BY",
            "label": "BILLED_BY"
          },
          {
            "s": "c3106",
            "t": "slM",
            "rel": "AT_LOCATION",
            "label": "AT_LOCATION"
          },
          {
            "s": "c3107",
            "t": "rey",
            "rel": "RENDERED_BY",
            "label": "RENDERED_BY"
          },
          {
            "s": "c3107",
            "t": "be3",
            "rel": "BILLED_BY",
            "label": "BILLED_BY"
          },
          {
            "s": "c3107",
            "t": "slM",
            "rel": "AT_LOCATION",
            "label": "AT_LOCATION"
          },
          {
            "s": "c3108",
            "t": "lin",
            "rel": "RENDERED_BY",
            "label": "RENDERED_BY"
          },
          {
            "s": "c3108",
            "t": "be3",
            "rel": "BILLED_BY",
            "label": "BILLED_BY"
          },
          {
            "s": "c3108",
            "t": "slM",
            "rel": "AT_LOCATION",
            "label": "AT_LOCATION"
          }
        ],
        "note": "one hyperedge per claim"
      },
      "legend": [
        {
          "rel": "RENDERED_BY"
        },
        {
          "rel": "BILLED_BY"
        },
        {
          "rel": "AT_LOCATION"
        }
      ]
    },
    {
      "id": "ref.base_refers_to",
      "family": "ref",
      "tier": 1,
      "derivation": "promoted_relation",
      "derivationLabel": "promoted relation",
      "viewKind": "base",
      "parentIds": [
        "edge:REFERS_TO"
      ],
      "shape": "directed-unipartite",
      "nodeTypes": [
        "Provider"
      ],
      "edgeTypes": [
        "REFERS_TO"
      ],
      "rel": "REFERS_TO",
      "relPairs": null,
      "relHub": null,
      "relAlt": null,
      "edgeMeaning": "Derived Provider -REFERS_TO-> Provider, weighted by referred members (03 §2).",
      "directed": true,
      "restricted": false,
      "notes": "Directed. variant = derivation method: M1 explicit, M2 auth-linked, M3 inferred sequential (the construction of care.prov_prov_seq), M4 order (03 §2.3). level = provider only; BillingEntity and system rows are ref.be_be_flow. plan_id key. Edge attribute plan_overlap_jaccard (03 V9)",
      "tellsUs": "Derived Provider -REFERS_TO-> Provider, weighted by referred members (03 §2).",
      "tellsUsSource": "edge definition",
      "metrics": [
        {
          "name": "Out-degree (distinct targets)",
          "high": "Referrer spreads members across many targets",
          "low": "Sends to few targets, or none",
          "meaning": null,
          "use": "PCP referral breadth. High volume with low out-degree signals concentration (SIU)",
          "caveat": "Scales with panel size; residualize",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Out-strength (members referred out)",
          "high": "Refers many members out",
          "low": "Manages care in-house, or low volume",
          "meaning": null,
          "use": "Refer-out rate per assigned member (PCP behavior)",
          "caveat": "Needs a denominator (assigned panel or visits). M3 inflates it for panels of high utilizers",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "In-degree (distinct referrers)",
          "high": "Many providers send members here",
          "low": "Few referrers, or volume is self-generated",
          "meaning": null,
          "use": "Specialist reach; feasibility of substitution",
          "caveat": "Hospital-based targets are high by artifact (filtered in 2.9)",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "In-strength (members received)",
          "high": "High referred demand",
          "low": "Volume is walk-in or self-referred",
          "meaning": null,
          "use": "Demand on capacity; contract leverage. OON in-strength = leakage sink",
          "caveat": "Demand, not capacity",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Paid-weighted in-strength",
          "high": "High downstream dollars",
          "low": "—",
          "meaning": null,
          "use": "Contract negotiation; leakage dollars",
          "caveat": "Heavy-tailed: one transplant can dominate",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Out-concentration (HHI of share_out)",
          "high": "Referrer sends most members to one target",
          "low": "Spread out",
          "meaning": null,
          "use": "SIU (steering to an owned entity); steerage leverage",
          "caveat": "Mechanically high at small out-degree. Require n_members ≥ 10, and residualize (a rural PCP may have one cardiologist)",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "In-dependence (max share_in)",
          "high": "Target depends on one referrer",
          "low": "Diversified referral base",
          "meaning": null,
          "use": "SIU (captive referral source); contract risk if the referrer leaves",
          "caveat": "Unstable for small targets",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Leakage rate (OON share of out-strength, per plan)",
          "high": "Referrer's members go OON",
          "low": "Flow stays in-network",
          "meaning": null,
          "use": "Provider engagement; leakage",
          "caveat": "Residualize on in-network availability in the county; split by OON class",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "PageRank (p_ij, damping 0.85)",
          "high": "Referral flow accumulates here, including second-hop flow",
          "low": "Rarely reached",
          "meaning": null,
          "use": "\"Where care flows\"; regional magnets",
          "caveat": "Close to in-strength in shallow graphs. Dangling targets and the teleport choice change its meaning",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Personalized PageRank (seed = in-network PCPs in a county or plan, weighted by assigned panel)",
          "high": "Where the seed's members end up",
          "low": "Unreachable from the seed",
          "meaning": null,
          "use": "Leakage sinks per county; blast radius of a contract loss",
          "caveat": "Results depend on the seed; always report the seed",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "HITS hub",
          "high": "Sends members to high-authority targets",
          "low": "—",
          "meaning": null,
          "use": "Referrers who control flow to key specialists (steerage levers)",
          "caveat": "Approximates the top singular vector; locks onto the densest block (the tightly-knit-community effect)",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "HITS authority",
          "high": "Receives from strong hubs",
          "low": "—",
          "meaning": null,
          "use": "Key specialists. OON authorities = leakage sinks with a broad referrer base",
          "caveat": "Same caveat; compute per specialty family",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Node betweenness (directed, d_ij)",
          "high": "Lies on many most-probable referral paths",
          "low": "—",
          "meaning": null,
          "use": "Gatekeepers; referral brokers (for example a cardiologist routing to electrophysiology or surgery)",
          "caveat": "Topological paths may not be real member paths (see the prose below). Approximate at scale",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Flow-through share (from member chains, view V11)",
          "high": "Share of multi-hop member chains passing through the node",
          "low": "—",
          "meaning": null,
          "use": "True gatekeepers and bottlenecks",
          "caveat": "Requires the chain view; sparse",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Edge betweenness",
          "high": "Edge connects otherwise separate referral regions",
          "low": "—",
          "meaning": null,
          "use": "Inter-market bridges (rural PCP → tertiary center); contract-loss impact",
          "caveat": "Same path caveat; unstable on sparse edges",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Dominator status (from a super-source of the county's in-network PCPs to a super-sink of specialty S, per plan subgraph)",
          "high": "Every in-network route to S passes through this node",
          "low": "—",
          "meaning": null,
          "use": "Single point of failure for adequacy",
          "caveat": "The directed analogue of an articulation point. Depends on pruning",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Articulation point / bridge (symmetrized plan × county subgraph)",
          "high": "Removing it disconnects the graph",
          "low": "—",
          "meaning": null,
          "use": "Sole in-network bridge in a county",
          "caveat": "The undirected version loses direction; prefer dominators where direction matters",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Harmonic in-closeness",
          "high": "Reachable in few hops from many referrers",
          "low": "—",
          "meaning": null,
          "use": "Specialist accessibility",
          "caveat": "Close to in-degree in a shallow graph. Classic closeness is invalid on disconnected graphs, so use harmonic",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Harmonic out-closeness",
          "high": "Referrer reaches many targets in few hops",
          "low": "—",
          "meaning": null,
          "use": "How integrated a referrer is",
          "caveat": "Same",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Eigenvector centrality",
          "high": "—",
          "low": "—",
          "meaning": null,
          "use": "Not recommended",
          "caveat": "Degenerate on directed graphs that are not strongly connected (mass collapses to sinks or zero). Use PageRank or Katz",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Katz centrality",
          "high": "Reached by many short walks",
          "low": "—",
          "meaning": null,
          "use": "Optional alternative to PageRank",
          "caveat": "Sensitive to tuning α",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Reciprocity (node, edge, graph)",
          "high": "Mutual referrals",
          "low": "One-way flow",
          "meaning": null,
          "use": "PCP↔specialist co-management is normal. Specialist↔specialist ping-pong, or reciprocity between same-owner entities, suggests a loop or an SIU lead",
          "caveat": "M3 creates artificial back-edges (return to PCP). Compute on M1/M2 only, or exclude returns to a prior provider",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Directed clustering / triad census",
          "high": "Rich local structure",
          "low": "—",
          "meaning": null,
          "use": "030T feed-forward triads (PCP→cardio, PCP→imaging, cardio→imaging) are coherent pathways. 030C cycles are clinically rare and flag loops or SIU leads",
          "caveat": "Compare to the configuration null; counts are small",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Triangle count (symmetrized)",
          "high": "Dense local referral cluster",
          "low": "—",
          "meaning": null,
          "use": "Care-team cohesion",
          "caveat": "Duplicates 01's shared-patient clustering; this doc relies on triad types",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "k-core / D-core (k_in, k_out)",
          "high": "Inside a dense core of mutual referrers",
          "low": "Periphery",
          "meaning": null,
          "use": "Regional referral core. Unusual cores among low-volume providers suggest SIU leads",
          "caveat": "A large metro's core is expected",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Community (Infomap on the directed w_mem graph)",
          "high": "—",
          "low": "—",
          "meaning": null,
          "use": "Referral markets where flow stays; compare against the contract footprint",
          "caveat": "Infomap models flow; Louvain/Leiden on the symmetrized graph model density. Profile every community",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Modularity / Infomap codelength savings",
          "high": "Strong market structure",
          "low": "Little structure",
          "meaning": null,
          "use": "How partitioned the market is; feasibility of a narrow network",
          "caveat": "Resolution limit; do not compare across graphs of different sizes",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "SCC membership and size",
          "high": "In a mutually reachable set",
          "low": "DAG-like, one-way flow",
          "meaning": null,
          "use": "Small SCCs (2–5 nodes) with high internal flow suggest loops. A giant SCC is normal in metros",
          "caveat": "M3 back-edges inflate SCCs",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "WCC",
          "high": "—",
          "low": "Isolated island",
          "meaning": null,
          "use": "Islands such as an Indian health care provider, a carved-out behavioral health network, or a single-system enclave",
          "caveat": "Data gaps also create islands",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Mixing matrix / assortativity by specialty",
          "high": "—",
          "low": "—",
          "meaning": null,
          "use": "Expected to be disassortative (PCP→specialist). Deviations matter, such as specialist→same-specialty flow",
          "caveat": "A single r hides structure; report the matrix",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Mixing by network status",
          "high": "In→in flow",
          "low": "In→OON flow",
          "meaning": null,
          "use": "Network coherence per plan",
          "caveat": "Condition on in-network availability",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Mixing by system",
          "high": "Intra-system referral",
          "low": "Cross-system referral",
          "meaning": null,
          "use": "System retention; vertical integration",
          "caveat": "Integrated systems refer internally for legitimate reasons",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Degree assortativity",
          "high": "Large referrers send to large targets",
          "low": "—",
          "meaning": null,
          "use": "Market concentration",
          "caveat": "Weak signal",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Time-to-visit p50/p90",
          "high": "Slow access",
          "low": "Fast access",
          "meaning": null,
          "use": "Access proxy; triangulates the 42 CFR 438.68(e) wait-time standards",
          "caveat": "Realized time is not appointment availability. Only completed referrals are visible. M3 is truncated at N",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Referral completion rate (M2: auth approved, no target claim within 60 days)",
          "high": "Most authorized referrals are completed",
          "low": "Authorized care not delivered",
          "meaning": null,
          "use": "Access failures that claims alone cannot show",
          "caveat": "Only covers M2",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Shortest path (hops, d_ij, or miles) from the member's assigned PCP to the nearest in-network target of specialty S",
          "high": "Far from in-network access",
          "low": "Close",
          "meaning": null,
          "use": "Per-member adequacy; finding cases where the OON path is shorter than the in-network path",
          "caveat": "Hop counts are about 1; geographic distance plus time-to-visit carry more meaning",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Max-flow / min-cut (super-source county PCPs → super-sink specialty; capacity = observed in-network in-strength)",
          "high": "Headroom",
          "low": "Binding cut set",
          "meaning": null,
          "use": "Adequacy headroom; which providers are the binding constraint",
          "caveat": "Observed volume is not capacity; label it a proxy",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Link-prediction score (Adamic–Adar over co-referrer neighbors; positive gravity expectation with no observed edge)",
          "high": "Likely edge that does not yet exist",
          "low": "—",
          "meaning": null,
          "use": "Steerage targets; future leakage",
          "caveat": "A prediction is not a recommendation; quality is not in this graph",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Graph-level: density, OON flow share (members and dollars), giant SCC share, reciprocity, Gini of in-strength, number of communities, M1 share, median time-to-visit",
          "high": "—",
          "low": "—",
          "meaning": null,
          "use": "Executive KPIs per plan × window",
          "caveat": "Compare only graphs of similar size and window",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Plan overlap on referral edges",
          "high": "Whether the referral habit is portable across products",
          "low": null,
          "meaning": "Whether the referral habit is portable across products",
          "use": null,
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false,
          "edgeAttribute": "plan_overlap_jaccard",
          "group": "Edge attribute plan_overlap_jaccard (03 §V9)"
        },
        {
          "name": "Zero-overlap referral edges for the member's product",
          "high": "Structural leakage: the referrer's usual target is never in-network for this product",
          "low": null,
          "meaning": "Structural leakage: the referrer's usual target is never in-network for this product",
          "use": null,
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false,
          "edgeAttribute": "plan_overlap_jaccard",
          "group": "Edge attribute plan_overlap_jaccard (03 §V9)"
        },
        {
          "name": "Share of a referrer's flow to fully overlapping targets",
          "high": "Product-switch continuity for the referrer's patients",
          "low": null,
          "meaning": "Product-switch continuity for the referrer's patients",
          "use": null,
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false,
          "edgeAttribute": "plan_overlap_jaccard",
          "group": "Edge attribute plan_overlap_jaccard (03 §V9)"
        }
      ],
      "doc": "03",
      "parents": [],
      "edgeParents": [
        "REFERS_TO"
      ],
      "virtualParents": [],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "pat",
            "col": "L"
          },
          {
            "id": "lin",
            "col": "L"
          },
          {
            "id": "oka",
            "col": "R"
          },
          {
            "id": "rey",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "pat",
            "t": "oka",
            "rel": "REFERS_TO",
            "label": "REFERS_TO · 2 members",
            "short": "2 members",
            "w": 2,
            "dir": 1
          },
          {
            "s": "pat",
            "t": "lin",
            "rel": "REFERS_TO",
            "label": "REFERS_TO · 1 member",
            "short": "1 member",
            "w": 1,
            "dir": 1
          },
          {
            "s": "oka",
            "t": "lin",
            "rel": "REFERS_TO",
            "label": "REFERS_TO · 1 member",
            "short": "1 member",
            "w": 1,
            "dir": 1
          },
          {
            "s": "lin",
            "t": "oka",
            "rel": "REFERS_TO",
            "label": "REFERS_TO · 1 member",
            "short": "1 member",
            "w": 1,
            "dir": 1
          },
          {
            "s": "rey",
            "t": "oka",
            "rel": "REFERS_TO",
            "label": "REFERS_TO · 1 member",
            "short": "1 member",
            "w": 1,
            "dir": 1
          },
          {
            "s": "rey",
            "t": "lin",
            "rel": "REFERS_TO",
            "label": "REFERS_TO · 1 member",
            "short": "1 member",
            "w": 1,
            "dir": 1
          }
        ],
        "note": "weight = distinct members referred (w_mem)"
      }
    },
    {
      "id": "ref.referrer_target_bipartite",
      "family": "ref",
      "tier": 1,
      "derivation": "role_split",
      "derivationLabel": "role split",
      "viewKind": "base",
      "parentIds": [
        "ref.base_refers_to"
      ],
      "shape": "role-split bipartite",
      "nodeTypes": [
        "Provider",
        "Provider"
      ],
      "edgeTypes": [
        "REFERS_TO"
      ],
      "rel": "REFERS_TO",
      "relPairs": null,
      "relHub": null,
      "relAlt": null,
      "edgeMeaning": "V1: each provider appears twice, once as referrer and once as target; the edge is REFERS_TO. Its one-mode projections are V2 (co-referral) and V3 (co-referrer) (03 §V1).",
      "directed": true,
      "restricted": false,
      "notes": "V1: the role-split double cover of ref.base_refers_to; its one-mode projections are V2 and V3. Weights and pruning as the base; materialization = in_memory",
      "tellsUs": "Each provider appears twice: once as a sender (src:npi) and once as a receiver (dst:npi). The edge is the same as REFERS_TO.",
      "tellsUsSource": "handbook",
      "metrics": [
        {
          "name": "Sender degree / receiver degree",
          "high": "Out-degree / in-degree",
          "low": null,
          "meaning": "Out-degree / in-degree",
          "use": null,
          "caveat": "Identical to base",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Bipartite clustering",
          "high": "Overlap in referral portfolios",
          "low": null,
          "meaning": "Overlap in referral portfolios",
          "use": null,
          "caveat": "Use V2/V3 instead for interpretation",
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "doc": "03",
      "parents": [
        "ref.base_refers_to"
      ],
      "edgeParents": [],
      "virtualParents": [],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "src:pat",
            "col": "L",
            "ref": "pat",
            "role": "referrer"
          },
          {
            "id": "src:oka",
            "col": "L",
            "ref": "oka",
            "role": "referrer"
          },
          {
            "id": "src:lin",
            "col": "L",
            "ref": "lin",
            "role": "referrer"
          },
          {
            "id": "src:rey",
            "col": "L",
            "ref": "rey",
            "role": "referrer"
          },
          {
            "id": "dst:oka",
            "col": "R",
            "ref": "oka",
            "role": "target"
          },
          {
            "id": "dst:lin",
            "col": "R",
            "ref": "lin",
            "role": "target"
          }
        ],
        "edges": [
          {
            "s": "src:pat",
            "t": "dst:oka",
            "rel": "REFERS_TO",
            "label": "REFERS_TO · 2 members",
            "short": "2 members",
            "w": 2,
            "dir": 1
          },
          {
            "s": "src:pat",
            "t": "dst:lin",
            "rel": "REFERS_TO",
            "label": "REFERS_TO · 1 member",
            "short": "1 member",
            "w": 1,
            "dir": 1
          },
          {
            "s": "src:oka",
            "t": "dst:lin",
            "rel": "REFERS_TO",
            "label": "REFERS_TO · 1 member",
            "short": "1 member",
            "w": 1,
            "dir": 1
          },
          {
            "s": "src:lin",
            "t": "dst:oka",
            "rel": "REFERS_TO",
            "label": "REFERS_TO · 1 member",
            "short": "1 member",
            "w": 1,
            "dir": 1
          },
          {
            "s": "src:rey",
            "t": "dst:oka",
            "rel": "REFERS_TO",
            "label": "REFERS_TO · 1 member",
            "short": "1 member",
            "w": 1,
            "dir": 1
          },
          {
            "s": "src:rey",
            "t": "dst:lin",
            "rel": "REFERS_TO",
            "label": "REFERS_TO · 1 member",
            "short": "1 member",
            "w": 1,
            "dir": 1
          }
        ],
        "note": "each provider appears once as referrer and once as target"
      }
    },
    {
      "id": "pp.base_prov_proc",
      "family": "pp",
      "tier": 1,
      "derivation": "base_collapse",
      "derivationLabel": "bipartite / k-partite collapse",
      "viewKind": "base",
      "parentIds": [
        "edge:BILLS_PROC"
      ],
      "shape": "bipartite",
      "nodeTypes": [
        "Provider",
        "Procedure"
      ],
      "edgeTypes": [
        "BILLS_PROC"
      ],
      "rel": "BILLS_PROC",
      "relPairs": null,
      "relHub": null,
      "relAlt": null,
      "edgeMeaning": "Provider bills the procedure: Claim -RENDERED_BY-> Provider with Claim -HAS_PROC-> Procedure (04 §2).",
      "directed": false,
      "restricted": false,
      "notes": "RENDERED_BY + HAS_PROC collapsed (04 §2.2); 4.1 variants are variant values",
      "tellsUs": "Provider bills the procedure: Claim -RENDERED_BY-> Provider with Claim -HAS_PROC-> Procedure (04 §2).",
      "tellsUsSource": "edge definition",
      "metrics": [
        {
          "name": "Degree over Procedure (distinct codes)",
          "high": "Broad scope of services",
          "low": "Narrow, focused practice",
          "meaning": null,
          "use": "Scope vs declared specialty; generalist vs procedural specialist",
          "caveat": "Scales with volume and multi-POS practice; compare only after residualizing on volume band",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider-side metrics"
        },
        {
          "name": "Degree over Diagnosis (distinct CCSR)",
          "high": "Broad patient problems (PCP-like)",
          "low": "Focused problem set (subspecialty, single-service vendors)",
          "meaning": null,
          "use": "Patient-mix characterization; acuity adjustment input",
          "caveat": "Coding habits (number of dx per claim) inflate it",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider-side metrics"
        },
        {
          "name": "Strength (members, std_amount)",
          "high": "Large panel / resource use",
          "low": "Small panel",
          "meaning": null,
          "use": "Impact sizing; volume band for peer cell",
          "caveat": "Pure size; never rank on it alone",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider-side metrics"
        },
        {
          "name": "Intensity (services/members, units/services)",
          "high": "More services or units per patient than peers",
          "low": "Fewer",
          "meaning": null,
          "use": "Intensity outliers (therapy units, ABA, behavioral health H-codes)",
          "caveat": "Legitimate for complex populations; residualize on dx mix",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider-side metrics"
        },
        {
          "name": "Entropy / HHI over procedures",
          "high": "Diffuse mix (high entropy) or concentration (high HHI)",
          "low": "Opposite",
          "meaning": null,
          "use": "Specialization; sudden entropy drop = narrowing to a few lucrative codes",
          "caveat": "Normalize by log(degree); compare within peer cell",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider-side metrics"
        },
        {
          "name": "Diversification (codes with RCA_peer ≥ 1) and average ubiquity of those codes",
          "high": "Many codes billed more than peers; codes few others bill",
          "low": "Billing like the average peer",
          "meaning": null,
          "use": "\"Bills rare things heavily\" detector",
          "caveat": "Subspecialists legitimately bill rare codes",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider-side metrics"
        },
        {
          "name": "Peer typicality (cosine of TF-IDF vector to leave-one-out peer centroid, as percentile)",
          "high": "Behaves like stated peers",
          "low": "Billing outside peer group",
          "meaning": null,
          "use": "Core SIU/payment-integrity screen (Section 5.1)",
          "caveat": "Only as good as the peer cell; low typicality in a heterogeneous specialty is expected",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider-side metrics"
        },
        {
          "name": "Fingerprint drift (JSD between consecutive windows)",
          "high": "Practice changed",
          "low": "Stable",
          "meaning": null,
          "use": "Emerging schemes; new service lines; acquisitions",
          "caveat": "Coding-rule changes move everyone; compare with peer-cell drift",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider-side metrics"
        },
        {
          "name": "Personalized PageRank (seeded on known cases or a code set)",
          "high": "Close in billing space to the seed",
          "low": "Far",
          "meaning": null,
          "use": "\"More like this case\" lead lists for SIU",
          "caveat": "Inherits seed bias; seeds are prior investigations, not ground truth",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider-side metrics"
        },
        {
          "name": "HITS hub score",
          "high": "Bills many \"authoritative\" (core) codes",
          "low": "Bills peripheral codes",
          "meaning": null,
          "use": "Identifies archetypal generalists (the bipartite analog of Hidalgo's method of reflections)",
          "caveat": "On unpruned graphs dominated by E/M and labs",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider-side metrics"
        },
        {
          "name": "Betweenness (on pruned/backbone bipartite)",
          "high": "Connects otherwise separate code communities",
          "low": "Lives inside one practice style",
          "meaning": null,
          "use": "Multi-specialty practice or someone moving into a new line of business",
          "caveat": "Expensive; sensitive to pruning; use sampled approximation",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider-side metrics"
        },
        {
          "name": "Bipartite clustering / redundancy (Latapy et al.)",
          "high": "Their code combinations are also billed together by others",
          "low": "Idiosyncratic combination of codes",
          "meaning": null,
          "use": "\"Unusual bundle of services\" signal",
          "caveat": "Low for genuine subspecialists with small peer sets",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider-side metrics"
        },
        {
          "name": "(α,β)-core number",
          "high": "Billing in the dense mainstream core",
          "low": "Periphery",
          "meaning": null,
          "use": "Pruning; mainstream vs fringe practice",
          "caveat": "Core membership tracks volume",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider-side metrics"
        },
        {
          "name": "Nestedness contribution",
          "high": "Bills subsets of what generalists bill (expected)",
          "low": "Bills specialized codes without the common prerequisite codes peers bill first",
          "meaning": null,
          "use": "\"Treatment without assessment\" pattern (e.g., ABA treatment without 97151 assessment)",
          "caveat": "Requires a nested baseline; some referral-only practices legitimately skip prerequisites",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider-side metrics"
        },
        {
          "name": "Link-prediction surprise (volume-weighted mean of 1 − p(edge) over billed codes)",
          "high": "Bills codes their peers' structure does not predict",
          "low": "Predictable billing",
          "meaning": null,
          "use": "Outlier screen complementary to typicality",
          "caveat": "Model-dependent (matrix factorization vs neighbor scores)",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider-side metrics"
        },
        {
          "name": "Expected-but-absent count (high p(edge) codes not billed)",
          "high": "Missing services peers routinely bill",
          "low": "Complete fingerprint",
          "meaning": null,
          "use": "Encounter under-reporting by capitated providers (Section 5.8); referral-out patterns",
          "caveat": "Benefit carve-outs by state create structural absences",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider-side metrics"
        },
        {
          "name": "Component / community id",
          "high": "—",
          "low": "—",
          "meaning": null,
          "use": "Empirical specialty; peer group for second-frame residuals",
          "caveat": "Communities are unstable at resolution boundaries; report consensus stability",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider-side metrics"
        },
        {
          "name": "Degree (ubiquity: distinct providers billing)",
          "high": "Common service",
          "low": "Rare service",
          "meaning": null,
          "use": "IDF weighting; pruning ubiquitous codes",
          "caveat": "Ubiquity varies by state benefit design",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.2 Procedure-side metrics"
        },
        {
          "name": "Strength (members, std_amount)",
          "high": "High-volume or high-cost code",
          "low": "Low",
          "meaning": null,
          "use": "Prioritize review where dollars are",
          "caveat": "Dominated by E/M, labs, high-cost drugs",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.2 Procedure-side metrics"
        },
        {
          "name": "Provider concentration (top-1 share, HHI across providers)",
          "high": "Volume concentrated in few providers",
          "low": "Spread evenly",
          "meaning": null,
          "use": "Low-degree, high-concentration, high-volume code = outlier candidate",
          "caveat": "One legitimate regional center can be the only biller (e.g., a pediatric subspecialty)",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.2 Procedure-side metrics"
        },
        {
          "name": "Specialty spread (entropy of declared specialties billing it)",
          "high": "Billed across many specialties",
          "low": "Owned by one specialty",
          "meaning": null,
          "use": "Codes shared across specialties are where scope creep and misuse hide",
          "caveat": "Some codes are legitimately cross-specialty (ultrasound guidance, injections)",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.2 Procedure-side metrics"
        },
        {
          "name": "Betweenness (backbone)",
          "high": "Bridges service-line communities",
          "low": "Inside one service line",
          "meaning": null,
          "use": "Watch-list codes for cross-specialty billing",
          "caveat": "Hub codes dominate if not pruned",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.2 Procedure-side metrics"
        },
        {
          "name": "Redundancy / clustering",
          "high": "Its billers form a coherent group",
          "low": "Billed by unrelated provider types",
          "meaning": null,
          "use": "Low redundancy + rising volume = code being adopted outside its home specialty",
          "caveat": "Low-volume codes have noisy estimates",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.2 Procedure-side metrics"
        },
        {
          "name": "HITS authority / eigenvector",
          "high": "Core service of the network",
          "low": "Peripheral",
          "meaning": null,
          "use": "Defines the \"standard set\" for nestedness",
          "caveat": "Collapses to volume without pruning",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.2 Procedure-side metrics"
        },
        {
          "name": "Articulation point (backbone)",
          "high": "Removing it disconnects a provider group from the rest",
          "low": "—",
          "meaning": null,
          "use": "Identifies codes that alone tie a small cluster to the network (often a scheme's \"cover\" code)",
          "caveat": "Fragile to pruning thresholds",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.2 Procedure-side metrics"
        },
        {
          "name": "Adoption growth (Δ degree, Δ strength QoQ)",
          "high": "Rapid new adoption",
          "low": "Stable",
          "meaning": null,
          "use": "Emerging scheme detection; new benefit or code effective date",
          "caveat": "New codes and policy changes cause legitimate jumps",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.2 Procedure-side metrics"
        },
        {
          "name": "Overlay: denial rate, PA-required flag (from 06)",
          "high": "Frequently denied or PA-gated",
          "low": "—",
          "meaning": null,
          "use": "Prioritization; PA rule tuning",
          "caveat": "Overlay only; structure is owned by 06",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.2 Procedure-side metrics"
        },
        {
          "name": "share (of provider volume)",
          "high": "Code is a large part of this provider's work",
          "low": "Minor",
          "meaning": null,
          "use": "Fingerprint vector",
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.4 Edge-level metrics (provider–code)"
        },
        {
          "name": "rca_peer",
          "high": "Billed far more than peers",
          "low": "Billed less than peers (or not at all)",
          "meaning": null,
          "use": "The most explainable outlier statistic (\"bills code X at 40× peers\")",
          "caveat": "Inflated at small volume; use shrunk_log_ratio for ranking",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.4 Edge-level metrics (provider–code)"
        },
        {
          "name": "pearson_resid / z within peer cell",
          "high": "Statistically unexpected volume",
          "low": "Expected",
          "meaning": null,
          "use": "Ranked lead lists",
          "caveat": "Needs FDR control",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.4 Edge-level metrics (provider–code)"
        },
        {
          "name": "lp_surprise",
          "high": "Edge not predicted by structure",
          "low": "Predicted",
          "meaning": null,
          "use": "New or unusual services",
          "caveat": "Model-dependent",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.4 Edge-level metrics (provider–code)"
        },
        {
          "name": "Disparity-filter p-value (bipartite variant)",
          "high": "—",
          "low": "Low p = edge weight is significant for that node",
          "meaning": null,
          "use": "Backbone extraction (Serrano et al. 2009)",
          "caveat": "Per-node null; ignores peer context",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.4 Edge-level metrics (provider–code)"
        },
        {
          "name": "delta_share_qoq, first_seen",
          "high": "Rapid change, new edge",
          "low": "Stable",
          "meaning": null,
          "use": "Drift, emerging schemes",
          "caveat": "Code effective dates",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.4 Edge-level metrics (provider–code)"
        },
        {
          "name": "Units/service vs MUE (overlay)",
          "high": "Units near or above the medically unlikely edit",
          "low": "—",
          "meaning": null,
          "use": "Intensity flags",
          "caveat": "MUE editing itself is adjudication (06)",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.4 Edge-level metrics (provider–code)"
        }
      ],
      "doc": "04",
      "parents": [],
      "edgeParents": [
        "BILLS_PROC"
      ],
      "virtualParents": [],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "pat",
            "col": "L"
          },
          {
            "id": "oka",
            "col": "L"
          },
          {
            "id": "lin",
            "col": "L"
          },
          {
            "id": "rey",
            "col": "L"
          },
          {
            "id": "p99214",
            "col": "R"
          },
          {
            "id": "p72148",
            "col": "R"
          },
          {
            "id": "p97140",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "pat",
            "t": "p99214",
            "rel": "BILLS_PROC",
            "label": "BILLS_PROC · 2 claims",
            "short": "2 claims",
            "w": 2
          },
          {
            "s": "oka",
            "t": "p99214",
            "rel": "BILLS_PROC",
            "label": "BILLS_PROC · 2 claims",
            "short": "2 claims",
            "w": 2
          },
          {
            "s": "lin",
            "t": "p72148",
            "rel": "BILLS_PROC",
            "label": "BILLS_PROC · 1 claim",
            "short": "1 claim",
            "w": 1
          },
          {
            "s": "lin",
            "t": "p97140",
            "rel": "BILLS_PROC",
            "label": "BILLS_PROC · 1 claim",
            "short": "1 claim",
            "w": 1
          },
          {
            "s": "rey",
            "t": "p99214",
            "rel": "BILLS_PROC",
            "label": "BILLS_PROC · 1 claim",
            "short": "1 claim",
            "w": 1
          },
          {
            "s": "rey",
            "t": "p97140",
            "rel": "BILLS_PROC",
            "label": "BILLS_PROC · 1 claim",
            "short": "1 claim",
            "w": 1
          }
        ]
      }
    },
    {
      "id": "pp.base_prov_dx",
      "family": "pp",
      "tier": 1,
      "derivation": "base_collapse",
      "derivationLabel": "bipartite / k-partite collapse",
      "viewKind": "base",
      "parentIds": [
        "edge:CODES_DX"
      ],
      "shape": "bipartite",
      "nodeTypes": [
        "Provider",
        "Diagnosis"
      ],
      "edgeTypes": [
        "CODES_DX"
      ],
      "rel": "CODES_DX",
      "relPairs": null,
      "relHub": null,
      "relAlt": null,
      "edgeMeaning": "Provider codes the diagnosis: Claim -RENDERED_BY-> Provider with Claim -HAS_DX-> Diagnosis (04 §2).",
      "directed": false,
      "restricted": false,
      "notes": "RENDERED_BY + HAS_DX collapsed",
      "tellsUs": "Provider codes the diagnosis: Claim -RENDERED_BY-> Provider with Claim -HAS_DX-> Diagnosis (04 §2).",
      "tellsUsSource": "edge definition",
      "metrics": [
        {
          "name": "Degree over Procedure (distinct codes)",
          "high": "Broad scope of services",
          "low": "Narrow, focused practice",
          "meaning": null,
          "use": "Scope vs declared specialty; generalist vs procedural specialist",
          "caveat": "Scales with volume and multi-POS practice; compare only after residualizing on volume band",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider-side metrics"
        },
        {
          "name": "Degree over Diagnosis (distinct CCSR)",
          "high": "Broad patient problems (PCP-like)",
          "low": "Focused problem set (subspecialty, single-service vendors)",
          "meaning": null,
          "use": "Patient-mix characterization; acuity adjustment input",
          "caveat": "Coding habits (number of dx per claim) inflate it",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider-side metrics"
        },
        {
          "name": "Strength (members, std_amount)",
          "high": "Large panel / resource use",
          "low": "Small panel",
          "meaning": null,
          "use": "Impact sizing; volume band for peer cell",
          "caveat": "Pure size; never rank on it alone",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider-side metrics"
        },
        {
          "name": "Intensity (services/members, units/services)",
          "high": "More services or units per patient than peers",
          "low": "Fewer",
          "meaning": null,
          "use": "Intensity outliers (therapy units, ABA, behavioral health H-codes)",
          "caveat": "Legitimate for complex populations; residualize on dx mix",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider-side metrics"
        },
        {
          "name": "Entropy / HHI over procedures",
          "high": "Diffuse mix (high entropy) or concentration (high HHI)",
          "low": "Opposite",
          "meaning": null,
          "use": "Specialization; sudden entropy drop = narrowing to a few lucrative codes",
          "caveat": "Normalize by log(degree); compare within peer cell",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider-side metrics"
        },
        {
          "name": "Diversification (codes with RCA_peer ≥ 1) and average ubiquity of those codes",
          "high": "Many codes billed more than peers; codes few others bill",
          "low": "Billing like the average peer",
          "meaning": null,
          "use": "\"Bills rare things heavily\" detector",
          "caveat": "Subspecialists legitimately bill rare codes",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider-side metrics"
        },
        {
          "name": "Peer typicality (cosine of TF-IDF vector to leave-one-out peer centroid, as percentile)",
          "high": "Behaves like stated peers",
          "low": "Billing outside peer group",
          "meaning": null,
          "use": "Core SIU/payment-integrity screen (Section 5.1)",
          "caveat": "Only as good as the peer cell; low typicality in a heterogeneous specialty is expected",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider-side metrics"
        },
        {
          "name": "Fingerprint drift (JSD between consecutive windows)",
          "high": "Practice changed",
          "low": "Stable",
          "meaning": null,
          "use": "Emerging schemes; new service lines; acquisitions",
          "caveat": "Coding-rule changes move everyone; compare with peer-cell drift",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider-side metrics"
        },
        {
          "name": "Personalized PageRank (seeded on known cases or a code set)",
          "high": "Close in billing space to the seed",
          "low": "Far",
          "meaning": null,
          "use": "\"More like this case\" lead lists for SIU",
          "caveat": "Inherits seed bias; seeds are prior investigations, not ground truth",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider-side metrics"
        },
        {
          "name": "HITS hub score",
          "high": "Bills many \"authoritative\" (core) codes",
          "low": "Bills peripheral codes",
          "meaning": null,
          "use": "Identifies archetypal generalists (the bipartite analog of Hidalgo's method of reflections)",
          "caveat": "On unpruned graphs dominated by E/M and labs",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider-side metrics"
        },
        {
          "name": "Betweenness (on pruned/backbone bipartite)",
          "high": "Connects otherwise separate code communities",
          "low": "Lives inside one practice style",
          "meaning": null,
          "use": "Multi-specialty practice or someone moving into a new line of business",
          "caveat": "Expensive; sensitive to pruning; use sampled approximation",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider-side metrics"
        },
        {
          "name": "Bipartite clustering / redundancy (Latapy et al.)",
          "high": "Their code combinations are also billed together by others",
          "low": "Idiosyncratic combination of codes",
          "meaning": null,
          "use": "\"Unusual bundle of services\" signal",
          "caveat": "Low for genuine subspecialists with small peer sets",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider-side metrics"
        },
        {
          "name": "(α,β)-core number",
          "high": "Billing in the dense mainstream core",
          "low": "Periphery",
          "meaning": null,
          "use": "Pruning; mainstream vs fringe practice",
          "caveat": "Core membership tracks volume",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider-side metrics"
        },
        {
          "name": "Nestedness contribution",
          "high": "Bills subsets of what generalists bill (expected)",
          "low": "Bills specialized codes without the common prerequisite codes peers bill first",
          "meaning": null,
          "use": "\"Treatment without assessment\" pattern (e.g., ABA treatment without 97151 assessment)",
          "caveat": "Requires a nested baseline; some referral-only practices legitimately skip prerequisites",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider-side metrics"
        },
        {
          "name": "Link-prediction surprise (volume-weighted mean of 1 − p(edge) over billed codes)",
          "high": "Bills codes their peers' structure does not predict",
          "low": "Predictable billing",
          "meaning": null,
          "use": "Outlier screen complementary to typicality",
          "caveat": "Model-dependent (matrix factorization vs neighbor scores)",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider-side metrics"
        },
        {
          "name": "Expected-but-absent count (high p(edge) codes not billed)",
          "high": "Missing services peers routinely bill",
          "low": "Complete fingerprint",
          "meaning": null,
          "use": "Encounter under-reporting by capitated providers (Section 5.8); referral-out patterns",
          "caveat": "Benefit carve-outs by state create structural absences",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider-side metrics"
        },
        {
          "name": "Component / community id",
          "high": "—",
          "low": "—",
          "meaning": null,
          "use": "Empirical specialty; peer group for second-frame residuals",
          "caveat": "Communities are unstable at resolution boundaries; report consensus stability",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider-side metrics"
        },
        {
          "name": "Degree (providers coding it)",
          "high": "Common problem",
          "low": "Rare or specialty-specific",
          "meaning": null,
          "use": "IDF; pruning (hypertension, hyperlipidemia, screening Z-codes)",
          "caveat": "Coding completeness varies by provider",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Diagnosis-side metrics"
        },
        {
          "name": "Provider concentration",
          "high": "Few providers code most of it",
          "low": "Diffuse",
          "meaning": null,
          "use": "Dx coded heavily by a handful of providers (coding-intensity or diagnosis \"stuffing\" leads)",
          "caveat": "Specialty centers legitimately concentrate rare dx",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Diagnosis-side metrics"
        },
        {
          "name": "Specialty spread",
          "high": "Managed by many specialties",
          "low": "One specialty",
          "meaning": null,
          "use": "Integration signals (behavioral health dx in primary care)",
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Diagnosis-side metrics"
        },
        {
          "name": "Betweenness (backbone)",
          "high": "Bridges clinical domains",
          "low": "Inside one domain",
          "meaning": null,
          "use": "Shows where care domains connect",
          "caveat": "Hub dx dominate if not pruned",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Diagnosis-side metrics"
        },
        {
          "name": "Redundancy / clustering",
          "high": "Coded by a coherent provider group",
          "low": "Coded by unrelated groups",
          "meaning": null,
          "use": "A dx appearing in unusual provider communities",
          "caveat": "Small counts",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Diagnosis-side metrics"
        },
        {
          "name": "Adoption growth",
          "high": "Rapid increase in providers coding it",
          "low": "Stable",
          "meaning": null,
          "use": "Coding-intensity drift; relevant to risk-adjusted lines (D-SNP, Marketplace; Medicaid where the state risk-adjusts — assumption)",
          "caveat": "ICD-10-CM updates every October 1 add/split codes",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Diagnosis-side metrics"
        },
        {
          "name": "share (of provider volume)",
          "high": "Code is a large part of this provider's work",
          "low": "Minor",
          "meaning": null,
          "use": "Fingerprint vector",
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.4 Edge-level metrics (provider–code)"
        },
        {
          "name": "rca_peer",
          "high": "Billed far more than peers",
          "low": "Billed less than peers (or not at all)",
          "meaning": null,
          "use": "The most explainable outlier statistic (\"bills code X at 40× peers\")",
          "caveat": "Inflated at small volume; use shrunk_log_ratio for ranking",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.4 Edge-level metrics (provider–code)"
        },
        {
          "name": "pearson_resid / z within peer cell",
          "high": "Statistically unexpected volume",
          "low": "Expected",
          "meaning": null,
          "use": "Ranked lead lists",
          "caveat": "Needs FDR control",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.4 Edge-level metrics (provider–code)"
        },
        {
          "name": "lp_surprise",
          "high": "Edge not predicted by structure",
          "low": "Predicted",
          "meaning": null,
          "use": "New or unusual services",
          "caveat": "Model-dependent",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.4 Edge-level metrics (provider–code)"
        },
        {
          "name": "Disparity-filter p-value (bipartite variant)",
          "high": "—",
          "low": "Low p = edge weight is significant for that node",
          "meaning": null,
          "use": "Backbone extraction (Serrano et al. 2009)",
          "caveat": "Per-node null; ignores peer context",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.4 Edge-level metrics (provider–code)"
        },
        {
          "name": "delta_share_qoq, first_seen",
          "high": "Rapid change, new edge",
          "low": "Stable",
          "meaning": null,
          "use": "Drift, emerging schemes",
          "caveat": "Code effective dates",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.4 Edge-level metrics (provider–code)"
        },
        {
          "name": "Units/service vs MUE (overlay)",
          "high": "Units near or above the medically unlikely edit",
          "low": "—",
          "meaning": null,
          "use": "Intensity flags",
          "caveat": "MUE editing itself is adjudication (06)",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.4 Edge-level metrics (provider–code)"
        }
      ],
      "doc": "04",
      "parents": [],
      "edgeParents": [
        "CODES_DX"
      ],
      "virtualParents": [],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "pat",
            "col": "L"
          },
          {
            "id": "oka",
            "col": "L"
          },
          {
            "id": "lin",
            "col": "L"
          },
          {
            "id": "rey",
            "col": "L"
          },
          {
            "id": "e119",
            "col": "R"
          },
          {
            "id": "i509",
            "col": "R"
          },
          {
            "id": "m545",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "pat",
            "t": "e119",
            "rel": "CODES_DX",
            "label": "CODES_DX · 1 claim",
            "short": "1 claim",
            "w": 1
          },
          {
            "s": "pat",
            "t": "i509",
            "rel": "CODES_DX",
            "label": "CODES_DX · 1 claim",
            "short": "1 claim",
            "w": 1
          },
          {
            "s": "oka",
            "t": "i509",
            "rel": "CODES_DX",
            "label": "CODES_DX · 2 claims",
            "short": "2 claims",
            "w": 2
          },
          {
            "s": "lin",
            "t": "m545",
            "rel": "CODES_DX",
            "label": "CODES_DX · 1 claim",
            "short": "1 claim",
            "w": 1
          },
          {
            "s": "rey",
            "t": "e119",
            "rel": "CODES_DX",
            "label": "CODES_DX · 1 claim",
            "short": "1 claim",
            "w": 1
          },
          {
            "s": "rey",
            "t": "m545",
            "rel": "CODES_DX",
            "label": "CODES_DX · 1 claim",
            "short": "1 claim",
            "w": 1
          }
        ]
      }
    },
    {
      "id": "pp.base_prov_pair",
      "family": "pp",
      "tier": 1,
      "derivation": "base_collapse",
      "derivationLabel": "bipartite / k-partite collapse",
      "viewKind": "base",
      "parentIds": [
        "edge:BILLS_PAIR"
      ],
      "shape": "bipartite",
      "nodeTypes": [
        "Provider",
        "ProcDxPair"
      ],
      "edgeTypes": [
        "BILLS_PAIR"
      ],
      "rel": "BILLS_PAIR",
      "relPairs": null,
      "relHub": null,
      "relAlt": null,
      "edgeMeaning": "Provider bills the procedure for that diagnosis on one claim line (04 §2).",
      "directed": false,
      "restricted": false,
      "notes": "Line procedure + its dx pointers. level = be gives BillingEntity × ProcDxPair (joint-pair variant of 4.8)",
      "tellsUs": "Provider bills the procedure for that diagnosis on one claim line (04 §2).",
      "tellsUsSource": "edge definition",
      "metrics": [
        {
          "name": "Degree over Procedure (distinct codes)",
          "high": "Broad scope of services",
          "low": "Narrow, focused practice",
          "meaning": null,
          "use": "Scope vs declared specialty; generalist vs procedural specialist",
          "caveat": "Scales with volume and multi-POS practice; compare only after residualizing on volume band",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider-side metrics"
        },
        {
          "name": "Degree over Diagnosis (distinct CCSR)",
          "high": "Broad patient problems (PCP-like)",
          "low": "Focused problem set (subspecialty, single-service vendors)",
          "meaning": null,
          "use": "Patient-mix characterization; acuity adjustment input",
          "caveat": "Coding habits (number of dx per claim) inflate it",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider-side metrics"
        },
        {
          "name": "Strength (members, std_amount)",
          "high": "Large panel / resource use",
          "low": "Small panel",
          "meaning": null,
          "use": "Impact sizing; volume band for peer cell",
          "caveat": "Pure size; never rank on it alone",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider-side metrics"
        },
        {
          "name": "Intensity (services/members, units/services)",
          "high": "More services or units per patient than peers",
          "low": "Fewer",
          "meaning": null,
          "use": "Intensity outliers (therapy units, ABA, behavioral health H-codes)",
          "caveat": "Legitimate for complex populations; residualize on dx mix",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider-side metrics"
        },
        {
          "name": "Entropy / HHI over procedures",
          "high": "Diffuse mix (high entropy) or concentration (high HHI)",
          "low": "Opposite",
          "meaning": null,
          "use": "Specialization; sudden entropy drop = narrowing to a few lucrative codes",
          "caveat": "Normalize by log(degree); compare within peer cell",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider-side metrics"
        },
        {
          "name": "Diversification (codes with RCA_peer ≥ 1) and average ubiquity of those codes",
          "high": "Many codes billed more than peers; codes few others bill",
          "low": "Billing like the average peer",
          "meaning": null,
          "use": "\"Bills rare things heavily\" detector",
          "caveat": "Subspecialists legitimately bill rare codes",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider-side metrics"
        },
        {
          "name": "Peer typicality (cosine of TF-IDF vector to leave-one-out peer centroid, as percentile)",
          "high": "Behaves like stated peers",
          "low": "Billing outside peer group",
          "meaning": null,
          "use": "Core SIU/payment-integrity screen (Section 5.1)",
          "caveat": "Only as good as the peer cell; low typicality in a heterogeneous specialty is expected",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider-side metrics"
        },
        {
          "name": "Fingerprint drift (JSD between consecutive windows)",
          "high": "Practice changed",
          "low": "Stable",
          "meaning": null,
          "use": "Emerging schemes; new service lines; acquisitions",
          "caveat": "Coding-rule changes move everyone; compare with peer-cell drift",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider-side metrics"
        },
        {
          "name": "Personalized PageRank (seeded on known cases or a code set)",
          "high": "Close in billing space to the seed",
          "low": "Far",
          "meaning": null,
          "use": "\"More like this case\" lead lists for SIU",
          "caveat": "Inherits seed bias; seeds are prior investigations, not ground truth",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider-side metrics"
        },
        {
          "name": "HITS hub score",
          "high": "Bills many \"authoritative\" (core) codes",
          "low": "Bills peripheral codes",
          "meaning": null,
          "use": "Identifies archetypal generalists (the bipartite analog of Hidalgo's method of reflections)",
          "caveat": "On unpruned graphs dominated by E/M and labs",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider-side metrics"
        },
        {
          "name": "Betweenness (on pruned/backbone bipartite)",
          "high": "Connects otherwise separate code communities",
          "low": "Lives inside one practice style",
          "meaning": null,
          "use": "Multi-specialty practice or someone moving into a new line of business",
          "caveat": "Expensive; sensitive to pruning; use sampled approximation",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider-side metrics"
        },
        {
          "name": "Bipartite clustering / redundancy (Latapy et al.)",
          "high": "Their code combinations are also billed together by others",
          "low": "Idiosyncratic combination of codes",
          "meaning": null,
          "use": "\"Unusual bundle of services\" signal",
          "caveat": "Low for genuine subspecialists with small peer sets",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider-side metrics"
        },
        {
          "name": "(α,β)-core number",
          "high": "Billing in the dense mainstream core",
          "low": "Periphery",
          "meaning": null,
          "use": "Pruning; mainstream vs fringe practice",
          "caveat": "Core membership tracks volume",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider-side metrics"
        },
        {
          "name": "Nestedness contribution",
          "high": "Bills subsets of what generalists bill (expected)",
          "low": "Bills specialized codes without the common prerequisite codes peers bill first",
          "meaning": null,
          "use": "\"Treatment without assessment\" pattern (e.g., ABA treatment without 97151 assessment)",
          "caveat": "Requires a nested baseline; some referral-only practices legitimately skip prerequisites",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider-side metrics"
        },
        {
          "name": "Link-prediction surprise (volume-weighted mean of 1 − p(edge) over billed codes)",
          "high": "Bills codes their peers' structure does not predict",
          "low": "Predictable billing",
          "meaning": null,
          "use": "Outlier screen complementary to typicality",
          "caveat": "Model-dependent (matrix factorization vs neighbor scores)",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider-side metrics"
        },
        {
          "name": "Expected-but-absent count (high p(edge) codes not billed)",
          "high": "Missing services peers routinely bill",
          "low": "Complete fingerprint",
          "meaning": null,
          "use": "Encounter under-reporting by capitated providers (Section 5.8); referral-out patterns",
          "caveat": "Benefit carve-outs by state create structural absences",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider-side metrics"
        },
        {
          "name": "Component / community id",
          "high": "—",
          "low": "—",
          "meaning": null,
          "use": "Empirical specialty; peer group for second-frame residuals",
          "caveat": "Communities are unstable at resolution boundaries; report consensus stability",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider-side metrics"
        },
        {
          "name": "share (of provider volume)",
          "high": "Code is a large part of this provider's work",
          "low": "Minor",
          "meaning": null,
          "use": "Fingerprint vector",
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.4 Edge-level metrics (provider–code)"
        },
        {
          "name": "rca_peer",
          "high": "Billed far more than peers",
          "low": "Billed less than peers (or not at all)",
          "meaning": null,
          "use": "The most explainable outlier statistic (\"bills code X at 40× peers\")",
          "caveat": "Inflated at small volume; use shrunk_log_ratio for ranking",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.4 Edge-level metrics (provider–code)"
        },
        {
          "name": "pearson_resid / z within peer cell",
          "high": "Statistically unexpected volume",
          "low": "Expected",
          "meaning": null,
          "use": "Ranked lead lists",
          "caveat": "Needs FDR control",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.4 Edge-level metrics (provider–code)"
        },
        {
          "name": "lp_surprise",
          "high": "Edge not predicted by structure",
          "low": "Predicted",
          "meaning": null,
          "use": "New or unusual services",
          "caveat": "Model-dependent",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.4 Edge-level metrics (provider–code)"
        },
        {
          "name": "Disparity-filter p-value (bipartite variant)",
          "high": "—",
          "low": "Low p = edge weight is significant for that node",
          "meaning": null,
          "use": "Backbone extraction (Serrano et al. 2009)",
          "caveat": "Per-node null; ignores peer context",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.4 Edge-level metrics (provider–code)"
        },
        {
          "name": "delta_share_qoq, first_seen",
          "high": "Rapid change, new edge",
          "low": "Stable",
          "meaning": null,
          "use": "Drift, emerging schemes",
          "caveat": "Code effective dates",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.4 Edge-level metrics (provider–code)"
        },
        {
          "name": "Units/service vs MUE (overlay)",
          "high": "Units near or above the medically unlikely edit",
          "low": "—",
          "meaning": null,
          "use": "Intensity flags",
          "caveat": "MUE editing itself is adjudication (06)",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.4 Edge-level metrics (provider–code)"
        }
      ],
      "doc": "04",
      "parents": [],
      "edgeParents": [
        "BILLS_PAIR"
      ],
      "virtualParents": [],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "pat",
            "col": "L"
          },
          {
            "id": "oka",
            "col": "L"
          },
          {
            "id": "lin",
            "col": "L"
          },
          {
            "id": "rey",
            "col": "L"
          },
          {
            "id": "pd1",
            "col": "R"
          },
          {
            "id": "pd2",
            "col": "R"
          },
          {
            "id": "pd3",
            "col": "R"
          },
          {
            "id": "pd4",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "pat",
            "t": "pd1",
            "rel": "BILLS_PAIR",
            "label": "BILLS_PAIR · 1 line",
            "short": "1 line",
            "w": 1
          },
          {
            "s": "pat",
            "t": "pd2",
            "rel": "BILLS_PAIR",
            "label": "BILLS_PAIR · 1 line",
            "short": "1 line",
            "w": 1
          },
          {
            "s": "oka",
            "t": "pd2",
            "rel": "BILLS_PAIR",
            "label": "BILLS_PAIR · 2 lines",
            "short": "2 lines",
            "w": 2
          },
          {
            "s": "lin",
            "t": "pd3",
            "rel": "BILLS_PAIR",
            "label": "BILLS_PAIR · 1 line",
            "short": "1 line",
            "w": 1
          },
          {
            "s": "lin",
            "t": "pd4",
            "rel": "BILLS_PAIR",
            "label": "BILLS_PAIR · 1 line",
            "short": "1 line",
            "w": 1
          },
          {
            "s": "rey",
            "t": "pd1",
            "rel": "BILLS_PAIR",
            "label": "BILLS_PAIR · 1 line",
            "short": "1 line",
            "w": 1
          },
          {
            "s": "rey",
            "t": "pd4",
            "rel": "BILLS_PAIR",
            "label": "BILLS_PAIR · 1 line",
            "short": "1 line",
            "w": 1
          }
        ]
      }
    },
    {
      "id": "pp.base_be_proc",
      "family": "pp",
      "tier": 1,
      "derivation": "base_collapse",
      "derivationLabel": "bipartite / k-partite collapse",
      "viewKind": "base",
      "parentIds": [
        "edge:BILLS_PROC"
      ],
      "shape": "bipartite",
      "nodeTypes": [
        "BillingEntity",
        "Procedure"
      ],
      "edgeTypes": [
        "BILLS_PROC"
      ],
      "rel": "BILLS_PROC",
      "relPairs": null,
      "relHub": null,
      "relAlt": null,
      "edgeMeaning": "BillingEntity bills the procedure: Claim -BILLED_BY-> BillingEntity with Claim -HAS_PROC-> Procedure (04 §2).",
      "directed": false,
      "restricted": false,
      "notes": "BILLED_BY + HAS_PROC collapsed",
      "tellsUs": "BillingEntity bills the procedure: Claim -BILLED_BY-> BillingEntity with Claim -HAS_PROC-> Procedure (04 §2).",
      "tellsUsSource": "edge definition",
      "metrics": [
        {
          "name": "Degree (ubiquity: distinct providers billing)",
          "high": "Common service",
          "low": "Rare service",
          "meaning": null,
          "use": "IDF weighting; pruning ubiquitous codes",
          "caveat": "Ubiquity varies by state benefit design",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.2 Procedure-side metrics"
        },
        {
          "name": "Strength (members, std_amount)",
          "high": "High-volume or high-cost code",
          "low": "Low",
          "meaning": null,
          "use": "Prioritize review where dollars are",
          "caveat": "Dominated by E/M, labs, high-cost drugs",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.2 Procedure-side metrics"
        },
        {
          "name": "Provider concentration (top-1 share, HHI across providers)",
          "high": "Volume concentrated in few providers",
          "low": "Spread evenly",
          "meaning": null,
          "use": "Low-degree, high-concentration, high-volume code = outlier candidate",
          "caveat": "One legitimate regional center can be the only biller (e.g., a pediatric subspecialty)",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.2 Procedure-side metrics"
        },
        {
          "name": "Specialty spread (entropy of declared specialties billing it)",
          "high": "Billed across many specialties",
          "low": "Owned by one specialty",
          "meaning": null,
          "use": "Codes shared across specialties are where scope creep and misuse hide",
          "caveat": "Some codes are legitimately cross-specialty (ultrasound guidance, injections)",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.2 Procedure-side metrics"
        },
        {
          "name": "Betweenness (backbone)",
          "high": "Bridges service-line communities",
          "low": "Inside one service line",
          "meaning": null,
          "use": "Watch-list codes for cross-specialty billing",
          "caveat": "Hub codes dominate if not pruned",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.2 Procedure-side metrics"
        },
        {
          "name": "Redundancy / clustering",
          "high": "Its billers form a coherent group",
          "low": "Billed by unrelated provider types",
          "meaning": null,
          "use": "Low redundancy + rising volume = code being adopted outside its home specialty",
          "caveat": "Low-volume codes have noisy estimates",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.2 Procedure-side metrics"
        },
        {
          "name": "HITS authority / eigenvector",
          "high": "Core service of the network",
          "low": "Peripheral",
          "meaning": null,
          "use": "Defines the \"standard set\" for nestedness",
          "caveat": "Collapses to volume without pruning",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.2 Procedure-side metrics"
        },
        {
          "name": "Articulation point (backbone)",
          "high": "Removing it disconnects a provider group from the rest",
          "low": "—",
          "meaning": null,
          "use": "Identifies codes that alone tie a small cluster to the network (often a scheme's \"cover\" code)",
          "caveat": "Fragile to pruning thresholds",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.2 Procedure-side metrics"
        },
        {
          "name": "Adoption growth (Δ degree, Δ strength QoQ)",
          "high": "Rapid new adoption",
          "low": "Stable",
          "meaning": null,
          "use": "Emerging scheme detection; new benefit or code effective date",
          "caveat": "New codes and policy changes cause legitimate jumps",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.2 Procedure-side metrics"
        },
        {
          "name": "Overlay: denial rate, PA-required flag (from 06)",
          "high": "Frequently denied or PA-gated",
          "low": "—",
          "meaning": null,
          "use": "Prioritization; PA rule tuning",
          "caveat": "Overlay only; structure is owned by 06",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.2 Procedure-side metrics"
        }
      ],
      "doc": "04",
      "parents": [],
      "edgeParents": [
        "BILLS_PROC"
      ],
      "virtualParents": [],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "be1",
            "col": "L"
          },
          {
            "id": "be2",
            "col": "L"
          },
          {
            "id": "p99214",
            "col": "R"
          },
          {
            "id": "p72148",
            "col": "R"
          },
          {
            "id": "p97140",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "be1",
            "t": "p99214",
            "rel": "BILLS_PROC",
            "label": "BILLS_PROC · 4 claims",
            "short": "4 claims",
            "w": 4
          },
          {
            "s": "be2",
            "t": "p99214",
            "rel": "BILLS_PROC",
            "label": "BILLS_PROC · 1 claim",
            "short": "1 claim",
            "w": 1
          },
          {
            "s": "be2",
            "t": "p72148",
            "rel": "BILLS_PROC",
            "label": "BILLS_PROC · 1 claim",
            "short": "1 claim",
            "w": 1
          },
          {
            "s": "be2",
            "t": "p97140",
            "rel": "BILLS_PROC",
            "label": "BILLS_PROC · 2 claims",
            "short": "2 claims",
            "w": 2
          }
        ]
      }
    },
    {
      "id": "pp.base_be_dx",
      "family": "pp",
      "tier": 1,
      "derivation": "base_collapse",
      "derivationLabel": "bipartite / k-partite collapse",
      "viewKind": "base",
      "parentIds": [
        "edge:CODES_DX"
      ],
      "shape": "bipartite",
      "nodeTypes": [
        "BillingEntity",
        "Diagnosis"
      ],
      "edgeTypes": [
        "CODES_DX"
      ],
      "rel": "CODES_DX",
      "relPairs": null,
      "relHub": null,
      "relAlt": null,
      "edgeMeaning": "BillingEntity codes the diagnosis: Claim -BILLED_BY-> BillingEntity with Claim -HAS_DX-> Diagnosis (04 §2).",
      "directed": false,
      "restricted": false,
      "notes": "BILLED_BY + HAS_DX collapsed",
      "tellsUs": "BillingEntity codes the diagnosis: Claim -BILLED_BY-> BillingEntity with Claim -HAS_DX-> Diagnosis (04 §2).",
      "tellsUsSource": "edge definition",
      "metrics": [
        {
          "name": "Degree (providers coding it)",
          "high": "Common problem",
          "low": "Rare or specialty-specific",
          "meaning": null,
          "use": "IDF; pruning (hypertension, hyperlipidemia, screening Z-codes)",
          "caveat": "Coding completeness varies by provider",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Diagnosis-side metrics"
        },
        {
          "name": "Provider concentration",
          "high": "Few providers code most of it",
          "low": "Diffuse",
          "meaning": null,
          "use": "Dx coded heavily by a handful of providers (coding-intensity or diagnosis \"stuffing\" leads)",
          "caveat": "Specialty centers legitimately concentrate rare dx",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Diagnosis-side metrics"
        },
        {
          "name": "Specialty spread",
          "high": "Managed by many specialties",
          "low": "One specialty",
          "meaning": null,
          "use": "Integration signals (behavioral health dx in primary care)",
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Diagnosis-side metrics"
        },
        {
          "name": "Betweenness (backbone)",
          "high": "Bridges clinical domains",
          "low": "Inside one domain",
          "meaning": null,
          "use": "Shows where care domains connect",
          "caveat": "Hub dx dominate if not pruned",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Diagnosis-side metrics"
        },
        {
          "name": "Redundancy / clustering",
          "high": "Coded by a coherent provider group",
          "low": "Coded by unrelated groups",
          "meaning": null,
          "use": "A dx appearing in unusual provider communities",
          "caveat": "Small counts",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Diagnosis-side metrics"
        },
        {
          "name": "Adoption growth",
          "high": "Rapid increase in providers coding it",
          "low": "Stable",
          "meaning": null,
          "use": "Coding-intensity drift; relevant to risk-adjusted lines (D-SNP, Marketplace; Medicaid where the state risk-adjusts — assumption)",
          "caveat": "ICD-10-CM updates every October 1 add/split codes",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Diagnosis-side metrics"
        }
      ],
      "doc": "04",
      "parents": [],
      "edgeParents": [
        "CODES_DX"
      ],
      "virtualParents": [],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "be1",
            "col": "L"
          },
          {
            "id": "be2",
            "col": "L"
          },
          {
            "id": "e119",
            "col": "R"
          },
          {
            "id": "i509",
            "col": "R"
          },
          {
            "id": "m545",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "be1",
            "t": "e119",
            "rel": "CODES_DX",
            "label": "CODES_DX · 1 claim",
            "short": "1 claim",
            "w": 1
          },
          {
            "s": "be1",
            "t": "i509",
            "rel": "CODES_DX",
            "label": "CODES_DX · 3 claims",
            "short": "3 claims",
            "w": 3
          },
          {
            "s": "be2",
            "t": "e119",
            "rel": "CODES_DX",
            "label": "CODES_DX · 1 claim",
            "short": "1 claim",
            "w": 1
          },
          {
            "s": "be2",
            "t": "m545",
            "rel": "CODES_DX",
            "label": "CODES_DX · 2 claims",
            "short": "2 claims",
            "w": 2
          }
        ]
      }
    },
    {
      "id": "code.base_claim_dx_proc",
      "family": "code",
      "tier": 1,
      "derivation": "base_collapse",
      "derivationLabel": "bipartite / k-partite collapse",
      "viewKind": "base",
      "parentIds": [
        "edge:HAS_DX",
        "edge:HAS_PROC"
      ],
      "shape": "tripartite",
      "nodeTypes": [
        "Diagnosis",
        "Claim",
        "Procedure"
      ],
      "edgeTypes": [
        "HAS_DX",
        "HAS_PROC"
      ],
      "rel": "HAS_DX + HAS_PROC",
      "relPairs": {
        "Claim|Diagnosis": "HAS_DX",
        "Claim|Procedure": "HAS_PROC"
      },
      "relHub": "Claim",
      "relAlt": null,
      "edgeMeaning": "Claim -HAS_DX-> Diagnosis and Claim -HAS_PROC-> Procedure (line grain via claim_line_id); no direct Diagnosis–Procedure edge (05 §2).",
      "directed": false,
      "restricted": true,
      "notes": "Tripartite; restricted. HAS_DX carries position and POA; HAS_PROC is line grain and carries the line's dx pointers as an attribute (05 §2.2). There is no Diagnosis–Procedure edge",
      "tellsUs": "Claim -HAS_DX-> Diagnosis and Claim -HAS_PROC-> Procedure (line grain via claim_line_id); no direct Diagnosis–Procedure edge (05 §2).",
      "tellsUsSource": "edge definition",
      "metrics": [
        {
          "name": "Degree (dx count)",
          "high": "Deep coding on the encounter",
          "low": "Single-diagnosis claim, or a truncated feed",
          "meaning": null,
          "use": "Coding intensity by biller (input to 04); encounter-completeness checks",
          "caveat": "Driven by claim form (institutional allows 25) and setting; always residualize",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Degree (procedure lines)",
          "high": "Multi-service encounter",
          "low": "Single service",
          "meaning": null,
          "use": "Bundling candidates; claim splitting when compared with mpd units",
          "caveat": "Units hide repeated services; read units separately",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Degree (claims; members)",
          "high": "Common or frequently revisited condition",
          "low": "Rare code or a newly created code",
          "meaning": null,
          "use": "Prevalence; claims-per-member ratio = revisit intensity (dialysis, behavioral health)",
          "caveat": "Prevalence is not importance; ubiquitous codes dominate raw rankings",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Degree (lines; members)",
          "high": "High-volume service",
          "low": "Rare service",
          "meaning": null,
          "use": "Volume baseline for every pair statistic",
          "caveat": "E/M and venipuncture dominate",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Degree (distinct CCSR / HCC; distinct procedure families)",
          "high": "Multimorbidity / high utilization",
          "low": "Healthy, newly enrolled, or missing encounter data",
          "meaning": null,
          "use": "Complexity tiers for care management; encounter-gap flag when low despite high pharmacy use or cost",
          "caveat": "Low degree is ambiguous (healthy vs. missing capitated encounters); check source_mix",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Strength (allowed / paid)",
          "high": "Spend concentrated on the node",
          "low": "Low spend",
          "meaning": null,
          "use": "Cost by condition",
          "caveat": "Allocating claim dollars to diagnoses is a modeling choice (principal-only vs. equal split); state it",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Specificity / IDF, log(N / n_i)",
          "high": "Rare, discriminating code",
          "low": "Ubiquitous code",
          "meaning": null,
          "use": "Weights for member similarity and suspect ranking",
          "caveat": "Rare also means noisy; pair with minimum support",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Context entropy (claim forms, specialties, CCSR of co-codes)",
          "high": "Code used in many contexts (catch-all)",
          "low": "Code used in one context",
          "meaning": null,
          "use": "Flags \"unspecified\" and symptom codes acting as generic justification",
          "caveat": "High entropy is normal for R and Z codes",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Body-system entropy",
          "high": "Conditions spread across body systems",
          "low": "Single-system disease",
          "meaning": null,
          "use": "Coordination need (more specialties involved)",
          "caveat": "Correlates with age; residualize",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Coding persistence (share of quarters or years with code; not the community persistence)",
          "high": "Chronic, consistently coded",
          "low": "One-off or newly coded",
          "meaning": null,
          "use": "Separates chronic from acute; recapture rate for chronic conditions",
          "caveat": "Copy-forward coding inflates persistence (Section 6)",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "PageRank (undirected bipartite)",
          "high": "Code attached to many well-connected claims",
          "low": "Peripheral code",
          "meaning": null,
          "use": "Little on its own; tracks prevalence",
          "caveat": "Misleading without residualization; prefer personalized PageRank",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Personalized PageRank (seed = a member's codes, or one code), normalized by global PageRank",
          "high": "Code (or member) structurally close to the seed beyond its popularity",
          "low": "Unrelated",
          "meaning": null,
          "use": "Seed = a member's procedures and drugs → ranks diagnoses implied by care (documentation-review prompts). Seed = a code → members near a condition",
          "caveat": "Suspects are review prompts, never codes to submit (5.6)",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "HITS hub / authority",
          "high": "Claims combining authoritative codes; codes on many hub claims",
          "low": "—",
          "meaning": null,
          "use": "Rarely beats residualized degree; keep only as a model feature",
          "caveat": "Unstable where a few hub codes dominate",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Betweenness (bipartite)",
          "high": "Code connecting otherwise separate groups of claims or members",
          "low": "Code inside one group",
          "meaning": null,
          "use": "Symptom codes bridging body systems (chest pain between cardiac and GI workups); unexpected bridges suggest misuse",
          "caveat": "Dominated by hub codes; compute on the pruned graph; sampled approximation at scale",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Closeness / harmonic",
          "high": "Near the center",
          "low": "Peripheral",
          "meaning": null,
          "use": "Low value: the graph is shallow once hub codes exist",
          "caveat": "Keep for completeness only",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Bipartite clustering / redundancy (Latapy)",
          "high": "The code's claims or members also share other codes (tight module)",
          "low": "Code links unrelated claims",
          "meaning": null,
          "use": "Module tightness for grouping",
          "caveat": "Bipartite graphs contain no triangles; use 4-cycles",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Butterfly (4-cycle) count",
          "high": "Two codes repeatedly co-occur across the same claims or members",
          "low": "Incidental co-occurrence",
          "meaning": null,
          "use": "Building block of every projection; dense butterflies from one biller indicate templating",
          "caveat": "Grows with prevalence; normalize",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "(α, β)-core",
          "high": "Members with ≥ α conditions, each held by ≥ β members: the dense multimorbid core",
          "low": "Periphery",
          "meaning": null,
          "use": "Defines a complex-care population independent of cost",
          "caveat": "Sensitive to pruning of ubiquitous codes",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Connected components",
          "high": "One giant component (normal)",
          "low": "Small islands: rare codes, new codes, malformed claims",
          "meaning": null,
          "use": "Data quality (unmapped codes, wrong code system in a field)",
          "caveat": "Not clinically meaningful",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Articulation points / bridges",
          "high": "A single code or claim holding a region together",
          "low": "—",
          "meaning": null,
          "use": "Mostly finds rare codes reachable through one claim",
          "caveat": "Data-quality use only",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Degree assortativity",
          "high": "Deep-coded claims connect to common codes",
          "low": "Deep-coded claims use rare, specific codes",
          "meaning": null,
          "use": "Normal for inpatient to use rare specific codes; unusual for professional claims",
          "caveat": "Compute separately by claim form",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Nestedness (NODF)",
          "high": "Sparse members' conditions are subsets of dense members' conditions (orderly accumulation)",
          "low": "Idiosyncratic profiles",
          "meaning": null,
          "use": "Stratum-level coding consistency: low nestedness in one panel suggests inconsistent coding",
          "caveat": "Research-grade; optional in demo",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Hyperedge size distribution",
          "high": "—",
          "low": "—",
          "meaning": null,
          "use": "Coding depth by form, setting, biller",
          "caveat": "Spikes at 4, 12, 25 reveal feed or form truncation",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Hyperedge reuse (identical {dx} ∪ {proc} set)",
          "high": "Same code set repeated across many claims and members",
          "low": "Unique claim",
          "meaning": null,
          "use": "Templated or cloned claims (4.9, 5.2)",
          "caveat": "Dialysis, vaccines, group therapy are legitimately templated; baseline by procedure family",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Graph-level aggregates",
          "high": "—",
          "low": "—",
          "meaning": null,
          "use": "Density; mean dx per claim; Gini of code frequency; share of claims with only R/Z diagnoses; share of unmapped codes; share of encounter (capitated) claims",
          "caveat": "Track per window in graph_stats; jumps follow code-set updates",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        }
      ],
      "doc": "05",
      "parents": [],
      "edgeParents": [
        "HAS_DX",
        "HAS_PROC"
      ],
      "virtualParents": [],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "e119",
            "col": "L"
          },
          {
            "id": "i509",
            "col": "L"
          },
          {
            "id": "m545",
            "col": "L"
          },
          {
            "id": "c5101",
            "col": "C",
            "hub": 1
          },
          {
            "id": "c5102",
            "col": "C",
            "hub": 1
          },
          {
            "id": "c5103",
            "col": "C",
            "hub": 1
          },
          {
            "id": "c5104",
            "col": "C",
            "hub": 1
          },
          {
            "id": "c5105",
            "col": "C",
            "hub": 1
          },
          {
            "id": "c5106",
            "col": "C",
            "hub": 1
          },
          {
            "id": "p99214",
            "col": "R"
          },
          {
            "id": "p72148",
            "col": "R"
          },
          {
            "id": "p97140",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "c5101",
            "t": "e119",
            "rel": "HAS_DX",
            "label": "HAS_DX"
          },
          {
            "s": "c5101",
            "t": "p99214",
            "rel": "HAS_PROC",
            "label": "HAS_PROC"
          },
          {
            "s": "c5102",
            "t": "e119",
            "rel": "HAS_DX",
            "label": "HAS_DX"
          },
          {
            "s": "c5102",
            "t": "i509",
            "rel": "HAS_DX",
            "label": "HAS_DX"
          },
          {
            "s": "c5102",
            "t": "p99214",
            "rel": "HAS_PROC",
            "label": "HAS_PROC"
          },
          {
            "s": "c5103",
            "t": "e119",
            "rel": "HAS_DX",
            "label": "HAS_DX"
          },
          {
            "s": "c5103",
            "t": "p99214",
            "rel": "HAS_PROC",
            "label": "HAS_PROC"
          },
          {
            "s": "c5104",
            "t": "m545",
            "rel": "HAS_DX",
            "label": "HAS_DX"
          },
          {
            "s": "c5104",
            "t": "p72148",
            "rel": "HAS_PROC",
            "label": "HAS_PROC"
          },
          {
            "s": "c5104",
            "t": "p97140",
            "rel": "HAS_PROC",
            "label": "HAS_PROC"
          },
          {
            "s": "c5105",
            "t": "i509",
            "rel": "HAS_DX",
            "label": "HAS_DX"
          },
          {
            "s": "c5105",
            "t": "p99214",
            "rel": "HAS_PROC",
            "label": "HAS_PROC"
          },
          {
            "s": "c5106",
            "t": "m545",
            "rel": "HAS_DX",
            "label": "HAS_DX"
          },
          {
            "s": "c5106",
            "t": "p97140",
            "rel": "HAS_PROC",
            "label": "HAS_PROC"
          }
        ],
        "note": "one hub per claim"
      },
      "legend": [
        {
          "rel": "HAS_DX"
        },
        {
          "rel": "HAS_PROC"
        }
      ]
    },
    {
      "id": "code.base_mem_dx",
      "family": "code",
      "tier": 1,
      "derivation": "base_collapse",
      "derivationLabel": "bipartite / k-partite collapse",
      "viewKind": "base",
      "parentIds": [
        "edge:FOR_MEMBER",
        "edge:HAS_DX"
      ],
      "shape": "bipartite",
      "nodeTypes": [
        "Member",
        "Diagnosis"
      ],
      "edgeTypes": [
        "FOR_MEMBER + HAS_DX"
      ],
      "rel": "HAS_DX via Claim",
      "relPairs": null,
      "relHub": null,
      "relAlt": null,
      "edgeMeaning": "Claim -FOR_MEMBER-> Member with Claim -HAS_DX-> Diagnosis, collapsed to member × diagnosis evidence (05 §2).",
      "directed": false,
      "restricted": true,
      "notes": "Collapsed per member window; confirmed_flag in tags; restricted",
      "tellsUs": "Claim -FOR_MEMBER-> Member with Claim -HAS_DX-> Diagnosis, collapsed to member × diagnosis evidence (05 §2).",
      "tellsUsSource": "edge definition",
      "metrics": [
        {
          "name": "Degree (dx count)",
          "high": "Deep coding on the encounter",
          "low": "Single-diagnosis claim, or a truncated feed",
          "meaning": null,
          "use": "Coding intensity by biller (input to 04); encounter-completeness checks",
          "caveat": "Driven by claim form (institutional allows 25) and setting; always residualize",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Degree (procedure lines)",
          "high": "Multi-service encounter",
          "low": "Single service",
          "meaning": null,
          "use": "Bundling candidates; claim splitting when compared with mpd units",
          "caveat": "Units hide repeated services; read units separately",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Degree (claims; members)",
          "high": "Common or frequently revisited condition",
          "low": "Rare code or a newly created code",
          "meaning": null,
          "use": "Prevalence; claims-per-member ratio = revisit intensity (dialysis, behavioral health)",
          "caveat": "Prevalence is not importance; ubiquitous codes dominate raw rankings",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Degree (lines; members)",
          "high": "High-volume service",
          "low": "Rare service",
          "meaning": null,
          "use": "Volume baseline for every pair statistic",
          "caveat": "E/M and venipuncture dominate",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Degree (distinct CCSR / HCC; distinct procedure families)",
          "high": "Multimorbidity / high utilization",
          "low": "Healthy, newly enrolled, or missing encounter data",
          "meaning": null,
          "use": "Complexity tiers for care management; encounter-gap flag when low despite high pharmacy use or cost",
          "caveat": "Low degree is ambiguous (healthy vs. missing capitated encounters); check source_mix",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Strength (allowed / paid)",
          "high": "Spend concentrated on the node",
          "low": "Low spend",
          "meaning": null,
          "use": "Cost by condition",
          "caveat": "Allocating claim dollars to diagnoses is a modeling choice (principal-only vs. equal split); state it",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Specificity / IDF, log(N / n_i)",
          "high": "Rare, discriminating code",
          "low": "Ubiquitous code",
          "meaning": null,
          "use": "Weights for member similarity and suspect ranking",
          "caveat": "Rare also means noisy; pair with minimum support",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Context entropy (claim forms, specialties, CCSR of co-codes)",
          "high": "Code used in many contexts (catch-all)",
          "low": "Code used in one context",
          "meaning": null,
          "use": "Flags \"unspecified\" and symptom codes acting as generic justification",
          "caveat": "High entropy is normal for R and Z codes",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Body-system entropy",
          "high": "Conditions spread across body systems",
          "low": "Single-system disease",
          "meaning": null,
          "use": "Coordination need (more specialties involved)",
          "caveat": "Correlates with age; residualize",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Coding persistence (share of quarters or years with code; not the community persistence)",
          "high": "Chronic, consistently coded",
          "low": "One-off or newly coded",
          "meaning": null,
          "use": "Separates chronic from acute; recapture rate for chronic conditions",
          "caveat": "Copy-forward coding inflates persistence (Section 6)",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "PageRank (undirected bipartite)",
          "high": "Code attached to many well-connected claims",
          "low": "Peripheral code",
          "meaning": null,
          "use": "Little on its own; tracks prevalence",
          "caveat": "Misleading without residualization; prefer personalized PageRank",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Personalized PageRank (seed = a member's codes, or one code), normalized by global PageRank",
          "high": "Code (or member) structurally close to the seed beyond its popularity",
          "low": "Unrelated",
          "meaning": null,
          "use": "Seed = a member's procedures and drugs → ranks diagnoses implied by care (documentation-review prompts). Seed = a code → members near a condition",
          "caveat": "Suspects are review prompts, never codes to submit (5.6)",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "HITS hub / authority",
          "high": "Claims combining authoritative codes; codes on many hub claims",
          "low": "—",
          "meaning": null,
          "use": "Rarely beats residualized degree; keep only as a model feature",
          "caveat": "Unstable where a few hub codes dominate",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Betweenness (bipartite)",
          "high": "Code connecting otherwise separate groups of claims or members",
          "low": "Code inside one group",
          "meaning": null,
          "use": "Symptom codes bridging body systems (chest pain between cardiac and GI workups); unexpected bridges suggest misuse",
          "caveat": "Dominated by hub codes; compute on the pruned graph; sampled approximation at scale",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Closeness / harmonic",
          "high": "Near the center",
          "low": "Peripheral",
          "meaning": null,
          "use": "Low value: the graph is shallow once hub codes exist",
          "caveat": "Keep for completeness only",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Bipartite clustering / redundancy (Latapy)",
          "high": "The code's claims or members also share other codes (tight module)",
          "low": "Code links unrelated claims",
          "meaning": null,
          "use": "Module tightness for grouping",
          "caveat": "Bipartite graphs contain no triangles; use 4-cycles",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Butterfly (4-cycle) count",
          "high": "Two codes repeatedly co-occur across the same claims or members",
          "low": "Incidental co-occurrence",
          "meaning": null,
          "use": "Building block of every projection; dense butterflies from one biller indicate templating",
          "caveat": "Grows with prevalence; normalize",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "(α, β)-core",
          "high": "Members with ≥ α conditions, each held by ≥ β members: the dense multimorbid core",
          "low": "Periphery",
          "meaning": null,
          "use": "Defines a complex-care population independent of cost",
          "caveat": "Sensitive to pruning of ubiquitous codes",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Connected components",
          "high": "One giant component (normal)",
          "low": "Small islands: rare codes, new codes, malformed claims",
          "meaning": null,
          "use": "Data quality (unmapped codes, wrong code system in a field)",
          "caveat": "Not clinically meaningful",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Articulation points / bridges",
          "high": "A single code or claim holding a region together",
          "low": "—",
          "meaning": null,
          "use": "Mostly finds rare codes reachable through one claim",
          "caveat": "Data-quality use only",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Degree assortativity",
          "high": "Deep-coded claims connect to common codes",
          "low": "Deep-coded claims use rare, specific codes",
          "meaning": null,
          "use": "Normal for inpatient to use rare specific codes; unusual for professional claims",
          "caveat": "Compute separately by claim form",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Nestedness (NODF)",
          "high": "Sparse members' conditions are subsets of dense members' conditions (orderly accumulation)",
          "low": "Idiosyncratic profiles",
          "meaning": null,
          "use": "Stratum-level coding consistency: low nestedness in one panel suggests inconsistent coding",
          "caveat": "Research-grade; optional in demo",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Hyperedge size distribution",
          "high": "—",
          "low": "—",
          "meaning": null,
          "use": "Coding depth by form, setting, biller",
          "caveat": "Spikes at 4, 12, 25 reveal feed or form truncation",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Hyperedge reuse (identical {dx} ∪ {proc} set)",
          "high": "Same code set repeated across many claims and members",
          "low": "Unique claim",
          "meaning": null,
          "use": "Templated or cloned claims (4.9, 5.2)",
          "caveat": "Dialysis, vaccines, group therapy are legitimately templated; baseline by procedure family",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Graph-level aggregates",
          "high": "—",
          "low": "—",
          "meaning": null,
          "use": "Density; mean dx per claim; Gini of code frequency; share of claims with only R/Z diagnoses; share of unmapped codes; share of encounter (capitated) claims",
          "caveat": "Track per window in graph_stats; jumps follow code-set updates",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        }
      ],
      "doc": "05",
      "parents": [],
      "edgeParents": [
        "FOR_MEMBER",
        "HAS_DX"
      ],
      "virtualParents": [],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "m104",
            "col": "L"
          },
          {
            "id": "m221",
            "col": "L"
          },
          {
            "id": "m387",
            "col": "L"
          },
          {
            "id": "m412",
            "col": "L"
          },
          {
            "id": "e119",
            "col": "R"
          },
          {
            "id": "i509",
            "col": "R"
          },
          {
            "id": "m545",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "m104",
            "t": "e119",
            "rel": "HAS_DX via Claim",
            "label": "HAS_DX via Claim · 2 claims",
            "mid": "HAS_DX · 2 claims",
            "short": "2 claims",
            "w": 2
          },
          {
            "s": "m104",
            "t": "i509",
            "rel": "HAS_DX via Claim",
            "label": "HAS_DX via Claim C-5102",
            "mid": "HAS_DX · 1 claim",
            "short": "1 claim",
            "w": 1
          },
          {
            "s": "m221",
            "t": "e119",
            "rel": "HAS_DX via Claim",
            "label": "HAS_DX via Claim C-5103",
            "mid": "HAS_DX · 1 claim",
            "short": "1 claim",
            "w": 1
          },
          {
            "s": "m221",
            "t": "m545",
            "rel": "HAS_DX via Claim",
            "label": "HAS_DX via Claim C-5104",
            "mid": "HAS_DX · 1 claim",
            "short": "1 claim",
            "w": 1
          },
          {
            "s": "m387",
            "t": "i509",
            "rel": "HAS_DX via Claim",
            "label": "HAS_DX via Claim C-5105",
            "mid": "HAS_DX · 1 claim",
            "short": "1 claim",
            "w": 1
          },
          {
            "s": "m412",
            "t": "m545",
            "rel": "HAS_DX via Claim",
            "label": "HAS_DX via Claim C-5106",
            "mid": "HAS_DX · 1 claim",
            "short": "1 claim",
            "w": 1
          }
        ]
      }
    },
    {
      "id": "code.base_mem_proc",
      "family": "code",
      "tier": 1,
      "derivation": "base_collapse",
      "derivationLabel": "bipartite / k-partite collapse",
      "viewKind": "base",
      "parentIds": [
        "edge:FOR_MEMBER",
        "edge:HAS_PROC"
      ],
      "shape": "bipartite",
      "nodeTypes": [
        "Member",
        "Procedure"
      ],
      "edgeTypes": [
        "FOR_MEMBER + HAS_PROC"
      ],
      "rel": "HAS_PROC via Claim",
      "relPairs": null,
      "relHub": null,
      "relAlt": null,
      "edgeMeaning": "Claim -FOR_MEMBER-> Member with Claim -HAS_PROC-> Procedure, collapsed to member × procedure (05 §2).",
      "directed": false,
      "restricted": true,
      "notes": "Collapsed per member window; restricted",
      "tellsUs": "Claim -FOR_MEMBER-> Member with Claim -HAS_PROC-> Procedure, collapsed to member × procedure (05 §2).",
      "tellsUsSource": "edge definition",
      "metrics": [
        {
          "name": "Degree (dx count)",
          "high": "Deep coding on the encounter",
          "low": "Single-diagnosis claim, or a truncated feed",
          "meaning": null,
          "use": "Coding intensity by biller (input to 04); encounter-completeness checks",
          "caveat": "Driven by claim form (institutional allows 25) and setting; always residualize",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Degree (procedure lines)",
          "high": "Multi-service encounter",
          "low": "Single service",
          "meaning": null,
          "use": "Bundling candidates; claim splitting when compared with mpd units",
          "caveat": "Units hide repeated services; read units separately",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Degree (claims; members)",
          "high": "Common or frequently revisited condition",
          "low": "Rare code or a newly created code",
          "meaning": null,
          "use": "Prevalence; claims-per-member ratio = revisit intensity (dialysis, behavioral health)",
          "caveat": "Prevalence is not importance; ubiquitous codes dominate raw rankings",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Degree (lines; members)",
          "high": "High-volume service",
          "low": "Rare service",
          "meaning": null,
          "use": "Volume baseline for every pair statistic",
          "caveat": "E/M and venipuncture dominate",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Degree (distinct CCSR / HCC; distinct procedure families)",
          "high": "Multimorbidity / high utilization",
          "low": "Healthy, newly enrolled, or missing encounter data",
          "meaning": null,
          "use": "Complexity tiers for care management; encounter-gap flag when low despite high pharmacy use or cost",
          "caveat": "Low degree is ambiguous (healthy vs. missing capitated encounters); check source_mix",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Strength (allowed / paid)",
          "high": "Spend concentrated on the node",
          "low": "Low spend",
          "meaning": null,
          "use": "Cost by condition",
          "caveat": "Allocating claim dollars to diagnoses is a modeling choice (principal-only vs. equal split); state it",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Specificity / IDF, log(N / n_i)",
          "high": "Rare, discriminating code",
          "low": "Ubiquitous code",
          "meaning": null,
          "use": "Weights for member similarity and suspect ranking",
          "caveat": "Rare also means noisy; pair with minimum support",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Context entropy (claim forms, specialties, CCSR of co-codes)",
          "high": "Code used in many contexts (catch-all)",
          "low": "Code used in one context",
          "meaning": null,
          "use": "Flags \"unspecified\" and symptom codes acting as generic justification",
          "caveat": "High entropy is normal for R and Z codes",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Body-system entropy",
          "high": "Conditions spread across body systems",
          "low": "Single-system disease",
          "meaning": null,
          "use": "Coordination need (more specialties involved)",
          "caveat": "Correlates with age; residualize",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Coding persistence (share of quarters or years with code; not the community persistence)",
          "high": "Chronic, consistently coded",
          "low": "One-off or newly coded",
          "meaning": null,
          "use": "Separates chronic from acute; recapture rate for chronic conditions",
          "caveat": "Copy-forward coding inflates persistence (Section 6)",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "PageRank (undirected bipartite)",
          "high": "Code attached to many well-connected claims",
          "low": "Peripheral code",
          "meaning": null,
          "use": "Little on its own; tracks prevalence",
          "caveat": "Misleading without residualization; prefer personalized PageRank",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Personalized PageRank (seed = a member's codes, or one code), normalized by global PageRank",
          "high": "Code (or member) structurally close to the seed beyond its popularity",
          "low": "Unrelated",
          "meaning": null,
          "use": "Seed = a member's procedures and drugs → ranks diagnoses implied by care (documentation-review prompts). Seed = a code → members near a condition",
          "caveat": "Suspects are review prompts, never codes to submit (5.6)",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "HITS hub / authority",
          "high": "Claims combining authoritative codes; codes on many hub claims",
          "low": "—",
          "meaning": null,
          "use": "Rarely beats residualized degree; keep only as a model feature",
          "caveat": "Unstable where a few hub codes dominate",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Betweenness (bipartite)",
          "high": "Code connecting otherwise separate groups of claims or members",
          "low": "Code inside one group",
          "meaning": null,
          "use": "Symptom codes bridging body systems (chest pain between cardiac and GI workups); unexpected bridges suggest misuse",
          "caveat": "Dominated by hub codes; compute on the pruned graph; sampled approximation at scale",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Closeness / harmonic",
          "high": "Near the center",
          "low": "Peripheral",
          "meaning": null,
          "use": "Low value: the graph is shallow once hub codes exist",
          "caveat": "Keep for completeness only",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Bipartite clustering / redundancy (Latapy)",
          "high": "The code's claims or members also share other codes (tight module)",
          "low": "Code links unrelated claims",
          "meaning": null,
          "use": "Module tightness for grouping",
          "caveat": "Bipartite graphs contain no triangles; use 4-cycles",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Butterfly (4-cycle) count",
          "high": "Two codes repeatedly co-occur across the same claims or members",
          "low": "Incidental co-occurrence",
          "meaning": null,
          "use": "Building block of every projection; dense butterflies from one biller indicate templating",
          "caveat": "Grows with prevalence; normalize",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "(α, β)-core",
          "high": "Members with ≥ α conditions, each held by ≥ β members: the dense multimorbid core",
          "low": "Periphery",
          "meaning": null,
          "use": "Defines a complex-care population independent of cost",
          "caveat": "Sensitive to pruning of ubiquitous codes",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Connected components",
          "high": "One giant component (normal)",
          "low": "Small islands: rare codes, new codes, malformed claims",
          "meaning": null,
          "use": "Data quality (unmapped codes, wrong code system in a field)",
          "caveat": "Not clinically meaningful",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Articulation points / bridges",
          "high": "A single code or claim holding a region together",
          "low": "—",
          "meaning": null,
          "use": "Mostly finds rare codes reachable through one claim",
          "caveat": "Data-quality use only",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Degree assortativity",
          "high": "Deep-coded claims connect to common codes",
          "low": "Deep-coded claims use rare, specific codes",
          "meaning": null,
          "use": "Normal for inpatient to use rare specific codes; unusual for professional claims",
          "caveat": "Compute separately by claim form",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Nestedness (NODF)",
          "high": "Sparse members' conditions are subsets of dense members' conditions (orderly accumulation)",
          "low": "Idiosyncratic profiles",
          "meaning": null,
          "use": "Stratum-level coding consistency: low nestedness in one panel suggests inconsistent coding",
          "caveat": "Research-grade; optional in demo",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Hyperedge size distribution",
          "high": "—",
          "low": "—",
          "meaning": null,
          "use": "Coding depth by form, setting, biller",
          "caveat": "Spikes at 4, 12, 25 reveal feed or form truncation",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Hyperedge reuse (identical {dx} ∪ {proc} set)",
          "high": "Same code set repeated across many claims and members",
          "low": "Unique claim",
          "meaning": null,
          "use": "Templated or cloned claims (4.9, 5.2)",
          "caveat": "Dialysis, vaccines, group therapy are legitimately templated; baseline by procedure family",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        },
        {
          "name": "Graph-level aggregates",
          "high": "—",
          "low": "—",
          "meaning": null,
          "use": "Density; mean dx per claim; Gini of code frequency; share of claims with only R/Z diagnoses; share of unmapped codes; share of encounter (capitated) claims",
          "caveat": "Track per window in graph_stats; jumps follow code-set updates",
          "doNotInterpret": false,
          "missing": false,
          "group": "Base metrics"
        }
      ],
      "doc": "05",
      "parents": [],
      "edgeParents": [
        "FOR_MEMBER",
        "HAS_PROC"
      ],
      "virtualParents": [],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "m104",
            "col": "L"
          },
          {
            "id": "m221",
            "col": "L"
          },
          {
            "id": "m387",
            "col": "L"
          },
          {
            "id": "m412",
            "col": "L"
          },
          {
            "id": "p99214",
            "col": "R"
          },
          {
            "id": "p72148",
            "col": "R"
          },
          {
            "id": "p97140",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "m104",
            "t": "p99214",
            "rel": "HAS_PROC via Claim",
            "label": "HAS_PROC via Claim · 2 claims",
            "mid": "HAS_PROC · 2 claims",
            "short": "2 claims",
            "w": 2
          },
          {
            "s": "m221",
            "t": "p99214",
            "rel": "HAS_PROC via Claim",
            "label": "HAS_PROC via Claim C-5103",
            "mid": "HAS_PROC · 1 claim",
            "short": "1 claim",
            "w": 1
          },
          {
            "s": "m221",
            "t": "p72148",
            "rel": "HAS_PROC via Claim",
            "label": "HAS_PROC via Claim C-5104",
            "mid": "HAS_PROC · 1 claim",
            "short": "1 claim",
            "w": 1
          },
          {
            "s": "m221",
            "t": "p97140",
            "rel": "HAS_PROC via Claim",
            "label": "HAS_PROC via Claim C-5104",
            "mid": "HAS_PROC · 1 claim",
            "short": "1 claim",
            "w": 1
          },
          {
            "s": "m387",
            "t": "p99214",
            "rel": "HAS_PROC via Claim",
            "label": "HAS_PROC via Claim C-5105",
            "mid": "HAS_PROC · 1 claim",
            "short": "1 claim",
            "w": 1
          },
          {
            "s": "m412",
            "t": "p97140",
            "rel": "HAS_PROC via Claim",
            "label": "HAS_PROC via Claim C-5106",
            "mid": "HAS_PROC · 1 claim",
            "short": "1 claim",
            "w": 1
          }
        ]
      }
    },
    {
      "id": "adj.base_prov_reason",
      "family": "adj",
      "tier": 1,
      "derivation": "base_collapse",
      "derivationLabel": "bipartite / k-partite collapse",
      "viewKind": "base",
      "parentIds": [
        "edge:RENDERED_BY",
        "edge:DENIED_FOR"
      ],
      "shape": "bipartite",
      "nodeTypes": [
        "Provider",
        "DenialReason"
      ],
      "edgeTypes": [
        "RENDERED_BY + DENIED_FOR"
      ],
      "rel": "DENIED_FOR via Claim",
      "relPairs": null,
      "relHub": null,
      "relAlt": null,
      "edgeMeaning": "B1: Claim -RENDERED_BY-> Provider with Claim -DENIED_FOR-> DenialReason; weights n_denied_claims, denial_rate, O/E (06 §2.4).",
      "directed": false,
      "restricted": false,
      "notes": "B1: rendering NPI × reason; O/E weights (06 §2.4)",
      "tellsUs": "B1: Claim -RENDERED_BY-> Provider with Claim -DENIED_FOR-> DenialReason; weights n_denied_claims, denial_rate, O/E (06 §2.4).",
      "tellsUsSource": "edge definition",
      "metrics": [
        {
          "name": "Denial strength (denied claims, denied dollars) on B1",
          "high": "Many denials",
          "low": "Few denials",
          "meaning": null,
          "use": "Sizing only",
          "caveat": "Pure volume. Never rank on it.",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider (rendering NPI)"
        },
        {
          "name": "Denial O/E, shrunk",
          "high": "Denied more than peers with the same specialty, geography, LOB, volume band, and procedure mix",
          "low": "Denied less than peers",
          "meaning": null,
          "use": "Primary provider denial KPI; outreach targeting",
          "caveat": "The peer-cell definition drives the answer. Publish the cell.",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider (rendering NPI)"
        },
        {
          "name": "Reason degree (distinct non-generic reasons)",
          "high": "Diffuse problems, usually billing office or process",
          "low": "Concentrated in one or two reasons",
          "meaning": null,
          "use": "Separates process fixes from policy disputes",
          "caveat": "Grows with volume; compare with expected degree at that volume (rarefaction)",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider (rendering NPI)"
        },
        {
          "name": "Reason concentration (HHI or normalized entropy of residual reason mix)",
          "high": "One reason dominates the excess",
          "low": "Excess spread across reasons",
          "meaning": null,
          "use": "Writes the outreach message",
          "caveat": "Compute on residual counts, otherwise it rediscovers the specialty's normal reason",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider (rendering NPI)"
        },
        {
          "name": "Maximum reason lift vs peers",
          "high": "Unusual reason for this peer group",
          "low": "Typical reasons",
          "meaning": null,
          "use": "Root-cause pointer",
          "caveat": "Rare reasons give high lift on tiny counts. Require a minimum count.",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider (rendering NPI)"
        },
        {
          "name": "Appeal propensity (appeals ÷ denials), O/E",
          "high": "Contests denials more than peers",
          "low": "Accepts denials",
          "meaning": null,
          "use": "A&G workload forecast; abrasion input",
          "caveat": "Revenue-cycle vendors appeal almost everything. Not a quality signal alone.",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider (rendering NPI)"
        },
        {
          "name": "Overturn rate (B4), shrunk, with CI",
          "high": "Provider wins appeals: the denial was wrong or documentation arrived late",
          "low": "Denials hold",
          "meaning": null,
          "use": "Policy versus documentation diagnosis (5.3)",
          "caveat": "Only measures the appealed subset (selection bias, section 6)",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider (rendering NPI)"
        },
        {
          "name": "PA approval rate by procedure (B5), Wilson lower bound",
          "high": "Requests nearly always approved",
          "low": "Frequently denied",
          "meaning": null,
          "use": "Gold-card screening (5.4); peer-to-peer and education targeting",
          "caveat": "Does not measure deterrence: PA may suppress requests that would not have been approvable",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider (rendering NPI)"
        },
        {
          "name": "PA-approved-then-claim-denied rate",
          "high": "Authorization and claim do not match (CARC 198 exceeded, 284 does not apply to billed services; RARC N54)",
          "low": "Clean handoff",
          "meaning": null,
          "use": "Process fix: auth matching, units, date spans",
          "caveat": "Weak auth-to-claim linkage inflates it",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider (rendering NPI)"
        },
        {
          "name": "Personalized PageRank seeded on a reason or policy, on lift-weighted B1",
          "high": "Strongly exposed to that reason and to reasons that co-occur with it",
          "low": "Unexposed",
          "meaning": null,
          "use": "\"Who is affected if we change policy X?\"",
          "caveat": "Seeds must exclude generic codes. Report the restart probability.",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider (rendering NPI)"
        },
        {
          "name": "Betweenness in 4.1 projection",
          "high": "Bridges two denial archetypes, for example a shared billing service serving two specialties",
          "low": "Sits inside one archetype",
          "meaning": null,
          "use": "Finds shared upstream causes (billing vendor, clearinghouse)",
          "caveat": "Projection artifact unless computed on the backbone",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider (rendering NPI)"
        },
        {
          "name": "Harmonic closeness in 4.1 projection",
          "high": "Typical denial profile",
          "low": "Atypical or isolated profile",
          "meaning": null,
          "use": "Outlier screening",
          "caveat": "\"Central\" means ordinary here, not important",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider (rendering NPI)"
        },
        {
          "name": "Eigenvector centrality in 4.1 projection",
          "high": "Embedded in a dense, mutually similar core",
          "low": "Peripheral",
          "meaning": null,
          "use": "Identifies the core of an archetype",
          "caveat": "Dominated by the largest community; compute within community",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider (rendering NPI)"
        },
        {
          "name": "Clustering coefficient in 4.1 projection",
          "high": "Similar neighbors are similar to each other: coherent archetype",
          "low": "Links otherwise unlike providers",
          "meaning": null,
          "use": "Community quality check",
          "caveat": "Bipartite projections are clique-rich; compare with a configuration-model null",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider (rendering NPI)"
        },
        {
          "name": "k-core index in 4.1 projection",
          "high": "Deep in the dense core of shared rare reasons",
          "low": "Periphery",
          "meaning": null,
          "use": "Core members of a cluster for the profile card",
          "caveat": "Depends on the backbone threshold",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider (rendering NPI)"
        },
        {
          "name": "community_id plus profile",
          "high": "Member of a denial or appeal archetype",
          "low": "Singleton",
          "meaning": null,
          "use": "Explainable clusters (5.1)",
          "caveat": "Meaningless without the profile row and flag",
          "doNotInterpret": true,
          "missing": false,
          "group": "3.1 Provider (rendering NPI)"
        },
        {
          "name": "Lifecycle loop rate (L1 resubmissions per final claim)",
          "high": "Rework: deny, correct, deny again",
          "low": "Clean first pass",
          "meaning": null,
          "use": "Claims operations and provider education",
          "caveat": "Some corrected claims are legitimate",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider (rendering NPI)"
        },
        {
          "name": "Provider degree (distinct providers) on B1",
          "high": "Broad or generic reason",
          "low": "Specific to a few providers",
          "meaning": null,
          "use": "Pruning list (top 5% by degree) and specificity weighting",
          "caveat": "Some broad reasons are real policy (for example a network-wide bundling edit); check the RARC and overturn rate before dropping",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.4 DenialReason"
        },
        {
          "name": "Specificity (inverse provider frequency)",
          "high": "Rare and informative",
          "low": "Ubiquitous",
          "meaning": null,
          "use": "TF-IDF weighting of provider vectors",
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.4 DenialReason"
        },
        {
          "name": "Strength (claims, dollars)",
          "high": "Large financial footprint",
          "low": "Small",
          "meaning": null,
          "use": "Prioritization",
          "caveat": "Volume",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.4 DenialReason"
        },
        {
          "name": "Appeal rate",
          "high": "Contested often",
          "low": "Accepted or unseen",
          "meaning": null,
          "use": "Workload and abrasion",
          "caveat": "Member-facing versus provider-facing reasons differ sharply",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.4 DenialReason"
        },
        {
          "name": "Overturn rate, by appeal level",
          "high": "Denial does not stick",
          "low": "Defensible",
          "meaning": null,
          "use": "Policy and edit review (5.3, 5.8)",
          "caveat": "Selection bias",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.4 DenialReason"
        },
        {
          "name": "Provider concentration (HHI or Gini)",
          "high": "Driven by a few providers",
          "low": "Policy-wide",
          "meaning": null,
          "use": "Routing: provider relations versus clinical policy",
          "caveat": "Interacts with procedure; see 4.5",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.4 DenialReason"
        },
        {
          "name": "Temporal break (CUSUM or change in O/E after effective_from)",
          "high": "Volume shifted when a policy or edit changed",
          "low": "Stable",
          "meaning": null,
          "use": "Detects new edits and their side effects",
          "caveat": "Needs policy dates",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.4 DenialReason"
        },
        {
          "name": "Articulation point status on pruned B1",
          "high": "Removing this reason disconnects provider sets",
          "low": "Not a cut vertex",
          "meaning": null,
          "use": "Pruning diagnostic: if a generic reason is the glue, communities built on it are artifacts",
          "caveat": "Run before and after pruning",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.4 DenialReason"
        },
        {
          "name": "PageRank in 4.2 projection",
          "high": "Co-travels with many other reasons",
          "low": "Isolated",
          "meaning": null,
          "use": "Identifies co-traveler or generic reasons",
          "caveat": "Often just generic",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.4 DenialReason"
        },
        {
          "name": "Betweenness in 4.2 and 4.3 projections",
          "high": "Bridges reason families (for example authorization absent between the authorization and medical-necessity families)",
          "low": "Inside one family",
          "meaning": null,
          "use": "Edit sequencing and denial-message design",
          "caveat": "Depends on pruning",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.4 DenialReason"
        }
      ],
      "doc": "06",
      "parents": [],
      "edgeParents": [
        "RENDERED_BY",
        "DENIED_FOR"
      ],
      "virtualParents": [],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "pat",
            "col": "L"
          },
          {
            "id": "oka",
            "col": "L"
          },
          {
            "id": "lin",
            "col": "L"
          },
          {
            "id": "rey",
            "col": "L"
          },
          {
            "id": "cons",
            "col": "R"
          },
          {
            "id": "c197",
            "col": "R"
          },
          {
            "id": "c16",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "pat",
            "t": "c16",
            "rel": "DENIED_FOR via Claim",
            "label": "DENIED_FOR via Claim C-6104",
            "mid": "DENIED_FOR · 1 denied claim",
            "short": "1 denied claim",
            "w": 1
          },
          {
            "s": "oka",
            "t": "cons",
            "rel": "DENIED_FOR via Claim",
            "label": "DENIED_FOR via Claim C-6106",
            "mid": "DENIED_FOR · 1 denied claim",
            "short": "1 denied claim",
            "w": 1
          },
          {
            "s": "oka",
            "t": "c16",
            "rel": "DENIED_FOR via Claim",
            "label": "DENIED_FOR via Claim C-6105",
            "mid": "DENIED_FOR · 1 denied claim",
            "short": "1 denied claim",
            "w": 1
          },
          {
            "s": "lin",
            "t": "cons",
            "rel": "DENIED_FOR via Claim",
            "label": "DENIED_FOR via Claim · 2 denied claims",
            "mid": "DENIED_FOR · 2 denied claims",
            "short": "2 denied claims",
            "w": 2
          },
          {
            "s": "lin",
            "t": "c197",
            "rel": "DENIED_FOR via Claim",
            "label": "DENIED_FOR via Claim C-6102",
            "mid": "DENIED_FOR · 1 denied claim",
            "short": "1 denied claim",
            "w": 1
          },
          {
            "s": "rey",
            "t": "c197",
            "rel": "DENIED_FOR via Claim",
            "label": "DENIED_FOR via Claim C-6103",
            "mid": "DENIED_FOR · 1 denied claim",
            "short": "1 denied claim",
            "w": 1
          }
        ]
      }
    },
    {
      "id": "adj.base_be_reason",
      "family": "adj",
      "tier": 1,
      "derivation": "base_collapse",
      "derivationLabel": "bipartite / k-partite collapse",
      "viewKind": "base",
      "parentIds": [
        "edge:BILLED_BY",
        "edge:DENIED_FOR"
      ],
      "shape": "bipartite",
      "nodeTypes": [
        "BillingEntity",
        "DenialReason"
      ],
      "edgeTypes": [
        "BILLED_BY + DENIED_FOR"
      ],
      "rel": "DENIED_FOR via Claim",
      "relPairs": null,
      "relHub": null,
      "relAlt": null,
      "edgeMeaning": "B2: Claim -BILLED_BY-> BillingEntity with Claim -DENIED_FOR-> DenialReason; weights as B1 (06 §2.4).",
      "directed": false,
      "restricted": false,
      "notes": "B2: aggregated by BILLED_BY, not by affiliation",
      "tellsUs": "B2: Claim -BILLED_BY-> BillingEntity with Claim -DENIED_FOR-> DenialReason; weights as B1 (06 §2.4).",
      "tellsUsSource": "edge definition",
      "metrics": [
        {
          "name": "Within-entity dispersion (Jensen–Shannon divergence between each rendering NPI's reason mix and the entity mix)",
          "high": "Denials are clinician-specific",
          "low": "Uniform across NPIs: billing office or process",
          "meaning": null,
          "use": "Routes the fix to the billing office or to specific clinicians",
          "caveat": "Needs at least 3 NPIs with volume",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.2 BillingEntity (billing NPI + TIN)"
        },
        {
          "name": "Top-NPI share of entity denials",
          "high": "One clinician drives the entity's excess",
          "low": "Spread",
          "meaning": null,
          "use": "Targeted outreach",
          "caveat": "Small groups trivially score high",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.2 BillingEntity (billing NPI + TIN)"
        },
        {
          "name": "LOB and state concentration of denials",
          "high": "Denials sit in one LOB or state contract",
          "low": "Spread",
          "meaning": null,
          "use": "Points to configuration (fee schedule load, contract terms) rather than behavior",
          "caveat": "Confounded with where the entity sees patients",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.2 BillingEntity (billing NPI + TIN)"
        },
        {
          "name": "Abrasion composite (5.5)",
          "high": "Heavy friction with the plan",
          "low": "Light friction",
          "meaning": null,
          "use": "Provider relations prioritization",
          "caveat": "A composite; publish components and weights",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.2 BillingEntity (billing NPI + TIN)"
        },
        {
          "name": "Betweenness in 4.7a projection",
          "high": "Shares denial profile with several unrelated entity clusters",
          "low": "Inside one cluster",
          "meaning": null,
          "use": "Shared vendors and clearinghouses",
          "caveat": "Requires the backbone",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.2 BillingEntity (billing NPI + TIN)"
        },
        {
          "name": "Provider degree (distinct providers) on B1",
          "high": "Broad or generic reason",
          "low": "Specific to a few providers",
          "meaning": null,
          "use": "Pruning list (top 5% by degree) and specificity weighting",
          "caveat": "Some broad reasons are real policy (for example a network-wide bundling edit); check the RARC and overturn rate before dropping",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.4 DenialReason"
        },
        {
          "name": "Specificity (inverse provider frequency)",
          "high": "Rare and informative",
          "low": "Ubiquitous",
          "meaning": null,
          "use": "TF-IDF weighting of provider vectors",
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.4 DenialReason"
        },
        {
          "name": "Strength (claims, dollars)",
          "high": "Large financial footprint",
          "low": "Small",
          "meaning": null,
          "use": "Prioritization",
          "caveat": "Volume",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.4 DenialReason"
        },
        {
          "name": "Appeal rate",
          "high": "Contested often",
          "low": "Accepted or unseen",
          "meaning": null,
          "use": "Workload and abrasion",
          "caveat": "Member-facing versus provider-facing reasons differ sharply",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.4 DenialReason"
        },
        {
          "name": "Overturn rate, by appeal level",
          "high": "Denial does not stick",
          "low": "Defensible",
          "meaning": null,
          "use": "Policy and edit review (5.3, 5.8)",
          "caveat": "Selection bias",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.4 DenialReason"
        },
        {
          "name": "Provider concentration (HHI or Gini)",
          "high": "Driven by a few providers",
          "low": "Policy-wide",
          "meaning": null,
          "use": "Routing: provider relations versus clinical policy",
          "caveat": "Interacts with procedure; see 4.5",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.4 DenialReason"
        },
        {
          "name": "Temporal break (CUSUM or change in O/E after effective_from)",
          "high": "Volume shifted when a policy or edit changed",
          "low": "Stable",
          "meaning": null,
          "use": "Detects new edits and their side effects",
          "caveat": "Needs policy dates",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.4 DenialReason"
        },
        {
          "name": "Articulation point status on pruned B1",
          "high": "Removing this reason disconnects provider sets",
          "low": "Not a cut vertex",
          "meaning": null,
          "use": "Pruning diagnostic: if a generic reason is the glue, communities built on it are artifacts",
          "caveat": "Run before and after pruning",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.4 DenialReason"
        },
        {
          "name": "PageRank in 4.2 projection",
          "high": "Co-travels with many other reasons",
          "low": "Isolated",
          "meaning": null,
          "use": "Identifies co-traveler or generic reasons",
          "caveat": "Often just generic",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.4 DenialReason"
        },
        {
          "name": "Betweenness in 4.2 and 4.3 projections",
          "high": "Bridges reason families (for example authorization absent between the authorization and medical-necessity families)",
          "low": "Inside one family",
          "meaning": null,
          "use": "Edit sequencing and denial-message design",
          "caveat": "Depends on pruning",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.4 DenialReason"
        }
      ],
      "doc": "06",
      "parents": [],
      "edgeParents": [
        "BILLED_BY",
        "DENIED_FOR"
      ],
      "virtualParents": [],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "be1",
            "col": "L"
          },
          {
            "id": "be2",
            "col": "L"
          },
          {
            "id": "cons",
            "col": "R"
          },
          {
            "id": "c197",
            "col": "R"
          },
          {
            "id": "c16",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "be1",
            "t": "cons",
            "rel": "DENIED_FOR via Claim",
            "label": "DENIED_FOR via Claim C-6106",
            "mid": "DENIED_FOR · 1 denied claim",
            "short": "1 denied claim",
            "w": 1
          },
          {
            "s": "be1",
            "t": "c16",
            "rel": "DENIED_FOR via Claim",
            "label": "DENIED_FOR via Claim · 2 denied claims",
            "mid": "DENIED_FOR · 2 denied claims",
            "short": "2 denied claims",
            "w": 2
          },
          {
            "s": "be2",
            "t": "cons",
            "rel": "DENIED_FOR via Claim",
            "label": "DENIED_FOR via Claim · 2 denied claims",
            "mid": "DENIED_FOR · 2 denied claims",
            "short": "2 denied claims",
            "w": 2
          },
          {
            "s": "be2",
            "t": "c197",
            "rel": "DENIED_FOR via Claim",
            "label": "DENIED_FOR via Claim · 2 denied claims",
            "mid": "DENIED_FOR · 2 denied claims",
            "short": "2 denied claims",
            "w": 2
          }
        ]
      }
    },
    {
      "id": "adj.base_proc_reason",
      "family": "adj",
      "tier": 1,
      "derivation": "base_collapse",
      "derivationLabel": "bipartite / k-partite collapse",
      "viewKind": "base",
      "parentIds": [
        "edge:HAS_PROC",
        "edge:DENIED_FOR"
      ],
      "shape": "bipartite",
      "nodeTypes": [
        "Procedure",
        "DenialReason"
      ],
      "edgeTypes": [
        "HAS_PROC + DENIED_FOR"
      ],
      "rel": "DENIED_FOR via line",
      "relPairs": null,
      "relHub": null,
      "relAlt": null,
      "edgeMeaning": "B3: Claim -HAS_PROC-> Procedure with Claim -DENIED_FOR-> DenialReason on the same claim_line_id (06 §2.4).",
      "directed": false,
      "restricted": false,
      "notes": "B3: line grain (same claim_line_id)",
      "tellsUs": "B3: Claim -HAS_PROC-> Procedure with Claim -DENIED_FOR-> DenialReason on the same claim_line_id (06 §2.4).",
      "tellsUsSource": "edge definition",
      "metrics": [
        {
          "name": "PA volume",
          "high": "Heavily reviewed",
          "low": "Rarely reviewed",
          "meaning": null,
          "use": "Sizing UM workload",
          "caveat": "Depends on the PA list version",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Procedure"
        },
        {
          "name": "PA approval rate, Wilson lower bound",
          "high": "Nearly always approved",
          "low": "Frequently denied",
          "meaning": null,
          "use": "PA list removal or notification-only candidates (5.4)",
          "caveat": "Deterrence and state-mandated PA (section 6)",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Procedure"
        },
        {
          "name": "PA denial overturn rate",
          "high": "PA denials reversed on appeal",
          "low": "PA denials hold",
          "meaning": null,
          "use": "Criteria or intake documentation is failing",
          "caveat": "Few PA denials are appealed",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Procedure"
        },
        {
          "name": "Extension rate and median turnaround",
          "high": "Slow, information-poor intake",
          "low": "Fast",
          "meaning": null,
          "use": "Timeliness risk (5.6)",
          "caveat": "Split by urgency and by the CMS-0057-F breakpoint per program (section 2.7)",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Procedure"
        },
        {
          "name": "Claim denial O/E by reason family (B3)",
          "high": "Denied more than its claim type and LOB baseline",
          "low": "Typical",
          "meaning": null,
          "use": "Policy or edit review",
          "caveat": "Line grain is required",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Procedure"
        },
        {
          "name": "Provider concentration of denials (HHI over providers)",
          "high": "A few providers drive the denials",
          "low": "Policy-wide",
          "meaning": null,
          "use": "Separates provider behavior from policy (4.5)",
          "caveat": "Low-volume procedures trivially concentrated",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Procedure"
        },
        {
          "name": "P(claim denied given approved PA)",
          "high": "Auth and claim rules disagree",
          "low": "Consistent",
          "meaning": null,
          "use": "Align UM and claims configuration",
          "caveat": "Auth linkage quality",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Procedure"
        },
        {
          "name": "Betweenness in 4.4 projection",
          "high": "Governed by two policy families",
          "low": "Inside one family",
          "meaning": null,
          "use": "Policy conflict or overlap",
          "caveat": "Projection artifact if unpruned",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Procedure"
        },
        {
          "name": "community_id in 4.4",
          "high": "Member of a de-facto policy family",
          "low": "—",
          "meaning": null,
          "use": "Compare with the written policy catalog",
          "caveat": "Families differ by state",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Procedure"
        },
        {
          "name": "Provider degree (distinct providers) on B1",
          "high": "Broad or generic reason",
          "low": "Specific to a few providers",
          "meaning": null,
          "use": "Pruning list (top 5% by degree) and specificity weighting",
          "caveat": "Some broad reasons are real policy (for example a network-wide bundling edit); check the RARC and overturn rate before dropping",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.4 DenialReason"
        },
        {
          "name": "Specificity (inverse provider frequency)",
          "high": "Rare and informative",
          "low": "Ubiquitous",
          "meaning": null,
          "use": "TF-IDF weighting of provider vectors",
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.4 DenialReason"
        },
        {
          "name": "Strength (claims, dollars)",
          "high": "Large financial footprint",
          "low": "Small",
          "meaning": null,
          "use": "Prioritization",
          "caveat": "Volume",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.4 DenialReason"
        },
        {
          "name": "Appeal rate",
          "high": "Contested often",
          "low": "Accepted or unseen",
          "meaning": null,
          "use": "Workload and abrasion",
          "caveat": "Member-facing versus provider-facing reasons differ sharply",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.4 DenialReason"
        },
        {
          "name": "Overturn rate, by appeal level",
          "high": "Denial does not stick",
          "low": "Defensible",
          "meaning": null,
          "use": "Policy and edit review (5.3, 5.8)",
          "caveat": "Selection bias",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.4 DenialReason"
        },
        {
          "name": "Provider concentration (HHI or Gini)",
          "high": "Driven by a few providers",
          "low": "Policy-wide",
          "meaning": null,
          "use": "Routing: provider relations versus clinical policy",
          "caveat": "Interacts with procedure; see 4.5",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.4 DenialReason"
        },
        {
          "name": "Temporal break (CUSUM or change in O/E after effective_from)",
          "high": "Volume shifted when a policy or edit changed",
          "low": "Stable",
          "meaning": null,
          "use": "Detects new edits and their side effects",
          "caveat": "Needs policy dates",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.4 DenialReason"
        },
        {
          "name": "Articulation point status on pruned B1",
          "high": "Removing this reason disconnects provider sets",
          "low": "Not a cut vertex",
          "meaning": null,
          "use": "Pruning diagnostic: if a generic reason is the glue, communities built on it are artifacts",
          "caveat": "Run before and after pruning",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.4 DenialReason"
        },
        {
          "name": "PageRank in 4.2 projection",
          "high": "Co-travels with many other reasons",
          "low": "Isolated",
          "meaning": null,
          "use": "Identifies co-traveler or generic reasons",
          "caveat": "Often just generic",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.4 DenialReason"
        },
        {
          "name": "Betweenness in 4.2 and 4.3 projections",
          "high": "Bridges reason families (for example authorization absent between the authorization and medical-necessity families)",
          "low": "Inside one family",
          "meaning": null,
          "use": "Edit sequencing and denial-message design",
          "caveat": "Depends on pruning",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.4 DenialReason"
        }
      ],
      "doc": "06",
      "parents": [],
      "edgeParents": [
        "HAS_PROC",
        "DENIED_FOR"
      ],
      "virtualParents": [],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "p99214",
            "col": "L"
          },
          {
            "id": "p72148",
            "col": "L"
          },
          {
            "id": "p97140",
            "col": "L"
          },
          {
            "id": "cons",
            "col": "R"
          },
          {
            "id": "c197",
            "col": "R"
          },
          {
            "id": "c16",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "p99214",
            "t": "c16",
            "rel": "DENIED_FOR via line",
            "label": "DENIED_FOR via line · 2 lines",
            "mid": "DENIED_FOR · 2 lines",
            "short": "2 lines",
            "w": 2
          },
          {
            "s": "p72148",
            "t": "cons",
            "rel": "DENIED_FOR via line",
            "label": "DENIED_FOR via line · 3 lines",
            "mid": "DENIED_FOR · 3 lines",
            "short": "3 lines",
            "w": 3
          },
          {
            "s": "p97140",
            "t": "c197",
            "rel": "DENIED_FOR via line",
            "label": "DENIED_FOR via line · 2 lines",
            "mid": "DENIED_FOR · 2 lines",
            "short": "2 lines",
            "w": 2
          },
          {
            "s": "p97140",
            "t": "c16",
            "rel": "DENIED_FOR via line",
            "label": "DENIED_FOR via line C-6104 L2",
            "mid": "DENIED_FOR · 1 line",
            "short": "1 line",
            "w": 1
          }
        ]
      }
    },
    {
      "id": "adj.base_prov_appeal_outcome",
      "family": "adj",
      "tier": 1,
      "derivation": "base_collapse",
      "derivationLabel": "bipartite / k-partite collapse",
      "viewKind": "base",
      "parentIds": [
        "edge:CONTESTS",
        "edge:RENDERED_BY",
        "edge:REQUESTED_BY",
        "edge:HAS_PROC",
        "edge:FOR_PROC",
        "edge:FILED_BY"
      ],
      "shape": "bipartite",
      "nodeTypes": [
        "Provider",
        "Procedure"
      ],
      "edgeTypes": [
        "CONTESTS + RENDERED_BY or REQUESTED_BY + HAS_PROC or FOR_PROC"
      ],
      "rel": "CONTESTS via Appeal",
      "relPairs": null,
      "relHub": null,
      "relAlt": null,
      "edgeMeaning": "B4: provider of the contested claim or PA × its procedure. Appeal -CONTESTS-> Claim (RENDERED_BY, HAS_PROC) or PriorAuth (REQUESTED_BY, FOR_PROC), attributed to that provider, not only the filer. Outcome layers are counts (full overturn, partial overturn, upheld); the provider × outcome-class roll-up is a Provider node feature (06 §2.4).",
      "directed": false,
      "restricted": false,
      "notes": "B4: provider of the contested claim or PA × its procedure. Outcome layers as counts (n_overturned_full, n_overturned_partial, n_upheld); attribution variant = provider-filed (FILED_BY) or all appeals (06 §2.4). The Provider × outcome-class roll-up is Provider node_features under this id",
      "tellsUs": "B4: provider of the contested claim or PA × its procedure. Appeal -CONTESTS-> Claim (RENDERED_BY, HAS_PROC) or PriorAuth (REQUESTED_BY, FOR_PROC), attributed to that provider, not only the filer. Outcome layers are counts (full overturn, partial overturn, upheld); the provider × outcome-class roll-up is a Provider node feature (06 §2.4).",
      "tellsUsSource": "edge definition",
      "metrics": [
        {
          "name": "Denial strength (denied claims, denied dollars) on B1",
          "high": "Many denials",
          "low": "Few denials",
          "meaning": null,
          "use": "Sizing only",
          "caveat": "Pure volume. Never rank on it.",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider (rendering NPI)"
        },
        {
          "name": "Denial O/E, shrunk",
          "high": "Denied more than peers with the same specialty, geography, LOB, volume band, and procedure mix",
          "low": "Denied less than peers",
          "meaning": null,
          "use": "Primary provider denial KPI; outreach targeting",
          "caveat": "The peer-cell definition drives the answer. Publish the cell.",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider (rendering NPI)"
        },
        {
          "name": "Reason degree (distinct non-generic reasons)",
          "high": "Diffuse problems, usually billing office or process",
          "low": "Concentrated in one or two reasons",
          "meaning": null,
          "use": "Separates process fixes from policy disputes",
          "caveat": "Grows with volume; compare with expected degree at that volume (rarefaction)",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider (rendering NPI)"
        },
        {
          "name": "Reason concentration (HHI or normalized entropy of residual reason mix)",
          "high": "One reason dominates the excess",
          "low": "Excess spread across reasons",
          "meaning": null,
          "use": "Writes the outreach message",
          "caveat": "Compute on residual counts, otherwise it rediscovers the specialty's normal reason",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider (rendering NPI)"
        },
        {
          "name": "Maximum reason lift vs peers",
          "high": "Unusual reason for this peer group",
          "low": "Typical reasons",
          "meaning": null,
          "use": "Root-cause pointer",
          "caveat": "Rare reasons give high lift on tiny counts. Require a minimum count.",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider (rendering NPI)"
        },
        {
          "name": "Appeal propensity (appeals ÷ denials), O/E",
          "high": "Contests denials more than peers",
          "low": "Accepts denials",
          "meaning": null,
          "use": "A&G workload forecast; abrasion input",
          "caveat": "Revenue-cycle vendors appeal almost everything. Not a quality signal alone.",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider (rendering NPI)"
        },
        {
          "name": "Overturn rate (B4), shrunk, with CI",
          "high": "Provider wins appeals: the denial was wrong or documentation arrived late",
          "low": "Denials hold",
          "meaning": null,
          "use": "Policy versus documentation diagnosis (5.3)",
          "caveat": "Only measures the appealed subset (selection bias, section 6)",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider (rendering NPI)"
        },
        {
          "name": "PA approval rate by procedure (B5), Wilson lower bound",
          "high": "Requests nearly always approved",
          "low": "Frequently denied",
          "meaning": null,
          "use": "Gold-card screening (5.4); peer-to-peer and education targeting",
          "caveat": "Does not measure deterrence: PA may suppress requests that would not have been approvable",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider (rendering NPI)"
        },
        {
          "name": "PA-approved-then-claim-denied rate",
          "high": "Authorization and claim do not match (CARC 198 exceeded, 284 does not apply to billed services; RARC N54)",
          "low": "Clean handoff",
          "meaning": null,
          "use": "Process fix: auth matching, units, date spans",
          "caveat": "Weak auth-to-claim linkage inflates it",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider (rendering NPI)"
        },
        {
          "name": "Personalized PageRank seeded on a reason or policy, on lift-weighted B1",
          "high": "Strongly exposed to that reason and to reasons that co-occur with it",
          "low": "Unexposed",
          "meaning": null,
          "use": "\"Who is affected if we change policy X?\"",
          "caveat": "Seeds must exclude generic codes. Report the restart probability.",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider (rendering NPI)"
        },
        {
          "name": "Betweenness in 4.1 projection",
          "high": "Bridges two denial archetypes, for example a shared billing service serving two specialties",
          "low": "Sits inside one archetype",
          "meaning": null,
          "use": "Finds shared upstream causes (billing vendor, clearinghouse)",
          "caveat": "Projection artifact unless computed on the backbone",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider (rendering NPI)"
        },
        {
          "name": "Harmonic closeness in 4.1 projection",
          "high": "Typical denial profile",
          "low": "Atypical or isolated profile",
          "meaning": null,
          "use": "Outlier screening",
          "caveat": "\"Central\" means ordinary here, not important",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider (rendering NPI)"
        },
        {
          "name": "Eigenvector centrality in 4.1 projection",
          "high": "Embedded in a dense, mutually similar core",
          "low": "Peripheral",
          "meaning": null,
          "use": "Identifies the core of an archetype",
          "caveat": "Dominated by the largest community; compute within community",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider (rendering NPI)"
        },
        {
          "name": "Clustering coefficient in 4.1 projection",
          "high": "Similar neighbors are similar to each other: coherent archetype",
          "low": "Links otherwise unlike providers",
          "meaning": null,
          "use": "Community quality check",
          "caveat": "Bipartite projections are clique-rich; compare with a configuration-model null",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider (rendering NPI)"
        },
        {
          "name": "k-core index in 4.1 projection",
          "high": "Deep in the dense core of shared rare reasons",
          "low": "Periphery",
          "meaning": null,
          "use": "Core members of a cluster for the profile card",
          "caveat": "Depends on the backbone threshold",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider (rendering NPI)"
        },
        {
          "name": "community_id plus profile",
          "high": "Member of a denial or appeal archetype",
          "low": "Singleton",
          "meaning": null,
          "use": "Explainable clusters (5.1)",
          "caveat": "Meaningless without the profile row and flag",
          "doNotInterpret": true,
          "missing": false,
          "group": "3.1 Provider (rendering NPI)"
        },
        {
          "name": "Lifecycle loop rate (L1 resubmissions per final claim)",
          "high": "Rework: deny, correct, deny again",
          "low": "Clean first pass",
          "meaning": null,
          "use": "Claims operations and provider education",
          "caveat": "Some corrected claims are legitimate",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider (rendering NPI)"
        },
        {
          "name": "PA volume",
          "high": "Heavily reviewed",
          "low": "Rarely reviewed",
          "meaning": null,
          "use": "Sizing UM workload",
          "caveat": "Depends on the PA list version",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Procedure"
        },
        {
          "name": "PA approval rate, Wilson lower bound",
          "high": "Nearly always approved",
          "low": "Frequently denied",
          "meaning": null,
          "use": "PA list removal or notification-only candidates (5.4)",
          "caveat": "Deterrence and state-mandated PA (section 6)",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Procedure"
        },
        {
          "name": "PA denial overturn rate",
          "high": "PA denials reversed on appeal",
          "low": "PA denials hold",
          "meaning": null,
          "use": "Criteria or intake documentation is failing",
          "caveat": "Few PA denials are appealed",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Procedure"
        },
        {
          "name": "Extension rate and median turnaround",
          "high": "Slow, information-poor intake",
          "low": "Fast",
          "meaning": null,
          "use": "Timeliness risk (5.6)",
          "caveat": "Split by urgency and by the CMS-0057-F breakpoint per program (section 2.7)",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Procedure"
        },
        {
          "name": "Claim denial O/E by reason family (B3)",
          "high": "Denied more than its claim type and LOB baseline",
          "low": "Typical",
          "meaning": null,
          "use": "Policy or edit review",
          "caveat": "Line grain is required",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Procedure"
        },
        {
          "name": "Provider concentration of denials (HHI over providers)",
          "high": "A few providers drive the denials",
          "low": "Policy-wide",
          "meaning": null,
          "use": "Separates provider behavior from policy (4.5)",
          "caveat": "Low-volume procedures trivially concentrated",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Procedure"
        },
        {
          "name": "P(claim denied given approved PA)",
          "high": "Auth and claim rules disagree",
          "low": "Consistent",
          "meaning": null,
          "use": "Align UM and claims configuration",
          "caveat": "Auth linkage quality",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Procedure"
        },
        {
          "name": "Betweenness in 4.4 projection",
          "high": "Governed by two policy families",
          "low": "Inside one family",
          "meaning": null,
          "use": "Policy conflict or overlap",
          "caveat": "Projection artifact if unpruned",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Procedure"
        },
        {
          "name": "community_id in 4.4",
          "high": "Member of a de-facto policy family",
          "low": "—",
          "meaning": null,
          "use": "Compare with the written policy catalog",
          "caveat": "Families differ by state",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Procedure"
        }
      ],
      "doc": "06",
      "parents": [],
      "edgeParents": [
        "CONTESTS",
        "RENDERED_BY",
        "REQUESTED_BY",
        "HAS_PROC",
        "FOR_PROC",
        "FILED_BY"
      ],
      "virtualParents": [],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "pat",
            "col": "L",
            "post": " (PCP) · 1 upheld"
          },
          {
            "id": "oka",
            "col": "L",
            "post": " (Cardio) · 1 upheld"
          },
          {
            "id": "lin",
            "col": "L",
            "post": " (Ortho) · 2 full, 1 partial"
          },
          {
            "id": "rey",
            "col": "L",
            "post": " (PCP) · 1 upheld"
          },
          {
            "id": "p99214",
            "col": "R"
          },
          {
            "id": "p72148",
            "col": "R"
          },
          {
            "id": "p97140",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "pat",
            "t": "p99214",
            "rel": "CONTESTS via Appeal",
            "label": "CONTESTS via Appeal AP-21 · upheld",
            "mid": "CONTESTS · upheld",
            "short": "upheld",
            "w": 1
          },
          {
            "s": "oka",
            "t": "p72148",
            "rel": "CONTESTS via Appeal",
            "label": "CONTESTS via Appeal AP-19 · upheld",
            "mid": "CONTESTS · upheld",
            "short": "upheld",
            "w": 1
          },
          {
            "s": "lin",
            "t": "p72148",
            "rel": "CONTESTS via Appeal",
            "label": "CONTESTS via Appeal · 2 appeals: 2 full overturn",
            "mid": "CONTESTS · 2 full overturn",
            "short": "2 appeals",
            "w": 2
          },
          {
            "s": "lin",
            "t": "p97140",
            "rel": "CONTESTS via Appeal",
            "label": "CONTESTS via Appeal AP-24 · partial overturn",
            "mid": "CONTESTS · partial overturn",
            "short": "partial overturn",
            "w": 1
          },
          {
            "s": "rey",
            "t": "p97140",
            "rel": "CONTESTS via Appeal",
            "label": "CONTESTS via Appeal AP-15 · upheld",
            "mid": "CONTESTS · upheld",
            "short": "upheld",
            "w": 1
          }
        ],
        "note": "AP-07…AP-24, attributed by RENDERED_BY on the claim or REQUESTED_BY on the PA; node feature = the provider's appeal outcomes (full or partial overturn, upheld)"
      }
    },
    {
      "id": "adj.base_prov_proc_pa",
      "family": "adj",
      "tier": 1,
      "derivation": "base_collapse",
      "derivationLabel": "bipartite / k-partite collapse",
      "viewKind": "base",
      "parentIds": [
        "edge:REQUESTED_BY",
        "edge:FOR_PROC"
      ],
      "shape": "bipartite",
      "nodeTypes": [
        "Provider",
        "Procedure"
      ],
      "edgeTypes": [
        "REQUESTED_BY + FOR_PROC"
      ],
      "rel": "FOR_PROC via PriorAuth",
      "relPairs": null,
      "relHub": null,
      "relAlt": null,
      "edgeMeaning": "B5: PriorAuth -REQUESTED_BY-> Provider with PriorAuth -FOR_PROC-> Procedure; weights n_requests, n_approved, n_denied (06 §2.4).",
      "directed": false,
      "restricted": false,
      "notes": "B5: requesting NPI × procedure. Decision layers as counts (n_approved, n_partial, n_denied, n_extended); gold-card statistics",
      "tellsUs": "B5: PriorAuth -REQUESTED_BY-> Provider with PriorAuth -FOR_PROC-> Procedure; weights n_requests, n_approved, n_denied (06 §2.4).",
      "tellsUsSource": "edge definition",
      "metrics": [
        {
          "name": "Denial strength (denied claims, denied dollars) on B1",
          "high": "Many denials",
          "low": "Few denials",
          "meaning": null,
          "use": "Sizing only",
          "caveat": "Pure volume. Never rank on it.",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider (rendering NPI)"
        },
        {
          "name": "Denial O/E, shrunk",
          "high": "Denied more than peers with the same specialty, geography, LOB, volume band, and procedure mix",
          "low": "Denied less than peers",
          "meaning": null,
          "use": "Primary provider denial KPI; outreach targeting",
          "caveat": "The peer-cell definition drives the answer. Publish the cell.",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider (rendering NPI)"
        },
        {
          "name": "Reason degree (distinct non-generic reasons)",
          "high": "Diffuse problems, usually billing office or process",
          "low": "Concentrated in one or two reasons",
          "meaning": null,
          "use": "Separates process fixes from policy disputes",
          "caveat": "Grows with volume; compare with expected degree at that volume (rarefaction)",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider (rendering NPI)"
        },
        {
          "name": "Reason concentration (HHI or normalized entropy of residual reason mix)",
          "high": "One reason dominates the excess",
          "low": "Excess spread across reasons",
          "meaning": null,
          "use": "Writes the outreach message",
          "caveat": "Compute on residual counts, otherwise it rediscovers the specialty's normal reason",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider (rendering NPI)"
        },
        {
          "name": "Maximum reason lift vs peers",
          "high": "Unusual reason for this peer group",
          "low": "Typical reasons",
          "meaning": null,
          "use": "Root-cause pointer",
          "caveat": "Rare reasons give high lift on tiny counts. Require a minimum count.",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider (rendering NPI)"
        },
        {
          "name": "Appeal propensity (appeals ÷ denials), O/E",
          "high": "Contests denials more than peers",
          "low": "Accepts denials",
          "meaning": null,
          "use": "A&G workload forecast; abrasion input",
          "caveat": "Revenue-cycle vendors appeal almost everything. Not a quality signal alone.",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider (rendering NPI)"
        },
        {
          "name": "Overturn rate (B4), shrunk, with CI",
          "high": "Provider wins appeals: the denial was wrong or documentation arrived late",
          "low": "Denials hold",
          "meaning": null,
          "use": "Policy versus documentation diagnosis (5.3)",
          "caveat": "Only measures the appealed subset (selection bias, section 6)",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider (rendering NPI)"
        },
        {
          "name": "PA approval rate by procedure (B5), Wilson lower bound",
          "high": "Requests nearly always approved",
          "low": "Frequently denied",
          "meaning": null,
          "use": "Gold-card screening (5.4); peer-to-peer and education targeting",
          "caveat": "Does not measure deterrence: PA may suppress requests that would not have been approvable",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider (rendering NPI)"
        },
        {
          "name": "PA-approved-then-claim-denied rate",
          "high": "Authorization and claim do not match (CARC 198 exceeded, 284 does not apply to billed services; RARC N54)",
          "low": "Clean handoff",
          "meaning": null,
          "use": "Process fix: auth matching, units, date spans",
          "caveat": "Weak auth-to-claim linkage inflates it",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider (rendering NPI)"
        },
        {
          "name": "Personalized PageRank seeded on a reason or policy, on lift-weighted B1",
          "high": "Strongly exposed to that reason and to reasons that co-occur with it",
          "low": "Unexposed",
          "meaning": null,
          "use": "\"Who is affected if we change policy X?\"",
          "caveat": "Seeds must exclude generic codes. Report the restart probability.",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider (rendering NPI)"
        },
        {
          "name": "Betweenness in 4.1 projection",
          "high": "Bridges two denial archetypes, for example a shared billing service serving two specialties",
          "low": "Sits inside one archetype",
          "meaning": null,
          "use": "Finds shared upstream causes (billing vendor, clearinghouse)",
          "caveat": "Projection artifact unless computed on the backbone",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider (rendering NPI)"
        },
        {
          "name": "Harmonic closeness in 4.1 projection",
          "high": "Typical denial profile",
          "low": "Atypical or isolated profile",
          "meaning": null,
          "use": "Outlier screening",
          "caveat": "\"Central\" means ordinary here, not important",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider (rendering NPI)"
        },
        {
          "name": "Eigenvector centrality in 4.1 projection",
          "high": "Embedded in a dense, mutually similar core",
          "low": "Peripheral",
          "meaning": null,
          "use": "Identifies the core of an archetype",
          "caveat": "Dominated by the largest community; compute within community",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider (rendering NPI)"
        },
        {
          "name": "Clustering coefficient in 4.1 projection",
          "high": "Similar neighbors are similar to each other: coherent archetype",
          "low": "Links otherwise unlike providers",
          "meaning": null,
          "use": "Community quality check",
          "caveat": "Bipartite projections are clique-rich; compare with a configuration-model null",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider (rendering NPI)"
        },
        {
          "name": "k-core index in 4.1 projection",
          "high": "Deep in the dense core of shared rare reasons",
          "low": "Periphery",
          "meaning": null,
          "use": "Core members of a cluster for the profile card",
          "caveat": "Depends on the backbone threshold",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider (rendering NPI)"
        },
        {
          "name": "community_id plus profile",
          "high": "Member of a denial or appeal archetype",
          "low": "Singleton",
          "meaning": null,
          "use": "Explainable clusters (5.1)",
          "caveat": "Meaningless without the profile row and flag",
          "doNotInterpret": true,
          "missing": false,
          "group": "3.1 Provider (rendering NPI)"
        },
        {
          "name": "Lifecycle loop rate (L1 resubmissions per final claim)",
          "high": "Rework: deny, correct, deny again",
          "low": "Clean first pass",
          "meaning": null,
          "use": "Claims operations and provider education",
          "caveat": "Some corrected claims are legitimate",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Provider (rendering NPI)"
        },
        {
          "name": "PA volume",
          "high": "Heavily reviewed",
          "low": "Rarely reviewed",
          "meaning": null,
          "use": "Sizing UM workload",
          "caveat": "Depends on the PA list version",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Procedure"
        },
        {
          "name": "PA approval rate, Wilson lower bound",
          "high": "Nearly always approved",
          "low": "Frequently denied",
          "meaning": null,
          "use": "PA list removal or notification-only candidates (5.4)",
          "caveat": "Deterrence and state-mandated PA (section 6)",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Procedure"
        },
        {
          "name": "PA denial overturn rate",
          "high": "PA denials reversed on appeal",
          "low": "PA denials hold",
          "meaning": null,
          "use": "Criteria or intake documentation is failing",
          "caveat": "Few PA denials are appealed",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Procedure"
        },
        {
          "name": "Extension rate and median turnaround",
          "high": "Slow, information-poor intake",
          "low": "Fast",
          "meaning": null,
          "use": "Timeliness risk (5.6)",
          "caveat": "Split by urgency and by the CMS-0057-F breakpoint per program (section 2.7)",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Procedure"
        },
        {
          "name": "Claim denial O/E by reason family (B3)",
          "high": "Denied more than its claim type and LOB baseline",
          "low": "Typical",
          "meaning": null,
          "use": "Policy or edit review",
          "caveat": "Line grain is required",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Procedure"
        },
        {
          "name": "Provider concentration of denials (HHI over providers)",
          "high": "A few providers drive the denials",
          "low": "Policy-wide",
          "meaning": null,
          "use": "Separates provider behavior from policy (4.5)",
          "caveat": "Low-volume procedures trivially concentrated",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Procedure"
        },
        {
          "name": "P(claim denied given approved PA)",
          "high": "Auth and claim rules disagree",
          "low": "Consistent",
          "meaning": null,
          "use": "Align UM and claims configuration",
          "caveat": "Auth linkage quality",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Procedure"
        },
        {
          "name": "Betweenness in 4.4 projection",
          "high": "Governed by two policy families",
          "low": "Inside one family",
          "meaning": null,
          "use": "Policy conflict or overlap",
          "caveat": "Projection artifact if unpruned",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Procedure"
        },
        {
          "name": "community_id in 4.4",
          "high": "Member of a de-facto policy family",
          "low": "—",
          "meaning": null,
          "use": "Compare with the written policy catalog",
          "caveat": "Families differ by state",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Procedure"
        }
      ],
      "doc": "06",
      "parents": [],
      "edgeParents": [
        "REQUESTED_BY",
        "FOR_PROC"
      ],
      "virtualParents": [],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "pat",
            "col": "L"
          },
          {
            "id": "oka",
            "col": "L"
          },
          {
            "id": "lin",
            "col": "L"
          },
          {
            "id": "rey",
            "col": "L"
          },
          {
            "id": "p72148",
            "col": "R"
          },
          {
            "id": "p97140",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "pat",
            "t": "p97140",
            "rel": "FOR_PROC via PriorAuth",
            "label": "FOR_PROC via PriorAuth PA-215 · approved",
            "mid": "FOR_PROC · approved",
            "short": "approved",
            "w": 1
          },
          {
            "s": "oka",
            "t": "p72148",
            "rel": "FOR_PROC via PriorAuth",
            "label": "FOR_PROC via PriorAuth PA-207 · denied",
            "mid": "FOR_PROC · denied",
            "short": "denied",
            "w": 1
          },
          {
            "s": "lin",
            "t": "p72148",
            "rel": "FOR_PROC via PriorAuth",
            "label": "FOR_PROC via PriorAuth · 1 approved, 1 denied",
            "mid": "FOR_PROC · 1 approved, 1 denied",
            "short": "1 approved, 1 denied",
            "w": 2
          },
          {
            "s": "lin",
            "t": "p97140",
            "rel": "FOR_PROC via PriorAuth",
            "label": "FOR_PROC via PriorAuth PA-220 · denied",
            "mid": "FOR_PROC · denied",
            "short": "denied",
            "w": 1
          },
          {
            "s": "rey",
            "t": "p97140",
            "rel": "FOR_PROC via PriorAuth",
            "label": "FOR_PROC via PriorAuth PA-211 · denied",
            "mid": "FOR_PROC · denied",
            "short": "denied",
            "w": 1
          }
        ],
        "note": "decision counts per requesting NPI × procedure"
      }
    },
    {
      "id": "rx.base_mem_presc",
      "family": "rx",
      "tier": 1,
      "derivation": "base_collapse",
      "derivationLabel": "bipartite / k-partite collapse",
      "viewKind": "base",
      "parentIds": [
        "virtual:rx.base_mem_presc_pharm_drug"
      ],
      "shape": "bipartite",
      "nodeTypes": [
        "Member",
        "Provider"
      ],
      "edgeTypes": [
        "FOR_MEMBER + PRESCRIBED_BY"
      ],
      "rel": "PRESCRIBED_BY via Claim",
      "relPairs": null,
      "relHub": null,
      "relAlt": null,
      "edgeMeaning": "Pharmacy claims collapsed in the window: Claim -FOR_MEMBER-> Member with Claim -PRESCRIBED_BY-> Provider; weight = fills (07 §2.3).",
      "directed": false,
      "restricted": true,
      "notes": "Collapsed fills; restricted. variant = CS, Rx-all, MOUD (as every rx base)",
      "tellsUs": "Pharmacy claims collapsed in the window: Claim -FOR_MEMBER-> Member with Claim -PRESCRIBED_BY-> Provider; weight = fills (07 §2.3).",
      "tellsUsSource": "edge definition",
      "metrics": [
        {
          "name": "CS prescriber degree (TIN-collapsed)",
          "high": "Many distinct practices supplying controlled drugs",
          "low": "One prescriber or practice",
          "meaning": null,
          "use": "DMP criteria, Medicaid lock-in screens, HEDIS UOP",
          "caveat": "Collapse by TIN (CMS rule). ED and post-surgical episodes inflate it. Read alongside exclusion flags",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member metrics"
        },
        {
          "name": "CS pharmacy degree (chain-collapsed)",
          "high": "Many independent dispensing points",
          "low": "One pharmacy",
          "meaning": null,
          "use": "Pharmacy shopping; DMP",
          "caveat": "Chains sharing real-time data count as one (CMS). Drug shortages (stimulants) legitimately force multi-pharmacy fills",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member metrics"
        },
        {
          "name": "Concurrent ingredient count (Rx-all)",
          "high": "Polypharmacy",
          "low": "Few medications",
          "meaning": null,
          "use": "MTM targeting; Poly-ACH / Poly-CNS denominators",
          "caveat": "Count *concurrent* ingredients, not all ingredients in the window (short antibiotic courses inflate)",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member metrics"
        },
        {
          "name": "Strength: fills, days supply, MME-days, average daily MME",
          "high": "Heavy controlled exposure",
          "low": "Light",
          "meaning": null,
          "use": "High-dose screens, DMP",
          "caveat": "Choice of MME table matters. Buprenorphine is excluded from MME",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member metrics"
        },
        {
          "name": "Concentration of fills across prescribers / pharmacies (HHI or normalized entropy)",
          "high": "With high degree: rotation",
          "low": "One dominant source",
          "meaning": null,
          "use": "Separates \"one PCP plus an ED visit\" from rotation",
          "caveat": "Meaningless at degree 1–2; always read with degree",
          "doNotInterpret": true,
          "missing": false,
          "group": "3.1 Member metrics"
        },
        {
          "name": "Concurrent overlap days (opioid+benzo; duplicate long-acting opioids; ≥2 anticholinergics; ≥3 CNS-active)",
          "high": "Sustained concurrent exposure",
          "low": "None",
          "meaning": null,
          "use": "COB (PQA: ≥30 cumulative overlap days), Poly-ACH, Poly-CNS, CMS duplicate long-acting edit",
          "caveat": "Needs interval arithmetic on days supply, not co-occurrence in a window. Miscoded days supply breaks it",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member metrics"
        },
        {
          "name": "Early-refill rate (refill before X% of prior supply used; Assumption: X = 75% for CS)",
          "high": "Stockpiling or diversion risk",
          "low": "On-time",
          "meaning": null,
          "use": "Shopping signal; DUR override audit",
          "caveat": "Vacation supplies, dose increases, lost-Rx overrides. Check DUR/PPS codes",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member metrics"
        },
        {
          "name": "Home–prescriber–pharmacy distance (perimeter; excess over nearest in-network option)",
          "high": "Travel well past closer options",
          "low": "Local",
          "meaning": null,
          "use": "Ring / pipeline participation",
          "caveat": "Rural members, telehealth prescribers, specialty and mail pharmacies",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member metrics"
        },
        {
          "name": "Bipartite-aware centrality (BiRank / CoHITS, MME-weighted) on CS Member–Prescriber",
          "high": "Member visits prescribers who serve many other high-scoring members",
          "low": "Isolated",
          "meaning": null,
          "use": "Catches sub-threshold shopping; overdose-risk feature",
          "caveat": "In claims data, CoHITS and BiRank beat PageRank and HITS at predicting later overdose (PLOS One 2022). PageRank percentile has been used as a drug-seeking indicator (PMC8664959). Use as a feature, not a verdict",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member metrics"
        },
        {
          "name": "Personalized PageRank from confirmed SIU cases",
          "high": "Close to known bad actors",
          "low": "Far",
          "meaning": null,
          "use": "Case expansion",
          "caveat": "Seeds must predate the window, or the label leaks into the feature",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member metrics"
        },
        {
          "name": "Betweenness (CS tripartite)",
          "high": "Member bridges otherwise separate prescriber/pharmacy clusters",
          "low": "Peripheral",
          "meaning": null,
          "use": "Recruiter/runner hypothesis",
          "caveat": "Mostly people who moved or travel. Compute on the backbone with sampling",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member metrics"
        },
        {
          "name": "k-core number (CS tripartite)",
          "high": "Embedded in a dense core where prescribers and pharmacies serve each other's members",
          "low": "Periphery",
          "meaning": null,
          "use": "Ring membership",
          "caveat": "LTC facilities and small towns are also dense cores",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member metrics"
        },
        {
          "name": "Community id + profile",
          "high": "Cluster membership",
          "low": "—",
          "meaning": null,
          "use": "SIU / lock-in review packet",
          "caveat": "A community with no dominant prescriber, pharmacy, or drug is noise (positioning.md)",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member metrics"
        },
        {
          "name": "Component id",
          "high": "—",
          "low": "—",
          "meaning": null,
          "use": "Data QA",
          "caveat": "One giant component unless hubs are pruned",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member metrics"
        },
        {
          "name": "PDC by class + pharmacy-switch count + prescriber churn",
          "high": "Adherent and stable",
          "low": "Gaps, switching",
          "meaning": null,
          "use": "Part D adherence (triple-weighted)",
          "caveat": "PDC belongs to the quality engine. The graph adds switching, distance, and closure exposure",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member metrics"
        },
        {
          "name": "Lock-in leakage edges",
          "high": "CS fills outside the assigned prescriber/pharmacy after lock-in",
          "low": "Clean",
          "meaning": null,
          "use": "DMP / lock-in monitoring",
          "caveat": "Emergency supplies are allowed. Cash fills are invisible",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member metrics"
        }
      ],
      "doc": "07",
      "parents": [],
      "edgeParents": [],
      "virtualParents": [
        "rx.base_mem_presc_pharm_drug"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "m104",
            "col": "L"
          },
          {
            "id": "m221",
            "col": "L"
          },
          {
            "id": "m387",
            "col": "L"
          },
          {
            "id": "m412",
            "col": "L"
          },
          {
            "id": "pat",
            "col": "R"
          },
          {
            "id": "oka",
            "col": "R"
          },
          {
            "id": "lin",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "m104",
            "t": "pat",
            "rel": "PRESCRIBED_BY via Claim",
            "label": "PRESCRIBED_BY via Claim C-7101",
            "mid": "PRESCRIBED_BY · 1 fill",
            "short": "1 fill",
            "w": 1
          },
          {
            "s": "m104",
            "t": "lin",
            "rel": "PRESCRIBED_BY via Claim",
            "label": "PRESCRIBED_BY via Claim · 2 fills",
            "mid": "PRESCRIBED_BY · 2 fills",
            "short": "2 fills",
            "w": 2
          },
          {
            "s": "m221",
            "t": "pat",
            "rel": "PRESCRIBED_BY via Claim",
            "label": "PRESCRIBED_BY via Claim C-7105",
            "mid": "PRESCRIBED_BY · 1 fill",
            "short": "1 fill",
            "w": 1
          },
          {
            "s": "m221",
            "t": "oka",
            "rel": "PRESCRIBED_BY via Claim",
            "label": "PRESCRIBED_BY via Claim C-7104",
            "mid": "PRESCRIBED_BY · 1 fill",
            "short": "1 fill",
            "w": 1
          },
          {
            "s": "m387",
            "t": "oka",
            "rel": "PRESCRIBED_BY via Claim",
            "label": "PRESCRIBED_BY via Claim C-7106",
            "mid": "PRESCRIBED_BY · 1 fill",
            "short": "1 fill",
            "w": 1
          },
          {
            "s": "m412",
            "t": "lin",
            "rel": "PRESCRIBED_BY via Claim",
            "label": "PRESCRIBED_BY via Claim · 2 fills",
            "mid": "PRESCRIBED_BY · 2 fills",
            "short": "2 fills",
            "w": 2
          }
        ]
      }
    },
    {
      "id": "rx.base_mem_pharm",
      "family": "rx",
      "tier": 1,
      "derivation": "base_collapse",
      "derivationLabel": "bipartite / k-partite collapse",
      "viewKind": "base",
      "parentIds": [
        "virtual:rx.base_mem_presc_pharm_drug"
      ],
      "shape": "bipartite",
      "nodeTypes": [
        "Member",
        "Pharmacy"
      ],
      "edgeTypes": [
        "FOR_MEMBER + DISPENSED_AT"
      ],
      "rel": "DISPENSED_AT via Claim",
      "relPairs": null,
      "relHub": null,
      "relAlt": null,
      "edgeMeaning": "Pharmacy claims collapsed in the window: Claim -FOR_MEMBER-> Member with Claim -DISPENSED_AT-> Pharmacy; weight = fills (07 §2.3).",
      "directed": false,
      "restricted": true,
      "notes": "Collapsed fills; restricted",
      "tellsUs": "Pharmacy claims collapsed in the window: Claim -FOR_MEMBER-> Member with Claim -DISPENSED_AT-> Pharmacy; weight = fills (07 §2.3).",
      "tellsUsSource": "edge definition",
      "metrics": [
        {
          "name": "CS prescriber degree (TIN-collapsed)",
          "high": "Many distinct practices supplying controlled drugs",
          "low": "One prescriber or practice",
          "meaning": null,
          "use": "DMP criteria, Medicaid lock-in screens, HEDIS UOP",
          "caveat": "Collapse by TIN (CMS rule). ED and post-surgical episodes inflate it. Read alongside exclusion flags",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member metrics"
        },
        {
          "name": "CS pharmacy degree (chain-collapsed)",
          "high": "Many independent dispensing points",
          "low": "One pharmacy",
          "meaning": null,
          "use": "Pharmacy shopping; DMP",
          "caveat": "Chains sharing real-time data count as one (CMS). Drug shortages (stimulants) legitimately force multi-pharmacy fills",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member metrics"
        },
        {
          "name": "Concurrent ingredient count (Rx-all)",
          "high": "Polypharmacy",
          "low": "Few medications",
          "meaning": null,
          "use": "MTM targeting; Poly-ACH / Poly-CNS denominators",
          "caveat": "Count *concurrent* ingredients, not all ingredients in the window (short antibiotic courses inflate)",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member metrics"
        },
        {
          "name": "Strength: fills, days supply, MME-days, average daily MME",
          "high": "Heavy controlled exposure",
          "low": "Light",
          "meaning": null,
          "use": "High-dose screens, DMP",
          "caveat": "Choice of MME table matters. Buprenorphine is excluded from MME",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member metrics"
        },
        {
          "name": "Concentration of fills across prescribers / pharmacies (HHI or normalized entropy)",
          "high": "With high degree: rotation",
          "low": "One dominant source",
          "meaning": null,
          "use": "Separates \"one PCP plus an ED visit\" from rotation",
          "caveat": "Meaningless at degree 1–2; always read with degree",
          "doNotInterpret": true,
          "missing": false,
          "group": "3.1 Member metrics"
        },
        {
          "name": "Concurrent overlap days (opioid+benzo; duplicate long-acting opioids; ≥2 anticholinergics; ≥3 CNS-active)",
          "high": "Sustained concurrent exposure",
          "low": "None",
          "meaning": null,
          "use": "COB (PQA: ≥30 cumulative overlap days), Poly-ACH, Poly-CNS, CMS duplicate long-acting edit",
          "caveat": "Needs interval arithmetic on days supply, not co-occurrence in a window. Miscoded days supply breaks it",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member metrics"
        },
        {
          "name": "Early-refill rate (refill before X% of prior supply used; Assumption: X = 75% for CS)",
          "high": "Stockpiling or diversion risk",
          "low": "On-time",
          "meaning": null,
          "use": "Shopping signal; DUR override audit",
          "caveat": "Vacation supplies, dose increases, lost-Rx overrides. Check DUR/PPS codes",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member metrics"
        },
        {
          "name": "Home–prescriber–pharmacy distance (perimeter; excess over nearest in-network option)",
          "high": "Travel well past closer options",
          "low": "Local",
          "meaning": null,
          "use": "Ring / pipeline participation",
          "caveat": "Rural members, telehealth prescribers, specialty and mail pharmacies",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member metrics"
        },
        {
          "name": "Bipartite-aware centrality (BiRank / CoHITS, MME-weighted) on CS Member–Prescriber",
          "high": "Member visits prescribers who serve many other high-scoring members",
          "low": "Isolated",
          "meaning": null,
          "use": "Catches sub-threshold shopping; overdose-risk feature",
          "caveat": "In claims data, CoHITS and BiRank beat PageRank and HITS at predicting later overdose (PLOS One 2022). PageRank percentile has been used as a drug-seeking indicator (PMC8664959). Use as a feature, not a verdict",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member metrics"
        },
        {
          "name": "Personalized PageRank from confirmed SIU cases",
          "high": "Close to known bad actors",
          "low": "Far",
          "meaning": null,
          "use": "Case expansion",
          "caveat": "Seeds must predate the window, or the label leaks into the feature",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member metrics"
        },
        {
          "name": "Betweenness (CS tripartite)",
          "high": "Member bridges otherwise separate prescriber/pharmacy clusters",
          "low": "Peripheral",
          "meaning": null,
          "use": "Recruiter/runner hypothesis",
          "caveat": "Mostly people who moved or travel. Compute on the backbone with sampling",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member metrics"
        },
        {
          "name": "k-core number (CS tripartite)",
          "high": "Embedded in a dense core where prescribers and pharmacies serve each other's members",
          "low": "Periphery",
          "meaning": null,
          "use": "Ring membership",
          "caveat": "LTC facilities and small towns are also dense cores",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member metrics"
        },
        {
          "name": "Community id + profile",
          "high": "Cluster membership",
          "low": "—",
          "meaning": null,
          "use": "SIU / lock-in review packet",
          "caveat": "A community with no dominant prescriber, pharmacy, or drug is noise (positioning.md)",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member metrics"
        },
        {
          "name": "Component id",
          "high": "—",
          "low": "—",
          "meaning": null,
          "use": "Data QA",
          "caveat": "One giant component unless hubs are pruned",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member metrics"
        },
        {
          "name": "PDC by class + pharmacy-switch count + prescriber churn",
          "high": "Adherent and stable",
          "low": "Gaps, switching",
          "meaning": null,
          "use": "Part D adherence (triple-weighted)",
          "caveat": "PDC belongs to the quality engine. The graph adds switching, distance, and closure exposure",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member metrics"
        },
        {
          "name": "Lock-in leakage edges",
          "high": "CS fills outside the assigned prescriber/pharmacy after lock-in",
          "low": "Clean",
          "meaning": null,
          "use": "DMP / lock-in monitoring",
          "caveat": "Emergency supplies are allowed. Cash fills are invisible",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member metrics"
        },
        {
          "name": "Member degree, prescriber degree, members per prescriber",
          "high": "Scale and catchment",
          "low": "—",
          "meaning": null,
          "use": "Peer context",
          "caveat": "Type dominates (mail, LTC, specialty)",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Pharmacy metrics"
        },
        {
          "name": "CS share of fills (commonly abused opioids)",
          "high": "Controlled-heavy",
          "low": "—",
          "meaning": null,
          "use": "OIG screen: 6% national average; pharmacies at ≥17% flagged in 2014 (OIG 2015)",
          "caveat": "Hospice and LTC pharmacies",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Pharmacy metrics"
        },
        {
          "name": "Average distinct opioid prescribers per opioid member",
          "high": "Members bring Rx from many prescribers",
          "low": "—",
          "meaning": null,
          "use": "OIG measure (national average 2 in 2014)",
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Pharmacy metrics"
        },
        {
          "name": "Members with ≥500 days supply of one drug-strength in 365 days",
          "high": "Oversupply",
          "low": "—",
          "meaning": null,
          "use": "OIG measure",
          "caveat": "Days-supply coding errors",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Pharmacy metrics"
        },
        {
          "name": "Prescriber concentration (top-1 / top-3 share of CS fills)",
          "high": "Volume depends on a few prescribers",
          "low": "Diversified",
          "meaning": null,
          "use": "Pipeline (4.12)",
          "caveat": "In-clinic pharmacies; rural",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Pharmacy metrics"
        },
        {
          "name": "Prescriber dispersion (median prescriber distance)",
          "high": "Serves distant prescribers",
          "low": "Local",
          "meaning": null,
          "use": "Pipeline; out-of-area signal (\"prescriber outside the pharmacy's typical area\" is a dispensing red flag: PA DOH)",
          "caveat": "Specialty and mail",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Pharmacy metrics"
        },
        {
          "name": "Member excess distance",
          "high": "Members bypass closer pharmacies",
          "low": "—",
          "meaning": null,
          "use": "Ring / pipeline",
          "caveat": "Language-concordant or 24-hour pharmacies",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Pharmacy metrics"
        },
        {
          "name": "Cost-share anomalies, reversal rate, DAW-1 brand share, compound share",
          "high": "Billing-pattern outliers",
          "low": "—",
          "meaning": null,
          "use": "PBM audit targeting",
          "caveat": "True cash fills are invisible; partial signal",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Pharmacy metrics"
        },
        {
          "name": "DUR override rate (early refill, drug–drug interaction)",
          "high": "Routine edit bypass",
          "low": "—",
          "meaning": null,
          "use": "Edit-compliance audit",
          "caveat": "Depends on extract completeness",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Pharmacy metrics"
        },
        {
          "name": "Articulation point / sole access (Member–Pharmacy, by county, distance-capped)",
          "high": "Removal leaves members with no in-network pharmacy within X miles",
          "low": "Redundant access",
          "meaning": null,
          "use": "Network adequacy, adherence risk, closure scenarios",
          "caveat": "Mail order is a partial fallback",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Pharmacy metrics"
        },
        {
          "name": "BiRank on CS graph",
          "high": "Serves high-risk members via high-risk prescribers",
          "low": "—",
          "meaning": null,
          "use": "SIU prioritization",
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Pharmacy metrics"
        },
        {
          "name": "Betweenness in 4.4",
          "high": "Bridges shopping circuits",
          "low": "—",
          "meaning": null,
          "use": "Circuit mapping",
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Pharmacy metrics"
        },
        {
          "name": "Drug-mix distance from type peers (4.6)",
          "high": "Atypical for its declared type",
          "low": "Typical",
          "meaning": null,
          "use": "PBM oversight; type QA",
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Pharmacy metrics"
        }
      ],
      "doc": "07",
      "parents": [],
      "edgeParents": [],
      "virtualParents": [
        "rx.base_mem_presc_pharm_drug"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "m104",
            "col": "L"
          },
          {
            "id": "m221",
            "col": "L"
          },
          {
            "id": "m387",
            "col": "L"
          },
          {
            "id": "m412",
            "col": "L"
          },
          {
            "id": "rx88",
            "col": "R"
          },
          {
            "id": "rx12",
            "col": "R"
          },
          {
            "id": "rx50",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "m104",
            "t": "rx88",
            "rel": "DISPENSED_AT via Claim",
            "label": "DISPENSED_AT via Claim · 2 fills",
            "mid": "DISPENSED_AT · 2 fills",
            "short": "2 fills",
            "w": 2
          },
          {
            "s": "m104",
            "t": "rx12",
            "rel": "DISPENSED_AT via Claim",
            "label": "DISPENSED_AT via Claim C-7103",
            "mid": "DISPENSED_AT · 1 fill",
            "short": "1 fill",
            "w": 1
          },
          {
            "s": "m221",
            "t": "rx12",
            "rel": "DISPENSED_AT via Claim",
            "label": "DISPENSED_AT via Claim · 2 fills",
            "mid": "DISPENSED_AT · 2 fills",
            "short": "2 fills",
            "w": 2
          },
          {
            "s": "m387",
            "t": "rx50",
            "rel": "DISPENSED_AT via Claim",
            "label": "DISPENSED_AT via Claim C-7106",
            "mid": "DISPENSED_AT · 1 fill",
            "short": "1 fill",
            "w": 1
          },
          {
            "s": "m412",
            "t": "rx88",
            "rel": "DISPENSED_AT via Claim",
            "label": "DISPENSED_AT via Claim · 2 fills",
            "mid": "DISPENSED_AT · 2 fills",
            "short": "2 fills",
            "w": 2
          }
        ]
      }
    },
    {
      "id": "rx.base_presc_pharm",
      "family": "rx",
      "tier": 1,
      "derivation": "base_collapse",
      "derivationLabel": "bipartite / k-partite collapse",
      "viewKind": "base",
      "parentIds": [
        "virtual:rx.base_mem_presc_pharm_drug"
      ],
      "shape": "bipartite",
      "nodeTypes": [
        "Provider",
        "Pharmacy"
      ],
      "edgeTypes": [
        "PRESCRIBED_BY + DISPENSED_AT"
      ],
      "rel": "DISPENSED_AT via Claim",
      "relPairs": null,
      "relHub": null,
      "relAlt": null,
      "edgeMeaning": "Pharmacy claims collapsed in the window: Claim -PRESCRIBED_BY-> Provider with Claim -DISPENSED_AT-> Pharmacy; weight = fills of the prescriber's Rx at the pharmacy (07 §2.3).",
      "directed": false,
      "restricted": false,
      "notes": "Collapsed fills; the direct pipeline weights of 07 4.12a",
      "tellsUs": "Pharmacy claims collapsed in the window: Claim -PRESCRIBED_BY-> Provider with Claim -DISPENSED_AT-> Pharmacy; weight = fills of the prescriber's Rx at the pharmacy (07 §2.3).",
      "tellsUsSource": "edge definition",
      "metrics": [
        {
          "name": "Member degree, prescriber degree, members per prescriber",
          "high": "Scale and catchment",
          "low": "—",
          "meaning": null,
          "use": "Peer context",
          "caveat": "Type dominates (mail, LTC, specialty)",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Pharmacy metrics"
        },
        {
          "name": "CS share of fills (commonly abused opioids)",
          "high": "Controlled-heavy",
          "low": "—",
          "meaning": null,
          "use": "OIG screen: 6% national average; pharmacies at ≥17% flagged in 2014 (OIG 2015)",
          "caveat": "Hospice and LTC pharmacies",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Pharmacy metrics"
        },
        {
          "name": "Average distinct opioid prescribers per opioid member",
          "high": "Members bring Rx from many prescribers",
          "low": "—",
          "meaning": null,
          "use": "OIG measure (national average 2 in 2014)",
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Pharmacy metrics"
        },
        {
          "name": "Members with ≥500 days supply of one drug-strength in 365 days",
          "high": "Oversupply",
          "low": "—",
          "meaning": null,
          "use": "OIG measure",
          "caveat": "Days-supply coding errors",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Pharmacy metrics"
        },
        {
          "name": "Prescriber concentration (top-1 / top-3 share of CS fills)",
          "high": "Volume depends on a few prescribers",
          "low": "Diversified",
          "meaning": null,
          "use": "Pipeline (4.12)",
          "caveat": "In-clinic pharmacies; rural",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Pharmacy metrics"
        },
        {
          "name": "Prescriber dispersion (median prescriber distance)",
          "high": "Serves distant prescribers",
          "low": "Local",
          "meaning": null,
          "use": "Pipeline; out-of-area signal (\"prescriber outside the pharmacy's typical area\" is a dispensing red flag: PA DOH)",
          "caveat": "Specialty and mail",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Pharmacy metrics"
        },
        {
          "name": "Member excess distance",
          "high": "Members bypass closer pharmacies",
          "low": "—",
          "meaning": null,
          "use": "Ring / pipeline",
          "caveat": "Language-concordant or 24-hour pharmacies",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Pharmacy metrics"
        },
        {
          "name": "Cost-share anomalies, reversal rate, DAW-1 brand share, compound share",
          "high": "Billing-pattern outliers",
          "low": "—",
          "meaning": null,
          "use": "PBM audit targeting",
          "caveat": "True cash fills are invisible; partial signal",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Pharmacy metrics"
        },
        {
          "name": "DUR override rate (early refill, drug–drug interaction)",
          "high": "Routine edit bypass",
          "low": "—",
          "meaning": null,
          "use": "Edit-compliance audit",
          "caveat": "Depends on extract completeness",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Pharmacy metrics"
        },
        {
          "name": "Articulation point / sole access (Member–Pharmacy, by county, distance-capped)",
          "high": "Removal leaves members with no in-network pharmacy within X miles",
          "low": "Redundant access",
          "meaning": null,
          "use": "Network adequacy, adherence risk, closure scenarios",
          "caveat": "Mail order is a partial fallback",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Pharmacy metrics"
        },
        {
          "name": "BiRank on CS graph",
          "high": "Serves high-risk members via high-risk prescribers",
          "low": "—",
          "meaning": null,
          "use": "SIU prioritization",
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Pharmacy metrics"
        },
        {
          "name": "Betweenness in 4.4",
          "high": "Bridges shopping circuits",
          "low": "—",
          "meaning": null,
          "use": "Circuit mapping",
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Pharmacy metrics"
        },
        {
          "name": "Drug-mix distance from type peers (4.6)",
          "high": "Atypical for its declared type",
          "low": "Typical",
          "meaning": null,
          "use": "PBM oversight; type QA",
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Pharmacy metrics"
        }
      ],
      "doc": "07",
      "parents": [],
      "edgeParents": [],
      "virtualParents": [
        "rx.base_mem_presc_pharm_drug"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "pat",
            "col": "L"
          },
          {
            "id": "oka",
            "col": "L"
          },
          {
            "id": "lin",
            "col": "L"
          },
          {
            "id": "rx88",
            "col": "R"
          },
          {
            "id": "rx12",
            "col": "R"
          },
          {
            "id": "rx50",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "pat",
            "t": "rx88",
            "rel": "DISPENSED_AT via Claim",
            "label": "DISPENSED_AT via Claim C-7101",
            "mid": "DISPENSED_AT · 1 fill",
            "short": "1 fill",
            "w": 1
          },
          {
            "s": "pat",
            "t": "rx12",
            "rel": "DISPENSED_AT via Claim",
            "label": "DISPENSED_AT via Claim C-7105",
            "mid": "DISPENSED_AT · 1 fill",
            "short": "1 fill",
            "w": 1
          },
          {
            "s": "oka",
            "t": "rx12",
            "rel": "DISPENSED_AT via Claim",
            "label": "DISPENSED_AT via Claim C-7104",
            "mid": "DISPENSED_AT · 1 fill",
            "short": "1 fill",
            "w": 1
          },
          {
            "s": "oka",
            "t": "rx50",
            "rel": "DISPENSED_AT via Claim",
            "label": "DISPENSED_AT via Claim C-7106",
            "mid": "DISPENSED_AT · 1 fill",
            "short": "1 fill",
            "w": 1
          },
          {
            "s": "lin",
            "t": "rx88",
            "rel": "DISPENSED_AT via Claim",
            "label": "DISPENSED_AT via Claim · 3 fills",
            "mid": "DISPENSED_AT · 3 fills",
            "short": "3 fills",
            "w": 3
          },
          {
            "s": "lin",
            "t": "rx12",
            "rel": "DISPENSED_AT via Claim",
            "label": "DISPENSED_AT via Claim C-7103",
            "mid": "DISPENSED_AT · 1 fill",
            "short": "1 fill",
            "w": 1
          }
        ]
      }
    },
    {
      "id": "rx.base_presc_drug",
      "family": "rx",
      "tier": 1,
      "derivation": "base_collapse",
      "derivationLabel": "bipartite / k-partite collapse",
      "viewKind": "base",
      "parentIds": [
        "virtual:rx.base_mem_presc_pharm_drug"
      ],
      "shape": "bipartite",
      "nodeTypes": [
        "Provider",
        "Drug"
      ],
      "edgeTypes": [
        "PRESCRIBED_BY + HAS_DRUG"
      ],
      "rel": "HAS_DRUG via Claim",
      "relPairs": null,
      "relHub": null,
      "relAlt": null,
      "edgeMeaning": "Pharmacy claims collapsed in the window: Claim -PRESCRIBED_BY-> Provider with Claim -HAS_DRUG-> Drug; weight = Rx count (07 §2.3).",
      "directed": false,
      "restricted": false,
      "notes": "Collapsed fills",
      "tellsUs": "Pharmacy claims collapsed in the window: Claim -PRESCRIBED_BY-> Provider with Claim -HAS_DRUG-> Drug; weight = Rx count (07 §2.3).",
      "tellsUsSource": "edge definition",
      "metrics": [
        {
          "name": "Member degree (utilizers)",
          "high": "Ubiquitous",
          "low": "Rare",
          "meaning": null,
          "use": "IDF weights in projections",
          "caveat": "Ubiquitous drugs create noise links",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.4 Drug metrics"
        },
        {
          "name": "Prescriber concentration (Gini / HHI of fills across prescribers)",
          "high": "A few prescribers drive use",
          "low": "Broad use",
          "meaning": null,
          "use": "Specialty initiation patterns; spikes from a single prescriber",
          "caveat": "Limited-distribution drugs are legitimately concentrated",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.4 Drug metrics"
        },
        {
          "name": "Spend concentration across members (top 1% share)",
          "high": "A few members drive cost",
          "low": "—",
          "meaning": null,
          "use": "Specialty spend management",
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.4 Drug metrics"
        },
        {
          "name": "Pharmacy concentration",
          "high": "Dispensed by a few pharmacies",
          "low": "Broad",
          "meaning": null,
          "use": "Limited distribution vs. steerage",
          "caveat": "Check against manufacturer distribution limits",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.4 Drug metrics"
        },
        {
          "name": "Degree / PageRank in Drug–Drug (4.10)",
          "high": "Co-held with many drugs",
          "low": "—",
          "meaning": null,
          "use": "Hub classes for MTM",
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.4 Drug metrics"
        },
        {
          "name": "Indication support rate (4.16)",
          "high": "Usually has a supporting dx",
          "low": "Often unsupported",
          "meaning": null,
          "use": "PA criteria",
          "caveat": "Off-label use is common for some classes",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.4 Drug metrics"
        },
        {
          "name": "Risky-pair participation",
          "high": "Appears in many risky concurrent pairs",
          "low": "—",
          "meaning": null,
          "use": "Safety edit tuning",
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.4 Drug metrics"
        }
      ],
      "doc": "07",
      "parents": [],
      "edgeParents": [],
      "virtualParents": [
        "rx.base_mem_presc_pharm_drug"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "pat",
            "col": "L"
          },
          {
            "id": "oka",
            "col": "L"
          },
          {
            "id": "lin",
            "col": "L"
          },
          {
            "id": "oxy",
            "col": "R"
          },
          {
            "id": "alp",
            "col": "R"
          },
          {
            "id": "metf",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "pat",
            "t": "oxy",
            "rel": "HAS_DRUG via Claim",
            "label": "HAS_DRUG via Claim · 2 Rx",
            "mid": "HAS_DRUG · 2 Rx",
            "short": "2 Rx",
            "w": 2
          },
          {
            "s": "oka",
            "t": "metf",
            "rel": "HAS_DRUG via Claim",
            "label": "HAS_DRUG via Claim · 2 Rx",
            "mid": "HAS_DRUG · 2 Rx",
            "short": "2 Rx",
            "w": 2
          },
          {
            "s": "lin",
            "t": "oxy",
            "rel": "HAS_DRUG via Claim",
            "label": "HAS_DRUG via Claim · 3 Rx",
            "mid": "HAS_DRUG · 3 Rx",
            "short": "3 Rx",
            "w": 3
          },
          {
            "s": "lin",
            "t": "alp",
            "rel": "HAS_DRUG via Claim",
            "label": "HAS_DRUG via Claim C-7103",
            "mid": "HAS_DRUG · 1 Rx",
            "short": "1 Rx",
            "w": 1
          }
        ]
      }
    },
    {
      "id": "rx.base_pharm_drug",
      "family": "rx",
      "tier": 1,
      "derivation": "base_collapse",
      "derivationLabel": "bipartite / k-partite collapse",
      "viewKind": "base",
      "parentIds": [
        "virtual:rx.base_mem_presc_pharm_drug"
      ],
      "shape": "bipartite",
      "nodeTypes": [
        "Pharmacy",
        "Drug"
      ],
      "edgeTypes": [
        "DISPENSED_AT + HAS_DRUG"
      ],
      "rel": "HAS_DRUG via Claim",
      "relPairs": null,
      "relHub": null,
      "relAlt": null,
      "edgeMeaning": "Pharmacy claims collapsed in the window: Claim -DISPENSED_AT-> Pharmacy with Claim -HAS_DRUG-> Drug; weight = fills (07 §2.3).",
      "directed": false,
      "restricted": false,
      "notes": "Collapsed fills",
      "tellsUs": "Pharmacy claims collapsed in the window: Claim -DISPENSED_AT-> Pharmacy with Claim -HAS_DRUG-> Drug; weight = fills (07 §2.3).",
      "tellsUsSource": "edge definition",
      "metrics": [
        {
          "name": "Member degree, prescriber degree, members per prescriber",
          "high": "Scale and catchment",
          "low": "—",
          "meaning": null,
          "use": "Peer context",
          "caveat": "Type dominates (mail, LTC, specialty)",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Pharmacy metrics"
        },
        {
          "name": "CS share of fills (commonly abused opioids)",
          "high": "Controlled-heavy",
          "low": "—",
          "meaning": null,
          "use": "OIG screen: 6% national average; pharmacies at ≥17% flagged in 2014 (OIG 2015)",
          "caveat": "Hospice and LTC pharmacies",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Pharmacy metrics"
        },
        {
          "name": "Average distinct opioid prescribers per opioid member",
          "high": "Members bring Rx from many prescribers",
          "low": "—",
          "meaning": null,
          "use": "OIG measure (national average 2 in 2014)",
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Pharmacy metrics"
        },
        {
          "name": "Members with ≥500 days supply of one drug-strength in 365 days",
          "high": "Oversupply",
          "low": "—",
          "meaning": null,
          "use": "OIG measure",
          "caveat": "Days-supply coding errors",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Pharmacy metrics"
        },
        {
          "name": "Prescriber concentration (top-1 / top-3 share of CS fills)",
          "high": "Volume depends on a few prescribers",
          "low": "Diversified",
          "meaning": null,
          "use": "Pipeline (4.12)",
          "caveat": "In-clinic pharmacies; rural",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Pharmacy metrics"
        },
        {
          "name": "Prescriber dispersion (median prescriber distance)",
          "high": "Serves distant prescribers",
          "low": "Local",
          "meaning": null,
          "use": "Pipeline; out-of-area signal (\"prescriber outside the pharmacy's typical area\" is a dispensing red flag: PA DOH)",
          "caveat": "Specialty and mail",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Pharmacy metrics"
        },
        {
          "name": "Member excess distance",
          "high": "Members bypass closer pharmacies",
          "low": "—",
          "meaning": null,
          "use": "Ring / pipeline",
          "caveat": "Language-concordant or 24-hour pharmacies",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Pharmacy metrics"
        },
        {
          "name": "Cost-share anomalies, reversal rate, DAW-1 brand share, compound share",
          "high": "Billing-pattern outliers",
          "low": "—",
          "meaning": null,
          "use": "PBM audit targeting",
          "caveat": "True cash fills are invisible; partial signal",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Pharmacy metrics"
        },
        {
          "name": "DUR override rate (early refill, drug–drug interaction)",
          "high": "Routine edit bypass",
          "low": "—",
          "meaning": null,
          "use": "Edit-compliance audit",
          "caveat": "Depends on extract completeness",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Pharmacy metrics"
        },
        {
          "name": "Articulation point / sole access (Member–Pharmacy, by county, distance-capped)",
          "high": "Removal leaves members with no in-network pharmacy within X miles",
          "low": "Redundant access",
          "meaning": null,
          "use": "Network adequacy, adherence risk, closure scenarios",
          "caveat": "Mail order is a partial fallback",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Pharmacy metrics"
        },
        {
          "name": "BiRank on CS graph",
          "high": "Serves high-risk members via high-risk prescribers",
          "low": "—",
          "meaning": null,
          "use": "SIU prioritization",
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Pharmacy metrics"
        },
        {
          "name": "Betweenness in 4.4",
          "high": "Bridges shopping circuits",
          "low": "—",
          "meaning": null,
          "use": "Circuit mapping",
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Pharmacy metrics"
        },
        {
          "name": "Drug-mix distance from type peers (4.6)",
          "high": "Atypical for its declared type",
          "low": "Typical",
          "meaning": null,
          "use": "PBM oversight; type QA",
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.3 Pharmacy metrics"
        },
        {
          "name": "Member degree (utilizers)",
          "high": "Ubiquitous",
          "low": "Rare",
          "meaning": null,
          "use": "IDF weights in projections",
          "caveat": "Ubiquitous drugs create noise links",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.4 Drug metrics"
        },
        {
          "name": "Prescriber concentration (Gini / HHI of fills across prescribers)",
          "high": "A few prescribers drive use",
          "low": "Broad use",
          "meaning": null,
          "use": "Specialty initiation patterns; spikes from a single prescriber",
          "caveat": "Limited-distribution drugs are legitimately concentrated",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.4 Drug metrics"
        },
        {
          "name": "Spend concentration across members (top 1% share)",
          "high": "A few members drive cost",
          "low": "—",
          "meaning": null,
          "use": "Specialty spend management",
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.4 Drug metrics"
        },
        {
          "name": "Pharmacy concentration",
          "high": "Dispensed by a few pharmacies",
          "low": "Broad",
          "meaning": null,
          "use": "Limited distribution vs. steerage",
          "caveat": "Check against manufacturer distribution limits",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.4 Drug metrics"
        },
        {
          "name": "Degree / PageRank in Drug–Drug (4.10)",
          "high": "Co-held with many drugs",
          "low": "—",
          "meaning": null,
          "use": "Hub classes for MTM",
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.4 Drug metrics"
        },
        {
          "name": "Indication support rate (4.16)",
          "high": "Usually has a supporting dx",
          "low": "Often unsupported",
          "meaning": null,
          "use": "PA criteria",
          "caveat": "Off-label use is common for some classes",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.4 Drug metrics"
        },
        {
          "name": "Risky-pair participation",
          "high": "Appears in many risky concurrent pairs",
          "low": "—",
          "meaning": null,
          "use": "Safety edit tuning",
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.4 Drug metrics"
        }
      ],
      "doc": "07",
      "parents": [],
      "edgeParents": [],
      "virtualParents": [
        "rx.base_mem_presc_pharm_drug"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "rx88",
            "col": "L"
          },
          {
            "id": "rx12",
            "col": "L"
          },
          {
            "id": "rx50",
            "col": "L"
          },
          {
            "id": "oxy",
            "col": "R"
          },
          {
            "id": "alp",
            "col": "R"
          },
          {
            "id": "metf",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "rx88",
            "t": "oxy",
            "rel": "HAS_DRUG via Claim",
            "label": "HAS_DRUG via Claim · 4 fills",
            "mid": "HAS_DRUG · 4 fills",
            "short": "4 fills",
            "w": 4
          },
          {
            "s": "rx12",
            "t": "oxy",
            "rel": "HAS_DRUG via Claim",
            "label": "HAS_DRUG via Claim C-7105",
            "mid": "HAS_DRUG · 1 fill",
            "short": "1 fill",
            "w": 1
          },
          {
            "s": "rx12",
            "t": "alp",
            "rel": "HAS_DRUG via Claim",
            "label": "HAS_DRUG via Claim C-7103",
            "mid": "HAS_DRUG · 1 fill",
            "short": "1 fill",
            "w": 1
          },
          {
            "s": "rx12",
            "t": "metf",
            "rel": "HAS_DRUG via Claim",
            "label": "HAS_DRUG via Claim C-7104",
            "mid": "HAS_DRUG · 1 fill",
            "short": "1 fill",
            "w": 1
          },
          {
            "s": "rx50",
            "t": "metf",
            "rel": "HAS_DRUG via Claim",
            "label": "HAS_DRUG via Claim C-7106",
            "mid": "HAS_DRUG · 1 fill",
            "short": "1 fill",
            "w": 1
          }
        ]
      }
    },
    {
      "id": "rx.base_mem_drug",
      "family": "rx",
      "tier": 1,
      "derivation": "base_collapse",
      "derivationLabel": "bipartite / k-partite collapse",
      "viewKind": "base",
      "parentIds": [
        "virtual:rx.base_mem_presc_pharm_drug",
        "edge:ON_DRUG"
      ],
      "shape": "bipartite",
      "nodeTypes": [
        "Member",
        "Drug"
      ],
      "edgeTypes": [
        "ON_DRUG"
      ],
      "rel": "ON_DRUG",
      "relPairs": null,
      "relHub": null,
      "relAlt": null,
      "edgeMeaning": "Derived Member -ON_DRUG-> Drug coverage intervals from fill date + days supply; weight = days supply (07 §2.3).",
      "directed": false,
      "restricted": true,
      "notes": "Coverage intervals from fill date + days supply; restricted",
      "tellsUs": "Derived Member -ON_DRUG-> Drug coverage intervals from fill date + days supply; weight = days supply (07 §2.3).",
      "tellsUsSource": "edge definition",
      "metrics": [
        {
          "name": "CS prescriber degree (TIN-collapsed)",
          "high": "Many distinct practices supplying controlled drugs",
          "low": "One prescriber or practice",
          "meaning": null,
          "use": "DMP criteria, Medicaid lock-in screens, HEDIS UOP",
          "caveat": "Collapse by TIN (CMS rule). ED and post-surgical episodes inflate it. Read alongside exclusion flags",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member metrics"
        },
        {
          "name": "CS pharmacy degree (chain-collapsed)",
          "high": "Many independent dispensing points",
          "low": "One pharmacy",
          "meaning": null,
          "use": "Pharmacy shopping; DMP",
          "caveat": "Chains sharing real-time data count as one (CMS). Drug shortages (stimulants) legitimately force multi-pharmacy fills",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member metrics"
        },
        {
          "name": "Concurrent ingredient count (Rx-all)",
          "high": "Polypharmacy",
          "low": "Few medications",
          "meaning": null,
          "use": "MTM targeting; Poly-ACH / Poly-CNS denominators",
          "caveat": "Count *concurrent* ingredients, not all ingredients in the window (short antibiotic courses inflate)",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member metrics"
        },
        {
          "name": "Strength: fills, days supply, MME-days, average daily MME",
          "high": "Heavy controlled exposure",
          "low": "Light",
          "meaning": null,
          "use": "High-dose screens, DMP",
          "caveat": "Choice of MME table matters. Buprenorphine is excluded from MME",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member metrics"
        },
        {
          "name": "Concentration of fills across prescribers / pharmacies (HHI or normalized entropy)",
          "high": "With high degree: rotation",
          "low": "One dominant source",
          "meaning": null,
          "use": "Separates \"one PCP plus an ED visit\" from rotation",
          "caveat": "Meaningless at degree 1–2; always read with degree",
          "doNotInterpret": true,
          "missing": false,
          "group": "3.1 Member metrics"
        },
        {
          "name": "Concurrent overlap days (opioid+benzo; duplicate long-acting opioids; ≥2 anticholinergics; ≥3 CNS-active)",
          "high": "Sustained concurrent exposure",
          "low": "None",
          "meaning": null,
          "use": "COB (PQA: ≥30 cumulative overlap days), Poly-ACH, Poly-CNS, CMS duplicate long-acting edit",
          "caveat": "Needs interval arithmetic on days supply, not co-occurrence in a window. Miscoded days supply breaks it",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member metrics"
        },
        {
          "name": "Early-refill rate (refill before X% of prior supply used; Assumption: X = 75% for CS)",
          "high": "Stockpiling or diversion risk",
          "low": "On-time",
          "meaning": null,
          "use": "Shopping signal; DUR override audit",
          "caveat": "Vacation supplies, dose increases, lost-Rx overrides. Check DUR/PPS codes",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member metrics"
        },
        {
          "name": "Home–prescriber–pharmacy distance (perimeter; excess over nearest in-network option)",
          "high": "Travel well past closer options",
          "low": "Local",
          "meaning": null,
          "use": "Ring / pipeline participation",
          "caveat": "Rural members, telehealth prescribers, specialty and mail pharmacies",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member metrics"
        },
        {
          "name": "Bipartite-aware centrality (BiRank / CoHITS, MME-weighted) on CS Member–Prescriber",
          "high": "Member visits prescribers who serve many other high-scoring members",
          "low": "Isolated",
          "meaning": null,
          "use": "Catches sub-threshold shopping; overdose-risk feature",
          "caveat": "In claims data, CoHITS and BiRank beat PageRank and HITS at predicting later overdose (PLOS One 2022). PageRank percentile has been used as a drug-seeking indicator (PMC8664959). Use as a feature, not a verdict",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member metrics"
        },
        {
          "name": "Personalized PageRank from confirmed SIU cases",
          "high": "Close to known bad actors",
          "low": "Far",
          "meaning": null,
          "use": "Case expansion",
          "caveat": "Seeds must predate the window, or the label leaks into the feature",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member metrics"
        },
        {
          "name": "Betweenness (CS tripartite)",
          "high": "Member bridges otherwise separate prescriber/pharmacy clusters",
          "low": "Peripheral",
          "meaning": null,
          "use": "Recruiter/runner hypothesis",
          "caveat": "Mostly people who moved or travel. Compute on the backbone with sampling",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member metrics"
        },
        {
          "name": "k-core number (CS tripartite)",
          "high": "Embedded in a dense core where prescribers and pharmacies serve each other's members",
          "low": "Periphery",
          "meaning": null,
          "use": "Ring membership",
          "caveat": "LTC facilities and small towns are also dense cores",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member metrics"
        },
        {
          "name": "Community id + profile",
          "high": "Cluster membership",
          "low": "—",
          "meaning": null,
          "use": "SIU / lock-in review packet",
          "caveat": "A community with no dominant prescriber, pharmacy, or drug is noise (positioning.md)",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member metrics"
        },
        {
          "name": "Component id",
          "high": "—",
          "low": "—",
          "meaning": null,
          "use": "Data QA",
          "caveat": "One giant component unless hubs are pruned",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member metrics"
        },
        {
          "name": "PDC by class + pharmacy-switch count + prescriber churn",
          "high": "Adherent and stable",
          "low": "Gaps, switching",
          "meaning": null,
          "use": "Part D adherence (triple-weighted)",
          "caveat": "PDC belongs to the quality engine. The graph adds switching, distance, and closure exposure",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member metrics"
        },
        {
          "name": "Lock-in leakage edges",
          "high": "CS fills outside the assigned prescriber/pharmacy after lock-in",
          "low": "Clean",
          "meaning": null,
          "use": "DMP / lock-in monitoring",
          "caveat": "Emergency supplies are allowed. Cash fills are invisible",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.1 Member metrics"
        },
        {
          "name": "Member degree (utilizers)",
          "high": "Ubiquitous",
          "low": "Rare",
          "meaning": null,
          "use": "IDF weights in projections",
          "caveat": "Ubiquitous drugs create noise links",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.4 Drug metrics"
        },
        {
          "name": "Prescriber concentration (Gini / HHI of fills across prescribers)",
          "high": "A few prescribers drive use",
          "low": "Broad use",
          "meaning": null,
          "use": "Specialty initiation patterns; spikes from a single prescriber",
          "caveat": "Limited-distribution drugs are legitimately concentrated",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.4 Drug metrics"
        },
        {
          "name": "Spend concentration across members (top 1% share)",
          "high": "A few members drive cost",
          "low": "—",
          "meaning": null,
          "use": "Specialty spend management",
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.4 Drug metrics"
        },
        {
          "name": "Pharmacy concentration",
          "high": "Dispensed by a few pharmacies",
          "low": "Broad",
          "meaning": null,
          "use": "Limited distribution vs. steerage",
          "caveat": "Check against manufacturer distribution limits",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.4 Drug metrics"
        },
        {
          "name": "Degree / PageRank in Drug–Drug (4.10)",
          "high": "Co-held with many drugs",
          "low": "—",
          "meaning": null,
          "use": "Hub classes for MTM",
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.4 Drug metrics"
        },
        {
          "name": "Indication support rate (4.16)",
          "high": "Usually has a supporting dx",
          "low": "Often unsupported",
          "meaning": null,
          "use": "PA criteria",
          "caveat": "Off-label use is common for some classes",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.4 Drug metrics"
        },
        {
          "name": "Risky-pair participation",
          "high": "Appears in many risky concurrent pairs",
          "low": "—",
          "meaning": null,
          "use": "Safety edit tuning",
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.4 Drug metrics"
        }
      ],
      "doc": "07",
      "parents": [],
      "edgeParents": [
        "ON_DRUG"
      ],
      "virtualParents": [
        "rx.base_mem_presc_pharm_drug"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "m104",
            "col": "L"
          },
          {
            "id": "m221",
            "col": "L"
          },
          {
            "id": "m387",
            "col": "L"
          },
          {
            "id": "m412",
            "col": "L"
          },
          {
            "id": "oxy",
            "col": "R"
          },
          {
            "id": "alp",
            "col": "R"
          },
          {
            "id": "metf",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "m104",
            "t": "oxy",
            "rel": "ON_DRUG",
            "label": "ON_DRUG · 60 days",
            "short": "60 days",
            "w": 60
          },
          {
            "s": "m104",
            "t": "alp",
            "rel": "ON_DRUG",
            "label": "ON_DRUG · 30 days",
            "short": "30 days",
            "w": 30
          },
          {
            "s": "m221",
            "t": "oxy",
            "rel": "ON_DRUG",
            "label": "ON_DRUG · 15 days",
            "short": "15 days",
            "w": 15
          },
          {
            "s": "m221",
            "t": "metf",
            "rel": "ON_DRUG",
            "label": "ON_DRUG · 90 days",
            "short": "90 days",
            "w": 90
          },
          {
            "s": "m387",
            "t": "metf",
            "rel": "ON_DRUG",
            "label": "ON_DRUG · 90 days",
            "short": "90 days",
            "w": 90
          },
          {
            "s": "m412",
            "t": "oxy",
            "rel": "ON_DRUG",
            "label": "ON_DRUG · 60 days",
            "short": "60 days",
            "w": 60
          }
        ],
        "note": "weight = days supply"
      }
    },
    {
      "id": "rx.mem_presc_pharm_triad",
      "family": "rx",
      "tier": 1,
      "derivation": "hyperedge_marginal",
      "derivationLabel": "hyperedge marginal",
      "viewKind": "hyperedge",
      "parentIds": [
        "virtual:rx.base_mem_presc_pharm_drug"
      ],
      "shape": "hyperedge",
      "nodeTypes": [
        "Member",
        "Provider",
        "Pharmacy"
      ],
      "edgeTypes": [
        "FOR_MEMBER + PRESCRIBED_BY + DISPENSED_AT"
      ],
      "rel": "FOR_MEMBER + PRESCRIBED_BY + DISPENSED_AT",
      "relPairs": {
        "Claim|Member": "FOR_MEMBER",
        "Claim|Provider": "PRESCRIBED_BY",
        "Claim|Pharmacy": "DISPENSED_AT"
      },
      "relHub": "Claim",
      "relAlt": null,
      "edgeMeaning": "Three-way marginal of the fill hyperedge on the controlled-substance subgraph: each fill is a hub with Claim -FOR_MEMBER-> Member, -PRESCRIBED_BY-> Provider, -DISPENSED_AT-> Pharmacy (07 §4.13).",
      "directed": false,
      "restricted": true,
      "notes": "07 4.13: three-way marginal of the fill hyperedge on the CS subgraph (ctx = Pharmacy); restricted",
      "tellsUs": "Three-way marginal of the fill hyperedge on the controlled-substance subgraph: each fill is a hub with Claim -FOR_MEMBER-> Member, -PRESCRIBED_BY-> Provider, -DISPENSED_AT-> Pharmacy (07 §4.13).",
      "tellsUsSource": "edge definition",
      "metrics": [
        {
          "name": "Distinct triads; triad entropy",
          "high": "Many prescriber–pharmacy combinations (shopping)",
          "low": "One stable triad",
          "meaning": null,
          "use": null,
          "caveat": "Moves, ED visits",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Open-triad share",
          "high": "Prescribers and pharmacies mixed and matched",
          "low": "Closed, consistent",
          "meaning": null,
          "use": null,
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Triad stability (same triad month after month)",
          "high": "Chronic, managed therapy",
          "low": "Rotating",
          "meaning": null,
          "use": null,
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Members supporting the pair (triangle count on the P–Ph edge)",
          "high": "Many members flow through one pair",
          "low": "Few",
          "meaning": null,
          "use": null,
          "caveat": "Read with 4.12 O/E",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Member concentration, synchrony, monthly inflow",
          "high": "Throughput pipeline",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "Facilities, MOUD clinics",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Share of supporting members with exclusion flags",
          "high": "Mostly legitimate (oncology, hospice)",
          "low": "No clinical explanation",
          "meaning": null,
          "use": null,
          "caveat": "Exclusion flags depend on dx capture",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Triadic closure ratio (share of p's members who fill at p's top pharmacy)",
          "high": "Patients funneled to one pharmacy",
          "low": "Dispersed",
          "meaning": null,
          "use": null,
          "caveat": "In-clinic pharmacies",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Meta-path counts M–P–Ph–P–M (PathSim)",
          "high": "Member similarity through shared prescriber–pharmacy routes",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "Feeds 4.9",
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "doc": "07",
      "parents": [],
      "edgeParents": [],
      "virtualParents": [
        "rx.base_mem_presc_pharm_drug"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "m104",
            "col": "L"
          },
          {
            "id": "m221",
            "col": "L"
          },
          {
            "id": "m412",
            "col": "L"
          },
          {
            "id": "c7101",
            "col": "C",
            "hub": 1
          },
          {
            "id": "c7102",
            "col": "C",
            "hub": 1
          },
          {
            "id": "c7103",
            "col": "C",
            "hub": 1
          },
          {
            "id": "c7105",
            "col": "C",
            "hub": 1
          },
          {
            "id": "c7107",
            "col": "C",
            "hub": 1
          },
          {
            "id": "c7108",
            "col": "C",
            "hub": 1
          },
          {
            "id": "pat",
            "col": "R"
          },
          {
            "id": "lin",
            "col": "R"
          },
          {
            "id": "rx88",
            "col": "R"
          },
          {
            "id": "rx12",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "c7101",
            "t": "m104",
            "rel": "FOR_MEMBER",
            "label": "FOR_MEMBER"
          },
          {
            "s": "c7101",
            "t": "pat",
            "rel": "PRESCRIBED_BY",
            "label": "PRESCRIBED_BY"
          },
          {
            "s": "c7101",
            "t": "rx88",
            "rel": "DISPENSED_AT",
            "label": "DISPENSED_AT"
          },
          {
            "s": "c7102",
            "t": "m104",
            "rel": "FOR_MEMBER",
            "label": "FOR_MEMBER"
          },
          {
            "s": "c7102",
            "t": "lin",
            "rel": "PRESCRIBED_BY",
            "label": "PRESCRIBED_BY"
          },
          {
            "s": "c7102",
            "t": "rx88",
            "rel": "DISPENSED_AT",
            "label": "DISPENSED_AT"
          },
          {
            "s": "c7103",
            "t": "m104",
            "rel": "FOR_MEMBER",
            "label": "FOR_MEMBER"
          },
          {
            "s": "c7103",
            "t": "lin",
            "rel": "PRESCRIBED_BY",
            "label": "PRESCRIBED_BY"
          },
          {
            "s": "c7103",
            "t": "rx12",
            "rel": "DISPENSED_AT",
            "label": "DISPENSED_AT"
          },
          {
            "s": "c7105",
            "t": "m221",
            "rel": "FOR_MEMBER",
            "label": "FOR_MEMBER"
          },
          {
            "s": "c7105",
            "t": "pat",
            "rel": "PRESCRIBED_BY",
            "label": "PRESCRIBED_BY"
          },
          {
            "s": "c7105",
            "t": "rx12",
            "rel": "DISPENSED_AT",
            "label": "DISPENSED_AT"
          },
          {
            "s": "c7107",
            "t": "m412",
            "rel": "FOR_MEMBER",
            "label": "FOR_MEMBER"
          },
          {
            "s": "c7107",
            "t": "lin",
            "rel": "PRESCRIBED_BY",
            "label": "PRESCRIBED_BY"
          },
          {
            "s": "c7107",
            "t": "rx88",
            "rel": "DISPENSED_AT",
            "label": "DISPENSED_AT"
          },
          {
            "s": "c7108",
            "t": "m412",
            "rel": "FOR_MEMBER",
            "label": "FOR_MEMBER"
          },
          {
            "s": "c7108",
            "t": "lin",
            "rel": "PRESCRIBED_BY",
            "label": "PRESCRIBED_BY"
          },
          {
            "s": "c7108",
            "t": "rx88",
            "rel": "DISPENSED_AT",
            "label": "DISPENSED_AT"
          }
        ],
        "note": "controlled-substance fills only; one hyperedge per claim"
      },
      "legend": [
        {
          "rel": "FOR_MEMBER"
        },
        {
          "rel": "PRESCRIBED_BY"
        },
        {
          "rel": "DISPENSED_AT"
        }
      ]
    }
  ],
  "projections": [
    {
      "id": "care.prov_prov_via_mem",
      "family": "care",
      "tier": 2,
      "derivation": "strict",
      "derivationLabel": "strict",
      "viewKind": "projection",
      "parentIds": [
        "care.base_mem_prov"
      ],
      "parents": [
        "care.base_mem_prov"
      ],
      "edgeParents": [],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "one-mode",
      "kind": "one-mode",
      "nodeTypes": [
        "Provider",
        "Provider"
      ],
      "via": "Member",
      "rel": "shared Member",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": false,
      "weighting": "Shared members; hypergeometric z (state × county group × LOB); RA; overlap-min",
      "pruning": "Hub layer out; hub caps; store ≥ 2; SDSM α = 0.01",
      "window": "W12 (W90 variant)",
      "section": "4.1",
      "nodesVia": "Provider × Provider (Member)",
      "tellsUs": "Providers i and j both rendered care to at least one member in the window (W12 default; a W90 \"concurrent co-management\" window). Above threshold, the edge is a probable working relationship; it is not proof the two providers communicate.",
      "tellsUsSource": "handbook",
      "metrics": [
        {
          "name": "Degree (providers sharing patients)",
          "high": "Broad sharing. Patients of physicians with higher adjusted degree had higher spending (+$1,009 per SD) and more admissions (Landon 2018)",
          "low": "Narrow or isolated practice",
          "meaning": null,
          "use": null,
          "caveat": "Report per 100 members (\"adjusted degree\") and residualize",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Strength",
          "high": "Volume",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "Volume",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Edge z / SDSM p",
          "high": "The pair shares far more members than expected for its specialty × geography",
          "low": "As expected",
          "meaning": null,
          "use": null,
          "caveat": "The SIU number. Same-TIN pairs are expected to be high, so stratify by same_tin",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Same-day share",
          "high": "Shared members seen by both on the same date",
          "low": "Sequential care",
          "meaning": null,
          "use": null,
          "caveat": "Multi-provider clinics in one building are benign. Cross-TIN + same-day + high z is the CARE-3 signature",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Clustering coefficient / triangles",
          "high": "Tight team: group practice, medical home, or ring",
          "low": "Star: shares with many providers who don't share with each other (hub)",
          "meaning": null,
          "use": null,
          "caveat": "Triangles across three unrelated TINs with high same-day share are the ring signature; same-TIN triangles are benign",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "PageRank (weighted, backbone)",
          "high": "Central to the shared-care fabric: regional hub",
          "low": "Peripheral",
          "meaning": null,
          "use": null,
          "caveat": "Still tracks strength; residualize",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Betweenness",
          "high": "Broker between communities: cross-system specialist, or an unexpected bridge (SIU \"runner\")",
          "low": "Inside one community",
          "meaning": null,
          "use": null,
          "caveat": "High betweenness with moderate degree is the interesting quadrant (CARE-4)",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "k-core",
          "high": "Part of a dense mutually sharing core",
          "low": "Periphery",
          "meaning": null,
          "use": null,
          "caveat": "Large metros produce big cores; compare within market",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Community (Leiden, Traag et al. 2019) + modularity",
          "high": "Natural care communities (Landon 2013)",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "Profile each one: dominant county, top-TIN share, specialty mix, within-community care share. A community with no dominant system or county gets explainability_flag = noise; publish stability and persistence (00 §6.4)",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Participation coefficient",
          "high": "Sharing spans communities",
          "low": "Sharing stays in one community",
          "meaning": null,
          "use": null,
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Articulation points / bridges (backbone, per county)",
          "high": "Provider or tie whose removal splits the local care network",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "Results depend on the backbone; record α",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Specialty assortativity; PCP relative centrality (market level)",
          "high": "PCP-centered market. Higher PCP centrality was associated with 14.7% fewer specialist visits and lower imaging and testing spending (Barnett et al. 2012)",
          "low": "Specialist-centered",
          "meaning": null,
          "use": null,
          "caveat": "Market-level only",
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "care.base_mem_prov",
      "listedUnder": [
        "care.base_mem_prov"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "pat",
            "col": "L"
          },
          {
            "id": "lin",
            "col": "L"
          },
          {
            "id": "oka",
            "col": "R"
          },
          {
            "id": "rey",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "pat",
            "t": "oka",
            "rel": "shared Member",
            "label": "M-104, M-221 · 2",
            "mid": "M-104 +1 · 2",
            "shared": [
              "m104",
              "m221"
            ],
            "w": 2,
            "keep": 1
          },
          {
            "s": "pat",
            "t": "lin",
            "rel": "shared Member",
            "label": "Member M-104",
            "mid": "M-104",
            "shared": [
              "m104"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "pat",
            "t": "rey",
            "rel": "shared Member",
            "label": "Member M-221",
            "mid": "M-221",
            "shared": [
              "m221"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "oka",
            "t": "lin",
            "rel": "shared Member",
            "label": "Member M-104",
            "mid": "M-104",
            "shared": [
              "m104"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "oka",
            "t": "rey",
            "rel": "shared Member",
            "label": "Member M-221",
            "mid": "M-221",
            "shared": [
              "m221"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "lin",
            "t": "rey",
            "rel": "shared Member",
            "label": "Member M-412",
            "mid": "M-412",
            "shared": [
              "m412"
            ],
            "w": 1,
            "keep": 1
          }
        ]
      },
      "verify": {
        "mode": "adj",
        "via": "Member",
        "rels": [
          "CARE_FROM"
        ],
        "complete": 1
      }
    },
    {
      "id": "care.pcp_pcp_via_mem",
      "family": "care",
      "tier": 2,
      "derivation": "filtered",
      "derivationLabel": "filtered",
      "viewKind": "projection",
      "parentIds": [
        "care.base_mem_prov"
      ],
      "parents": [
        "care.base_mem_prov"
      ],
      "edgeParents": [],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "one-mode",
      "kind": "one-mode",
      "nodeTypes": [
        "Provider",
        "Provider"
      ],
      "via": "Member",
      "rel": "shared Member",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": false,
      "weighting": "Members with E/M at both; overlap-min",
      "pruning": "Urgent care and retail separated",
      "window": "W12",
      "section": "4.2",
      "nodesVia": "PCP × PCP (Member, E/M)",
      "tellsUs": "Two PCP-eligible providers both delivered primary-care E/M to the same member in W12. A member normally needs one PCP, so this edge records duplicated or switched primary care.",
      "tellsUsSource": "handbook",
      "metrics": [
        {
          "name": "Degree (other PCPs sharing members)",
          "high": "Panel leaks to or from many practices",
          "low": "Stable panel",
          "meaning": null,
          "use": null,
          "caveat": "Residualize by urbanicity and panel size",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Edge weight + same_tin",
          "high": "Cross-TIN heavy edge: members split between two practices",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "Same TIN = team-based care (benign)",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Edge z",
          "high": "Two practices share far more members than nearby peers: a practice split, co-location, or an SIU lead",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "Check 02 for shared locations and affiliations",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Reciprocity (4.5 orientation)",
          "high": "Mutual leakage",
          "low": "One-way leakage",
          "meaning": null,
          "use": null,
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Communities",
          "high": "Primary-care markets",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "Mostly geography",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Betweenness",
          "high": "Urgent care, retail, or FQHC bridging practices",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "Expected for episodic sites",
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "care.base_mem_prov",
      "listedUnder": [
        "care.base_mem_prov"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "pat",
            "col": "L"
          },
          {
            "id": "rey",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "pat",
            "t": "rey",
            "rel": "shared Member",
            "label": "Member M-221",
            "mid": "M-221",
            "shared": [
              "m221"
            ],
            "w": 1,
            "keep": 1
          }
        ],
        "note": "E/M visits; PCPs only"
      },
      "verify": {
        "mode": "adj",
        "via": "Member",
        "rels": [
          "CARE_FROM"
        ],
        "complete": 1
      }
    },
    {
      "id": "care.pcp_spec_via_mem",
      "family": "care",
      "tier": 2,
      "derivation": "filtered",
      "derivationLabel": "filtered",
      "viewKind": "projection",
      "parentIds": [
        "care.base_mem_prov"
      ],
      "parents": [
        "care.base_mem_prov"
      ],
      "edgeParents": [],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "one-mode",
      "kind": "one-mode",
      "nodeTypes": [
        "Provider",
        "Provider"
      ],
      "via": "Member",
      "rel": "shared Member",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": false,
      "weighting": "Shared members row-normalized per PCP within specialty; HHI",
      "pruning": "Moderate; none",
      "window": "W12",
      "section": "4.3",
      "nodesVia": "PCP × Specialist (Member)",
      "tellsUs": "A primary-care provider and a specialist share members in W12, which indicates implicit co-management. This is not a referral; explicit REFERRED_BY and derived REFERS_TO live in 03.",
      "tellsUsSource": "handbook",
      "metrics": [
        {
          "name": "PCP: specialist breadth per specialty",
          "high": "The panel is scattered across many cardiologists (or other specialists); no medical neighborhood",
          "low": "A tight specialist set. Could be steering; check in-network share via 03",
          "meaning": null,
          "use": null,
          "caveat": "Normalize by panel size",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "PCP: preferred-specialist HHI",
          "high": "Concentrated co-management",
          "low": "Dispersed",
          "meaning": null,
          "use": null,
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Specialist: PCP catchment breadth",
          "high": "Regional draw",
          "low": "Dependence on a few PCP practices",
          "meaning": null,
          "use": null,
          "caveat": "Overlap-min flags a specialist dependent on one practice. That supports an SIU hypothesis only alongside other evidence",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "PCP–behavioral health co-management rate among SMI/SUD members (needs diagnoses from 04 / 05)",
          "high": "Integrated care",
          "low": "Integration gap",
          "meaning": null,
          "use": null,
          "caveat": "Behavioral health carve-outs remove edges",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Bipartite communities (Barber 2007)",
          "high": "Medical neighborhoods: PCP practices plus the specialists that co-manage with them",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "Profile before naming",
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "care.base_mem_prov",
      "listedUnder": [
        "care.base_mem_prov"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "pat",
            "col": "L"
          },
          {
            "id": "rey",
            "col": "L"
          },
          {
            "id": "oka",
            "col": "R"
          },
          {
            "id": "lin",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "pat",
            "t": "oka",
            "rel": "shared Member",
            "label": "M-104, M-221 · 2",
            "mid": "M-104 +1 · 2",
            "shared": [
              "m104",
              "m221"
            ],
            "w": 2,
            "keep": 1
          },
          {
            "s": "pat",
            "t": "lin",
            "rel": "shared Member",
            "label": "Member M-104",
            "mid": "M-104",
            "shared": [
              "m104"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "rey",
            "t": "oka",
            "rel": "shared Member",
            "label": "Member M-221",
            "mid": "M-221",
            "shared": [
              "m221"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "rey",
            "t": "lin",
            "rel": "shared Member",
            "label": "Member M-412",
            "mid": "M-412",
            "shared": [
              "m412"
            ],
            "w": 1,
            "keep": 1
          }
        ]
      },
      "verify": {
        "mode": "adj",
        "via": "Member",
        "rels": [
          "CARE_FROM"
        ],
        "complete": "cross"
      }
    },
    {
      "id": "care.prov_prov_seq",
      "family": "care",
      "tier": 3,
      "derivation": "temporal",
      "derivationLabel": "temporal",
      "viewKind": "temporal",
      "parentIds": [
        "care.base_mem_prov"
      ],
      "parents": [
        "care.base_mem_prov"
      ],
      "edgeParents": [],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "sequence",
      "kind": "sequence",
      "nodeTypes": [
        "Provider",
        "Provider"
      ],
      "via": "Member",
      "rel": "next provider seen",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": true,
      "restricted": false,
      "weighting": "Members with an i→j transition; asymmetry",
      "pruning": "Consecutive transitions; hub layer out; Δ 30 / 90 / 180 as variant",
      "window": "W12",
      "section": "4.4",
      "nodesVia": "Provider → Provider (Member, time-ordered)",
      "tellsUs": "Care for the same member moved from i to j within Δ. This is implicit flow.",
      "tellsUsSource": "handbook",
      "metrics": [
        {
          "name": "Out-degree / out-strength",
          "high": "Sends members onward (PCP, ED)",
          "low": "Terminal provider",
          "meaning": null,
          "use": null,
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "In-degree / in-strength",
          "high": "Destination (specialist, post-acute)",
          "low": "Origin",
          "meaning": null,
          "use": null,
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "In/out strength ratio",
          "high": "Sink (oncology, dialysis, SNF)",
          "low": "Source",
          "meaning": null,
          "use": null,
          "caveat": "Specialty-dependent; residualize",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Reciprocity",
          "high": "Co-management loop",
          "low": "One-way pathway",
          "meaning": null,
          "use": null,
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Directed PageRank",
          "high": "Where care accumulates",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "Meaningful here because the graph is directed; still volume-correlated",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "HITS hubs / authorities",
          "high": "Hubs route members to major destinations (PCPs). Authorities are destinations fed by many good hubs",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "More interpretable here than on the base bipartite",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Betweenness",
          "high": "Chokepoint on care pathways (one imaging center between PCPs and orthopedics)",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "Per market",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Strongly connected components; frequent 2-cycles",
          "high": "Ping-pong between two providers",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "SIU hypothesis only; co-managed chronic care is benign",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "ED → PCP follow-up within 7 days (edge subset)",
          "high": "ED visits followed by primary care",
          "low": "ED used as a substitute for primary care",
          "meaning": null,
          "use": null,
          "caveat": "Ties to leakage in 4.5",
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "care.base_mem_prov",
      "listedUnder": [
        "care.base_mem_prov"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "pat",
            "col": "L"
          },
          {
            "id": "lin",
            "col": "L"
          },
          {
            "id": "oka",
            "col": "R"
          },
          {
            "id": "rey",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "pat",
            "t": "oka",
            "rel": "then",
            "label": "then → (M-104, M-221) · 2",
            "mid": "then → (M-104 +1) · 2",
            "shared": [
              "m104",
              "m221"
            ],
            "w": 2,
            "dir": 1,
            "keep": 1
          },
          {
            "s": "oka",
            "t": "lin",
            "rel": "then",
            "label": "then → (M-104)",
            "shared": [
              "m104"
            ],
            "w": 1,
            "dir": 1,
            "keep": 1
          },
          {
            "s": "oka",
            "t": "rey",
            "rel": "then",
            "label": "then → (M-221)",
            "shared": [
              "m221"
            ],
            "w": 1,
            "dir": 1,
            "keep": 1
          },
          {
            "s": "rey",
            "t": "lin",
            "rel": "then",
            "label": "then → (M-412)",
            "shared": [
              "m412"
            ],
            "w": 1,
            "dir": 1,
            "keep": 1
          }
        ]
      },
      "verify": {
        "mode": "adj",
        "token": "then →"
      }
    },
    {
      "id": "care.pcp_prov_assigned_flow",
      "family": "care",
      "tier": 2,
      "derivation": "mixed_relation",
      "derivationLabel": "mixed-relation",
      "viewKind": "flow",
      "parentIds": [
        "care.base_mem_prov",
        "care.base_mem_be"
      ],
      "parents": [
        "care.base_mem_prov",
        "care.base_mem_be"
      ],
      "edgeParents": [],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "flow",
      "kind": "flow",
      "nodeTypes": [
        "Provider",
        "Provider"
      ],
      "via": "Member",
      "rel": "assigned → seen by",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": true,
      "restricted": true,
      "weighting": "Assigned members seen; E/M dates; allowed",
      "pruning": "Leakage view restricted to V2 plus ED / urgent care",
      "window": "W12",
      "section": "4.5",
      "nodesVia": "Assigned PCP → rendering Provider (Member)",
      "tellsUs": "Members assigned to a received care from r.",
      "tellsUsSource": "handbook",
      "metrics": [
        {
          "name": "Self-loop share (panel-level APS / engagement)",
          "high": "Assigned PCP delivers its panel's primary care",
          "low": "The panel exists on paper",
          "meaning": null,
          "use": null,
          "caveat": "Exposure; encounter completeness for capitated PCPs; clinic-level assignment",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Off-diagonal out-degree (PCP-eligible)",
          "high": "The panel's primary care is dispersed across many practices",
          "low": "Leakage concentrated in one practice (actionable)",
          "meaning": null,
          "use": null,
          "caveat": "Urban baseline is higher",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Top off-diagonal edge share",
          "high": "One practice is the de facto PCP for a large part of the panel",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "This is the reassignment target",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Leakage entropy",
          "high": "Diffuse leakage",
          "low": "Concentrated leakage",
          "meaning": null,
          "use": null,
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Off-diagonal in-degree / in-strength at r",
          "high": "r is the de facto PCP for many other PCPs' members (FQHC, urgent care, popular practice)",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "Check open-panel status and capacity",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Reciprocity",
          "high": "Two practices swapping members: co-located, merged, or misassigned",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "Check 02",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Directed PageRank (primary care only)",
          "high": "Where primary care actually concentrates",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Unengaged share (assigned, no primary care anywhere)",
          "high": "Non-utilization, not leakage",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "Calls for outreach, not reassignment",
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "care.base_mem_prov",
      "listedUnder": [
        "care.base_mem_prov",
        "care.base_mem_be"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "asg:pat",
            "col": "L",
            "ref": "pat",
            "role": "assigned"
          },
          {
            "id": "asg:rey",
            "col": "L",
            "ref": "rey",
            "role": "assigned"
          },
          {
            "id": "pat",
            "col": "R"
          },
          {
            "id": "oka",
            "col": "R"
          },
          {
            "id": "lin",
            "col": "R"
          },
          {
            "id": "rey",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "asg:pat",
            "t": "pat",
            "rel": "assigned → seen by",
            "label": "M-104, M-221 · 2",
            "mid": "M-104 +1 · 2",
            "shared": [
              "m104",
              "m221"
            ],
            "w": 2,
            "dir": 1,
            "keep": 1
          },
          {
            "s": "asg:pat",
            "t": "oka",
            "rel": "assigned → seen by",
            "label": "M-104, M-221 +1 · 3",
            "mid": "M-104 +2 · 3",
            "shared": [
              "m104",
              "m221",
              "m387"
            ],
            "w": 3,
            "dir": 1,
            "keep": 1
          },
          {
            "s": "asg:pat",
            "t": "lin",
            "rel": "assigned → seen by",
            "label": "Member M-104",
            "mid": "M-104",
            "shared": [
              "m104"
            ],
            "w": 1,
            "dir": 1,
            "keep": 1
          },
          {
            "s": "asg:rey",
            "t": "lin",
            "rel": "assigned → seen by",
            "label": "Member M-412",
            "mid": "M-412",
            "shared": [
              "m412"
            ],
            "w": 1,
            "dir": 1,
            "keep": 1
          },
          {
            "s": "asg:rey",
            "t": "rey",
            "rel": "assigned → seen by",
            "label": "M-221, M-412 · 2",
            "mid": "M-221 +1 · 2",
            "shared": [
              "m221",
              "m412"
            ],
            "w": 2,
            "dir": 1,
            "keep": 1
          }
        ],
        "note": "Patel → Patel and Reyes → Reyes are fidelity: seen by the assigned PCP"
      },
      "verify": {
        "mode": "meta",
        "relS": "ASSIGNED_PCP",
        "relT": "CARE_FROM"
      }
    },
    {
      "id": "care.pcp_pcp_reassign",
      "family": "care",
      "tier": 3,
      "derivation": "temporal",
      "derivationLabel": "temporal",
      "viewKind": "temporal",
      "parentIds": [
        "care.base_mem_prov"
      ],
      "parents": [
        "care.base_mem_prov"
      ],
      "edgeParents": [],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "directed-unipartite",
      "kind": "directed-unipartite",
      "nodeTypes": [
        "Provider",
        "Provider"
      ],
      "via": "Member reassigned",
      "rel": "member reassigned",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": true,
      "restricted": false,
      "weighting": "Members reassigned; share of old panel",
      "pruning": "None",
      "window": "W12",
      "section": "4.6",
      "nodesVia": "PCP → PCP (Member reassigned)",
      "tellsUs": "Members moved from one assignment to another. Annotate each edge with:",
      "tellsUsSource": "handbook",
      "metrics": [
        {
          "name": "Out-strength residual",
          "high": "Practice losing members faster than peers: access, satisfaction, or closure",
          "low": "Stable panel",
          "meaning": null,
          "use": null,
          "caveat": "Provider terminations cause mass outflow; separate by reason",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "In-strength",
          "high": "Attractor practice",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "Auto-assignment algorithms create artificial attractors",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Net flow (in − out)",
          "high": "Growing panel",
          "low": "Shrinking panel",
          "meaning": null,
          "use": null,
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Catch-up share",
          "high": "Reassignment followed existing care (healthy)",
          "low": "Reassignment ignored existing care (continuity risk)",
          "meaning": null,
          "use": null,
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Reciprocity / 2-cycles",
          "high": "Members bouncing between two PCPs",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "Often data errors or retro corrections",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Communities",
          "high": "Migration basins",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "care.base_mem_prov",
      "listedUnder": [
        "care.base_mem_prov"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "pat",
            "col": "L"
          },
          {
            "id": "rey",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "pat",
            "t": "rey",
            "rel": "reassigned",
            "label": "Member M-221 reassigned",
            "mid": "M-221 reassigned",
            "shared": [
              "m221"
            ],
            "w": 1,
            "dir": 1,
            "keep": 1
          }
        ]
      },
      "verify": {
        "mode": "meta",
        "relS": "ASSIGNED_PCP",
        "relT": "ASSIGNED_PCP"
      }
    },
    {
      "id": "care.mem_mem_knn_via_prov",
      "family": "care",
      "tier": 3,
      "derivation": "knn_similarity",
      "derivationLabel": "kNN similarity",
      "viewKind": "knn",
      "parentIds": [
        "care.base_mem_prov",
        "virtual:care.mem_mem_via_prov_full"
      ],
      "parents": [
        "care.base_mem_prov"
      ],
      "edgeParents": [],
      "virtualParents": [
        "care.mem_mem_via_prov_full"
      ],
      "parentNotes": null,
      "shape": "kNN",
      "kind": "kNN",
      "nodeTypes": [
        "Member",
        "Member"
      ],
      "via": "Provider",
      "rel": "kNN · shared Provider",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": true,
      "weighting": "TF-IDF cosine",
      "pruning": "kNN k = 20 within state × LOB; restricted",
      "window": "W12",
      "section": "4.7",
      "nodesVia": "Member × Member (Provider)",
      "tellsUs": "Two members' care teams resemble each other. Never build the full projection.",
      "tellsUsSource": "handbook",
      "metrics": [
        {
          "name": "kNN degree",
          "high": "Meaningless (fixed at k)",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "—",
          "doNotInterpret": true,
          "missing": false
        },
        {
          "name": "Similarity score",
          "high": "Near-identical care teams: same household, same group home, same practice cohort",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "Suppress households",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Communities on the kNN graph",
          "high": "Care-pattern cohorts (e.g., dialysis + cardiology + one hospital)",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "Describe by dominant providers and specialties",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "PPR / label propagation from seed members (e.g., members with avoidable admissions)",
          "high": "Look-alike members",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "A targeting score, not a risk model; validate lift",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Betweenness, closeness",
          "high": "Meaningless on kNN graphs (construction artifacts)",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "—",
          "doNotInterpret": true,
          "missing": false
        }
      ],
      "base": "care.base_mem_prov",
      "listedUnder": [
        "care.base_mem_prov"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "m104",
            "col": "L"
          },
          {
            "id": "m387",
            "col": "L"
          },
          {
            "id": "m530",
            "col": "L"
          },
          {
            "id": "m221",
            "col": "R"
          },
          {
            "id": "m412",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "m104",
            "t": "m221",
            "rel": "kNN",
            "label": "cosine 0.61",
            "shared": [
              "pat",
              "oka"
            ],
            "w": 0.61,
            "keep": 1
          },
          {
            "s": "m104",
            "t": "m387",
            "rel": "kNN",
            "label": "cosine 0.48",
            "shared": [
              "oka"
            ],
            "w": 0.48,
            "keep": 1
          },
          {
            "s": "m104",
            "t": "m412",
            "rel": "kNN",
            "label": "cosine 0.44",
            "shared": [
              "lin"
            ],
            "w": 0.44,
            "keep": 1
          },
          {
            "s": "m221",
            "t": "m387",
            "rel": "kNN",
            "label": "cosine 0.48",
            "shared": [
              "oka"
            ],
            "w": 0.48,
            "keep": 1
          },
          {
            "s": "m221",
            "t": "m412",
            "rel": "kNN",
            "label": "cosine 0.44",
            "shared": [
              "rey"
            ],
            "w": 0.44,
            "keep": 1
          }
        ],
        "note": "TF-IDF cosine on provider visits, k = 2; M-530 has no visits"
      },
      "verify": {
        "mode": "adj",
        "token": "cosine",
        "names": 0
      }
    },
    {
      "id": "care.mem_mem_covisit",
      "family": "care",
      "tier": 2,
      "derivation": "filtered",
      "derivationLabel": "filtered",
      "viewKind": "projection",
      "parentIds": [
        "care.base_mem_prov",
        "virtual:care.base_mem_sl"
      ],
      "parents": [
        "care.base_mem_prov"
      ],
      "edgeParents": [],
      "virtualParents": [
        "care.base_mem_sl"
      ],
      "parentNotes": [
        "visit dates on each claim (01 §4.8: M–(P or location, date)–M)"
      ],
      "shape": "one-mode",
      "kind": "one-mode",
      "nodeTypes": [
        "Member",
        "Member"
      ],
      "via": "Provider or ServiceLocation",
      "rel": "same-day co-visit",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": true,
      "weighting": "Co-visit dates; distinct providers / TINs; expected",
      "pruning": "Bucket cap 50 per day; program services and households out; restricted",
      "window": "W12",
      "section": "4.8",
      "nodesVia": "Member × Member (Provider or ServiceLocation, date)",
      "tellsUs": "Two members were seen by the same rendering provider, or at the same location, on the same date. The edge accumulates across distinct dates and distinct providers.",
      "tellsUsSource": "handbook",
      "metrics": [
        {
          "name": "Edge weight (co-visit dates)",
          "high": "Members repeatedly present together",
          "low": "Coincidence",
          "meaning": null,
          "use": null,
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Distinct providers / TINs co-visited",
          "high": "Moving as a group across unrelated providers",
          "low": "Single provider (likely a benign schedule)",
          "meaning": null,
          "use": null,
          "caveat": "The key discriminator",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Dense subgraph / k-core",
          "high": "A cohort that moves together",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "Inflated inside one bucket: each (provider, date) bucket is a clique of up to the cap (50) by construction. Count only cores that span several dates and providers",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Community + profile (TINs, date span, services)",
          "high": "Candidate rings (archetype = ring)",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "Household and residential cohorts get archetype = ltc_or_household",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Component size",
          "high": "—",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "Large components are hub artifacts",
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "care.base_mem_prov",
      "listedUnder": [
        "care.base_mem_prov"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "m104",
            "col": "L"
          },
          {
            "id": "m387",
            "col": "L"
          },
          {
            "id": "m530",
            "col": "L"
          },
          {
            "id": "m221",
            "col": "R"
          },
          {
            "id": "m412",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "m104",
            "t": "m221",
            "rel": "co-visit",
            "label": "Dr. Patel · same day (day 1)",
            "mid": "Dr. Patel · day 1",
            "shared": [
              "pat"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "m104",
            "t": "m387",
            "rel": "co-visit",
            "label": "Dr. Okafor · same day (day 3)",
            "mid": "Dr. Okafor · day 3",
            "shared": [
              "oka"
            ],
            "w": 1,
            "keep": 1
          }
        ]
      },
      "verify": {
        "mode": "adj"
      }
    },
    {
      "id": "care.specgrp_specgrp",
      "family": "care",
      "tier": 2,
      "derivation": "aggregated",
      "derivationLabel": "aggregated",
      "viewKind": "contraction",
      "parentIds": [
        "care.prov_prov_via_mem",
        "care.prov_prov_seq"
      ],
      "parents": [
        "care.prov_prov_via_mem",
        "care.prov_prov_seq"
      ],
      "edgeParents": [],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "one-mode",
      "kind": "one-mode",
      "nodeTypes": [
        "SpecialtyGroup",
        "SpecialtyGroup"
      ],
      "via": "contraction of 4.1 / 4.4",
      "rel": "shared Member (contracted)",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": false,
      "weighting": "Lift; P(B within Δ ∣ A)",
      "pruning": "None",
      "window": "W12",
      "section": "4.9",
      "nodesVia": "SpecialtyGroup × SpecialtyGroup (contraction of 4.1 / 4.4)",
      "tellsUs": "How often members are co-managed by, or move between, a pair of specialties.",
      "tellsUsSource": "handbook",
      "metrics": [
        {
          "name": "Lift",
          "high": "Co-management more common than chance (e.g., nephrology–cardiology among duals)",
          "low": "Rare. Low PCP–behavioral health lift among SMI members = integration gap",
          "meaning": null,
          "use": null,
          "caveat": "Composition effects; standardize by risk",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Conditional probability (directed)",
          "high": "Standard pathway",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Lift by state",
          "high": "State outliers",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "Coding and taxonomy differ across states",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "PCP relative centrality (summarized from 4.1)",
          "high": "PCP-centered market",
          "low": "Specialist-centered market",
          "meaning": null,
          "use": null,
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Centrality / communities on this small graph",
          "high": "Low value",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "care.base_mem_prov",
      "listedUnder": [
        "care.base_mem_prov"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "sgPCP",
            "col": "L"
          },
          {
            "id": "sgOrt",
            "col": "L"
          },
          {
            "id": "sgCar",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "sgPCP",
            "t": "sgCar",
            "rel": "shared Member",
            "label": "M-104, M-221 · 2",
            "mid": "M-104 +1 · 2",
            "shared": [
              "m104",
              "m221"
            ],
            "w": 2,
            "keep": 1
          },
          {
            "s": "sgPCP",
            "t": "sgOrt",
            "rel": "shared Member",
            "label": "M-104, M-412 · 2",
            "mid": "M-104 +1 · 2",
            "shared": [
              "m104",
              "m412"
            ],
            "w": 2,
            "keep": 1
          },
          {
            "s": "sgCar",
            "t": "sgOrt",
            "rel": "shared Member",
            "label": "Member M-104",
            "mid": "M-104",
            "shared": [
              "m104"
            ],
            "w": 1,
            "keep": 1
          }
        ],
        "note": "contraction of care.prov_prov_via_mem by specialty"
      },
      "verify": {
        "mode": "group",
        "members": {
          "sgPCP": [
            "pat",
            "rey"
          ],
          "sgCar": [
            "oka"
          ],
          "sgOrt": [
            "lin"
          ]
        }
      }
    },
    {
      "id": "care.be_be_via_mem",
      "family": "care",
      "tier": 2,
      "derivation": "strict",
      "derivationLabel": "strict",
      "viewKind": "projection",
      "parentIds": [
        "care.base_mem_be"
      ],
      "parents": [
        "care.base_mem_be"
      ],
      "edgeParents": [],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "one-mode",
      "kind": "one-mode",
      "nodeTypes": [
        "BillingEntity",
        "BillingEntity"
      ],
      "via": "Member",
      "rel": "shared Member",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": false,
      "weighting": "Count; overlap-min; z / SDSM; same-day share",
      "pruning": "Ancillary TINs out",
      "window": "W12",
      "section": "4.10",
      "nodesVia": "BillingEntity × BillingEntity (Member)",
      "tellsUs": "Two organizations share members.",
      "tellsUsSource": "handbook",
      "metrics": [
        {
          "name": "Degree",
          "high": "Organization shares members widely (health system, independent specialty group)",
          "low": "Closed system",
          "meaning": null,
          "use": null,
          "caveat": "Volume",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "z / SDSM p",
          "high": "Unusually tight inter-organization sharing",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "The SIU number at TIN level. \"Unrelated\" is defined using 02",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Triangles across unrelated TINs + same-day share",
          "high": "Ring signature",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Betweenness",
          "high": "TIN bridging otherwise separate systems: the \"billers on shortest paths between unrelated cliques\" in ../use-cases.md",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "Residualize against degree",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Communities",
          "high": "Natural delivery networks; candidate value-based partners. Community-based networks kept 77% of visits and 60% of specialist visits, vs 56% and 8% for hospital-based networks (Landon 2013)",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "Profile; archetype = delivery_network; flag noise as explainability_flag = noise",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Overlap-min",
          "high": "A small TIN whose members almost all also use one large TIN",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "May be employed or affiliated; check 02",
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "care.base_mem_be",
      "listedUnder": [
        "care.base_mem_be"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "be1",
            "col": "L"
          },
          {
            "id": "be2",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "be1",
            "t": "be2",
            "rel": "shared Member",
            "label": "M-104, M-221 · 2",
            "mid": "M-104 +1 · 2",
            "shared": [
              "m104",
              "m221"
            ],
            "w": 2,
            "keep": 1
          }
        ]
      },
      "verify": {
        "mode": "adj",
        "via": "Member",
        "complete": 1
      }
    },
    {
      "id": "care.fac_prov_via_mem",
      "family": "care",
      "tier": 2,
      "derivation": "cross_mode",
      "derivationLabel": "cross-mode",
      "viewKind": "projection",
      "parentIds": [
        "care.base_mem_be",
        "care.base_mem_prov"
      ],
      "parents": [
        "care.base_mem_be",
        "care.base_mem_prov"
      ],
      "edgeParents": [],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "one-mode",
      "kind": "one-mode",
      "nodeTypes": [
        "BillingEntity",
        "Provider"
      ],
      "via": "Member",
      "rel": "shared Member",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": false,
      "weighting": "Shared members; 7 / 30-day follow-up rate",
      "pruning": "Hospital-based professionals out",
      "window": "W12",
      "section": "4.11",
      "nodesVia": "Facility BE × Provider (Member)",
      "tellsUs": "Which community providers' members use which facilities, and the reverse. The directed variant measures facility discharge → professional visit within 7 or 30 days.",
      "tellsUsSource": "handbook",
      "metrics": [
        {
          "name": "PCP's facility HHI",
          "high": "The panel concentrates in one hospital",
          "low": "Dispersed",
          "meaning": null,
          "use": null,
          "caveat": "Geography",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Facility partner breadth",
          "high": "Many community partners",
          "low": "Few",
          "meaning": null,
          "use": null,
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "7-day follow-up rate (directed)",
          "high": "Discharges followed by a community visit",
          "low": "Transition gaps",
          "meaning": null,
          "use": null,
          "caveat": "Needs discharge dates",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Bipartite communities",
          "high": "Hospital-anchored medical neighborhoods",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "Comparable to the hospital-based networks in Landon 2013",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Betweenness",
          "high": "Low value",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "care.base_mem_be",
      "listedUnder": [
        "care.base_mem_be",
        "care.base_mem_prov"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "be1",
            "col": "L"
          },
          {
            "id": "be2",
            "col": "L"
          },
          {
            "id": "pat",
            "col": "R"
          },
          {
            "id": "oka",
            "col": "R"
          },
          {
            "id": "lin",
            "col": "R"
          },
          {
            "id": "rey",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "be1",
            "t": "lin",
            "rel": "shared Member",
            "label": "Member M-104",
            "mid": "M-104",
            "shared": [
              "m104"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "be1",
            "t": "rey",
            "rel": "shared Member",
            "label": "Member M-221",
            "mid": "M-221",
            "shared": [
              "m221"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "be2",
            "t": "pat",
            "rel": "shared Member",
            "label": "M-104, M-221 · 2",
            "mid": "M-104 +1 · 2",
            "shared": [
              "m104",
              "m221"
            ],
            "w": 2,
            "keep": 1
          },
          {
            "s": "be2",
            "t": "oka",
            "rel": "shared Member",
            "label": "M-104, M-221 · 2",
            "mid": "M-104 +1 · 2",
            "shared": [
              "m104",
              "m221"
            ],
            "w": 2,
            "keep": 1
          }
        ],
        "note": "provider's own claims under that BE excluded"
      },
      "verify": {
        "mode": "adj",
        "ctx": 1
      }
    },
    {
      "id": "care.county_county_flow",
      "family": "care",
      "tier": 3,
      "derivation": "quotient",
      "derivationLabel": "quotient",
      "viewKind": "flow",
      "parentIds": [
        "virtual:care.base_mem_sl"
      ],
      "parents": [],
      "edgeParents": [],
      "virtualParents": [
        "care.base_mem_sl"
      ],
      "parentNotes": [
        "member residence county and claim ServiceLocation county (01 §4.12)"
      ],
      "shape": "flow",
      "kind": "flow",
      "nodeTypes": [
        "County",
        "County"
      ],
      "via": "member residence → service location",
      "rel": "member travel flow",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": true,
      "restricted": false,
      "weighting": "Members, dates, allowed per specialty group",
      "pruning": "None",
      "window": "W12",
      "section": "4.12",
      "nodesVia": "County → County (member residence → service location)",
      "tellsUs": "Where members actually go for care.",
      "tellsUsSource": "handbook",
      "metrics": [
        {
          "name": "Self-loop share (local retention)",
          "high": "Care obtained locally",
          "low": "Members travel out",
          "meaning": null,
          "use": null,
          "caveat": "Rural norms differ",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Out-flow entropy",
          "high": "Scattered destinations",
          "low": "One destination",
          "meaning": null,
          "use": null,
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "In-flow / PageRank",
          "high": "Regional care magnet",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Cross-state flow",
          "high": "Border markets",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "Contract and licensure implications",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Betweenness",
          "high": "Low value",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Communities",
          "high": "Care regions",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "care.base_mem_prov",
      "listedUnder": [
        "care.base_mem_prov"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "co1",
            "col": "L"
          },
          {
            "id": "co2",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "co1",
            "t": "co2",
            "rel": "member travel",
            "label": "M-104, M-221 · 2",
            "mid": "M-104 +1 · 2",
            "shared": [
              "m104",
              "m221"
            ],
            "w": 2,
            "dir": 1,
            "keep": 1
          },
          {
            "s": "co2",
            "t": "co1",
            "rel": "member travel",
            "label": "Member M-387",
            "mid": "M-387",
            "shared": [
              "m387"
            ],
            "w": 1,
            "dir": 1,
            "keep": 1
          }
        ],
        "note": "same-county care not drawn"
      },
      "verify": {
        "mode": "group",
        "members": {
          "co1": [
            "slE"
          ],
          "co2": [
            "slM"
          ]
        }
      }
    },
    {
      "id": "org.prov_prov_via_be",
      "family": "org",
      "tier": 2,
      "derivation": "strict",
      "derivationLabel": "strict",
      "viewKind": "projection",
      "parentIds": [
        "org.base_tripartite"
      ],
      "parents": [
        "org.base_tripartite"
      ],
      "edgeParents": [],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "one-mode",
      "kind": "one-mode",
      "nodeTypes": [
        "Provider",
        "Provider"
      ],
      "via": "BillingEntity",
      "rel": "shared BillingEntity",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": false,
      "weighting": "RA; co-migration Jaccard (24 months)",
      "pruning": "c ≥ 2 for crews; middle-degree cap",
      "window": "W12",
      "section": "4.1",
      "nodesVia": "Provider × Provider (BillingEntity)",
      "tellsUs": "Providers p and q both render under at least one common BillingEntity in the window. Sharing one BE means \"same billing organization,\" which the bipartite graph already says.",
      "tellsUsSource": "handbook",
      "metrics": [
        {
          "name": "Degree (c ≥ 1)",
          "high": "Many colleagues",
          "low": "Solo",
          "meaning": null,
          "use": "None directly",
          "caveat": "Equals BE size; redundant with bipartite degree",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Degree on the c ≥ 2 backbone",
          "high": "Co-moves or co-moonlights with many others",
          "low": "Never shares more than one BE with anyone",
          "meaning": null,
          "use": "Crew identification",
          "caveat": "Hospital-based groups staffing several facilities form legitimate crews",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "RA-weighted strength",
          "high": "Close ties through small shared entities",
          "low": "Ties only through big systems",
          "meaning": null,
          "use": "Small-group cohesion",
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Co-migration Jaccard (pair, 24 months)",
          "high": "Identical affiliation histories across ≥ 2 BEs",
          "low": "Independent careers",
          "meaning": null,
          "use": "TIN-hopping crews; acquisition cohorts",
          "caveat": "One co-move is typical of acquisition; repeated co-moves are the signal",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Clustering coefficient",
          "high": "≈ 1 inside any BE clique",
          "low": "—",
          "meaning": null,
          "use": "None",
          "caveat": "Projection artifact",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "k-core (backbone)",
          "high": "Dense crew moving across multiple TINs",
          "low": "—",
          "meaning": null,
          "use": "SIU review unit",
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Betweenness (backbone)",
          "high": "Links two crews",
          "low": "—",
          "meaning": null,
          "use": "Recruiters or brokers between groups",
          "caveat": "Floaters",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Leiden communities (backbone)",
          "high": "Crews or staffing pools",
          "low": "—",
          "meaning": null,
          "use": "Unit of review and of termination impact",
          "caveat": "Profile each: specialties, BEs, sites, entity ages",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Link prediction onto BEs",
          "high": "Provider likely to appear under BE next",
          "low": "—",
          "meaning": null,
          "use": "Successor prediction when a BE terminates",
          "caveat": "Predictive, not evidential",
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "org.base_tripartite",
      "listedUnder": [
        "org.base_tripartite"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "pat",
            "col": "L"
          },
          {
            "id": "lin",
            "col": "L"
          },
          {
            "id": "oka",
            "col": "R"
          },
          {
            "id": "rey",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "pat",
            "t": "oka",
            "rel": "shared BillingEntity",
            "label": "TIN 74-1102",
            "mid": "74-1102",
            "shared": [
              "be1"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "lin",
            "t": "rey",
            "rel": "shared BillingEntity",
            "label": "31-5580, 52-7730 · 2",
            "mid": "31-5580 +1 · 2",
            "shared": [
              "be2",
              "be3"
            ],
            "w": 2,
            "keep": 1
          }
        ]
      },
      "verify": {
        "mode": "adj",
        "via": "BillingEntity",
        "complete": 1
      }
    },
    {
      "id": "org.prov_prov_via_sl",
      "family": "org",
      "tier": 2,
      "derivation": "strict",
      "derivationLabel": "strict",
      "viewKind": "projection",
      "parentIds": [
        "org.base_tripartite"
      ],
      "parents": [
        "org.base_tripartite"
      ],
      "edgeParents": [],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "one-mode",
      "kind": "one-mode",
      "nodeTypes": [
        "Provider",
        "Provider"
      ],
      "via": "ServiceLocation",
      "rel": "shared ServiceLocation",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": false,
      "weighting": "RA; same-day co-presence",
      "pruning": "Virtual, home, transport out",
      "window": "W12",
      "section": "4.2",
      "nodesVia": "Provider × Provider (ServiceLocation)",
      "tellsUs": "Providers p and q render at the same suite in the window: physical co-presence, independent of who bills. Distinct from shared members (01) and shared billing (§4.1).",
      "tellsUsSource": "handbook",
      "metrics": [
        {
          "name": "Degree",
          "high": "Large site team",
          "low": "Works alone",
          "meaning": null,
          "use": "Site capacity",
          "caveat": "Site size; residualize by site type",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Same-day co-presence strength",
          "high": "Regularly works alongside others",
          "low": "Never present with others",
          "meaning": null,
          "use": "Confirms real staffing for directory listings",
          "caveat": "Needs service dates; day-level only",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "cross_be_share",
          "high": "Co-located with providers of other entities",
          "low": "Only with own colleagues",
          "meaning": null,
          "use": "Shared building, or undeclared common control",
          "caveat": "Suite-parsing errors merge tenants",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Site-set Jaccard (pair)",
          "high": "Identical circuits",
          "low": "—",
          "meaning": null,
          "use": "Satellite or visiting teams",
          "caveat": "Mobile units are legitimate",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Betweenness",
          "high": "Links otherwise separate site teams",
          "low": "—",
          "meaning": null,
          "use": "Circuit riders (legitimate in rural outreach) vs implausible spread",
          "caveat": "Check distance and same-day feasibility",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Leiden communities",
          "high": "De facto practice spanning sites",
          "low": "—",
          "meaning": null,
          "use": "Practice unit for directory and adequacy",
          "caveat": "Profile with BE mix",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Components",
          "high": "Site-connected practice",
          "low": "—",
          "meaning": null,
          "use": "—",
          "caveat": "Floaters weld components",
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "org.base_tripartite",
      "listedUnder": [
        "org.base_tripartite"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "pat",
            "col": "L"
          },
          {
            "id": "lin",
            "col": "L"
          },
          {
            "id": "oka",
            "col": "R"
          },
          {
            "id": "rey",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "pat",
            "t": "oka",
            "rel": "shared ServiceLocation",
            "label": "Site Elm St",
            "mid": "Elm St",
            "shared": [
              "slE"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "oka",
            "t": "lin",
            "rel": "shared ServiceLocation",
            "label": "Site Main St",
            "mid": "Main St",
            "shared": [
              "slM"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "oka",
            "t": "rey",
            "rel": "shared ServiceLocation",
            "label": "Site Main St",
            "mid": "Main St",
            "shared": [
              "slM"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "lin",
            "t": "rey",
            "rel": "shared ServiceLocation",
            "label": "Site Main St",
            "mid": "Main St",
            "shared": [
              "slM"
            ],
            "w": 1,
            "keep": 1
          }
        ]
      },
      "verify": {
        "mode": "adj",
        "via": "ServiceLocation",
        "complete": 1
      }
    },
    {
      "id": "org.be_be_via_prov",
      "family": "org",
      "tier": 2,
      "derivation": "strict",
      "derivationLabel": "strict",
      "viewKind": "projection",
      "parentIds": [
        "org.base_tripartite"
      ],
      "parents": [
        "org.base_tripartite"
      ],
      "edgeParents": [],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "one-mode",
      "kind": "one-mode",
      "nodeTypes": [
        "BillingEntity",
        "BillingEntity"
      ],
      "via": "Provider",
      "rel": "shared Provider",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": false,
      "weighting": "Hypergeometric z (BH FDR); overlap coefficient",
      "pruning": "Same-TIN out of hidden-relationship outputs; disparity filter",
      "window": "W12",
      "section": "4.3",
      "nodesVia": "BE × BE (Provider)",
      "tellsUs": "Entities a and b both bill for at least one common rendering provider. Candidate explanations, roughly in order of frequency (assumption): shared hospital-based staffing; moonlighting; common ownership or management (sister TINs); acquisition transition; succession of a terminated entity (sequential; handled in §4.9).",
      "tellsUsSource": "handbook",
      "metrics": [
        {
          "name": "Degree (entities sharing providers)",
          "high": "Entangled with many entities",
          "low": "Self-contained",
          "meaning": null,
          "use": "Sister-entity count",
          "caveat": "Hospital-based groups are high legitimately",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Max overlap coefficient",
          "high": "Workforce largely contained in another entity",
          "low": "Distinct workforce",
          "meaning": null,
          "use": "Subsidiary or successor detection",
          "caveat": "Small entities reach 1.0 easily; require ≥ 3 shared providers",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Hypergeometric z (edge)",
          "high": "Overlap far above chance",
          "low": "At chance",
          "meaning": null,
          "use": "Ranking for \"same organization?\" review",
          "caveat": "Universe choice drives z",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Leiden communities on z-backbone",
          "high": "Multi-TIN cluster: candidate true organization",
          "low": "Singleton",
          "meaning": null,
          "use": "System-level contracting view (§5.3)",
          "caveat": "Modularity will be high because the graph is nearly disconnected; never cite it as evidence. Profile each community",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "k-core",
          "high": "Tightly interlocked set of TINs",
          "low": "—",
          "meaning": null,
          "use": "Core of a system or of a shell network",
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Betweenness",
          "high": "Bridges separate clusters",
          "low": "—",
          "meaning": null,
          "use": "Staffing companies, MSOs, IPAs",
          "caveat": "Legitimate intermediaries are common",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Personalized PageRank (adverse seeds)",
          "high": "Shares workforce with adverse entities",
          "low": "—",
          "meaning": null,
          "use": "SIU queue; enhanced credentialing",
          "caveat": "Floaters leak score; use the RA-weighted graph",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Graph-level risk assortativity",
          "high": "Flagged entities share workforce with flagged entities",
          "low": "Mixed",
          "meaning": null,
          "use": "Evidence that risk clusters structurally",
          "caveat": "Small counts are unstable",
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "org.base_tripartite",
      "listedUnder": [
        "org.base_tripartite"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "be1",
            "col": "L"
          },
          {
            "id": "be3",
            "col": "L"
          },
          {
            "id": "be2",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "be2",
            "t": "be3",
            "rel": "shared Provider",
            "label": "Dr. Lin, Dr. Reyes · 2",
            "mid": "Dr. Lin +1 · 2",
            "shared": [
              "lin",
              "rey"
            ],
            "w": 2,
            "keep": 1
          }
        ]
      },
      "verify": {
        "mode": "adj",
        "via": "Provider",
        "complete": 1
      }
    },
    {
      "id": "org.be_be_via_sl",
      "family": "org",
      "tier": 2,
      "derivation": "strict",
      "derivationLabel": "strict",
      "viewKind": "projection",
      "parentIds": [
        "org.base_tripartite"
      ],
      "parents": [
        "org.base_tripartite"
      ],
      "edgeParents": [],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "one-mode",
      "kind": "one-mode",
      "nodeTypes": [
        "BillingEntity",
        "BillingEntity"
      ],
      "via": "ServiceLocation",
      "rel": "shared ServiceLocation",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": false,
      "weighting": "Suite-level count; residual vs building type",
      "pruning": "Suite level",
      "window": "W12",
      "section": "4.4",
      "nodesVia": "BE × BE (ServiceLocation)",
      "tellsUs": "Billing entities a and b both bill at the same suite (or building) in the window. Explanations: shared medical office building (benign at building level); sublease or shared-office arrangements; sister entities; virtual office or mail drop; sequential address reuse (§4.9).",
      "tellsUsSource": "handbook",
      "metrics": [
        {
          "name": "Suite-level co-tenant degree, residual vs building type",
          "high": "More entities share the suite than such buildings usually host",
          "low": "Single tenant",
          "meaning": null,
          "use": "Address-clustering screen (§5.5)",
          "caveat": "Suite parsing errors; shared-suite behavioral health models",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Shared suites per pair ≥ 2",
          "high": "Two entities co-located at several sites",
          "low": "One shared site",
          "meaning": null,
          "use": "Sister entities (§5.3)",
          "caveat": "Systems sharing ASCs or imaging centers",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Hypergeometric z",
          "high": "Unusual co-location",
          "low": "At chance",
          "meaning": null,
          "use": "Ranking",
          "caveat": "Universe = county × building type",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Components / communities",
          "high": "Address-linked entity cluster",
          "low": "—",
          "meaning": null,
          "use": "Unit for a site visit",
          "caveat": "Profile with entity ages, flags",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "k-core",
          "high": "Dense web of entities across shared suites",
          "low": "—",
          "meaning": null,
          "use": "Shell-network core",
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Risk assortativity (CMRA, new, flagged)",
          "high": "Risky entities co-locate",
          "low": "—",
          "meaning": null,
          "use": "Evidence for §5.5",
          "caveat": "Small n",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Personalized PageRank (adverse seeds)",
          "high": "Shares addresses with adverse entities",
          "low": "—",
          "meaning": null,
          "use": "Enhanced screening for new applicants at those addresses",
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "org.base_tripartite",
      "listedUnder": [
        "org.base_tripartite"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "be1",
            "col": "L"
          },
          {
            "id": "be3",
            "col": "L"
          },
          {
            "id": "be2",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "be1",
            "t": "be2",
            "rel": "shared ServiceLocation",
            "label": "Site Main St",
            "mid": "Main St",
            "shared": [
              "slM"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "be1",
            "t": "be3",
            "rel": "shared ServiceLocation",
            "label": "Site Main St",
            "mid": "Main St",
            "shared": [
              "slM"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "be2",
            "t": "be3",
            "rel": "shared ServiceLocation",
            "label": "Site Main St",
            "mid": "Main St",
            "shared": [
              "slM"
            ],
            "w": 1,
            "keep": 1
          }
        ]
      },
      "verify": {
        "mode": "adj",
        "via": "ServiceLocation",
        "complete": 1
      }
    },
    {
      "id": "org.sl_sl_via_prov",
      "family": "org",
      "tier": 2,
      "derivation": "strict",
      "derivationLabel": "strict",
      "viewKind": "projection",
      "parentIds": [
        "org.base_tripartite"
      ],
      "parents": [
        "org.base_tripartite"
      ],
      "edgeParents": [],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "one-mode",
      "kind": "one-mode",
      "nodeTypes": [
        "ServiceLocation",
        "ServiceLocation"
      ],
      "via": "Provider",
      "rel": "shared Provider",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": false,
      "weighting": "RA; distance; same-day feasibility",
      "pruning": "Middle-degree cap",
      "window": "W12",
      "section": "4.5",
      "nodesVia": "SL × SL (Provider)",
      "tellsUs": "The same providers render at both locations. Explanations: satellite clinics of one practice; rural outreach circuits; hospital-to-clinic coverage; or implausible spread.",
      "tellsUsSource": "handbook",
      "metrics": [
        {
          "name": "Degree",
          "high": "Site linked to many others by staff",
          "low": "Isolated site",
          "meaning": null,
          "use": "Satellite structure",
          "caveat": "Main campuses are high",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Edge-length distribution",
          "high": "Long-distance circuits",
          "low": "Local",
          "meaning": null,
          "use": "Plausibility; rural outreach",
          "caveat": "Multi-state systems",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Same-day infeasible share",
          "high": "Providers at both sites on one date beyond travel feasibility",
          "low": "—",
          "meaning": null,
          "use": "SIU review; also surfaces address errors",
          "caveat": "Professional claims rarely carry time of service; soft signal only",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Betweenness / articulation",
          "high": "Site anchoring a network of outreach sites",
          "low": "—",
          "meaning": null,
          "use": "Adequacy: losing it disconnects outreach sites",
          "caveat": "Campuses",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Communities",
          "high": "Observed practice footprint or catchment",
          "low": "—",
          "meaning": null,
          "use": "Observed (not declared) site groups for adequacy",
          "caveat": "Profile with BEs",
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "org.base_tripartite",
      "listedUnder": [
        "org.base_tripartite"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "slE",
            "col": "L"
          },
          {
            "id": "slM",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "slE",
            "t": "slM",
            "rel": "shared Provider",
            "label": "Dr. Okafor",
            "shared": [
              "oka"
            ],
            "w": 1,
            "keep": 1
          }
        ]
      },
      "verify": {
        "mode": "adj",
        "via": "Provider",
        "complete": 1
      }
    },
    {
      "id": "org.sl_sl_via_be",
      "family": "org",
      "tier": 2,
      "derivation": "strict",
      "derivationLabel": "strict",
      "viewKind": "projection",
      "parentIds": [
        "org.base_tripartite"
      ],
      "parents": [
        "org.base_tripartite"
      ],
      "edgeParents": [],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "one-mode",
      "kind": "one-mode",
      "nodeTypes": [
        "ServiceLocation",
        "ServiceLocation"
      ],
      "via": "BillingEntity",
      "rel": "shared BillingEntity",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": false,
      "weighting": "RA; Jaccard",
      "pruning": "Building level",
      "window": "W12",
      "section": "4.6",
      "nodesVia": "SL × SL (BillingEntity)",
      "tellsUs": "The same BE bills at both sites: the footprint of an organization.",
      "tellsUsSource": "handbook",
      "metrics": [
        {
          "name": "Degree",
          "high": "Site in a large footprint",
          "low": "Standalone site",
          "meaning": null,
          "use": "Footprint size for contracting",
          "caveat": "Redundant with BE size for big systems",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Betweenness / articulation",
          "high": "Site where two organizations' footprints meet (shared ASC, imaging center, co-owned facility)",
          "low": "—",
          "meaning": null,
          "use": "Ownership hints (§5.3); shared-facility dependency (§5.6)",
          "caveat": "Leased space in shared facilities is common",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Communities",
          "high": "Multi-organization site cluster",
          "low": "—",
          "meaning": null,
          "use": "With §4.3: system footprint",
          "caveat": "Profile",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Declared vs observed footprint",
          "high": "—",
          "low": "—",
          "meaning": null,
          "use": "Contract site-schedule accuracy (via §4.13)",
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "org.base_tripartite",
      "listedUnder": [
        "org.base_tripartite"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "slE",
            "col": "L"
          },
          {
            "id": "slM",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "slE",
            "t": "slM",
            "rel": "shared BillingEntity",
            "label": "TIN 74-1102",
            "mid": "74-1102",
            "shared": [
              "be1"
            ],
            "w": 1,
            "keep": 1
          }
        ]
      },
      "verify": {
        "mode": "adj",
        "via": "BillingEntity",
        "complete": 1
      }
    },
    {
      "id": "org.be_be_via_prov_sl",
      "family": "org",
      "tier": 2,
      "derivation": "mixed_relation",
      "derivationLabel": "mixed-relation",
      "viewKind": "projection",
      "parentIds": [
        "org.base_tripartite"
      ],
      "parents": [
        "org.base_tripartite"
      ],
      "edgeParents": [],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "one-mode",
      "kind": "one-mode",
      "nodeTypes": [
        "BillingEntity",
        "BillingEntity"
      ],
      "via": "Provider",
      "rel": "via Provider + ServiceLocation",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": true,
      "restricted": false,
      "weighting": "Row-normalized path count; PathSim",
      "pruning": "Middle-degree cap",
      "window": "W12",
      "section": "4.7",
      "nodesVia": "BE → BE (Provider, ServiceLocation)",
      "tellsUs": "Directed a → b when a's rendering providers practice at locations where b bills. It measures how much of a's workforce is physically embedded in b's sites.",
      "tellsUsSource": "handbook",
      "metrics": [
        {
          "name": "Out-weight",
          "high": "a's providers mostly practice at others' sites",
          "low": "a's providers practice at a's sites",
          "meaning": null,
          "use": "Pass-through entity: billing for providers who practice elsewhere",
          "caveat": "Independent physicians in hospital outpatient departments; staffing companies",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "In-weight",
          "high": "b hosts many other entities' providers",
          "low": "—",
          "meaning": null,
          "use": "Host facilities; shared space",
          "caveat": "Hospitals, building owners",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Reciprocity",
          "high": "Mutual embedding",
          "low": "One-way",
          "meaning": null,
          "use": "Sister organizations (§5.3)",
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Seeded path weight from an adverse BE",
          "high": "A new entity's providers practice at the adverse entity's sites",
          "low": "—",
          "meaning": null,
          "use": "Front or successor detection (§5.2)",
          "caveat": "Combine with §4.9 timing",
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "org.base_tripartite",
      "listedUnder": [
        "org.base_tripartite"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "be1",
            "col": "L"
          },
          {
            "id": "be3",
            "col": "L"
          },
          {
            "id": "be2",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "be1",
            "t": "be2",
            "rel": "embedded workforce",
            "label": "Dr. Okafor @ Main St",
            "shared": [
              "oka",
              "slM"
            ],
            "w": 1,
            "dir": 1,
            "keep": 1
          },
          {
            "s": "be1",
            "t": "be3",
            "rel": "embedded workforce",
            "label": "Dr. Okafor @ Main St",
            "shared": [
              "oka",
              "slM"
            ],
            "w": 1,
            "dir": 1,
            "keep": 1
          },
          {
            "s": "be2",
            "t": "be1",
            "rel": "embedded workforce",
            "label": "Dr. Lin, Dr. Reyes @ Main St · 2",
            "mid": "Dr. Lin +1 @ Main St",
            "shared": [
              "lin",
              "rey",
              "slM"
            ],
            "w": 2,
            "dir": 1,
            "keep": 1
          },
          {
            "s": "be2",
            "t": "be3",
            "rel": "embedded workforce",
            "label": "Dr. Lin, Dr. Reyes @ Main St · 2",
            "mid": "Dr. Lin +1 @ Main St",
            "shared": [
              "lin",
              "rey",
              "slM"
            ],
            "w": 2,
            "dir": 1,
            "keep": 1
          },
          {
            "s": "be3",
            "t": "be1",
            "rel": "embedded workforce",
            "label": "Dr. Lin, Dr. Reyes @ Main St · 2",
            "mid": "Dr. Lin +1 @ Main St",
            "shared": [
              "lin",
              "rey",
              "slM"
            ],
            "w": 2,
            "dir": 1,
            "keep": 1
          },
          {
            "s": "be3",
            "t": "be2",
            "rel": "embedded workforce",
            "label": "Dr. Lin, Dr. Reyes @ Main St · 2",
            "mid": "Dr. Lin +1 @ Main St",
            "shared": [
              "lin",
              "rey",
              "slM"
            ],
            "w": 2,
            "dir": 1,
            "keep": 1
          }
        ]
      },
      "verify": {
        "mode": "path"
      }
    },
    {
      "id": "org.prov_prov_via_site",
      "family": "org",
      "tier": 2,
      "derivation": "strict",
      "derivationLabel": "strict",
      "viewKind": "projection",
      "parentIds": [
        "org.base_triple"
      ],
      "parents": [
        "org.base_triple"
      ],
      "edgeParents": [],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "one-mode",
      "kind": "one-mode",
      "nodeTypes": [
        "Provider",
        "Provider"
      ],
      "via": null,
      "rel": "same (BE, SL) practice unit",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": false,
      "weighting": "Count; same-day",
      "pruning": "≥ 2 service-months overlap",
      "window": "W12",
      "section": "4.8",
      "nodesVia": "Provider × Provider ((BE, SL) practice unit)",
      "tellsUs": "Both render under the same BE at the same site. This is the strictest colleague definition and matches the directory unit \"practitioner, at organization, at location\" (PractitionerRole in Plan-Net terms).",
      "tellsUsSource": "handbook",
      "metrics": [
        {
          "name": "Degree",
          "high": "Practice-unit size",
          "low": "Solo at that site",
          "meaning": null,
          "use": "Observed site capacity for adequacy",
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Components",
          "high": "Practice units",
          "low": "—",
          "meaning": null,
          "use": "Directory display unit; termination-impact unit",
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Share of a provider's §4.1 neighbors also in §4.8",
          "high": "Colleagues actually work together",
          "low": "Colleagues spread across sites",
          "meaning": null,
          "use": "Is this TIN one practice or a system?",
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "§4.2 edges absent from §4.8",
          "high": "Co-located across entities",
          "low": "—",
          "meaning": null,
          "use": "Shared building vs hidden common control",
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "org.base_triple",
      "listedUnder": [
        "org.base_triple"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "pat",
            "col": "L"
          },
          {
            "id": "lin",
            "col": "L"
          },
          {
            "id": "oka",
            "col": "R"
          },
          {
            "id": "rey",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "pat",
            "t": "oka",
            "rel": "same practice unit",
            "label": "74-1102 @ Elm St",
            "shared": [
              "be1",
              "slE"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "lin",
            "t": "rey",
            "rel": "same practice unit",
            "label": "31-5580, 52-7730 @ Main St · 2",
            "mid": "31-5580, 52-7730 @ Main St +1",
            "shared": [
              "be2",
              "be3",
              "slM"
            ],
            "w": 2,
            "keep": 1
          }
        ],
        "note": "practice unit = (TIN, site)"
      },
      "verify": {
        "mode": "hub"
      }
    },
    {
      "id": "org.be_be_succession",
      "family": "org",
      "tier": 3,
      "derivation": "temporal",
      "derivationLabel": "temporal",
      "viewKind": "temporal",
      "parentIds": [
        "org.base_tripartite"
      ],
      "parents": [
        "org.base_tripartite"
      ],
      "edgeParents": [],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "succession",
      "kind": "succession",
      "nodeTypes": [
        "BillingEntity",
        "BillingEntity"
      ],
      "via": "Provider",
      "rel": "succeeded by",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": true,
      "restricted": false,
      "weighting": "Migrated share; continuity features; signature label",
      "pruning": "Signature rules",
      "window": "W24, monthly",
      "section": "4.9",
      "nodesVia": "BE → BE (Provider, SL over time)",
      "tellsUs": "An edge a → b exists if, within Δ (default 90 days) after a's activity ends or drops sharply, or after an adverse event on a (exclusion, termination, payment suspension), b begins billing for a's providers and/or at a's suites.",
      "tellsUsSource": "handbook",
      "metrics": [
        {
          "name": "Out-degree",
          "high": "a split into several successors",
          "low": "—",
          "meaning": null,
          "use": "Fragmentation across TINs",
          "caveat": "Practice breakups are legitimate",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "In-degree",
          "high": "b absorbs many predecessors",
          "low": "—",
          "meaning": null,
          "use": "Acquirer (benign) or aggregator of terminated entities",
          "caveat": "Read with the signature table",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Chain length",
          "high": "Entity reappears repeatedly",
          "low": "—",
          "meaning": null,
          "use": "Primary SIU lead (§5.2)",
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Time-to-successor",
          "high": "Fast hand-off",
          "low": "—",
          "meaning": null,
          "use": "Pre-planned succession",
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Personalized PageRank along succession edges",
          "high": "Downstream of adverse seeds",
          "low": "—",
          "meaning": null,
          "use": "Review queue",
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "org.base_tripartite",
      "listedUnder": [
        "org.base_tripartite"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "be1",
            "col": "L"
          },
          {
            "id": "be3",
            "col": "L"
          },
          {
            "id": "be2",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "be2",
            "t": "be3",
            "rel": "succeeded by",
            "label": "then → (Dr. Lin, Dr. Reyes) · 2",
            "mid": "then → (Dr. Lin +1) · 2",
            "shared": [
              "lin",
              "rey"
            ],
            "w": 2,
            "dir": 1,
            "keep": 1
          }
        ],
        "note": "31-5580 stops billing on day 5; 52-7730 starts on day 40 with the same providers"
      },
      "verify": {
        "mode": "adj",
        "token": "then →"
      }
    },
    {
      "id": "org.be_be_via_identity",
      "family": "org",
      "tier": 2,
      "derivation": "strict",
      "derivationLabel": "strict",
      "viewKind": "projection",
      "parentIds": [
        "virtual:org.base_be_identity"
      ],
      "parents": [],
      "edgeParents": [],
      "virtualParents": [
        "org.base_be_identity"
      ],
      "parentNotes": null,
      "shape": "one-mode",
      "kind": "one-mode",
      "nodeTypes": [
        "BillingEntity",
        "BillingEntity"
      ],
      "via": "IdentityToken",
      "rel": "shared identity token",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": false,
      "weighting": "Token-type prior × RA",
      "pruning": "Extension; SIU tier",
      "window": "SNAP",
      "section": "4.10",
      "nodesVia": "BE × BE (IdentityToken)",
      "tellsUs": "Billing entities a and b share an owner, managing employee, authorized official, phone, EFT bank account, email domain, or website.",
      "tellsUsSource": "handbook",
      "metrics": [
        {
          "name": "Components",
          "high": "Identity cluster",
          "low": "—",
          "meaning": null,
          "use": "Common-control candidate set",
          "caveat": "Completeness varies by state and source",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Token betweenness (BE–token graph)",
          "high": "A person or account linking otherwise separate clusters",
          "low": "—",
          "meaning": null,
          "use": "Owner across many entities",
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Personalized PageRank from excluded owners / managing employees",
          "high": "Entity tied to an excluded person",
          "low": "—",
          "meaning": null,
          "use": "Extends the 455.436-style check to indirect ties",
          "caveat": "False positives if tokens are names rather than identifiers",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Edge count per pair across token types",
          "high": "Several independent shared identifiers",
          "low": "One weak token",
          "meaning": null,
          "use": "Strength of common-control evidence",
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "org.base_tripartite",
      "listedUnder": [
        "org.base_tripartite"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "be1",
            "col": "L"
          },
          {
            "id": "be3",
            "col": "L"
          },
          {
            "id": "be2",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "be2",
            "t": "be3",
            "rel": "shared identity token",
            "label": "Suite 210, EFT ••4471 · 2",
            "mid": "Suite 210 +1 · 2",
            "shared": [
              "tokA",
              "tokE"
            ],
            "w": 2,
            "keep": 1
          }
        ],
        "note": "restricted · SIU tier"
      },
      "verify": {
        "mode": "adj",
        "ctx": 1,
        "via": "IdentityToken",
        "rels": [
          "IDENTITY_TOKEN"
        ],
        "complete": 1
      }
    },
    {
      "id": "org.prov_be_diff",
      "family": "org",
      "tier": 3,
      "derivation": "diff",
      "derivationLabel": "diff",
      "viewKind": "difference",
      "parentIds": [
        "org.base_tripartite"
      ],
      "parents": [
        "org.base_tripartite"
      ],
      "edgeParents": [],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "diff",
      "kind": "diff",
      "nodeTypes": [
        "Provider",
        "BillingEntity"
      ],
      "via": null,
      "rel": "declared vs observed AFFILIATED_WITH",
      "relDiff": [
        "declared",
        "observed"
      ],
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": false,
      "weighting": "Edge state; silence probability; paid",
      "pruning": "Observed window lagged 90 days",
      "window": "SNAP vs W90",
      "section": "4.11",
      "nodesVia": "Provider × BE (declared vs observed)",
      "tellsUs": "Provider × BE (declared vs observed). Weighting: Edge state; silence probability; paid",
      "tellsUsSource": "schema notes",
      "metrics": [
        {
          "name": "Provider: declared degree vs observed degree; Jaccard",
          "high": "—",
          "low": "Mismatch",
          "meaning": null,
          "use": "Credentialing outreach list",
          "caveat": "Low volume; use silence surprise",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "BE: roster precision (confirmed / declared)",
          "high": "Accurate roster",
          "low": "Padded or stale roster",
          "meaning": null,
          "use": "Delegated-roster QA",
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "BE: roster recall (confirmed / observed)",
          "high": "Billing covered by roster",
          "low": "Unrostered billing",
          "meaning": null,
          "use": "Credentialing gap (§5.4)",
          "caveat": "New hires in roster lag",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Paid on observed_only edges",
          "high": "Dollars on undeclared affiliations",
          "low": "—",
          "meaning": null,
          "use": "Exposure sizing",
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "observed_after_term edges",
          "high": "Claims after declared termination",
          "low": "—",
          "meaning": null,
          "use": "Payment integrity; termination execution check",
          "caveat": "Retro terminations",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Graph-level precision / recall by specialty and county",
          "high": "—",
          "low": "—",
          "meaning": null,
          "use": "Trend KPI",
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "org.base_tripartite",
      "listedUnder": [
        "org.base_tripartite"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "pat",
            "col": "L"
          },
          {
            "id": "oka",
            "col": "L"
          },
          {
            "id": "lin",
            "col": "L"
          },
          {
            "id": "rey",
            "col": "L"
          },
          {
            "id": "be1",
            "col": "R"
          },
          {
            "id": "be2",
            "col": "R"
          },
          {
            "id": "be3",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "pat",
            "t": "be1",
            "rel": "declared + observed",
            "label": "declared + observed · 1 member",
            "mid": "declared + observed",
            "style": "both",
            "keep": 1
          },
          {
            "s": "pat",
            "t": "be2",
            "rel": "declared only",
            "label": "declared only · no claims",
            "mid": "declared only",
            "style": "declared",
            "keep": 1
          },
          {
            "s": "oka",
            "t": "be1",
            "rel": "declared + observed",
            "label": "declared + observed · 2 members",
            "mid": "declared + observed",
            "style": "both",
            "keep": 1
          },
          {
            "s": "lin",
            "t": "be2",
            "rel": "declared + observed",
            "label": "declared + observed · 1 member",
            "mid": "declared + observed",
            "style": "both",
            "keep": 1
          },
          {
            "s": "lin",
            "t": "be3",
            "rel": "observed only",
            "label": "observed only · 1 member",
            "mid": "observed only",
            "style": "observed",
            "keep": 1
          },
          {
            "s": "rey",
            "t": "be2",
            "rel": "declared + observed",
            "label": "declared + observed · 1 member",
            "mid": "declared + observed",
            "style": "both",
            "keep": 1
          },
          {
            "s": "rey",
            "t": "be3",
            "rel": "observed only",
            "label": "observed only · 1 member",
            "mid": "observed only",
            "style": "observed",
            "keep": 1
          }
        ],
        "note": "directory snapshot vs claims"
      },
      "verify": {
        "mode": "score",
        "token": "declared|observed"
      },
      "legend": [
        {
          "rel": "declared + observed",
          "style": "both"
        },
        {
          "rel": "declared only",
          "style": "declared"
        },
        {
          "rel": "observed only",
          "style": "observed"
        }
      ]
    },
    {
      "id": "org.prov_sl_diff",
      "family": "org",
      "tier": 3,
      "derivation": "diff",
      "derivationLabel": "diff",
      "viewKind": "difference",
      "parentIds": [
        "org.base_tripartite"
      ],
      "parents": [
        "org.base_tripartite"
      ],
      "edgeParents": [],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "diff",
      "kind": "diff",
      "nodeTypes": [
        "Provider",
        "ServiceLocation"
      ],
      "via": null,
      "rel": "declared vs observed PRACTICES_AT",
      "relDiff": [
        "declared",
        "observed"
      ],
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": false,
      "weighting": "Edge state; distance; silence probability",
      "pruning": "Same",
      "window": "SNAP vs W90",
      "section": "4.12",
      "nodesVia": "Provider × SL (declared vs observed)",
      "tellsUs": "Provider × SL (declared vs observed). Weighting: Edge state; distance; silence probability",
      "tellsUsSource": "schema notes",
      "metrics": [
        {
          "name": "Listing precision by provider, county, specialty",
          "high": "Listings backed by activity",
          "low": "Ghost-heavy",
          "meaning": null,
          "use": "Directory KPI; focus on primary care, OB/GYN, and outpatient behavioral health (the categories 438.68(f) secret shoppers test)",
          "caveat": "Run-out; low volume",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Observed-active vs declared counts by county × specialty",
          "high": "—",
          "low": "Observed count far below declared",
          "meaning": null,
          "use": "Network adequacy recount",
          "caveat": "Adequacy rules count providers in specific ways (assumption: state-specific)",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Distance from declared listing to nearest observed site",
          "high": "Listing far from actual practice",
          "low": "—",
          "meaning": null,
          "use": "Ghost vs relocation",
          "caveat": "Geocode precision",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Paid at observed_only sites",
          "high": "Unlisted sites in use",
          "low": "—",
          "meaning": null,
          "use": "Directory additions",
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "org.base_tripartite",
      "listedUnder": [
        "org.base_tripartite"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "pat",
            "col": "L"
          },
          {
            "id": "oka",
            "col": "L"
          },
          {
            "id": "lin",
            "col": "L"
          },
          {
            "id": "rey",
            "col": "L"
          },
          {
            "id": "slE",
            "col": "R"
          },
          {
            "id": "slM",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "pat",
            "t": "slE",
            "rel": "declared + observed",
            "label": "declared + observed · 1 service-day",
            "mid": "declared + observed",
            "style": "both",
            "keep": 1
          },
          {
            "s": "pat",
            "t": "slM",
            "rel": "declared only",
            "label": "declared only · no claims",
            "mid": "declared only",
            "style": "declared",
            "keep": 1
          },
          {
            "s": "oka",
            "t": "slE",
            "rel": "declared + observed",
            "label": "declared + observed · 1 service-day",
            "mid": "declared + observed",
            "style": "both",
            "keep": 1
          },
          {
            "s": "oka",
            "t": "slM",
            "rel": "observed only",
            "label": "observed only · 1 service-day",
            "mid": "observed only",
            "style": "observed",
            "keep": 1
          },
          {
            "s": "lin",
            "t": "slM",
            "rel": "declared + observed",
            "label": "declared + observed · 2 service-days",
            "mid": "declared + observed",
            "style": "both",
            "keep": 1
          },
          {
            "s": "rey",
            "t": "slM",
            "rel": "declared + observed",
            "label": "declared + observed · 2 service-days",
            "mid": "declared + observed",
            "style": "both",
            "keep": 1
          }
        ],
        "note": "directory snapshot vs claims"
      },
      "verify": {
        "mode": "score",
        "token": "declared|observed"
      },
      "legend": [
        {
          "rel": "declared + observed",
          "style": "both"
        },
        {
          "rel": "declared only",
          "style": "declared"
        },
        {
          "rel": "observed only",
          "style": "observed"
        }
      ]
    },
    {
      "id": "org.be_sl_diff",
      "family": "org",
      "tier": 3,
      "derivation": "diff",
      "derivationLabel": "diff",
      "viewKind": "difference",
      "parentIds": [
        "org.base_tripartite"
      ],
      "parents": [
        "org.base_tripartite"
      ],
      "edgeParents": [],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "diff",
      "kind": "diff",
      "nodeTypes": [
        "BillingEntity",
        "ServiceLocation"
      ],
      "via": null,
      "rel": "declared vs observed BILLS_AT",
      "relDiff": [
        "declared",
        "observed"
      ],
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": false,
      "weighting": "Edge state; paid",
      "pruning": "Same",
      "window": "SNAP vs W90",
      "section": "4.13",
      "nodesVia": "BE × SL (declared vs observed)",
      "tellsUs": "BE × SL (declared vs observed). Weighting: Edge state; paid",
      "tellsUsSource": "schema notes",
      "metrics": [
        {
          "name": "Site precision per BE",
          "high": "Declared sites are used",
          "low": "Ghost sites",
          "meaning": null,
          "use": "Directory; contract schedule hygiene",
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Site recall per BE",
          "high": "Observed sites are declared",
          "low": "Billing from undeclared sites",
          "meaning": null,
          "use": "Contract scope: e.g., a newly acquired site billing under a contracted TIN (rate applicability question for contracting)",
          "caveat": "Recent acquisitions",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Undeclared residential / CMRA sites",
          "high": "—",
          "low": "—",
          "meaning": null,
          "use": "Address-risk trigger (§5.5)",
          "caveat": "Home-based agencies' admin offices",
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "org.base_tripartite",
      "listedUnder": [
        "org.base_tripartite"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "be1",
            "col": "L"
          },
          {
            "id": "be2",
            "col": "L"
          },
          {
            "id": "be3",
            "col": "L"
          },
          {
            "id": "slE",
            "col": "R"
          },
          {
            "id": "slM",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "be1",
            "t": "slE",
            "rel": "declared + observed",
            "label": "declared + observed · 2 service-days",
            "mid": "declared + observed",
            "style": "both",
            "keep": 1
          },
          {
            "s": "be1",
            "t": "slM",
            "rel": "observed only",
            "label": "observed only · 1 service-day",
            "mid": "observed only",
            "style": "observed",
            "keep": 1
          },
          {
            "s": "be2",
            "t": "slM",
            "rel": "declared + observed",
            "label": "declared + observed · 2 service-days",
            "mid": "declared + observed",
            "style": "both",
            "keep": 1
          },
          {
            "s": "be3",
            "t": "slE",
            "rel": "declared only",
            "label": "declared only · no claims",
            "mid": "declared only",
            "style": "declared",
            "keep": 1
          },
          {
            "s": "be3",
            "t": "slM",
            "rel": "observed only",
            "label": "observed only · 2 service-days",
            "mid": "observed only",
            "style": "observed",
            "keep": 1
          }
        ],
        "note": "directory snapshot vs claims"
      },
      "verify": {
        "mode": "score",
        "token": "declared|observed"
      },
      "legend": [
        {
          "rel": "declared + observed",
          "style": "both"
        },
        {
          "rel": "observed only",
          "style": "observed"
        },
        {
          "rel": "declared only",
          "style": "declared"
        }
      ]
    },
    {
      "id": "org.be_be_via_prov_diff",
      "family": "org",
      "tier": 3,
      "derivation": "diff",
      "derivationLabel": "diff",
      "viewKind": "difference",
      "parentIds": [
        "org.be_be_via_prov"
      ],
      "parents": [
        "org.be_be_via_prov"
      ],
      "edgeParents": [],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "diff",
      "kind": "diff",
      "nodeTypes": [
        "BillingEntity",
        "BillingEntity"
      ],
      "via": "Provider",
      "rel": "shared Provider, observed minus declared",
      "relDiff": [
        "declared shared Provider",
        "observed shared Provider"
      ],
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": false,
      "weighting": "Δz",
      "pruning": "As 4.3",
      "window": "W12 vs SNAP",
      "section": "4.14",
      "nodesVia": "BE × BE (Provider), observed minus declared",
      "tellsUs": "BE × BE (Provider), observed minus declared. Weighting: Δz",
      "tellsUsSource": "schema notes",
      "metrics": [
        {
          "name": "Δ (pair)",
          "high": "Workforce sharing not on any roster",
          "low": "Declared sharing not realized",
          "meaning": null,
          "use": "Undisclosed relationships; stale rosters",
          "caveat": "Roster lag",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Communities on hidden_overlap edges",
          "high": "Undisclosed multi-entity cluster",
          "low": "—",
          "meaning": null,
          "use": "§5.3 and §5.2 review",
          "caveat": "Profile",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Paid through shared providers (pair)",
          "high": "Material dollars move through the hidden overlap",
          "low": "—",
          "meaning": null,
          "use": "Prioritization",
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "org.base_tripartite",
      "listedUnder": [
        "org.base_tripartite"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "be1",
            "col": "L"
          },
          {
            "id": "be3",
            "col": "L"
          },
          {
            "id": "be2",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "be1",
            "t": "be2",
            "rel": "declared only",
            "label": "declared only: Dr. Patel",
            "mid": "declared: Dr. Patel",
            "shared": [
              "pat"
            ],
            "style": "declared",
            "keep": 1
          },
          {
            "s": "be2",
            "t": "be3",
            "rel": "observed only",
            "label": "observed only: Dr. Lin, Dr. Reyes · 2",
            "mid": "observed: Dr. Lin +1 · 2",
            "shared": [
              "lin",
              "rey"
            ],
            "style": "observed",
            "keep": 1
          }
        ],
        "note": "shared providers, observed minus declared"
      },
      "verify": {
        "mode": "adj",
        "ctx": 1
      },
      "legend": [
        {
          "rel": "declared only",
          "style": "declared"
        },
        {
          "rel": "observed only",
          "style": "observed"
        }
      ]
    },
    {
      "id": "ref.target_target_via_referrer",
      "family": "ref",
      "tier": 2,
      "derivation": "strict",
      "derivationLabel": "strict",
      "viewKind": "projection",
      "parentIds": [
        "ref.referrer_target_bipartite"
      ],
      "parents": [
        "ref.referrer_target_bipartite"
      ],
      "edgeParents": [],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "one-mode",
      "kind": "one-mode",
      "nodeTypes": [
        "Provider",
        "Provider"
      ],
      "via": "referrer",
      "rel": "shared referrer",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": false,
      "weighting": "RA; cosine for substitutes",
      "pruning": "≥ 3 shared referrers; hypergeometric BH; same plan",
      "window": "W12",
      "section": "V2",
      "nodesVia": "Target × Target (referrer)",
      "tellsUs": "Targets j and k are linked when the same referrers send members to both.",
      "tellsUsSource": "handbook",
      "metrics": [
        {
          "name": "Weighted degree (same-specialty)",
          "high": "Number and strength of substitutes. Low = irreplaceable",
          "low": null,
          "meaning": "Number and strength of substitutes. Low = irreplaceable",
          "use": null,
          "caveat": "Behavioral substitutability is not clinical equivalence (pediatric vs adult cardiology, subspecialty)",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Community (Leiden)",
          "high": "A pool of mutually substitutable targets",
          "low": null,
          "meaning": "A pool of mutually substitutable targets",
          "use": null,
          "caveat": "Geography dominates; stratify by county",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "In-network share of the pool",
          "high": "Whether an OON sink has in-network peers",
          "low": null,
          "meaning": "Whether an OON sink has in-network peers",
          "use": null,
          "caveat": "Requires the 2.5 labels per plan",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Betweenness in the projection",
          "high": "A target that bridges two substitute pools",
          "low": null,
          "meaning": "A target that bridges two substitute pools",
          "use": null,
          "caveat": "Rarely decision-relevant",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Capacity proxy of substitutes (in-strength, time-to-visit)",
          "high": "Whether substitutes can absorb more flow",
          "low": null,
          "meaning": "Whether substitutes can absorb more flow",
          "use": null,
          "caveat": "Observed volume is not capacity",
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "ref.referrer_target_bipartite",
      "listedUnder": [
        "ref.referrer_target_bipartite"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "oka",
            "col": "L"
          },
          {
            "id": "lin",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "oka",
            "t": "lin",
            "rel": "shared referrer",
            "label": "Dr. Patel, Dr. Reyes · 2",
            "mid": "Dr. Patel +1 · 2",
            "shared": [
              "pat",
              "rey"
            ],
            "w": 2,
            "keep": 1
          }
        ]
      },
      "verify": {
        "mode": "adj",
        "via": "Provider"
      }
    },
    {
      "id": "ref.referrer_referrer_via_target",
      "family": "ref",
      "tier": 2,
      "derivation": "strict",
      "derivationLabel": "strict",
      "viewKind": "projection",
      "parentIds": [
        "ref.referrer_target_bipartite"
      ],
      "parents": [
        "ref.referrer_target_bipartite"
      ],
      "edgeParents": [],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "one-mode",
      "kind": "one-mode",
      "nodeTypes": [
        "Provider",
        "Provider"
      ],
      "via": "target",
      "rel": "shared target",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": false,
      "weighting": "RA; cosine",
      "pruning": "≥ 2 shared targets with ≥ 3 members each; p99 in-degree targets out",
      "window": "W12",
      "section": "V3",
      "nodesVia": "Referrer × Referrer (target)",
      "tellsUs": "Referrers r and s are linked when they send members to the same targets. That captures a shared referral habit or culture, often the same system, IPA, or hospital medical staff.",
      "tellsUsSource": "handbook",
      "metrics": [
        {
          "name": "Community",
          "high": "A referral cohort; the unit for outreach and steerage education",
          "low": null,
          "meaning": "A referral cohort; the unit for outreach and steerage education",
          "use": null,
          "caveat": "Geography dominates; residualize by county",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Cohort leakage rate vs member referrer's leakage",
          "high": "Whether leakage is a cohort habit or an individual one",
          "low": null,
          "meaning": "Whether leakage is a cohort habit or an individual one",
          "use": null,
          "caveat": "Requires plan-specific labels",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Tight cluster of low-volume referrers through one uncommon target (DME, lab, home health, imaging)",
          "high": "Funnel pattern: an SIU lead",
          "low": null,
          "meaning": "Funnel pattern: an SIU lead",
          "use": null,
          "caveat": "Small rural cohorts look similar; check the residual and same-owner flags",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Weighted degree / eigenvector within the cohort",
          "high": "Referrers whose habits typify the cohort (candidate peer champions, A)",
          "low": null,
          "meaning": "Referrers whose habits typify the cohort (candidate peer champions, A)",
          "use": null,
          "caveat": "Influence is not observed, only similarity",
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "ref.referrer_target_bipartite",
      "listedUnder": [
        "ref.referrer_target_bipartite"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "pat",
            "col": "L"
          },
          {
            "id": "lin",
            "col": "L"
          },
          {
            "id": "oka",
            "col": "R"
          },
          {
            "id": "rey",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "pat",
            "t": "oka",
            "rel": "shared target",
            "label": "Dr. Lin",
            "shared": [
              "lin"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "pat",
            "t": "lin",
            "rel": "shared target",
            "label": "Dr. Okafor",
            "shared": [
              "oka"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "pat",
            "t": "rey",
            "rel": "shared target",
            "label": "Dr. Okafor, Dr. Lin · 2",
            "mid": "Dr. Okafor +1 · 2",
            "shared": [
              "oka",
              "lin"
            ],
            "w": 2,
            "keep": 1
          },
          {
            "s": "oka",
            "t": "rey",
            "rel": "shared target",
            "label": "Dr. Lin",
            "shared": [
              "lin"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "lin",
            "t": "rey",
            "rel": "shared target",
            "label": "Dr. Okafor",
            "shared": [
              "oka"
            ],
            "w": 1,
            "keep": 1
          }
        ]
      },
      "verify": {
        "mode": "adj",
        "via": "Provider"
      }
    },
    {
      "id": "ref.be_be_flow",
      "family": "ref",
      "tier": 3,
      "derivation": "quotient",
      "derivationLabel": "quotient",
      "viewKind": "flow",
      "parentIds": [
        "ref.base_refers_to"
      ],
      "parents": [
        "ref.base_refers_to"
      ],
      "edgeParents": [],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "flow",
      "kind": "flow",
      "nodeTypes": [
        "BillingEntity",
        "BillingEntity"
      ],
      "via": null,
      "rel": "referral flow",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": true,
      "restricted": false,
      "weighting": "Members; paid; row-normalized",
      "pruning": "None",
      "window": "W12",
      "section": "V4",
      "nodesVia": "BE or System → BE or System (level)",
      "tellsUs": "Members referred from providers billing under entity (or system) A to providers billing under B. The source entity is the referrer's claim BILLED_BY nearest the referral; the target entity is the target claim's BILLED_BY.",
      "tellsUsSource": "handbook",
      "metrics": [
        {
          "name": "Retention (self-loop share)",
          "high": "How much of a system's referral flow stays internal",
          "low": null,
          "meaning": "How much of a system's referral flow stays internal",
          "use": null,
          "caveat": "Integrated systems legitimately retain; compare peers",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Export share to OON systems, per plan",
          "high": "System-level leakage",
          "low": null,
          "meaning": "System-level leakage",
          "use": null,
          "caveat": "Depends on the 2.5 labels",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Dependence F[A,B]",
          "high": "Share of A's outflow going to B",
          "low": null,
          "meaning": "Share of A's outflow going to B",
          "use": null,
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Inbound dependence",
          "high": "Share of B's referred volume coming from A",
          "low": null,
          "meaning": "Share of B's referred volume coming from A",
          "use": null,
          "caveat": "Contract leverage runs both ways",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "PageRank / in-strength",
          "high": "Regional magnet systems",
          "low": null,
          "meaning": "Regional magnet systems",
          "use": null,
          "caveat": "Size-driven; residualize on size",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Edge betweenness",
          "high": "System pairs that bridge markets",
          "low": null,
          "meaning": "System pairs that bridge markets",
          "use": null,
          "caveat": "Small graph; few distinct values",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Reciprocity between systems",
          "high": "Mutual referral partnerships",
          "low": null,
          "meaning": "Mutual referral partnerships",
          "use": null,
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Infomap at system level",
          "high": "Multi-system markets",
          "low": null,
          "meaning": "Multi-system markets",
          "use": null,
          "caveat": "Coarse",
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "ref.base_refers_to",
      "listedUnder": [
        "ref.base_refers_to"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "be1",
            "col": "L"
          },
          {
            "id": "be2",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "be1",
            "t": "be2",
            "rel": "referral flow",
            "label": "Member M-104",
            "mid": "M-104",
            "shared": [
              "m104"
            ],
            "w": 1,
            "dir": 1,
            "keep": 1
          },
          {
            "s": "be2",
            "t": "be1",
            "rel": "referral flow",
            "label": "M-387, M-412 · 2",
            "mid": "M-387 +1 · 2",
            "shared": [
              "m387",
              "m412"
            ],
            "w": 2,
            "dir": 1,
            "keep": 1
          }
        ],
        "note": "within-TIN referrals not drawn"
      },
      "verify": {
        "mode": "group",
        "members": {
          "be1": [
            "pat",
            "oka"
          ],
          "be2": [
            "lin",
            "rey"
          ]
        },
        "ctx": 1
      }
    },
    {
      "id": "ref.specgrp_specgrp_flow",
      "family": "ref",
      "tier": 3,
      "derivation": "quotient",
      "derivationLabel": "quotient",
      "viewKind": "flow",
      "parentIds": [
        "ref.base_refers_to"
      ],
      "parents": [
        "ref.base_refers_to"
      ],
      "edgeParents": [],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "flow",
      "kind": "flow",
      "nodeTypes": [
        "SpecialtyGroup",
        "SpecialtyGroup"
      ],
      "via": null,
      "rel": "referral flow",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": true,
      "restricted": false,
      "weighting": "Members, row-normalized per plan, county type, LOB",
      "pruning": "None",
      "window": "W12",
      "section": "V5",
      "nodesVia": "SpecialtyGroup → SpecialtyGroup",
      "tellsUs": "Referral flow between specialty groups. This is a small, dense graph of about 40–80 nodes.",
      "tellsUsSource": "handbook",
      "metrics": [
        {
          "name": "Row entropy",
          "high": "How diverse a specialty's referral destinations are",
          "low": null,
          "meaning": "How diverse a specialty's referral destinations are",
          "use": null,
          "caveat": "Volume-sensitive",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Markov stationary distribution",
          "high": "Long-run share of referred care by specialty",
          "low": null,
          "meaning": "Long-run share of referred care by specialty",
          "use": null,
          "caveat": "Assumes a homogeneous chain",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Deviation from the peer pathway matrix (other counties, state, LOB)",
          "high": "Unusual pathways, for example PCP→pain management→DME (A: illustrative)",
          "low": null,
          "meaning": "Unusual pathways, for example PCP→pain management→DME (A: illustrative)",
          "use": null,
          "caveat": "Need adjustment from 05",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Self-loop share",
          "high": "Same-specialty referrals: second opinions, subspecialty",
          "low": null,
          "meaning": "Same-specialty referrals: second opinions, subspecialty",
          "use": null,
          "caveat": "Taxonomy granularity",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "OON share per specialty pair",
          "high": "Which pathways leak",
          "low": null,
          "meaning": "Which pathways leak",
          "use": null,
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "ref.base_refers_to",
      "listedUnder": [
        "ref.base_refers_to"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "sgPCP",
            "col": "L"
          },
          {
            "id": "sgOrt",
            "col": "L"
          },
          {
            "id": "sgCar",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "sgPCP",
            "t": "sgCar",
            "rel": "referral flow",
            "label": "M-104, M-221 +1 · 3",
            "mid": "M-104 +2 · 3",
            "shared": [
              "m104",
              "m221",
              "m387"
            ],
            "w": 3,
            "dir": 1,
            "keep": 1
          },
          {
            "s": "sgPCP",
            "t": "sgOrt",
            "rel": "referral flow",
            "label": "M-104, M-412 · 2",
            "mid": "M-104 +1 · 2",
            "shared": [
              "m104",
              "m412"
            ],
            "w": 2,
            "dir": 1,
            "keep": 1
          },
          {
            "s": "sgCar",
            "t": "sgOrt",
            "rel": "referral flow",
            "label": "Member M-104",
            "mid": "M-104",
            "shared": [
              "m104"
            ],
            "w": 1,
            "dir": 1,
            "keep": 1
          },
          {
            "s": "sgOrt",
            "t": "sgCar",
            "rel": "referral flow",
            "label": "Member M-412",
            "mid": "M-412",
            "shared": [
              "m412"
            ],
            "w": 1,
            "dir": 1,
            "keep": 1
          }
        ]
      },
      "verify": {
        "mode": "group",
        "members": {
          "sgPCP": [
            "pat",
            "rey"
          ],
          "sgCar": [
            "oka"
          ],
          "sgOrt": [
            "lin"
          ]
        },
        "ctx": 1
      }
    },
    {
      "id": "ref.county_county_flow",
      "family": "ref",
      "tier": 3,
      "derivation": "quotient",
      "derivationLabel": "quotient",
      "viewKind": "flow",
      "parentIds": [
        "ref.base_refers_to"
      ],
      "parents": [
        "ref.base_refers_to"
      ],
      "edgeParents": [],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "flow",
      "kind": "flow",
      "nodeTypes": [
        "County",
        "County"
      ],
      "via": null,
      "rel": "referral flow",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": true,
      "restricted": false,
      "weighting": "Members by specialty; distance variant",
      "pruning": "By specialty",
      "window": "W12",
      "section": "V6",
      "nodesVia": "County → County",
      "tellsUs": "Two variants:",
      "tellsUsSource": "handbook",
      "metrics": [
        {
          "name": "Self-sufficiency (self-loop share) per specialty",
          "high": "Share of a county's referred specialty care delivered in-county",
          "low": null,
          "meaning": "Share of a county's referred specialty care delivered in-county",
          "use": null,
          "caveat": "Small counties are expected to export",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Export share / import share",
          "high": "Travel for care; regional hub counties",
          "low": null,
          "meaning": "Travel for care; regional hub counties",
          "use": null,
          "caveat": "Border counties export across state lines",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "In-network share by county × specialty",
          "high": "Where the plan's network fails locally",
          "low": null,
          "meaning": "Where the plan's network fails locally",
          "use": null,
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Infomap modules",
          "high": "Empirical care markets. Compare with Dartmouth Atlas hospital referral regions, which were built from where patients went for tertiary care (Dartmouth Atlas)",
          "low": null,
          "meaning": "Empirical care markets. Compare with Dartmouth Atlas hospital referral regions, which were built from where patients went for tertiary care (Dartmouth Atlas)",
          "use": null,
          "caveat": "Need-specific markets differ by specialty",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Out-of-state flow",
          "high": "Need for cross-border contracts",
          "low": null,
          "meaning": "Need for cross-border contracts",
          "use": null,
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "ref.base_refers_to",
      "listedUnder": [
        "ref.base_refers_to"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "co1",
            "col": "L"
          },
          {
            "id": "co2",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "co1",
            "t": "co2",
            "rel": "referral flow",
            "label": "Member M-104",
            "mid": "M-104",
            "shared": [
              "m104"
            ],
            "w": 1,
            "dir": 1,
            "keep": 1
          },
          {
            "s": "co2",
            "t": "co1",
            "rel": "referral flow",
            "label": "M-387, M-412 · 2",
            "mid": "M-387 +1 · 2",
            "shared": [
              "m387",
              "m412"
            ],
            "w": 2,
            "dir": 1,
            "keep": 1
          }
        ],
        "note": "within-county referrals not drawn"
      },
      "verify": {
        "mode": "group",
        "members": {
          "co1": [
            "pat",
            "oka"
          ],
          "co2": [
            "lin",
            "rey"
          ]
        },
        "ctx": 1
      }
    },
    {
      "id": "ref.plan_innet_subgraph",
      "family": "ref",
      "tier": 3,
      "derivation": "induced_subgraph",
      "derivationLabel": "induced subgraph",
      "viewKind": "subgraph",
      "parentIds": [
        "ref.base_refers_to",
        "ref.prov_plan_participation"
      ],
      "parents": [
        "ref.base_refers_to",
        "ref.prov_plan_participation"
      ],
      "edgeParents": [],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "directed-unipartite",
      "kind": "directed-unipartite",
      "nodeTypes": [
        "Provider",
        "Provider"
      ],
      "via": null,
      "rel": "REFERS_TO in network",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": true,
      "restricted": false,
      "weighting": "Members of the plan",
      "pruning": "Base pruning for structure; unpruned for scenarios",
      "window": "W12",
      "section": "V7",
      "nodesVia": "Provider → Provider in network per plan",
      "tellsUs": "Provider → Provider in network per plan. Weighting: Members of the plan",
      "tellsUsSource": "schema notes",
      "metrics": [
        {
          "name": "Retained flow share",
          "high": "Share of P's referral flow captured inside the subgraph",
          "low": null,
          "meaning": "Share of P's referral flow captured inside the subgraph",
          "use": null,
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Components vs the full graph",
          "high": "Whether the contracted network fragments the actual care flow",
          "low": null,
          "meaning": "Whether the contracted network fragments the actual care flow",
          "use": null,
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Dominators / articulation points per county × specialty",
          "high": "Single points of failure in P's network",
          "low": null,
          "meaning": "Single points of failure in P's network",
          "use": null,
          "caveat": "Pruning-sensitive",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Boundary in-strength (OON targets)",
          "high": "P's leakage sinks",
          "low": null,
          "meaning": "P's leakage sinks",
          "use": null,
          "caveat": "Split by OON class",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Shortest path / distance from assigned PCP to in-network specialty S",
          "high": "Per-member in-network access",
          "low": null,
          "meaning": "Per-member in-network access",
          "use": null,
          "caveat": "Geography quality",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Reachable specialties per county",
          "high": "Specialty coverage observed in flow, not just on the roster",
          "low": null,
          "meaning": "Specialty coverage observed in flow, not just on the roster",
          "use": null,
          "caveat": "Unused specialties are invisible",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Isolated in-network providers",
          "high": "Paper-network candidates",
          "low": null,
          "meaning": "Paper-network candidates",
          "use": null,
          "caveat": "They may serve walk-in or self-referred volume, which is not referral flow",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Per-plan PageRank",
          "high": "Where P's members' care flows",
          "low": null,
          "meaning": "Where P's members' care flows",
          "use": null,
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "ref.base_refers_to",
      "listedUnder": [
        "ref.base_refers_to"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "pat",
            "col": "L"
          },
          {
            "id": "lin",
            "col": "L"
          },
          {
            "id": "oka",
            "col": "R"
          },
          {
            "id": "rey",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "pat",
            "t": "oka",
            "rel": "in network",
            "label": "in-network MCD-TX · 2 members",
            "mid": "MCD-TX · 2",
            "shared": [
              "plTX"
            ],
            "w": 2,
            "dir": 1,
            "keep": 1
          },
          {
            "s": "pat",
            "t": "lin",
            "rel": "in network",
            "label": "in-network MCD-TX · 1 member",
            "mid": "MCD-TX · 1",
            "shared": [
              "plTX"
            ],
            "w": 1,
            "dir": 1,
            "keep": 1
          },
          {
            "s": "oka",
            "t": "lin",
            "rel": "in network",
            "label": "in-network MCD-TX · 1 member",
            "mid": "MCD-TX · 1",
            "shared": [
              "plTX"
            ],
            "w": 1,
            "dir": 1,
            "keep": 1
          },
          {
            "s": "rey",
            "t": "lin",
            "rel": "in network",
            "label": "in-network DSNP-TX · 1 member",
            "mid": "DSNP-TX · 1",
            "shared": [
              "plDS"
            ],
            "w": 1,
            "dir": 1,
            "keep": 1
          }
        ],
        "note": "REFERS_TO kept when the target is in the member's plan network"
      },
      "verify": {
        "mode": "adj",
        "ctx": 1
      }
    },
    {
      "id": "ref.prov_plan_participation",
      "family": "ref",
      "tier": 2,
      "derivation": "cross_mode",
      "derivationLabel": "cross-mode",
      "viewKind": "projection",
      "parentIds": [
        "virtual:ref.base_prov_be_plan"
      ],
      "parents": [],
      "edgeParents": [],
      "virtualParents": [
        "ref.base_prov_be_plan"
      ],
      "parentNotes": null,
      "shape": "bipartite",
      "kind": "bipartite",
      "nodeTypes": [
        "Provider",
        "Plan"
      ],
      "via": "BillingEntity",
      "rel": "PARTICIPATES_IN via BE",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": false,
      "weighting": "Contracted; flow-weighted",
      "pruning": "None",
      "window": "SNAP and W12",
      "section": "V8",
      "nodesVia": "Provider × Plan (BillingEntity)",
      "tellsUs": "Provider × Plan (BillingEntity). Weighting: Contracted; flow-weighted",
      "tellsUsSource": "schema notes",
      "metrics": [
        {
          "name": "Provider degree",
          "high": "Number of plans the provider participates in (breadth)",
          "low": null,
          "meaning": "Number of plans the provider participates in (breadth)",
          "use": null,
          "caveat": "Counts state × product combinations",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Plan degree (roster)",
          "high": "Network size",
          "low": null,
          "meaning": "Network size",
          "use": null,
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Plan degree (flow-weighted)",
          "high": "Network actually used",
          "low": null,
          "meaning": "Network actually used",
          "use": null,
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Ghost participation",
          "high": "Contracted, but zero P-member flow in 12 months",
          "low": null,
          "meaning": "Contracted, but zero P-member flow in 12 months",
          "use": null,
          "caveat": "May be appropriate (rare specialties)",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Flow without participation",
          "high": "P-member flow with no contract (the OON_NONPAR mass)",
          "low": null,
          "meaning": "P-member flow with no contract (the OON_NONPAR mass)",
          "use": null,
          "caveat": "Recruitment target list",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Participation via multiple entities",
          "high": "The provider is IN through one TIN and OON through another",
          "low": null,
          "meaning": "The provider is IN through one TIN and OON through another",
          "use": null,
          "caveat": "Source of OON_WRONG_TIN",
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "ref.base_refers_to",
      "listedUnder": [
        "ref.base_refers_to"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "pat",
            "col": "L"
          },
          {
            "id": "oka",
            "col": "L"
          },
          {
            "id": "lin",
            "col": "L"
          },
          {
            "id": "rey",
            "col": "L"
          },
          {
            "id": "plTX",
            "col": "R"
          },
          {
            "id": "plDS",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "pat",
            "t": "plTX",
            "rel": "PARTICIPATES_IN via BE",
            "label": "PARTICIPATES_IN via TIN 74-1102",
            "mid": "via TIN 74-1102",
            "short": "74-1102",
            "shared": [
              "be1"
            ],
            "keep": 1
          },
          {
            "s": "oka",
            "t": "plTX",
            "rel": "PARTICIPATES_IN via BE",
            "label": "PARTICIPATES_IN via TIN 74-1102",
            "mid": "via TIN 74-1102",
            "short": "74-1102",
            "shared": [
              "be1"
            ],
            "keep": 1
          },
          {
            "s": "lin",
            "t": "plTX",
            "rel": "PARTICIPATES_IN via BE",
            "label": "PARTICIPATES_IN via TIN 31-5580",
            "mid": "via TIN 31-5580",
            "short": "31-5580",
            "shared": [
              "be2"
            ],
            "keep": 1
          },
          {
            "s": "lin",
            "t": "plDS",
            "rel": "PARTICIPATES_IN via BE",
            "label": "PARTICIPATES_IN via TIN 31-5580",
            "mid": "via TIN 31-5580",
            "short": "31-5580",
            "shared": [
              "be2"
            ],
            "keep": 1
          },
          {
            "s": "rey",
            "t": "plTX",
            "rel": "PARTICIPATES_IN via BE",
            "label": "PARTICIPATES_IN via TIN 31-5580",
            "mid": "via TIN 31-5580",
            "short": "31-5580",
            "shared": [
              "be2"
            ],
            "keep": 1
          },
          {
            "s": "rey",
            "t": "plDS",
            "rel": "PARTICIPATES_IN via BE",
            "label": "PARTICIPATES_IN via TIN 31-5580",
            "mid": "via TIN 31-5580",
            "short": "31-5580",
            "shared": [
              "be2"
            ],
            "keep": 1
          }
        ]
      },
      "verify": {
        "mode": "adj",
        "ctx": 1
      }
    },
    {
      "id": "ref.plan_plan_via_prov",
      "family": "ref",
      "tier": 2,
      "derivation": "strict",
      "derivationLabel": "strict",
      "viewKind": "projection",
      "parentIds": [
        "ref.prov_plan_participation",
        "ref.base_refers_to"
      ],
      "parents": [
        "ref.prov_plan_participation",
        "ref.base_refers_to"
      ],
      "edgeParents": [],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "one-mode",
      "kind": "one-mode",
      "nodeTypes": [
        "Plan",
        "Plan"
      ],
      "via": "Provider",
      "rel": "shared Provider",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": false,
      "weighting": "Roster and flow-weighted overlap; containment",
      "pruning": "None",
      "window": "SNAP and W12",
      "section": "V10",
      "nodesVia": "Plan × Plan (Provider)",
      "tellsUs": "Plans A and B share contracted providers. Two weights:",
      "tellsUsSource": "handbook",
      "metrics": [
        {
          "name": "Overlap matrix",
          "high": "Footprint similarity across products and states",
          "low": null,
          "meaning": "Footprint similarity across products and states",
          "use": null,
          "caveat": "Roster-only overlap overstates usable overlap",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Flow-weighted containment A→B",
          "high": "How much of A's real care would remain in-network under B",
          "low": null,
          "meaning": "How much of A's real care would remain in-network under B",
          "use": null,
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "D-SNP × Medicaid flow containment in the same state",
          "high": "Integration of the dual network",
          "low": null,
          "meaning": "Integration of the dual network",
          "use": null,
          "caveat": "Only meaningful where the plan holds both sides (A)",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Clustering of plans",
          "high": "Enterprise contracting groups (multi-state systems)",
          "low": null,
          "meaning": "Enterprise contracting groups (multi-state systems)",
          "use": null,
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "ref.base_refers_to",
      "listedUnder": [
        "ref.base_refers_to"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "plTX",
            "col": "L"
          },
          {
            "id": "plDS",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "plTX",
            "t": "plDS",
            "rel": "shared Provider",
            "label": "Dr. Lin, Dr. Reyes · 2",
            "mid": "Dr. Lin +1 · 2",
            "shared": [
              "lin",
              "rey"
            ],
            "w": 2,
            "keep": 1
          }
        ]
      },
      "verify": {
        "mode": "adj",
        "ctx": 1,
        "via": "Provider",
        "rels": [
          "IN_NETWORK"
        ],
        "complete": 1
      }
    },
    {
      "id": "ref.member_chains",
      "family": "ref",
      "tier": 3,
      "derivation": "temporal",
      "derivationLabel": "temporal",
      "viewKind": "temporal",
      "parentIds": [
        "edge:REFERS_TO"
      ],
      "parents": [],
      "edgeParents": [
        "REFERS_TO"
      ],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "one-mode",
      "kind": "one-mode",
      "nodeTypes": [
        "Provider"
      ],
      "via": null,
      "rel": "next in chain",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": true,
      "restricted": false,
      "weighting": "Members per path",
      "pruning": "path_patterns",
      "window": "W12",
      "section": "V11",
      "nodesVia": "Ordered provider sequences per episode",
      "tellsUs": "Ordered provider sequences per episode. Weighting: Members per path",
      "tellsUsSource": "schema notes",
      "metrics": [
        {
          "name": "Chain length",
          "high": "Depth of referral cascades",
          "low": null,
          "meaning": "Depth of referral cascades",
          "use": null,
          "caveat": "Linkage errors compound with length",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Flow-through share per node",
          "high": "Share of multi-hop chains passing through the node: true gatekeepers",
          "low": null,
          "meaning": "Share of multi-hop chains passing through the node: true gatekeepers",
          "use": null,
          "caveat": "Long chains are rare",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Loop presence (repeat provider within an episode)",
          "high": "Ping-pong, unresolved care",
          "low": null,
          "meaning": "Ping-pong, unresolved care",
          "use": null,
          "caveat": "Planned follow-up looks like a loop; require a specialist-to-specialist hop",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Hop at OON exit",
          "high": "Where members leave the network (root cause of leakage)",
          "low": null,
          "meaning": "Where members leave the network (root cause of leakage)",
          "use": null,
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Time per hop",
          "high": "Where delay accumulates",
          "low": null,
          "meaning": "Where delay accumulates",
          "use": null,
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "ref.base_refers_to",
      "listedUnder": [
        "ref.base_refers_to"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "pat",
            "col": "L"
          },
          {
            "id": "lin",
            "col": "L"
          },
          {
            "id": "oka",
            "col": "R"
          },
          {
            "id": "rey",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "pat",
            "t": "oka",
            "rel": "next in chain",
            "label": "then → (M-104, M-221) · 2",
            "mid": "then → (M-104 +1) · 2",
            "shared": [
              "m104",
              "m221"
            ],
            "w": 2,
            "dir": 1,
            "keep": 1
          },
          {
            "s": "oka",
            "t": "lin",
            "rel": "next in chain",
            "label": "then → (M-104)",
            "shared": [
              "m104"
            ],
            "w": 1,
            "dir": 1,
            "keep": 1
          },
          {
            "s": "lin",
            "t": "oka",
            "rel": "next in chain",
            "label": "then → (M-412)",
            "shared": [
              "m412"
            ],
            "w": 1,
            "dir": 1,
            "keep": 1
          },
          {
            "s": "rey",
            "t": "oka",
            "rel": "next in chain",
            "label": "then → (M-387)",
            "shared": [
              "m387"
            ],
            "w": 1,
            "dir": 1,
            "keep": 1
          },
          {
            "s": "rey",
            "t": "lin",
            "rel": "next in chain",
            "label": "then → (M-412)",
            "shared": [
              "m412"
            ],
            "w": 1,
            "dir": 1,
            "keep": 1
          }
        ],
        "note": "ordered provider sequence per member episode"
      },
      "verify": {
        "mode": "adj",
        "ctx": 1,
        "token": "then →"
      }
    },
    {
      "id": "ref.pcp_referrer_concordance",
      "family": "ref",
      "tier": 2,
      "derivation": "mixed_relation",
      "derivationLabel": "mixed-relation",
      "viewKind": "flow",
      "parentIds": [
        "care.base_mem_prov",
        "edge:REFERS_TO"
      ],
      "parents": [
        "care.base_mem_prov"
      ],
      "edgeParents": [
        "REFERS_TO"
      ],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "directed-unipartite",
      "kind": "directed-unipartite",
      "nodeTypes": [
        "Provider",
        "Provider"
      ],
      "via": null,
      "rel": "assigned PCP → referrer",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": true,
      "restricted": false,
      "weighting": "Distinct members",
      "pruning": "PCP panels ≥ 50",
      "window": "W12",
      "section": "V12",
      "nodesVia": "Assigned PCP → actual referrer",
      "tellsUs": "Assigned PCP → actual referrer. Weighting: Distinct members",
      "tellsUsSource": "schema notes",
      "metrics": [
        {
          "name": "Concordance rate per assigned PCP (residualized by panel)",
          "high": "Whether the PCP functions as the referral hub for the panel",
          "low": null,
          "meaning": "Whether the PCP functions as the referral hub for the panel",
          "use": null,
          "caveat": "M1 default-fill with the assigned PCP inflates concordance. Check against M3",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Shadow PCPs (non-assigned providers who refer many of another PCP's panel)",
          "high": "Urgent care, FQHC, or specialists acting as the medical home",
          "low": null,
          "meaning": "Urgent care, FQHC, or specialists acting as the medical home",
          "use": null,
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Panel leakage",
          "high": "OON referral share of a PCP's assigned panel, wherever the referral originated",
          "low": null,
          "meaning": "OON referral share of a PCP's assigned panel, wherever the referral originated",
          "use": null,
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "ref.base_refers_to",
      "listedUnder": [
        "ref.base_refers_to"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "pat",
            "col": "L"
          },
          {
            "id": "lin",
            "col": "L"
          },
          {
            "id": "oka",
            "col": "R"
          },
          {
            "id": "rey",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "pat",
            "t": "oka",
            "rel": "assigned PCP → referrer",
            "label": "Member M-104",
            "mid": "M-104",
            "shared": [
              "m104"
            ],
            "w": 1,
            "dir": 1,
            "keep": 1
          },
          {
            "s": "pat",
            "t": "rey",
            "rel": "assigned PCP → referrer",
            "label": "Member M-387",
            "mid": "M-387",
            "shared": [
              "m387"
            ],
            "w": 1,
            "dir": 1,
            "keep": 1
          },
          {
            "s": "rey",
            "t": "lin",
            "rel": "assigned PCP → referrer",
            "label": "Member M-412",
            "mid": "M-412",
            "shared": [
              "m412"
            ],
            "w": 1,
            "dir": 1,
            "keep": 1
          }
        ],
        "note": "only referrals made by someone other than the assigned PCP"
      },
      "verify": {
        "mode": "adj",
        "ctx": 1
      }
    },
    {
      "id": "ref.snapshot_scenario_diff",
      "family": "ref",
      "tier": 3,
      "derivation": "diff",
      "derivationLabel": "diff",
      "viewKind": "diff_view",
      "parentIds": [
        "ref.base_refers_to",
        "ref.plan_innet_subgraph"
      ],
      "parents": [
        "ref.base_refers_to",
        "ref.plan_innet_subgraph"
      ],
      "edgeParents": [],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "diff",
      "kind": "diff",
      "nodeTypes": [
        "Provider"
      ],
      "via": "snapshot or scenario",
      "rel": "REFERS_TO, snapshot A vs B",
      "relDiff": [
        "as of snapshot A",
        "as of snapshot B"
      ],
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": false,
      "weighting": "Edge and rank deltas",
      "pruning": "View over projection_edges, node_metrics, v_scenario_delta",
      "window": "as-of pairs",
      "section": "V13",
      "nodesVia": "Graph pairs (snapshot or scenario)",
      "tellsUs": "Graph pairs (snapshot or scenario). Weighting: Edge and rank deltas",
      "tellsUsSource": "schema notes",
      "metrics": [
        {
          "name": "Edge churn",
          "high": "Stability of referral relationships",
          "low": null,
          "meaning": "Stability of referral relationships",
          "use": null,
          "caveat": "Overlapping windows are autocorrelated",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Flow redistribution after a historical contract termination",
          "high": "A natural experiment: did flow go to the V2 substitutes as predicted?",
          "low": null,
          "meaning": "A natural experiment: did flow go to the V2 substitutes as predicted?",
          "use": null,
          "caveat": "Requires known termination dates",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "OON share drift",
          "high": "Leakage trend",
          "low": null,
          "meaning": "Leakage trend",
          "use": null,
          "caveat": "Runout",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Sudden new concentration",
          "high": "An SIU trigger",
          "low": null,
          "meaning": "An SIU trigger",
          "use": null,
          "caveat": "Practice acquisitions look similar; check 02",
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "ref.base_refers_to",
      "listedUnder": [
        "ref.base_refers_to"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "pat",
            "col": "L"
          },
          {
            "id": "lin",
            "col": "L"
          },
          {
            "id": "oka",
            "col": "R"
          },
          {
            "id": "rey",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "pat",
            "t": "oka",
            "rel": "snapshot diff",
            "label": "1 → 2 members",
            "dir": 1,
            "style": "both",
            "keep": 1
          },
          {
            "s": "pat",
            "t": "lin",
            "rel": "snapshot diff",
            "label": "unchanged · 1 member",
            "mid": "unchanged",
            "dir": 1,
            "style": "both",
            "keep": 1
          },
          {
            "s": "oka",
            "t": "lin",
            "rel": "snapshot diff",
            "label": "unchanged · 1 member",
            "mid": "unchanged",
            "dir": 1,
            "style": "both",
            "keep": 1
          },
          {
            "s": "lin",
            "t": "oka",
            "rel": "snapshot diff",
            "label": "added in B · 1 member",
            "mid": "added in B",
            "dir": 1,
            "style": "added",
            "keep": 1
          },
          {
            "s": "rey",
            "t": "pat",
            "rel": "snapshot diff",
            "label": "dropped in B · 1 member",
            "mid": "dropped in B",
            "dir": 1,
            "style": "dropped",
            "keep": 1
          },
          {
            "s": "rey",
            "t": "oka",
            "rel": "snapshot diff",
            "label": "added in B · 1 member",
            "mid": "added in B",
            "dir": 1,
            "style": "added",
            "keep": 1
          },
          {
            "s": "rey",
            "t": "lin",
            "rel": "snapshot diff",
            "label": "unchanged · 1 member",
            "mid": "unchanged",
            "dir": 1,
            "style": "both",
            "keep": 1
          }
        ],
        "note": "snapshot A = prior quarter, B = current"
      },
      "verify": {
        "mode": "score",
        "token": "→|unchanged|added|dropped"
      }
    },
    {
      "id": "ref.prov_prov_symmetrized",
      "family": "ref",
      "tier": 3,
      "derivation": "symmetrization",
      "derivationLabel": "symmetrization",
      "viewKind": "transform",
      "parentIds": [
        "ref.base_refers_to"
      ],
      "parents": [
        "ref.base_refers_to"
      ],
      "edgeParents": [],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "one-mode",
      "kind": "one-mode",
      "nodeTypes": [
        "Provider",
        "Provider"
      ],
      "via": null,
      "rel": "REFERS_TO, both ways",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": false,
      "weighting": "w_ij + w_ji",
      "pruning": "Algorithm support only; in memory",
      "window": "W12",
      "section": "V14",
      "nodesVia": "Provider × Provider",
      "tellsUs": "Provider × Provider. Weighting: w_ij + w_ji",
      "tellsUsSource": "schema notes",
      "metrics": [],
      "base": "ref.base_refers_to",
      "listedUnder": [
        "ref.base_refers_to"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "pat",
            "col": "L"
          },
          {
            "id": "lin",
            "col": "L"
          },
          {
            "id": "oka",
            "col": "R"
          },
          {
            "id": "rey",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "pat",
            "t": "oka",
            "rel": "both ways",
            "label": "2 + 0 = 2 members",
            "mid": "2 + 0 = 2",
            "w": 2,
            "keep": 1
          },
          {
            "s": "pat",
            "t": "lin",
            "rel": "both ways",
            "label": "1 + 0 = 1 member",
            "mid": "1 + 0 = 1",
            "w": 1,
            "keep": 1
          },
          {
            "s": "oka",
            "t": "lin",
            "rel": "both ways",
            "label": "1 + 1 = 2 members",
            "mid": "1 + 1 = 2",
            "w": 2,
            "keep": 1
          },
          {
            "s": "oka",
            "t": "rey",
            "rel": "both ways",
            "label": "0 + 1 = 1 member",
            "mid": "0 + 1 = 1",
            "w": 1,
            "keep": 1
          },
          {
            "s": "lin",
            "t": "rey",
            "rel": "both ways",
            "label": "0 + 1 = 1 member",
            "mid": "0 + 1 = 1",
            "w": 1,
            "keep": 1
          }
        ],
        "note": "w(a→b) + w(b→a)"
      },
      "verify": {
        "mode": "score",
        "token": "="
      }
    },
    {
      "id": "pp.prov_prov_via_proc",
      "family": "pp",
      "tier": 2,
      "derivation": "strict",
      "derivationLabel": "strict",
      "viewKind": "projection",
      "parentIds": [
        "pp.base_prov_proc"
      ],
      "parents": [
        "pp.base_prov_proc"
      ],
      "edgeParents": [],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "one-mode",
      "kind": "one-mode",
      "nodeTypes": [
        "Provider",
        "Provider"
      ],
      "via": "Procedure",
      "rel": "shared Procedure",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": false,
      "weighting": "TF-IDF cosine (members tf); variants a–d",
      "pruning": "E/M collapsed; stop-list > 30%; support ≥ 5 providers; mutual kNN k = 15 ∩ backbone FDR 1%",
      "window": "W12 (CQ drift)",
      "section": "4.1",
      "nodesVia": "Provider × Provider (Procedure)",
      "tellsUs": "Two rendering providers spend their work on similar services, after discounting ubiquitous codes. Not shared patients — that is 01-care-network.md.",
      "tellsUsSource": "handbook",
      "metrics": [
        {
          "name": "Weighted degree / significant-neighbor count",
          "high": "Many behavioral twins; mainstream practice style",
          "low": "Idiosyncratic billing",
          "meaning": null,
          "use": "Low = outlier candidate",
          "caveat": "Niche subspecialists also have few twins. Mutual kNN caps the neighbor count at k = 15 by construction, so read the similarity mass or the backbone-only count, not raw degree",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Typicality to declared peer centroid",
          "high": "Behaves like stated specialty",
          "low": "Outside peer group",
          "meaning": null,
          "use": "UC 5.1, 5.3",
          "caveat": "Heterogeneous specialties (internal medicine, NPs) have low typicality by construction",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Local clustering coefficient",
          "high": "Embedded in a coherent clique of similar providers",
          "low": "Bridges styles",
          "meaning": null,
          "use": "Coherent peer groups for benchmarking",
          "caveat": "Inflated by kNN symmetrization",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Community (Leiden on backbone; Traag et al. 2019)",
          "high": "—",
          "low": "—",
          "meaning": null,
          "use": "Empirical practice style; peer group for second-frame residuals; input to 4.10",
          "caveat": "Resolution choice changes communities; report consensus stability over bootstraps",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Betweenness",
          "high": "Straddles two practice styles",
          "low": "Inside one",
          "meaning": null,
          "use": "Multi-specialty generalists; providers migrating into a new service line (compare windows)",
          "caveat": "Highly sensitive to k",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Eigenvector / PageRank",
          "high": "Archetypal member of a large style",
          "low": "Peripheral",
          "meaning": null,
          "use": "Selecting exemplar providers for community cards",
          "caveat": "Weak signal; tracks community size",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "k-core",
          "high": "Mainstream core of a style",
          "low": "Fringe",
          "meaning": null,
          "use": "Core members define the community profile",
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Pair similarity vs cell-pair expectation",
          "high": "Unexpectedly identical fingerprints",
          "low": "—",
          "meaning": null,
          "use": "Different TINs + near-identical fingerprints = shared billing template, shared billing company, or common ownership → hand to 02 and SIU",
          "caveat": "Same-entity pairs are expected to be similar; filter on same_tin",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Assortativity by declared specialty (graph-level)",
          "high": "Taxonomy explains behavior",
          "low": "Taxonomy is a poor peer grouping",
          "meaning": null,
          "use": "Justifies switching to behavioral peer groups",
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Bridges / articulation points (backbone)",
          "high": "—",
          "low": "—",
          "meaning": null,
          "use": "A provider that alone connects two styles; often a new entrant",
          "caveat": "Fragile to thresholds",
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "pp.base_prov_proc",
      "listedUnder": [
        "pp.base_prov_proc"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "pat",
            "col": "L"
          },
          {
            "id": "lin",
            "col": "L"
          },
          {
            "id": "oka",
            "col": "R"
          },
          {
            "id": "rey",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "pat",
            "t": "oka",
            "rel": "shared Procedure",
            "label": "CPT 99214",
            "mid": "99214",
            "shared": [
              "p99214"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "pat",
            "t": "rey",
            "rel": "shared Procedure",
            "label": "CPT 99214",
            "mid": "99214",
            "shared": [
              "p99214"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "oka",
            "t": "rey",
            "rel": "shared Procedure",
            "label": "CPT 99214",
            "mid": "99214",
            "shared": [
              "p99214"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "lin",
            "t": "rey",
            "rel": "shared Procedure",
            "label": "CPT 97140",
            "mid": "97140",
            "shared": [
              "p97140"
            ],
            "w": 1,
            "keep": 1
          }
        ]
      },
      "verify": {
        "mode": "adj",
        "via": "Procedure",
        "complete": 1
      }
    },
    {
      "id": "pp.prov_prov_via_dx",
      "family": "pp",
      "tier": 2,
      "derivation": "strict",
      "derivationLabel": "strict",
      "viewKind": "projection",
      "parentIds": [
        "pp.base_prov_dx"
      ],
      "parents": [
        "pp.base_prov_dx"
      ],
      "edgeParents": [],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "one-mode",
      "kind": "one-mode",
      "nodeTypes": [
        "Provider",
        "Provider"
      ],
      "via": "Diagnosis",
      "rel": "shared Diagnosis",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": false,
      "weighting": "TF-IDF cosine; position-weighted",
      "pruning": "Dx stop-list; mutual kNN ∩ backbone",
      "window": "W12",
      "section": "4.2",
      "nodesVia": "Provider × Provider (Diagnosis, CCSR)",
      "tellsUs": "Two providers manage similar patient problems. Used to (1) build acuity-aware peer groups and (2) contrast with 4.1.",
      "tellsUsSource": "handbook",
      "metrics": [
        {
          "name": "Weighted degree",
          "high": "Many providers with similar patient mix",
          "low": "Unusual patient mix",
          "meaning": null,
          "use": "Unusual mix may be a safety-net or specialty population — adjust, do not flag",
          "caveat": "Dx coding completeness varies. Mutual kNN caps the neighbor count at k by construction; read the similarity mass",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Community",
          "high": "Patient-population types (perinatal, pediatric developmental, behavioral health, dialysis, geriatric duals)",
          "low": "—",
          "meaning": null,
          "use": "Acuity-aware peer cells; population-fit for VBC",
          "caveat": "CCSR granularity determines community granularity",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Per-provider mean gap vs dx-neighbors",
          "high": "Does different things than providers with similar patients",
          "low": "Practices like dx-peers",
          "meaning": null,
          "use": "5.4 (variation), 5.1 (detached services)",
          "caveat": "Requires both projections in the same window",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Drift (dx fingerprint JSD QoQ)",
          "high": "Patient mix or coding changed",
          "low": "Stable",
          "meaning": null,
          "use": "Coding-intensity shifts on risk-adjusted lines",
          "caveat": "ICD-10-CM October updates; membership churn (Marketplace fell from ~655k to ~283k between YE2025 and mid-2026)",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Pair similarity vs expectation, different TINs",
          "high": "Same unusual population",
          "low": "—",
          "meaning": null,
          "use": "Coordinated dx coding across entities",
          "caveat": "Shared catchment areas create legitimate overlap",
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "pp.base_prov_dx",
      "listedUnder": [
        "pp.base_prov_dx"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "pat",
            "col": "L"
          },
          {
            "id": "lin",
            "col": "L"
          },
          {
            "id": "oka",
            "col": "R"
          },
          {
            "id": "rey",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "pat",
            "t": "oka",
            "rel": "shared Diagnosis",
            "label": "Dx I50.9",
            "mid": "I50.9",
            "shared": [
              "i509"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "pat",
            "t": "rey",
            "rel": "shared Diagnosis",
            "label": "Dx E11.9",
            "mid": "E11.9",
            "shared": [
              "e119"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "lin",
            "t": "rey",
            "rel": "shared Diagnosis",
            "label": "Dx M54.5",
            "mid": "M54.5",
            "shared": [
              "m545"
            ],
            "w": 1,
            "keep": 1
          }
        ]
      },
      "verify": {
        "mode": "adj",
        "via": "Diagnosis",
        "complete": 1
      }
    },
    {
      "id": "pp.prov_prov_via_pair",
      "family": "pp",
      "tier": 2,
      "derivation": "strict",
      "derivationLabel": "strict",
      "viewKind": "projection",
      "parentIds": [
        "pp.base_prov_pair"
      ],
      "parents": [
        "pp.base_prov_pair"
      ],
      "edgeParents": [],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "one-mode",
      "kind": "one-mode",
      "nodeTypes": [
        "Provider",
        "Provider"
      ],
      "via": "ProcDxPair",
      "rel": "shared ProcDxPair",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": false,
      "weighting": "Pair TF-IDF cosine; NMF for sparse",
      "pruning": "Pairs ≥ 5 providers; E/M pairs out",
      "window": "W12",
      "section": "4.3",
      "nodesVia": "Provider × Provider (ProcDxPair)",
      "tellsUs": "Two providers do the same things for the same reasons. The most clinically specific similarity and the closest to \"practice pattern.\"",
      "tellsUsSource": "handbook",
      "metrics": [
        {
          "name": "Typicality to peer centroid",
          "high": "Same procedures for the same indications as peers",
          "low": "Unusual indication usage",
          "meaning": null,
          "use": "Medical-necessity pattern review",
          "caveat": "Dimensionality is huge; needs rollups or factors",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Indication consistency (share of procedure volume whose pointed dx is among that code's top network indications, from 4.6)",
          "high": "Procedures used for typical reasons",
          "low": "Procedures attached to atypical or nonspecific dx",
          "meaning": null,
          "use": "Prepayment rule design; SIU evidence",
          "caveat": "Pointer quality varies by billing system; first pointer ≠ only reason",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Community",
          "high": "Clinical practice types (\"carpal tunnel workup\", \"ABA for autism\", \"prenatal care\")",
          "low": "—",
          "meaning": null,
          "use": "Explainable community cards (top pairs by lift)",
          "caveat": "Pair sparsity fragments small communities",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Pair-level contributions",
          "high": "—",
          "low": "—",
          "meaning": null,
          "use": "Explanations read as \"both bill 97153 for F84.0 at 3× peer units\"",
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Divergence from 4.1 neighbors",
          "high": "Same services, different reasons",
          "low": "—",
          "meaning": null,
          "use": "Same code set used for different populations",
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "pp.base_prov_pair",
      "listedUnder": [
        "pp.base_prov_pair"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "pat",
            "col": "L"
          },
          {
            "id": "lin",
            "col": "L"
          },
          {
            "id": "oka",
            "col": "R"
          },
          {
            "id": "rey",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "pat",
            "t": "oka",
            "rel": "shared ProcDxPair",
            "label": "Pair 99214~I50.9",
            "mid": "99214~I50.9",
            "shared": [
              "pd2"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "pat",
            "t": "rey",
            "rel": "shared ProcDxPair",
            "label": "Pair 99214~E11.9",
            "mid": "99214~E11.9",
            "shared": [
              "pd1"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "lin",
            "t": "rey",
            "rel": "shared ProcDxPair",
            "label": "Pair 97140~M54.5",
            "mid": "97140~M54.5",
            "shared": [
              "pd4"
            ],
            "w": 1,
            "keep": 1
          }
        ]
      },
      "verify": {
        "mode": "adj",
        "via": "ProcDxPair",
        "complete": 1
      }
    },
    {
      "id": "pp.proc_proc_via_prov",
      "family": "pp",
      "tier": 2,
      "derivation": "strict",
      "derivationLabel": "strict",
      "viewKind": "projection",
      "parentIds": [
        "pp.base_prov_proc"
      ],
      "parents": [
        "pp.base_prov_proc"
      ],
      "edgeParents": [],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "one-mode",
      "kind": "one-mode",
      "nodeTypes": [
        "Procedure",
        "Procedure"
      ],
      "via": "Provider",
      "rel": "shared Provider",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": false,
      "weighting": "Proximity φ (RCA); cosine alternative",
      "pruning": "Ubiquitous codes out; support ≥ 5; FDR 1%",
      "window": "W12",
      "section": "4.4",
      "nodesVia": "Procedure × Procedure (Provider)",
      "tellsUs": "Two services are offered by the same providers — a capability or service-line relation (the \"product space\" analog). Distinct from claim-level co-billing on the same claim or day, which is 05-clinical-coding-network.md.",
      "tellsUsSource": "handbook",
      "metrics": [
        {
          "name": "Community",
          "high": "A service line (sleep studies, nerve conduction + EMG, ABA family, prenatal)",
          "low": "—",
          "meaning": null,
          "use": "Taxonomy-free service-line definitions for peer groups and contracting",
          "caveat": "Multi-specialty groups blur lines if rolled up to entity",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Weighted degree",
          "high": "Code co-offered with many others (standard component)",
          "low": "Isolated code",
          "meaning": null,
          "use": "Distinguishes core vs add-on services",
          "caveat": "Volume-correlated",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Betweenness",
          "high": "Code bridges service lines (ultrasound guidance, injections, wound debridement)",
          "low": "Inside one line",
          "meaning": null,
          "use": "Watch list for cross-specialty billing",
          "caveat": "Hub codes if not pruned",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Clustering",
          "high": "Tight service bundle",
          "low": "Loose association",
          "meaning": null,
          "use": "—",
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "New edges over time",
          "high": "Code newly co-offered with an unrelated line",
          "low": "Stable adjacency",
          "meaning": null,
          "use": "Early signal that a code is being adopted by a new provider type",
          "caveat": "New codes and coverage changes",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Conditional \"companion\" probability",
          "high": "Billers of A and B almost always also bill C",
          "low": "—",
          "meaning": null,
          "use": "Expected companions feed link prediction and nestedness: billing high-value C without A and B prerequisites is a flag; billing A and B without C may mean referral-out or missing encounters",
          "caveat": "Referral-only practices legitimately skip steps",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Bridges / articulation",
          "high": "Single code tying two lines together",
          "low": "—",
          "meaning": null,
          "use": "Often a \"cover\" code in a scheme",
          "caveat": "Fragile",
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "pp.base_prov_proc",
      "listedUnder": [
        "pp.base_prov_proc"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "p99214",
            "col": "L"
          },
          {
            "id": "p97140",
            "col": "L"
          },
          {
            "id": "p72148",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "p99214",
            "t": "p97140",
            "rel": "shared Provider",
            "label": "Dr. Reyes",
            "shared": [
              "rey"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "p72148",
            "t": "p97140",
            "rel": "shared Provider",
            "label": "Dr. Lin",
            "shared": [
              "lin"
            ],
            "w": 1,
            "keep": 1
          }
        ]
      },
      "verify": {
        "mode": "adj",
        "via": "Provider",
        "complete": 1
      }
    },
    {
      "id": "pp.dx_dx_via_prov",
      "family": "pp",
      "tier": 2,
      "derivation": "strict",
      "derivationLabel": "strict",
      "viewKind": "projection",
      "parentIds": [
        "pp.base_prov_dx"
      ],
      "parents": [
        "pp.base_prov_dx"
      ],
      "edgeParents": [],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "one-mode",
      "kind": "one-mode",
      "nodeTypes": [
        "Diagnosis",
        "Diagnosis"
      ],
      "via": "Provider",
      "rel": "shared Provider",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": false,
      "weighting": "Cosine at CCSR; hypergeometric",
      "pruning": "Stop-list; support",
      "window": "W12",
      "section": "4.5",
      "nodesVia": "Diagnosis × Diagnosis (Provider)",
      "tellsUs": "Two diagnoses are managed by the same providers — practice focus / clinical domain seen from the provider side. Distinct from comorbidity (same member or claim), which is 05.",
      "tellsUsSource": "handbook",
      "metrics": [
        {
          "name": "Community",
          "high": "Clinical domain (perinatal: O-codes + Z34 + Z3A; developmental: F84 + F80 + F90)",
          "low": "—",
          "meaning": null,
          "use": "Practice-focus labels for providers (share of dx volume per domain)",
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Betweenness",
          "high": "Dx bridging domains (behavioral health dx in primary care communities)",
          "low": "—",
          "meaning": null,
          "use": "Integrated-care signal (PCPs managing depression, substance use)",
          "caveat": "Bridges also arise from coding of incidental conditions",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Drift of a dx into new communities",
          "high": "Problem now managed by a new provider type",
          "low": "—",
          "meaning": null,
          "use": "E.g., autism dx increasingly coded by provider types that rarely diagnose it — validity of the diagnosis source",
          "caveat": "Policy changes (who may diagnose) vary by state",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Weighted degree",
          "high": "Dx managed alongside many others",
          "low": "Isolated",
          "meaning": null,
          "use": "—",
          "caveat": "Volume-correlated",
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "pp.base_prov_dx",
      "listedUnder": [
        "pp.base_prov_dx"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "e119",
            "col": "L"
          },
          {
            "id": "m545",
            "col": "L"
          },
          {
            "id": "i509",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "e119",
            "t": "i509",
            "rel": "shared Provider",
            "label": "Dr. Patel",
            "shared": [
              "pat"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "e119",
            "t": "m545",
            "rel": "shared Provider",
            "label": "Dr. Reyes",
            "shared": [
              "rey"
            ],
            "w": 1,
            "keep": 1
          }
        ]
      },
      "verify": {
        "mode": "adj",
        "via": "Provider",
        "complete": 1
      }
    },
    {
      "id": "pp.proc_dx_via_prov",
      "family": "pp",
      "tier": 2,
      "derivation": "cross_mode",
      "derivationLabel": "cross-mode",
      "viewKind": "projection",
      "parentIds": [
        "pp.base_prov_proc",
        "pp.base_prov_dx"
      ],
      "parents": [
        "pp.base_prov_proc",
        "pp.base_prov_dx"
      ],
      "edgeParents": [],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "one-mode",
      "kind": "one-mode",
      "nodeTypes": [
        "Procedure",
        "Diagnosis"
      ],
      "via": "Provider",
      "rel": "shared Provider",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": false,
      "weighting": "PMI over providers (RCA ≥ 1)",
      "pruning": "n_PD ≥ 5",
      "window": "W12",
      "section": "4.6",
      "nodesVia": "Procedure × Diagnosis (Provider)",
      "tellsUs": "\"providers who bill P tend to treat D.\" An empirical indication map at provider level that does not require same-claim linkage, so it captures workups and diagnoses documented on other visits. Compare against the claim-level pointer map in 05; disagreement between the two maps is itself informative.",
      "tellsUsSource": "handbook",
      "metrics": [
        {
          "name": "Indication entropy per procedure",
          "high": "Many unrelated indications",
          "low": "Specific indications",
          "meaning": null,
          "use": "Nonspecific-indication codes are weak candidates for dx-based prepayment rules",
          "caveat": "Some codes are legitimately multi-indication",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Indication support per provider (for each billed P, share of P's top-k indications present in the provider's dx panel, volume-weighted)",
          "high": "Procedures backed by the patient problems that normally justify them",
          "low": "Procedures without the supporting population",
          "meaning": null,
          "use": "Core SIU and prepayment signal (PP-1)",
          "caveat": "Referral-based proceduralists may see the dx coded elsewhere; check 05's claim-level map and 03 referrals",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "PMI edge strength",
          "high": "Strong provider-level association",
          "low": "—",
          "meaning": null,
          "use": "Indication maps for UM criteria sanity checks",
          "caveat": "Provider co-presence ≠ clinical indication; use as expectation, not truth",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Community (bipartite Proc–Dx)",
          "high": "Clinical service domains combining what and why",
          "low": "—",
          "meaning": null,
          "use": "Explainable community cards",
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "pp.base_prov_proc",
      "listedUnder": [
        "pp.base_prov_proc",
        "pp.base_prov_dx"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "p99214",
            "col": "L"
          },
          {
            "id": "p72148",
            "col": "L"
          },
          {
            "id": "p97140",
            "col": "L"
          },
          {
            "id": "e119",
            "col": "R"
          },
          {
            "id": "i509",
            "col": "R"
          },
          {
            "id": "m545",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "p99214",
            "t": "e119",
            "rel": "shared Provider",
            "label": "Dr. Patel, Dr. Reyes · 2",
            "mid": "Dr. Patel +1 · 2",
            "shared": [
              "pat",
              "rey"
            ],
            "w": 2,
            "keep": 1
          },
          {
            "s": "p99214",
            "t": "i509",
            "rel": "shared Provider",
            "label": "Dr. Patel, Dr. Okafor · 2",
            "mid": "Dr. Patel +1 · 2",
            "shared": [
              "pat",
              "oka"
            ],
            "w": 2,
            "keep": 1
          },
          {
            "s": "p99214",
            "t": "m545",
            "rel": "shared Provider",
            "label": "Dr. Reyes",
            "shared": [
              "rey"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "p72148",
            "t": "m545",
            "rel": "shared Provider",
            "label": "Dr. Lin",
            "shared": [
              "lin"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "p97140",
            "t": "e119",
            "rel": "shared Provider",
            "label": "Dr. Reyes",
            "shared": [
              "rey"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "p97140",
            "t": "m545",
            "rel": "shared Provider",
            "label": "Dr. Lin, Dr. Reyes · 2",
            "mid": "Dr. Lin +1 · 2",
            "shared": [
              "lin",
              "rey"
            ],
            "w": 2,
            "keep": 1
          }
        ],
        "note": "from BILLS_PROC and CODES_DX"
      },
      "verify": {
        "mode": "adj",
        "via": "Provider",
        "complete": "cross"
      }
    },
    {
      "id": "pp.be_be_via_proc",
      "family": "pp",
      "tier": 2,
      "derivation": "strict",
      "derivationLabel": "strict",
      "viewKind": "projection",
      "parentIds": [
        "pp.base_be_proc"
      ],
      "parents": [
        "pp.base_be_proc"
      ],
      "edgeParents": [],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "one-mode",
      "kind": "one-mode",
      "nodeTypes": [
        "BillingEntity",
        "BillingEntity"
      ],
      "via": "Procedure",
      "rel": "shared Procedure",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": false,
      "weighting": "TF-IDF cosine",
      "pruning": "Professional and facility separate; volume floor",
      "window": "W12",
      "section": "4.7",
      "nodesVia": "BE × BE (Procedure)",
      "tellsUs": "Organizations that sell the same service mix.",
      "tellsUsSource": "handbook",
      "metrics": [
        {
          "name": "Typicality vs entity-type peers (size band × type × state)",
          "high": "Standard service mix for that kind of organization",
          "low": "Unusual mix",
          "meaning": null,
          "use": "Contracting benchmarks; VBC entity screening",
          "caveat": "Multi-specialty groups average to \"generalist\" (Simpson's paradox); use stratified sub-profiles",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Community",
          "high": "Organizational practice types",
          "low": "—",
          "meaning": null,
          "use": "Peer sets for rate negotiation on a standardized-price basis",
          "caveat": "Facility and professional layers must not mix",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Pair similarity, new entity vs existing entity",
          "high": "New organization bills exactly like an existing (possibly terminated) one",
          "low": "—",
          "meaning": null,
          "use": "\"Phoenix\" re-enrollment leads (new TIN, same fingerprint, overlapping renderers from 02); check against the OIG exclusion list",
          "caveat": "Acquisitions and re-organizations produce legitimate twins",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Drift",
          "high": "Service mix changed",
          "low": "Stable",
          "meaning": null,
          "use": "Acquisitions, new service lines, scheme onset",
          "caveat": "Contract changes add service lines legitimately",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Entity breadth vs sum of renderer breadths",
          "high": "Renderers specialized, entity diverse (true multi-specialty)",
          "low": "Renderers all bill everything",
          "meaning": null,
          "use": "Detect entities whose renderers are interchangeable labels",
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "pp.base_be_proc",
      "listedUnder": [
        "pp.base_be_proc"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "be1",
            "col": "L"
          },
          {
            "id": "be2",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "be1",
            "t": "be2",
            "rel": "shared Procedure",
            "label": "CPT 99214",
            "mid": "99214",
            "shared": [
              "p99214"
            ],
            "w": 1,
            "keep": 1
          }
        ]
      },
      "verify": {
        "mode": "adj",
        "via": "Procedure",
        "complete": 1
      }
    },
    {
      "id": "pp.be_be_via_dx",
      "family": "pp",
      "tier": 2,
      "derivation": "strict",
      "derivationLabel": "strict",
      "viewKind": "projection",
      "parentIds": [
        "pp.base_be_dx",
        "pp.base_prov_pair"
      ],
      "parents": [
        "pp.base_be_dx",
        "pp.base_prov_pair"
      ],
      "edgeParents": [],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "one-mode",
      "kind": "one-mode",
      "nodeTypes": [
        "BillingEntity",
        "BillingEntity"
      ],
      "via": "Diagnosis",
      "rel": "shared Diagnosis",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": false,
      "weighting": "As 4.2 / 4.3",
      "pruning": "As 4.2 / 4.3",
      "window": "W12",
      "section": "4.8",
      "nodesVia": "BE × BE (Diagnosis; joint-pair variant)",
      "tellsUs": "Organizations serving similar populations (dx) and treating them the same way (pairs). Weighting/pruning: as 4.2 and 4.3 at entity level.",
      "tellsUsSource": "handbook",
      "metrics": [
        {
          "name": "Population community",
          "high": "Similar patient populations (safety-net, pediatric, duals-heavy)",
          "low": "—",
          "meaning": null,
          "use": "Risk-aware contracting benchmarks; recognizing FQHCs and safety-net entities so they are not flagged for acuity",
          "caveat": "FQHC/RHC encounter-based billing changes fingerprints by state",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Entity-level similarity gap (dx vs proc)",
          "high": "Same population, different practice",
          "low": "—",
          "meaning": null,
          "use": "Variation targets for VBC and medical economics",
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Pair-level typicality",
          "high": "Typical indications",
          "low": "Atypical",
          "meaning": null,
          "use": "Entity-level medical-necessity review",
          "caveat": "Sparse for small entities",
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "pp.base_be_dx",
      "listedUnder": [
        "pp.base_be_dx",
        "pp.base_prov_pair"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "be1",
            "col": "L"
          },
          {
            "id": "be2",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "be1",
            "t": "be2",
            "rel": "shared Diagnosis",
            "label": "Dx E11.9",
            "mid": "E11.9",
            "shared": [
              "e119"
            ],
            "w": 1,
            "keep": 1
          }
        ]
      },
      "verify": {
        "mode": "adj",
        "via": "Diagnosis",
        "complete": 1
      }
    },
    {
      "id": "pp.prov_prov_within_be",
      "family": "pp",
      "tier": 2,
      "derivation": "filtered",
      "derivationLabel": "filtered",
      "viewKind": "projection",
      "parentIds": [
        "pp.prov_prov_via_proc",
        "pp.prov_prov_via_pair",
        "edge:AFFILIATED_WITH"
      ],
      "parents": [
        "pp.prov_prov_via_proc",
        "pp.prov_prov_via_pair"
      ],
      "edgeParents": [
        "AFFILIATED_WITH"
      ],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "within-group",
      "kind": "within-group",
      "nodeTypes": [
        "Provider",
        "Provider"
      ],
      "via": null,
      "rel": "same BE · similar mix",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": false,
      "weighting": "4.1 or 4.3 similarity",
      "pruning": "Same-BE renderers",
      "window": "W12",
      "section": "4.9",
      "nodesVia": "Provider × Provider inside one BE",
      "tellsUs": "Provider–Provider billing similarity (4.1 or 4.3) restricted to renderers of the same BillingEntity. Summarized as entity-level dispersion (BillingEntity node_features, Section 2.11).",
      "tellsUsSource": "handbook",
      "metrics": [
        {
          "name": "Mean pairwise similarity (homogeneity)",
          "high": "Standardized practice",
          "low": "Heterogeneous practice",
          "meaning": null,
          "use": "High + favorable cost = center-of-excellence candidate",
          "caveat": "Single-service groups (PT, ABA, dialysis) are homogeneous by nature; compare to same-type entities",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Near-duplicate renderer pairs (similarity ≥ 0.97)",
          "high": "Renderers with indistinguishable fingerprints, including E/M level mix",
          "low": "—",
          "meaning": null,
          "use": "Templated billing, or rendering NPI used as a label rather than the person who performed the service (incident-to/supervision misuse)",
          "caveat": "Shift-based groups with shared protocols can be legitimately similar",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Internal community count",
          "high": "True multi-specialty group",
          "low": "Single specialty",
          "meaning": null,
          "use": "Stratify entity benchmarks",
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Volume concentration on one renderer",
          "high": "One NPI bills most of the entity's work",
          "low": "Spread",
          "meaning": null,
          "use": "Supervising physician billing for mid-levels; capacity plausibility (members/day per renderer)",
          "caveat": "Legitimate in some supervision models; state rules vary",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "New-renderer share in window",
          "high": "Rapid roster growth",
          "low": "Stable",
          "meaning": null,
          "use": "Scheme ramp-up or legitimate expansion",
          "caveat": "Cross-check credentialing dates",
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "pp.base_prov_proc",
      "listedUnder": [
        "pp.base_prov_proc",
        "pp.base_prov_pair"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "pat",
            "col": "L"
          },
          {
            "id": "lin",
            "col": "L"
          },
          {
            "id": "oka",
            "col": "R"
          },
          {
            "id": "rey",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "pat",
            "t": "oka",
            "rel": "within BE",
            "label": "CPT 99214 · within TIN 74-1102",
            "mid": "99214",
            "shared": [
              "p99214"
            ],
            "scope": [
              "be1"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "lin",
            "t": "rey",
            "rel": "within BE",
            "label": "CPT 97140 · within TIN 31-5580",
            "mid": "97140",
            "shared": [
              "p97140"
            ],
            "scope": [
              "be2"
            ],
            "w": 1,
            "keep": 1
          }
        ],
        "note": "pairs inside one TIN only"
      },
      "verify": {
        "mode": "adj"
      }
    },
    {
      "id": "pp.declspec_cluster_alignment",
      "family": "pp",
      "tier": 3,
      "derivation": "partition_comparison",
      "derivationLabel": "partition comparison",
      "viewKind": "contraction",
      "parentIds": [
        "pp.prov_prov_via_proc",
        "pp.prov_prov_via_pair"
      ],
      "parents": [
        "pp.prov_prov_via_proc",
        "pp.prov_prov_via_pair"
      ],
      "edgeParents": [],
      "virtualParents": [],
      "parentNotes": [
        "declared specialty taxonomy (04 §4.10)"
      ],
      "shape": "one-mode",
      "kind": "one-mode",
      "nodeTypes": [
        "SpecialtyGroup",
        "SpecialtyGroup"
      ],
      "via": null,
      "rel": "providers in both",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": false,
      "weighting": "Providers per cell",
      "pruning": "None",
      "window": "W12",
      "section": "4.10",
      "nodesVia": "DeclaredSpecialty × EmpiricalCluster",
      "tellsUs": "DeclaredSpecialty × EmpiricalCluster. Weighting: Providers per cell",
      "tellsUsSource": "schema notes",
      "metrics": [
        {
          "name": "NMI / ARI (graph-level)",
          "high": "Directory explains behavior",
          "low": "Directory is a poor guide",
          "meaning": null,
          "use": "Directory-quality KPI; justification for behavioral peer groups",
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Per-specialty entropy over clusters",
          "high": "One label hides several practice types (internal medicine → hospitalist, cardiology-like, primary care)",
          "low": "Label is behaviorally coherent",
          "meaning": null,
          "use": "Where to refine taxonomy or peer cells",
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Per-cluster entropy over declared specialties",
          "high": "A practice type shared by many labels (wound care: podiatry, general surgery, NPs)",
          "low": "Owned by one specialty",
          "meaning": null,
          "use": "Cross-specialty service lines to benchmark jointly",
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Per-provider disagreement (1 − probability of the declared taxonomy given the fingerprint)",
          "high": "Behavior disagrees with label",
          "low": "Agrees",
          "meaning": null,
          "use": "Triage below",
          "caveat": "NPs and PAs carry generic taxonomies; high disagreement is expected and usually means \"this NP practices psychiatry,\" not misconduct",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Membership confidence",
          "high": "Clear behavioral identity",
          "low": "Mixed practice",
          "meaning": null,
          "use": "—",
          "caveat": "Mixed membership is normal for generalists",
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "pp.base_prov_proc",
      "listedUnder": [
        "pp.base_prov_proc",
        "pp.base_prov_pair"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "sgPCP",
            "col": "L"
          },
          {
            "id": "sgCar",
            "col": "L"
          },
          {
            "id": "sgOrt",
            "col": "L"
          },
          {
            "id": "clEM",
            "col": "R"
          },
          {
            "id": "clMSK",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "sgPCP",
            "t": "clEM",
            "rel": "providers in both",
            "label": "Dr. Patel",
            "shared": [
              "pat"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "sgPCP",
            "t": "clMSK",
            "rel": "providers in both",
            "label": "Dr. Reyes",
            "shared": [
              "rey"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "sgCar",
            "t": "clEM",
            "rel": "providers in both",
            "label": "Dr. Okafor",
            "shared": [
              "oka"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "sgOrt",
            "t": "clMSK",
            "rel": "providers in both",
            "label": "Dr. Lin",
            "shared": [
              "lin"
            ],
            "w": 1,
            "keep": 1
          }
        ],
        "note": "clusters from procedure mix; Dr. Reyes is declared PCP but bills like MSK"
      },
      "verify": {
        "mode": "adj",
        "ctx": 1
      }
    },
    {
      "id": "code.dx_dx_via_claim",
      "family": "code",
      "tier": 2,
      "derivation": "strict",
      "derivationLabel": "strict",
      "viewKind": "projection",
      "parentIds": [
        "code.base_claim_dx_proc"
      ],
      "parents": [
        "code.base_claim_dx_proc"
      ],
      "edgeParents": [],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "one-mode",
      "kind": "one-mode",
      "nodeTypes": [
        "Diagnosis",
        "Diagnosis"
      ],
      "via": "Claim",
      "rel": "shared Claim",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": false,
      "weighting": "Stratified O/E (shrunk); P(j ∣ i)",
      "pruning": "n_ij ≥ 11; prevalence ceiling 20%; disparity",
      "window": "claim / W12",
      "section": "4.1",
      "nodesVia": "Diagnosis × Diagnosis (Claim)",
      "tellsUs": "Two diagnoses recorded on the same claim. This is an encounter-level coding relationship, not comorbidity.",
      "tellsUsSource": "handbook",
      "metrics": [
        {
          "name": "Edge O/E",
          "high": "Codes co-coded on encounters beyond chance: guideline pairing or co-presentation",
          "low": "Codes rarely on the same encounter (different settings)",
          "meaning": null,
          "use": "Coding-convention checks; grouping features",
          "caveat": "Guideline pairs (e.g., diabetic CKD with a CKD stage code) are trivially high; flag them so they do not crowd results",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Observed Excludes1 pairs (any volume)",
          "high": "Codes ICD-10-CM says should generally not be reported together",
          "low": "Compliant coding",
          "meaning": null,
          "use": "Data quality and payment integrity",
          "caveat": "Excludes1 has exceptions when the conditions are unrelated; sample-review before acting",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Conditional probability near 1",
          "high": "j is almost always coded when i is: mandatory pairing or template",
          "low": "—",
          "meaning": null,
          "use": "Detect missing required secondary codes",
          "caveat": "Low conditional probability is often legitimate",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Degree / strength in backbone",
          "high": "Context codes co-coded with many others (hypertension, obesity, long-term drug therapy)",
          "low": "Specific codes",
          "meaning": null,
          "use": "Decide which codes to treat as context rather than clinical signal",
          "caveat": "Prevalence-driven unless residualized",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Betweenness",
          "high": "Codes sitting between body-system modules on encounters (symptom and \"unspecified\" codes)",
          "low": "Codes inside one module",
          "meaning": null,
          "use": "Catch-all justification candidates for 4.5",
          "caveat": "Hub-dominated; compute on the backbone",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Clustering / triangles",
          "high": "Tightly co-coded triads (diabetes + CKD + hypertensive CKD combination code)",
          "low": "Loose co-coding",
          "meaning": null,
          "use": "Coding templates; module definitions",
          "caveat": "A triangle-rich module from one biller is a template, not clinical; check biller concentration",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Community (Leiden)",
          "high": "Encounter coding families",
          "low": "—",
          "meaning": null,
          "use": "Compare against the CCSR partition: modularity gain over CCSR shows whether co-coding adds information beyond the code hierarchy",
          "caveat": "Communities that match one body system are expected; cross-system ones are care-setting artifacts (ED workups) or templates",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Chapter assortativity",
          "high": "Coding stays within a body system",
          "low": "Mixed-system encounters",
          "meaning": null,
          "use": "Graph-level coding style by claim form and LOB",
          "caveat": "Compare within claim form",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Top billing-entity share",
          "high": "One TIN drives the pair",
          "low": "Network-wide convention",
          "meaning": null,
          "use": "Hand off to 04",
          "caveat": "Small billers produce high shares by chance; require support",
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "code.base_claim_dx_proc",
      "listedUnder": [
        "code.base_claim_dx_proc"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "e119",
            "col": "L"
          },
          {
            "id": "m545",
            "col": "L"
          },
          {
            "id": "i509",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "e119",
            "t": "i509",
            "rel": "shared Claim",
            "label": "Claim C-5102",
            "mid": "C-5102",
            "shared": [
              "c5102"
            ],
            "w": 1,
            "keep": 1
          }
        ]
      },
      "verify": {
        "mode": "adj",
        "via": "Claim",
        "complete": 1
      }
    },
    {
      "id": "code.dx_dx_via_member",
      "family": "code",
      "tier": 2,
      "derivation": "strict",
      "derivationLabel": "strict",
      "viewKind": "projection",
      "parentIds": [
        "code.base_mem_dx"
      ],
      "parents": [
        "code.base_mem_dx"
      ],
      "edgeParents": [],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "one-mode",
      "kind": "one-mode",
      "nodeTypes": [
        "Diagnosis",
        "Diagnosis"
      ],
      "via": "Member",
      "rel": "shared Member",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": false,
      "weighting": "RR; phi; stratified O/E",
      "pruning": "Z / R codes out; disparity",
      "window": "member_window / CY",
      "section": "4.2",
      "nodesVia": "Diagnosis × Diagnosis (Member)",
      "tellsUs": "Both conditions are confirmed for the same member in the window. This is comorbidity, the relationship care management and actuarial teams reason about.",
      "tellsUsSource": "handbook",
      "metrics": [
        {
          "name": "Edge O/E (RR)",
          "high": "Conditions co-occur in members more than expected for age, sex, LOB, dual status: shared risk factors, causal links, or shared care setting",
          "low": "Co-occur less than expected (different populations remain after stratification)",
          "meaning": null,
          "use": "Cohort and program design",
          "caveat": "Members with many visits accumulate codes and inflate every pairwise RR; add a utilization-tier stratum",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Phi",
          "high": "Strong correlation between similar-prevalence conditions",
          "low": "—",
          "meaning": null,
          "use": "Complements RR for common pairs",
          "caveat": "Underweights rare–common pairs",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Stratum difference (duals − non-duals)",
          "high": "Link specific to duals",
          "low": "Link stronger outside duals",
          "meaning": null,
          "use": "Duals population-health program design",
          "caveat": "Dual status correlates with disability and age; stratify aged vs. disabled",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Degree in backbone",
          "high": "Hub conditions linked to many others. Hidalgo et al. found more-connected diseases were associated with higher mortality",
          "low": "Isolated conditions",
          "meaning": null,
          "use": "Program entry points",
          "caveat": "Hubs partly reflect visit frequency",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Strength / eigenvector",
          "high": "Central in the dense multimorbid region",
          "low": "Peripheral",
          "meaning": null,
          "use": "Ranking conditions for complex-care programs",
          "caveat": "Prevalence-sensitive; residualize",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Betweenness",
          "high": "Bridge conditions linking clusters (illustrative: depression between cardiometabolic and pain/substance-use clusters; CKD between diabetes and cardiac)",
          "low": "Inside one cluster",
          "meaning": null,
          "use": "Integrated-care targets such as behavioral health integration",
          "caveat": "Sensitive to backbone threshold; report stability across α",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "k-core",
          "high": "Innermost core of tightly co-occurring conditions",
          "low": "Periphery",
          "meaning": null,
          "use": "Members whose conditions fall in the core form a complex-care population",
          "caveat": "Core depends on pruning",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Community (Leiden)",
          "high": "Comorbidity clusters (illustrative: cardiometabolic-renal, behavioral health–SUD–pain, respiratory, maternal, pediatric developmental)",
          "low": "—",
          "meaning": null,
          "use": "Cohort definitions; PMPM per cluster via member assignment",
          "caveat": "Conditions belong to several clusters in reality; use member cluster load rather than forcing one label",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Member cluster load (distinct communities touched by a member's conditions)",
          "high": "Cross-cluster multimorbidity, higher coordination need",
          "low": "Single-cluster disease",
          "meaning": null,
          "use": "Care-management tiering",
          "caveat": "Residualize by age",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Body-system assortativity",
          "high": "Comorbidity mostly within body systems",
          "low": "Cross-system",
          "meaning": null,
          "use": "Shapes care-team composition",
          "caveat": "Graph-level only",
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "code.base_mem_dx",
      "listedUnder": [
        "code.base_mem_dx"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "e119",
            "col": "L"
          },
          {
            "id": "m545",
            "col": "L"
          },
          {
            "id": "i509",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "e119",
            "t": "i509",
            "rel": "shared Member",
            "label": "Member M-104",
            "mid": "M-104",
            "shared": [
              "m104"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "e119",
            "t": "m545",
            "rel": "shared Member",
            "label": "Member M-221",
            "mid": "M-221",
            "shared": [
              "m221"
            ],
            "w": 1,
            "keep": 1
          }
        ]
      },
      "verify": {
        "mode": "adj",
        "via": "Member",
        "complete": 1
      }
    },
    {
      "id": "code.proc_proc_via_claim",
      "family": "code",
      "tier": 2,
      "derivation": "strict",
      "derivationLabel": "strict",
      "viewKind": "projection",
      "parentIds": [
        "code.base_claim_dx_proc"
      ],
      "parents": [
        "code.base_claim_dx_proc"
      ],
      "edgeParents": [],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "one-mode",
      "kind": "one-mode",
      "nodeTypes": [
        "Procedure",
        "Procedure"
      ],
      "via": "Claim or member-provider-day",
      "rel": "same Claim or visit day",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": false,
      "weighting": "P(j ∣ i); O/E; modifier rate",
      "pruning": "Effect floor O/E ≥ 1.5 + support",
      "window": "claim, mpd / W12",
      "section": "4.3",
      "nodesVia": "Procedure × Procedure (Claim or member-provider-day)",
      "tellsUs": "Two procedures billed together. Two co-occurrence units, both computed: claim (same claim) and mpd (same member, same billing entity, same date of service, across claims).",
      "tellsUsSource": "handbook",
      "metrics": [
        {
          "name": "Both conditional probabilities near 1",
          "high": "Codes function as a package",
          "low": "Independent services",
          "meaning": null,
          "use": "Bundling-policy candidates",
          "caveat": "May be a clinically required, separately payable pair",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Override-modifier rate on a PTP pair (indicator 1), z vs. same-specialty baseline",
          "high": "Billers routinely bypass the edit",
          "low": "Edit applied as designed",
          "meaning": null,
          "use": "Modifier review targets",
          "caveat": "Some specialties legitimately use modifier 59 often; residualize by specialty",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "PTP pair (indicator 0) with both lines paid",
          "high": "Edit leakage",
          "low": "Edit working",
          "meaning": null,
          "use": "Claims-system configuration audit",
          "caveat": "Check edit effective dates against the quarterly version",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "High O/E pair not in PTP, concentrated in few billers",
          "high": "Candidate custom edit",
          "low": "Network-wide practice",
          "meaning": null,
          "use": "Clinical policy review",
          "caveat": "Concentration may reflect a specialty niche; requires clinical review",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "mpd weight much larger than claim weight on a PTP pair",
          "high": "Codes split across claims for the same day",
          "low": "Billed together",
          "meaning": null,
          "use": "Claim-splitting detection",
          "caveat": "Professional vs. facility claims are legitimately separate; compare within one billing entity",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Add-on orphan rate (add-on code without its primary in mpd)",
          "high": "Add-on billed without its primary",
          "low": "Normal",
          "meaning": null,
          "use": "Straightforward edit",
          "caveat": "The primary may sit on another provider's claim in some cases",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Degree in backbone",
          "high": "Attachable codes (supplies, add-ons, imaging guidance)",
          "low": "Stand-alone services",
          "meaning": null,
          "use": "Exclude from grouping anchors",
          "caveat": "Degree tracks volume",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Betweenness",
          "high": "Codes linking service bundles (anesthesia, guidance, contrast)",
          "low": "Inside one bundle",
          "meaning": null,
          "use": "Cut points for grouping",
          "caveat": "Hub-sensitive",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Community (Leiden)",
          "high": "Service bundles",
          "low": "—",
          "meaning": null,
          "use": "Atomic units for episode grouping (5.1)",
          "caveat": "One community per specialty is expected; profile by RBCS family share",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Procedure-set hyperedge reuse",
          "high": "Templated multi-service claims",
          "low": "Varied claims",
          "meaning": null,
          "use": "Feeds 4.9 template detection",
          "caveat": "Some services are standardized",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "MUE exceedance rate (node attribute)",
          "high": "Units above the daily cap",
          "low": "Within cap",
          "meaning": null,
          "use": "Unit-based edits",
          "caveat": "MUE adjudication varies (line vs. date of service)",
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "code.base_claim_dx_proc",
      "listedUnder": [
        "code.base_claim_dx_proc"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "p99214",
            "col": "L"
          },
          {
            "id": "p97140",
            "col": "L"
          },
          {
            "id": "p72148",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "p72148",
            "t": "p97140",
            "rel": "shared Claim",
            "label": "Claim C-5104",
            "mid": "C-5104",
            "shared": [
              "c5104"
            ],
            "w": 1,
            "keep": 1
          }
        ]
      },
      "verify": {
        "mode": "adj",
        "via": "Claim",
        "complete": 1
      }
    },
    {
      "id": "code.proc_proc_via_episode",
      "family": "code",
      "tier": 2,
      "derivation": "filtered",
      "derivationLabel": "filtered",
      "viewKind": "projection",
      "parentIds": [
        "code.base_mem_proc"
      ],
      "parents": [
        "code.base_mem_proc"
      ],
      "edgeParents": [],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "one-mode",
      "kind": "one-mode",
      "nodeTypes": [
        "Procedure",
        "Procedure"
      ],
      "via": "Member episode",
      "rel": "shared Member episode",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": false,
      "weighting": "P(step ∣ anchor); O/E",
      "pruning": "Disparity",
      "window": "episode (−30 / +90 d) / W12",
      "section": "4.4",
      "nodesVia": "Procedure × Procedure (Member episode)",
      "tellsUs": "The same member received both procedures within an episode window. Undirected variant: co-occurrence in the episode.",
      "tellsUsSource": "handbook",
      "metrics": [
        {
          "name": "Conditional probability of B after A",
          "high": "Established pathway step (e.g., post-operative therapy after joint replacement)",
          "low": "Step usually absent",
          "meaning": null,
          "use": "An expected step that is missing is a care gap",
          "caveat": "Some steps happen outside claims (bundled facility services)",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "O/E of pre-anchor procedures",
          "high": "Workup that precedes the anchor more than expected (imaging before surgery)",
          "low": "Not part of the workup",
          "meaning": null,
          "use": "Prior-auth policy: gateway services (5.8)",
          "caveat": "Depends on anchor definition",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Directed PageRank (forward / reversed)",
          "high": "Forward: terminal services (surgery, admission). Reversed: entry points (imaging, consults)",
          "low": "—",
          "meaning": null,
          "use": "Distinguish where pathways end vs. start",
          "caveat": "Interpret direction explicitly",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Directed betweenness",
          "high": "Gateway procedures on many paths (diagnostic imaging, specialist consults)",
          "low": "Peripheral steps",
          "meaning": null,
          "use": "Prior-auth leverage points",
          "caveat": "A gateway has high blast radius: PA on it affects many downstream paths",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Community (Leiden)",
          "high": "Episode-like pathway modules",
          "low": "—",
          "meaning": null,
          "use": "Explainable grouping (5.1); profile by anchor, top steps, median duration, cost distribution",
          "caveat": "Needs persistence across quarterly snapshots before actuarial use",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Next-step entropy after an anchor",
          "high": "Unstandardized care",
          "low": "Standardized care",
          "meaning": null,
          "use": "Clinical-policy standardization targets",
          "caveat": "Case mix drives entropy; stratify by indication",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Repeat-service edges (same family twice within short interval, different providers)",
          "high": "Duplicate testing or fragmentation",
          "low": "—",
          "meaning": null,
          "use": "Care coordination (cross-reference 01)",
          "caveat": "Some repeats are clinically indicated",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Lag distribution",
          "high": "Typical timing between steps",
          "low": "—",
          "meaning": null,
          "use": "Outreach timing; episode window calibration",
          "caveat": "Right-censored by disenrollment",
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "code.base_mem_proc",
      "listedUnder": [
        "code.base_mem_proc"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "p99214",
            "col": "L"
          },
          {
            "id": "p97140",
            "col": "L"
          },
          {
            "id": "p72148",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "p99214",
            "t": "p72148",
            "rel": "shared Member episode",
            "label": "Member M-221 episode",
            "mid": "M-221 episode",
            "shared": [
              "m221"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "p99214",
            "t": "p97140",
            "rel": "shared Member episode",
            "label": "Member M-221 episode",
            "mid": "M-221 episode",
            "shared": [
              "m221"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "p72148",
            "t": "p97140",
            "rel": "shared Member episode",
            "label": "Member M-221 episode",
            "mid": "M-221 episode",
            "shared": [
              "m221"
            ],
            "w": 1,
            "keep": 1
          }
        ],
        "note": "episode window −30 / +90 days"
      },
      "verify": {
        "mode": "adj",
        "via": "Member",
        "complete": 1
      }
    },
    {
      "id": "code.dx_proc_via_claim",
      "family": "code",
      "tier": 2,
      "derivation": "cross_mode",
      "derivationLabel": "cross-mode",
      "viewKind": "projection",
      "parentIds": [
        "code.base_claim_dx_proc"
      ],
      "parents": [
        "code.base_claim_dx_proc"
      ],
      "edgeParents": [],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "one-mode",
      "kind": "one-mode",
      "nodeTypes": [
        "Diagnosis",
        "Procedure"
      ],
      "via": "Claim",
      "rel": "shared Claim",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": false,
      "weighting": "P(dx ∣ proc); O/E",
      "pruning": "Reference set + τ",
      "window": "line / W12",
      "section": "4.5",
      "nodesVia": "Diagnosis × Procedure (Claim, line pointers)",
      "tellsUs": "A diagnosis and a procedure on the same claim. Where professional dx_pointers exist, use the pointer-resolved version: the diagnosis was cited for that line.",
      "tellsUsSource": "handbook",
      "metrics": [
        {
          "name": "Edge O/E",
          "high": "Diagnosis is a typical indication for the procedure",
          "low": "Atypical indication",
          "meaning": null,
          "use": "Indication reference built from the plan's own data",
          "caveat": "Reflects current practice, which may itself be the problem",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Procedure indication entropy",
          "high": "Procedure justified by many weak diagnoses (vague indication)",
          "low": "Clear indication set",
          "meaning": null,
          "use": "Clinical policy: procedures needing defined criteria",
          "caveat": "Diagnostic tests legitimately have broad indications",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Diagnosis \"justifier degree\" (procedures for which it is a top indication)",
          "high": "Catch-all justification codes (unspecified, symptom, encounter Z)",
          "low": "Specific justifier",
          "meaning": null,
          "use": "Payment-integrity watch list",
          "caveat": "Symptom codes are correct for many diagnostics",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Unsupported-line rate per biller × procedure, residualized by specialty",
          "high": "Biller bills the procedure without typical indications more than peers",
          "low": "In line with peers",
          "meaning": null,
          "use": "Pre-pay review targeting (5.3)",
          "caveat": "Missing pointers, header truncation, or a diagnosis carried on the separate facility claim can make supported care look unsupported",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Reference-set agreement (share of observed top indications present in LCD/policy lists)",
          "high": "Policy matches practice",
          "low": "Disagreement: stale reference or practice drift",
          "meaning": null,
          "use": "Policy maintenance",
          "caveat": "LCDs are Medicare-oriented; Medicaid policy differs by state",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Bipartite communities",
          "high": "Indication–treatment modules (service lines)",
          "low": "—",
          "meaning": null,
          "use": "Service-line views for clinical policy",
          "caveat": "Check against RBCS family",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Medical-necessity denial rate on the pair (from 06)",
          "high": "Pair is already frequently denied",
          "low": "Rarely denied",
          "meaning": null,
          "use": "Validates or challenges the support model",
          "caveat": "Denial rate depends on current edits, which this analysis may change",
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "code.base_claim_dx_proc",
      "listedUnder": [
        "code.base_claim_dx_proc"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "e119",
            "col": "L"
          },
          {
            "id": "i509",
            "col": "L"
          },
          {
            "id": "m545",
            "col": "L"
          },
          {
            "id": "p99214",
            "col": "R"
          },
          {
            "id": "p72148",
            "col": "R"
          },
          {
            "id": "p97140",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "e119",
            "t": "p99214",
            "rel": "shared Claim",
            "label": "C-5101, C-5102 +1 · 3",
            "mid": "C-5101 +2 · 3",
            "shared": [
              "c5101",
              "c5102",
              "c5103"
            ],
            "w": 3,
            "keep": 1
          },
          {
            "s": "i509",
            "t": "p99214",
            "rel": "shared Claim",
            "label": "C-5102, C-5105 · 2",
            "mid": "C-5102 +1 · 2",
            "shared": [
              "c5102",
              "c5105"
            ],
            "w": 2,
            "keep": 1
          },
          {
            "s": "m545",
            "t": "p72148",
            "rel": "shared Claim",
            "label": "Claim C-5104",
            "mid": "C-5104",
            "shared": [
              "c5104"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "m545",
            "t": "p97140",
            "rel": "shared Claim",
            "label": "C-5104, C-5106 · 2",
            "mid": "C-5104 +1 · 2",
            "shared": [
              "c5104",
              "c5106"
            ],
            "w": 2,
            "keep": 1
          }
        ],
        "note": "line diagnosis pointers"
      },
      "verify": {
        "mode": "adj"
      }
    },
    {
      "id": "code.dx_proc_via_member",
      "family": "code",
      "tier": 2,
      "derivation": "cross_mode",
      "derivationLabel": "cross-mode",
      "viewKind": "projection",
      "parentIds": [
        "code.base_mem_dx",
        "code.base_mem_proc"
      ],
      "parents": [
        "code.base_mem_dx",
        "code.base_mem_proc"
      ],
      "edgeParents": [],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "one-mode",
      "kind": "one-mode",
      "nodeTypes": [
        "Diagnosis",
        "Procedure"
      ],
      "via": "Member",
      "rel": "shared Member",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": false,
      "weighting": "Uptake; O/E; evidence degree",
      "pruning": "—",
      "window": "member_window / CY",
      "section": "4.6",
      "nodesVia": "Diagnosis × Procedure (Member)",
      "tellsUs": "A member with a confirmed diagnosis in the window received the procedure in the same window (or within Δ after the first diagnosis). This turns the network into an evidence-and-gap engine: for each condition, which services usually accompany it, and which members lack them.",
      "tellsUsSource": "handbook",
      "metrics": [
        {
          "name": "Uptake rate",
          "high": "Expected service is delivered",
          "low": "Gap, or the expectation is wrong",
          "meaning": null,
          "use": "Quality gap lists (5.7)",
          "caveat": "Denominators built from claims alone can include rule-out diagnoses",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "O/E vs. non-diagnosed members",
          "high": "Service is specific to the condition",
          "low": "Not condition-specific (office visits)",
          "meaning": null,
          "use": "Choose which services count as evidence",
          "caveat": "Low O/E services should not count as support",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Member evidence degree for a condition",
          "high": "Well-evidenced condition",
          "low": "Zero = unsupported condition",
          "meaning": null,
          "use": "Risk-adjustment delete review; care gap",
          "caveat": "Missing capitated encounters or pharmacy-only management produce false zeros; include drug evidence",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Source mix of an unsupported condition",
          "high": "Condition appears only on assessment-type or chart-review records",
          "low": "Appears on treating-provider claims",
          "meaning": null,
          "use": "Compliance prioritization (5.6)",
          "caveat": "Requires the plan to flag record sources (assumption)",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Reverse personalized PageRank (seed = member's services and drugs), normalized by global PageRank",
          "high": "Care strongly implies a condition not recorded",
          "low": "No implied condition",
          "meaning": null,
          "use": "Documentation-review prompts (5.6)",
          "caveat": "Prompts only; never submitted as codes",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Bipartite communities",
          "high": "Condition–service care bundles",
          "low": "—",
          "meaning": null,
          "use": "Expected-care templates per cohort",
          "caveat": "Practice-derived, not guideline-derived",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Gap count per member, rolled up by PCP group (01)",
          "high": "Gaps concentrated in a group",
          "low": "Evenly distributed",
          "meaning": null,
          "use": "Provider outreach",
          "caveat": "Attribution method changes the answer",
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "code.base_mem_dx",
      "listedUnder": [
        "code.base_mem_dx",
        "code.base_mem_proc"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "e119",
            "col": "L"
          },
          {
            "id": "i509",
            "col": "L"
          },
          {
            "id": "m545",
            "col": "L"
          },
          {
            "id": "p99214",
            "col": "R"
          },
          {
            "id": "p72148",
            "col": "R"
          },
          {
            "id": "p97140",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "e119",
            "t": "p99214",
            "rel": "shared Member",
            "label": "M-104, M-221 · 2",
            "mid": "M-104 +1 · 2",
            "shared": [
              "m104",
              "m221"
            ],
            "w": 2,
            "keep": 1
          },
          {
            "s": "e119",
            "t": "p72148",
            "rel": "shared Member",
            "label": "Member M-221",
            "mid": "M-221",
            "shared": [
              "m221"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "e119",
            "t": "p97140",
            "rel": "shared Member",
            "label": "Member M-221",
            "mid": "M-221",
            "shared": [
              "m221"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "i509",
            "t": "p99214",
            "rel": "shared Member",
            "label": "M-104, M-387 · 2",
            "mid": "M-104 +1 · 2",
            "shared": [
              "m104",
              "m387"
            ],
            "w": 2,
            "keep": 1
          },
          {
            "s": "m545",
            "t": "p99214",
            "rel": "shared Member",
            "label": "Member M-221",
            "mid": "M-221",
            "shared": [
              "m221"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "m545",
            "t": "p72148",
            "rel": "shared Member",
            "label": "Member M-221",
            "mid": "M-221",
            "shared": [
              "m221"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "m545",
            "t": "p97140",
            "rel": "shared Member",
            "label": "M-221, M-412 · 2",
            "mid": "M-221 +1 · 2",
            "shared": [
              "m221",
              "m412"
            ],
            "w": 2,
            "keep": 1
          }
        ]
      },
      "verify": {
        "mode": "adj",
        "via": "Member",
        "complete": "cross"
      }
    },
    {
      "id": "code.mem_mem_via_dx",
      "family": "code",
      "tier": 3,
      "derivation": "knn_similarity",
      "derivationLabel": "kNN similarity",
      "viewKind": "knn",
      "parentIds": [
        "code.base_mem_dx",
        "virtual:code.mem_mem_via_dx_full"
      ],
      "parents": [
        "code.base_mem_dx"
      ],
      "edgeParents": [],
      "virtualParents": [
        "code.mem_mem_via_dx_full"
      ],
      "parentNotes": null,
      "shape": "one-mode",
      "kind": "one-mode",
      "nodeTypes": [
        "Member",
        "Member"
      ],
      "via": "Diagnosis",
      "rel": "shared Diagnosis",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": true,
      "weighting": "TF-IDF cosine; Jaccard",
      "pruning": "Blocking; kNN; restricted",
      "window": "member_window / CY",
      "section": "4.7",
      "nodesVia": "Member × Member (Diagnosis)",
      "tellsUs": "Two members with similar condition profiles.",
      "tellsUsSource": "handbook",
      "metrics": [
        {
          "name": "Community (Leiden on kNN)",
          "high": "Clinical cohorts / phenotypes",
          "low": "—",
          "meaning": null,
          "use": "Care-management cohort definitions; profile by top CCSR, dual share, age mix, PMPM, IP and ED per 1,000",
          "caveat": "Comparable to ordinary clustering; the graph earns its keep through label propagation and through explanations by shared codes",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Local typicality (mean similarity to k neighbors)",
          "high": "Typical member for their profile",
          "low": "Clinically unusual: rare disease, data error, or identity-merge error (two people under one ID)",
          "meaning": null,
          "use": "Data quality; rare-disease case management",
          "caveat": "kNN degree is fixed by construction; do not interpret degree",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Neighborhood outcome rate (label propagation of next-year high cost or admission)",
          "high": "Neighbors tend to become high-cost",
          "low": "Low-risk neighborhood",
          "meaning": null,
          "use": "Features for the AI team's existing models",
          "caveat": "Leakage risk: compute only from prior windows",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Cost assortativity within cohort",
          "high": "Clinical similarity explains cost",
          "low": "Cost varies independently of conditions",
          "meaning": null,
          "use": "Tests whether cohorts are useful for cost management",
          "caveat": "Graph-level",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Betweenness on kNN graph",
          "high": "Members bridging cohorts (transitioning profiles)",
          "low": "—",
          "meaning": null,
          "use": "Low practical value; skip in v1",
          "caveat": "Expensive and unstable; shortest paths on a kNN graph are a construction artifact of k",
          "doNotInterpret": true,
          "missing": false
        }
      ],
      "base": "code.base_mem_dx",
      "listedUnder": [
        "code.base_mem_dx"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "m104",
            "col": "L"
          },
          {
            "id": "m387",
            "col": "L"
          },
          {
            "id": "m221",
            "col": "R"
          },
          {
            "id": "m412",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "m104",
            "t": "m221",
            "rel": "shared Diagnosis",
            "label": "Dx E11.9",
            "mid": "E11.9",
            "shared": [
              "e119"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "m104",
            "t": "m387",
            "rel": "shared Diagnosis",
            "label": "Dx I50.9",
            "mid": "I50.9",
            "shared": [
              "i509"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "m221",
            "t": "m412",
            "rel": "shared Diagnosis",
            "label": "Dx M54.5",
            "mid": "M54.5",
            "shared": [
              "m545"
            ],
            "w": 1,
            "keep": 1
          }
        ]
      },
      "verify": {
        "mode": "adj",
        "via": "Diagnosis",
        "complete": 1
      }
    },
    {
      "id": "code.mem_mem_via_proc",
      "family": "code",
      "tier": 3,
      "derivation": "knn_similarity",
      "derivationLabel": "kNN similarity",
      "viewKind": "knn",
      "parentIds": [
        "code.base_mem_proc",
        "virtual:code.mem_mem_via_proc_full"
      ],
      "parents": [
        "code.base_mem_proc"
      ],
      "edgeParents": [],
      "virtualParents": [
        "code.mem_mem_via_proc_full"
      ],
      "parentNotes": null,
      "shape": "one-mode",
      "kind": "one-mode",
      "nodeTypes": [
        "Member",
        "Member"
      ],
      "via": "Procedure",
      "rel": "shared Procedure",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": true,
      "weighting": "Cosine; Jaccard = 1 templates",
      "pruning": "Blocking; kNN; restricted",
      "window": "member_window / CY",
      "section": "4.8",
      "nodesVia": "Member × Member (Procedure)",
      "tellsUs": "Members with similar service-use profiles. Two variants:",
      "tellsUsSource": "handbook",
      "metrics": [
        {
          "name": "Community (profile variant)",
          "high": "Utilization phenotypes (dialysis-dependent, therapy-heavy, imaging-heavy, maternity, behavioral-health intensive outpatient)",
          "low": "—",
          "meaning": null,
          "use": "Utilization management; network planning",
          "caveat": "Overlaps diagnosis cohorts; report the cross-tab",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Diagnosis cohort × procedure cohort mismatch",
          "high": "Members whose care does not match their conditions",
          "low": "Care matches conditions",
          "meaning": null,
          "use": "Practice variation or access problems",
          "caveat": "Severity differences explain some mismatch",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Template clique size (template variant)",
          "high": "Many unrelated members, one billing entity, identical service sets on near-identical dates",
          "low": "Varied services",
          "meaning": null,
          "use": "SIU signal; hand to 04 and 01",
          "caveat": "Dialysis, vaccination clinics and group therapy are standardized; baseline by RBCS family and require diagnosis diversity among members. Bounded by the billing entity × week block, so compare sizes within entity and week",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Degree (profile variant)",
          "high": "—",
          "low": "—",
          "meaning": null,
          "use": "—",
          "caveat": "Fixed at k by kNN construction; do not interpret",
          "doNotInterpret": true,
          "missing": false
        },
        {
          "name": "Member diagnosis diversity inside a template clique",
          "high": "Members clinically unrelated yet billed identically",
          "low": "Clinically similar members (expected)",
          "meaning": null,
          "use": "Strengthens the template signal",
          "caveat": "Needs 4.7 vectors",
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "code.base_mem_proc",
      "listedUnder": [
        "code.base_mem_proc"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "m104",
            "col": "L"
          },
          {
            "id": "m387",
            "col": "L"
          },
          {
            "id": "m221",
            "col": "R"
          },
          {
            "id": "m412",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "m104",
            "t": "m221",
            "rel": "shared Procedure",
            "label": "CPT 99214",
            "mid": "99214",
            "shared": [
              "p99214"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "m104",
            "t": "m387",
            "rel": "shared Procedure",
            "label": "CPT 99214",
            "mid": "99214",
            "shared": [
              "p99214"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "m221",
            "t": "m387",
            "rel": "shared Procedure",
            "label": "CPT 99214",
            "mid": "99214",
            "shared": [
              "p99214"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "m221",
            "t": "m412",
            "rel": "shared Procedure",
            "label": "CPT 97140",
            "mid": "97140",
            "shared": [
              "p97140"
            ],
            "w": 1,
            "keep": 1
          }
        ]
      },
      "verify": {
        "mode": "adj",
        "via": "Procedure",
        "complete": 1
      }
    },
    {
      "id": "code.claim_claim_via_code",
      "family": "code",
      "tier": 3,
      "derivation": "blocked_similarity",
      "derivationLabel": "blocked similarity",
      "viewKind": "similarity",
      "parentIds": [
        "code.base_claim_dx_proc",
        "virtual:code.claim_claim_via_dx_full",
        "virtual:code.claim_claim_via_proc_full"
      ],
      "parents": [
        "code.base_claim_dx_proc"
      ],
      "edgeParents": [],
      "virtualParents": [
        "code.claim_claim_via_dx_full",
        "code.claim_claim_via_proc_full"
      ],
      "parentNotes": null,
      "shape": "one-mode",
      "kind": "one-mode",
      "nodeTypes": [
        "Claim",
        "Claim"
      ],
      "via": "codes",
      "rel": "shared codes",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": true,
      "weighting": "Jaccard + exact-match flags",
      "pruning": "Blocking; restricted",
      "window": "claim / W12",
      "section": "4.9",
      "nodesVia": "Claim × Claim (codes)",
      "tellsUs": "Two claims share codes, restricted by blocking keys:",
      "tellsUsSource": "handbook",
      "metrics": [
        {
          "name": "Connected components of duplicate-class edges",
          "high": "Duplicate groups; size > 2 means repeated rebilling",
          "low": "Isolated claims",
          "meaning": null,
          "use": "Recovery targeting",
          "caveat": "Replacement chains must be collapsed first",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Template component size × member diversity",
          "high": "Cloned claims across unrelated members",
          "low": "—",
          "meaning": null,
          "use": "SIU referral",
          "caveat": "Baseline by procedure family",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Biller near-duplicate share, residualized by specialty",
          "high": "Biller's claims frequently have near-duplicate partners",
          "low": "Normal",
          "meaning": null,
          "use": "Post-pay review",
          "caveat": "Complex inpatient episodes produce many legitimate overlaps",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Within-member claim clustering",
          "high": "Many overlapping claims in a short window",
          "low": "Sparse",
          "meaning": null,
          "use": "Distinguishes intense episodes from duplicate patterns",
          "caveat": "Normal for admissions and dialysis",
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "code.base_claim_dx_proc",
      "listedUnder": [
        "code.base_claim_dx_proc"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "c5101",
            "col": "L"
          },
          {
            "id": "c5103",
            "col": "L"
          },
          {
            "id": "c5105",
            "col": "L"
          },
          {
            "id": "c5102",
            "col": "R"
          },
          {
            "id": "c5104",
            "col": "R"
          },
          {
            "id": "c5106",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "c5101",
            "t": "c5102",
            "rel": "shared codes",
            "label": "E11.9, 99214 · 2",
            "mid": "E11.9 +1 · 2",
            "shared": [
              "e119",
              "p99214"
            ],
            "w": 2,
            "keep": 1
          },
          {
            "s": "c5101",
            "t": "c5103",
            "rel": "shared codes",
            "label": "E11.9, 99214 · 2",
            "mid": "E11.9 +1 · 2",
            "shared": [
              "e119",
              "p99214"
            ],
            "w": 2,
            "keep": 1
          },
          {
            "s": "c5102",
            "t": "c5103",
            "rel": "shared codes",
            "label": "E11.9, 99214 · 2",
            "mid": "E11.9 +1 · 2",
            "shared": [
              "e119",
              "p99214"
            ],
            "w": 2,
            "keep": 1
          },
          {
            "s": "c5102",
            "t": "c5105",
            "rel": "shared codes",
            "label": "I50.9, 99214 · 2",
            "mid": "I50.9 +1 · 2",
            "shared": [
              "i509",
              "p99214"
            ],
            "w": 2,
            "keep": 1
          },
          {
            "s": "c5104",
            "t": "c5106",
            "rel": "shared codes",
            "label": "M54.5, 97140 · 2",
            "mid": "M54.5 +1 · 2",
            "shared": [
              "m545",
              "p97140"
            ],
            "w": 2,
            "keep": 1
          }
        ],
        "note": "blocking: pairs sharing two or more codes"
      },
      "verify": {
        "mode": "adj"
      }
    },
    {
      "id": "code.dx_dx_progression",
      "family": "code",
      "tier": 3,
      "derivation": "temporal",
      "derivationLabel": "temporal",
      "viewKind": "temporal",
      "parentIds": [
        "code.base_mem_dx"
      ],
      "parents": [
        "code.base_mem_dx"
      ],
      "edgeParents": [],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "progression",
      "kind": "progression",
      "nodeTypes": [
        "Diagnosis",
        "Diagnosis"
      ],
      "via": null,
      "rel": "precedes",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": true,
      "restricted": false,
      "weighting": "RR vs matched; direction ratio",
      "pruning": "Significance + direction; 12-month washout",
      "window": "W24",
      "section": "4.10",
      "nodesVia": "Diagnosis → Diagnosis",
      "tellsUs": "Diagnosis → Diagnosis. Weighting: RR vs matched; direction ratio",
      "tellsUsSource": "schema notes",
      "metrics": [
        {
          "name": "Out-strength (residualized)",
          "high": "Upstream conditions preceding many others (illustrative: obesity, prediabetes, hypertension, SUD; Jensen et al. found COPD and gout central in Danish data)",
          "low": "Rarely precedes others",
          "meaning": null,
          "use": "Prevention targets",
          "caveat": "First-coded is not onset; more visits mean earlier coding (detection bias)",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "In-strength",
          "high": "Downstream endpoints (ESRD, heart failure, dementia)",
          "low": "Rarely follows others",
          "meaning": null,
          "use": "Cost forecasting",
          "caveat": "Endpoints also arrive with new enrollment (left censoring)",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Direction ratio d",
          "high": "Near 1: strong temporal order",
          "low": "Near 0.5: co-occurrence without order",
          "meaning": null,
          "use": "Separates progression from comorbidity",
          "caveat": "Copy-forward coding and new-enrollee censoring distort direction",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Forward / reversed PageRank",
          "high": "Forward accumulates at sinks (endpoints); reversed at sources (early markers)",
          "low": "—",
          "meaning": null,
          "use": "Ranking endpoints and early markers",
          "caveat": "State direction explicitly in every answer",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Directed betweenness on significant edges",
          "high": "Gateway conditions on many paths (illustrative: diabetes with complications, CKD stage 3)",
          "low": "Peripheral",
          "meaning": null,
          "use": "Intervention leverage",
          "caveat": "Threshold-sensitive; report across α",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Trajectory support (members following i→j→k with every step significant)",
          "high": "Common multi-step path",
          "low": "Rare path",
          "meaning": null,
          "use": "Rising-risk definitions",
          "caveat": "Cells shrink quickly; suppress below 11",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Lag distribution (median, IQR)",
          "high": "Slow progression",
          "low": "Fast progression",
          "meaning": null,
          "use": "Outreach timing",
          "caveat": "Right-censored by disenrollment and death; use survival estimates",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Strongly connected components / cycles",
          "high": "Recurrent or bidirectional conditions (asthma ↔ pneumonia; depression ↔ anxiety)",
          "low": "Acyclic progression",
          "meaning": null,
          "use": "Condense SCCs before path analysis",
          "caveat": "Cycles also come from coding noise",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Member position score: sum over reachable j within the horizon of P(j given current conditions) × cost delta(j)",
          "high": "Member is on a high-cost path",
          "low": "Low projected transition cost",
          "meaning": null,
          "use": "Care-management outreach list (5.5)",
          "caveat": "Validate prospectively (precision@k); use for outreach only, not enrollment or benefits",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Stratum difference (duals vs. non-duals; LOB; state)",
          "high": "Path specific to a population",
          "low": "Shared path",
          "meaning": null,
          "use": "Duals program design",
          "caveat": "Strata shrink cells further",
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "code.base_mem_dx",
      "listedUnder": [
        "code.base_mem_dx"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "e119",
            "col": "L"
          },
          {
            "id": "m545",
            "col": "L"
          },
          {
            "id": "i509",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "e119",
            "t": "i509",
            "rel": "precedes",
            "label": "then → (M-104)",
            "shared": [
              "m104"
            ],
            "w": 1,
            "dir": 1,
            "keep": 1
          },
          {
            "s": "e119",
            "t": "m545",
            "rel": "precedes",
            "label": "then → (M-221)",
            "shared": [
              "m221"
            ],
            "w": 1,
            "dir": 1,
            "keep": 1
          }
        ],
        "note": "first coded date per member"
      },
      "verify": {
        "mode": "adj",
        "token": "then →"
      }
    },
    {
      "id": "adj.prov_prov_via_reason",
      "family": "adj",
      "tier": 2,
      "derivation": "strict",
      "derivationLabel": "strict",
      "viewKind": "projection",
      "parentIds": [
        "adj.base_prov_reason"
      ],
      "parents": [
        "adj.base_prov_reason"
      ],
      "edgeParents": [],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "one-mode",
      "kind": "one-mode",
      "nodeTypes": [
        "Provider",
        "Provider"
      ],
      "via": "DenialReason",
      "rel": "shared DenialReason",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": false,
      "weighting": "Cosine on positive log-O/E vectors",
      "pruning": "Generic reasons out; kNN 15 + disparity",
      "window": "W12",
      "section": "4.1",
      "nodesVia": "Provider × Provider (DenialReason)",
      "tellsUs": "Two rendering providers are over-denied for the same reasons, relative to what their peer cells predict. The edge is about shared excess, not shared volume.",
      "tellsUsSource": "handbook",
      "metrics": [
        {
          "name": "Weighted degree",
          "high": "Many providers share this provider's excess profile: a prevalent archetype",
          "low": "Idiosyncratic profile; may be a one-off problem. The kNN 15 backbone caps the neighbor count by construction, so read the similarity mass",
          "meaning": null,
          "use": null,
          "caveat": null,
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Community",
          "high": "Denial archetype (for example \"ortho, lumbar MRI, conservative-therapy criterion\")",
          "low": "Only valid with profile and flag",
          "meaning": null,
          "use": null,
          "caveat": null,
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Betweenness",
          "high": "Bridges archetypes: a shared billing vendor, clearinghouse, or multi-specialty group",
          "low": "Inflated by weak edges; use backbone only",
          "meaning": null,
          "use": null,
          "caveat": null,
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Clustering coefficient",
          "high": "Coherent archetype",
          "low": "Projection inflation, plus kNN symmetrization; compare with null",
          "meaning": null,
          "use": null,
          "caveat": null,
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "k-core",
          "high": "Core members to name on the profile card",
          "low": "Threshold-dependent",
          "meaning": null,
          "use": null,
          "caveat": null,
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Assortativity by specialty, state, TIN",
          "high": "Which attribute drives similarity",
          "low": "High state assortativity: communities are state contracts, not behavior",
          "meaning": null,
          "use": null,
          "caveat": null,
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Connected components",
          "high": "Isolated providers or small idiosyncratic clusters",
          "low": "Many singletons after pruning is normal",
          "meaning": null,
          "use": null,
          "caveat": null,
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "adj.base_prov_reason",
      "listedUnder": [
        "adj.base_prov_reason"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "pat",
            "col": "L"
          },
          {
            "id": "lin",
            "col": "L"
          },
          {
            "id": "oka",
            "col": "R"
          },
          {
            "id": "rey",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "pat",
            "t": "oka",
            "rel": "shared DenialReason",
            "label": "Denial CARC 16",
            "mid": "CARC 16",
            "shared": [
              "c16"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "oka",
            "t": "lin",
            "rel": "shared DenialReason",
            "label": "Denial Cons. tx",
            "mid": "Cons. tx",
            "shared": [
              "cons"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "lin",
            "t": "rey",
            "rel": "shared DenialReason",
            "label": "Denial CARC 197",
            "mid": "CARC 197",
            "shared": [
              "c197"
            ],
            "w": 1,
            "keep": 1
          }
        ]
      },
      "verify": {
        "mode": "adj",
        "via": "DenialReason",
        "complete": 1
      }
    },
    {
      "id": "adj.reason_reason_via_claim",
      "family": "adj",
      "tier": 2,
      "derivation": "strict",
      "derivationLabel": "strict",
      "viewKind": "projection",
      "parentIds": [
        "edge:DENIED_FOR"
      ],
      "parents": [],
      "edgeParents": [
        "DENIED_FOR"
      ],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "one-mode",
      "kind": "one-mode",
      "nodeTypes": [
        "DenialReason",
        "DenialReason"
      ],
      "via": "Claim or line",
      "rel": "same Claim or line",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": false,
      "weighting": "NPMI; P(b ∣ a)",
      "pruning": "Hypergeometric FDR",
      "window": "W12",
      "section": "4.2",
      "nodesVia": "DenialReason × DenialReason (Claim or line)",
      "tellsUs": "Two reasons appear together on claims more often than independence predicts.",
      "tellsUsSource": "handbook",
      "metrics": [
        {
          "name": "Weighted degree",
          "high": "Co-travels with many reasons; often generic",
          "low": "Specific reason",
          "meaning": null,
          "use": null,
          "caveat": null,
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "PageRank",
          "high": "Hub reason in the co-occurrence web",
          "low": "Usually generic codes; prune first",
          "meaning": null,
          "use": null,
          "caveat": null,
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Betweenness",
          "high": "Bridges reason families (for example CARC 197, authorization absent, between authorization and medical-necessity families)",
          "low": "Pruning-dependent",
          "meaning": null,
          "use": null,
          "caveat": null,
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Community",
          "high": "Edit family or denial bundle",
          "low": "Compare with how the edit engine groups rules",
          "meaning": null,
          "use": null,
          "caveat": null,
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Directed asymmetry, P(b ∣ a) much greater than P(a ∣ b)",
          "high": "a implies b: edit sequencing or a redundant downstream edit",
          "low": "Small counts",
          "meaning": null,
          "use": null,
          "caveat": null,
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Triangles",
          "high": "Three-edit stacks on the same claims",
          "low": "Grain matters",
          "meaning": null,
          "use": null,
          "caveat": null,
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "adj.base_proc_reason",
      "listedUnder": [
        "adj.base_proc_reason"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "cons",
            "col": "L"
          },
          {
            "id": "c16",
            "col": "L"
          },
          {
            "id": "c197",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "cons",
            "t": "c197",
            "rel": "same Claim",
            "label": "Claim C-6102",
            "mid": "C-6102",
            "shared": [
              "c6102"
            ],
            "w": 1,
            "keep": 1
          }
        ]
      },
      "verify": {
        "mode": "adj",
        "ctx": 1,
        "via": "Claim",
        "rels": [
          "DENIED_FOR"
        ],
        "complete": 1
      }
    },
    {
      "id": "adj.reason_reason_via_prov",
      "family": "adj",
      "tier": 2,
      "derivation": "strict",
      "derivationLabel": "strict",
      "viewKind": "projection",
      "parentIds": [
        "adj.base_prov_reason"
      ],
      "parents": [
        "adj.base_prov_reason"
      ],
      "edgeParents": [],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "one-mode",
      "kind": "one-mode",
      "nodeTypes": [
        "DenialReason",
        "DenialReason"
      ],
      "via": "Provider",
      "rel": "shared Provider",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": false,
      "weighting": "Cosine on provider O/E vectors",
      "pruning": "Hypergeometric FDR",
      "window": "W12",
      "section": "4.3",
      "nodesVia": "DenialReason × DenialReason (Provider)",
      "tellsUs": "The same providers are over-exposed to both reasons, whether or not the reasons appear on the same claim. This is population-level co-exposure.",
      "tellsUsSource": "handbook",
      "metrics": [
        {
          "name": "Edge weight",
          "high": "Co-exposed populations",
          "low": "Specialty confounding if not residualized",
          "meaning": null,
          "use": null,
          "caveat": null,
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Community",
          "high": "Provider education topic bundle",
          "low": "Validate with provider relations",
          "meaning": null,
          "use": null,
          "caveat": null,
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Betweenness",
          "high": "Reason linking two operational problem areas",
          "low": "Pruning-dependent",
          "meaning": null,
          "use": null,
          "caveat": null,
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Assortativity by reason family",
          "high": "Families cluster as expected",
          "low": "Cross-family edges are the interesting ones",
          "meaning": null,
          "use": null,
          "caveat": null,
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "adj.base_prov_reason",
      "listedUnder": [
        "adj.base_prov_reason"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "cons",
            "col": "L"
          },
          {
            "id": "c16",
            "col": "L"
          },
          {
            "id": "c197",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "cons",
            "t": "c197",
            "rel": "shared Provider",
            "label": "Dr. Lin",
            "shared": [
              "lin"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "cons",
            "t": "c16",
            "rel": "shared Provider",
            "label": "Dr. Okafor",
            "shared": [
              "oka"
            ],
            "w": 1,
            "keep": 1
          }
        ]
      },
      "verify": {
        "mode": "adj",
        "via": "Provider",
        "complete": 1
      }
    },
    {
      "id": "adj.proc_proc_via_reason",
      "family": "adj",
      "tier": 2,
      "derivation": "strict",
      "derivationLabel": "strict",
      "viewKind": "projection",
      "parentIds": [
        "adj.base_proc_reason"
      ],
      "parents": [
        "adj.base_proc_reason"
      ],
      "edgeParents": [],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "one-mode",
      "kind": "one-mode",
      "nodeTypes": [
        "Procedure",
        "Procedure"
      ],
      "via": "DenialReason",
      "rel": "shared DenialReason",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": false,
      "weighting": "Cosine on reason lift vectors",
      "pruning": "kNN 10",
      "window": "W12",
      "section": "4.4",
      "nodesVia": "Procedure × Procedure (DenialReason)",
      "tellsUs": "Two procedures are denied for the same reasons at similar over-representation, so in practice they behave like one policy family.",
      "tellsUsSource": "handbook",
      "metrics": [
        {
          "name": "Community",
          "high": "De-facto policy family",
          "low": "Compare with the written clinical policy catalog: mismatch means inconsistent application or an undocumented edit",
          "meaning": null,
          "use": null,
          "caveat": null,
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Betweenness",
          "high": "Procedure governed by two policies",
          "low": "Policy overlap or conflict",
          "meaning": null,
          "use": null,
          "caveat": null,
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Weighted degree",
          "high": "Procedure shares its denial profile with many others",
          "low": "Generic profile. The kNN 10 backbone caps the neighbor count by construction",
          "meaning": null,
          "use": null,
          "caveat": null,
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "k-core",
          "high": "Core procedures of a family",
          "low": "Threshold-dependent",
          "meaning": null,
          "use": null,
          "caveat": null,
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Persistence across quarters",
          "high": "Stable family",
          "low": "A family that appears after a policy date is that policy's footprint",
          "meaning": null,
          "use": null,
          "caveat": null,
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "adj.base_proc_reason",
      "listedUnder": [
        "adj.base_proc_reason"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "p99214",
            "col": "L"
          },
          {
            "id": "p97140",
            "col": "L"
          },
          {
            "id": "p72148",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "p99214",
            "t": "p97140",
            "rel": "shared DenialReason",
            "label": "Denial CARC 16",
            "mid": "CARC 16",
            "shared": [
              "c16"
            ],
            "w": 1,
            "keep": 1
          }
        ]
      },
      "verify": {
        "mode": "adj",
        "via": "DenialReason",
        "complete": 1
      }
    },
    {
      "id": "adj.proc_reason_via_prov",
      "family": "adj",
      "tier": 2,
      "derivation": "cross_mode",
      "derivationLabel": "cross-mode",
      "viewKind": "projection",
      "parentIds": [
        "virtual:adj.base_prov_proc_reason_triple"
      ],
      "parents": [],
      "edgeParents": [],
      "virtualParents": [
        "adj.base_prov_proc_reason_triple"
      ],
      "parentNotes": null,
      "shape": "one-mode",
      "kind": "one-mode",
      "nodeTypes": [
        "Procedure",
        "DenialReason"
      ],
      "via": "Provider",
      "rel": "shared Provider",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": false,
      "weighting": "Breadth; HHI; breadth ratio",
      "pruning": "Minimum breadth",
      "window": "W12",
      "section": "4.5",
      "nodesVia": "Procedure × DenialReason (Provider)",
      "tellsUs": "How widely across the network a procedure is denied for a reason. The direct Procedure–DenialReason bipartite (B3) says how often; this projection says how many independent providers it happens to.",
      "tellsUsSource": "handbook",
      "metrics": [
        {
          "name": "Breadth ratio",
          "high": "More providers affected than chance: policy-driven",
          "low": "Below 1: concentrated in a few providers",
          "meaning": null,
          "use": null,
          "caveat": null,
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Provider HHI",
          "high": "Concentrated",
          "low": "Spread",
          "meaning": null,
          "use": null,
          "caveat": null,
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Overturn rate",
          "high": "Denials do not stick",
          "low": "Selection bias",
          "meaning": null,
          "use": null,
          "caveat": null,
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Trend across windows",
          "high": "Spreading or shrinking",
          "low": "Policy breakpoints",
          "meaning": null,
          "use": null,
          "caveat": null,
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "adj.base_proc_reason",
      "listedUnder": [
        "adj.base_proc_reason"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "p99214",
            "col": "L"
          },
          {
            "id": "p72148",
            "col": "L"
          },
          {
            "id": "p97140",
            "col": "L"
          },
          {
            "id": "cons",
            "col": "R"
          },
          {
            "id": "c197",
            "col": "R"
          },
          {
            "id": "c16",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "p99214",
            "t": "c16",
            "rel": "breadth",
            "label": "Dr. Patel, Dr. Okafor · 2",
            "mid": "Dr. Patel +1 · 2",
            "shared": [
              "pat",
              "oka"
            ],
            "w": 2,
            "keep": 1
          },
          {
            "s": "p72148",
            "t": "cons",
            "rel": "breadth",
            "label": "Dr. Okafor, Dr. Lin · 2",
            "mid": "Dr. Okafor +1 · 2",
            "shared": [
              "oka",
              "lin"
            ],
            "w": 2,
            "keep": 1
          },
          {
            "s": "p97140",
            "t": "c197",
            "rel": "breadth",
            "label": "Dr. Lin, Dr. Reyes · 2",
            "mid": "Dr. Lin +1 · 2",
            "shared": [
              "lin",
              "rey"
            ],
            "w": 2,
            "keep": 1
          },
          {
            "s": "p97140",
            "t": "c16",
            "rel": "breadth",
            "label": "Dr. Patel",
            "shared": [
              "pat"
            ],
            "w": 1,
            "keep": 1
          }
        ],
        "note": "breadth: providers with that procedure denied for that reason"
      },
      "verify": {
        "mode": "adj",
        "ctx": 1
      }
    },
    {
      "id": "adj.prov_prov_via_appealed_proc",
      "family": "adj",
      "tier": 2,
      "derivation": "filtered",
      "derivationLabel": "filtered",
      "viewKind": "projection",
      "parentIds": [
        "adj.base_prov_appeal_outcome"
      ],
      "parents": [
        "adj.base_prov_appeal_outcome"
      ],
      "edgeParents": [],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "one-mode",
      "kind": "one-mode",
      "nodeTypes": [
        "Provider",
        "Provider"
      ],
      "via": "appealed Procedure",
      "rel": "shared appealed Procedure",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": false,
      "weighting": "Cosine per outcome layer (variant)",
      "pruning": "kNN 10 per layer",
      "window": "W12",
      "section": "4.6",
      "nodesVia": "Provider × Provider (appealed Procedure)",
      "tellsUs": "Two providers contest the same procedures.",
      "tellsUsSource": "handbook",
      "metrics": [
        {
          "name": "Community, overturn layer",
          "high": "Coalition of providers who keep winning on the same procedures: the policy loses consistently",
          "low": "Policy review candidate",
          "meaning": null,
          "use": null,
          "caveat": null,
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Community, upheld layer",
          "high": "Providers who keep appealing unwinnable cases",
          "low": "Education, or an appeal-automation vendor at work",
          "meaning": null,
          "use": null,
          "caveat": null,
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Betweenness",
          "high": "Multi-specialty provider bridging two contested-procedure groups",
          "low": "Volume artifact if unpruned; sensitive to k on the kNN 10 backbone",
          "meaning": null,
          "use": null,
          "caveat": null,
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Layer overlap (same pair strong in both layers)",
          "high": "Mixed outcomes on the same procedures: inconsistent review decisions",
          "low": "Check reviewer and vendor stratification",
          "meaning": null,
          "use": null,
          "caveat": null,
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "adj.base_prov_appeal_outcome",
      "listedUnder": [
        "adj.base_prov_appeal_outcome"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "pat",
            "col": "L"
          },
          {
            "id": "lin",
            "col": "L"
          },
          {
            "id": "oka",
            "col": "R"
          },
          {
            "id": "rey",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "oka",
            "t": "lin",
            "rel": "shared appealed Procedure",
            "label": "CPT 72148",
            "mid": "72148",
            "shared": [
              "p72148"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "lin",
            "t": "rey",
            "rel": "shared appealed Procedure",
            "label": "CPT 97140",
            "mid": "97140",
            "shared": [
              "p97140"
            ],
            "w": 1,
            "keep": 1
          }
        ]
      },
      "verify": {
        "mode": "adj",
        "ctx": 1,
        "via": "Procedure",
        "rels": [
          "APPEALED"
        ],
        "complete": 1
      }
    },
    {
      "id": "adj.be_be_via_reason",
      "family": "adj",
      "tier": 2,
      "derivation": "strict",
      "derivationLabel": "strict",
      "viewKind": "projection",
      "parentIds": [
        "adj.base_be_reason"
      ],
      "parents": [
        "adj.base_be_reason"
      ],
      "edgeParents": [],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "one-mode",
      "kind": "one-mode",
      "nodeTypes": [
        "BillingEntity",
        "BillingEntity"
      ],
      "via": "DenialReason",
      "rel": "shared DenialReason",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": false,
      "weighting": "Cosine on entity log-O/E; dollar variant",
      "pruning": "< 500 claims out; generic codes out",
      "window": "W12",
      "section": "4.7a",
      "nodesVia": "BE × BE (DenialReason)",
      "tellsUs": "BE × BE (DenialReason). Weighting: Cosine on entity log-O/E; dollar variant",
      "tellsUsSource": "schema notes",
      "metrics": [
        {
          "name": "Community (4.7a)",
          "high": "Group archetype, for example \"facility-based groups with timely filing plus COB\"",
          "low": "Validate assortativity by state and LOB first",
          "meaning": null,
          "use": null,
          "caveat": null,
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Betweenness (4.7a)",
          "high": "Entity sharing a denial profile with unrelated clusters: shared vendor",
          "low": "Backbone only",
          "meaning": null,
          "use": null,
          "caveat": null,
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Within-entity dispersion (4.7d)",
          "high": "Clinician-specific problem",
          "low": "Low: billing office problem; fix once for the whole entity",
          "meaning": null,
          "use": null,
          "caveat": null,
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "LOB concentration",
          "high": "Configuration issue in one contract",
          "low": "Confounded with patient mix",
          "meaning": null,
          "use": null,
          "caveat": null,
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "adj.base_be_reason",
      "listedUnder": [
        "adj.base_be_reason"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "be1",
            "col": "L"
          },
          {
            "id": "be2",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "be1",
            "t": "be2",
            "rel": "shared DenialReason",
            "label": "Denial Cons. tx",
            "mid": "Cons. tx",
            "shared": [
              "cons"
            ],
            "w": 1,
            "keep": 1
          }
        ]
      },
      "verify": {
        "mode": "adj",
        "via": "DenialReason",
        "complete": 1
      }
    },
    {
      "id": "adj.be_be_via_appealed_proc",
      "family": "adj",
      "tier": 2,
      "derivation": "filtered",
      "derivationLabel": "filtered",
      "viewKind": "projection",
      "parentIds": [
        "adj.base_prov_appeal_outcome"
      ],
      "parents": [
        "adj.base_prov_appeal_outcome"
      ],
      "edgeParents": [],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "one-mode",
      "kind": "one-mode",
      "nodeTypes": [
        "BillingEntity",
        "BillingEntity"
      ],
      "via": "appealed Procedure",
      "rel": "shared appealed Procedure",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": false,
      "weighting": "Cosine per outcome layer",
      "pruning": "< 20 resolved appeals out",
      "window": "W12",
      "section": "4.7b",
      "nodesVia": "BE × BE (appealed Procedure)",
      "tellsUs": "BE × BE (appealed Procedure). Weighting: Cosine per outcome layer",
      "tellsUsSource": "schema notes",
      "metrics": [],
      "base": "adj.base_prov_appeal_outcome",
      "listedUnder": [
        "adj.base_prov_appeal_outcome"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "be1",
            "col": "L"
          },
          {
            "id": "be2",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "be1",
            "t": "be2",
            "rel": "shared appealed Procedure",
            "label": "CPT 72148",
            "mid": "72148",
            "shared": [
              "p72148"
            ],
            "w": 1,
            "keep": 1
          }
        ]
      },
      "verify": {
        "mode": "adj",
        "ctx": 1,
        "via": "Procedure",
        "rels": [
          "APPEALED"
        ],
        "complete": 1
      }
    },
    {
      "id": "adj.be_be_via_pa_denied_proc",
      "family": "adj",
      "tier": 2,
      "derivation": "filtered",
      "derivationLabel": "filtered",
      "viewKind": "projection",
      "parentIds": [
        "adj.base_prov_proc_pa"
      ],
      "parents": [
        "adj.base_prov_proc_pa"
      ],
      "edgeParents": [],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "one-mode",
      "kind": "one-mode",
      "nodeTypes": [
        "BillingEntity",
        "BillingEntity"
      ],
      "via": "PA-denied Procedure",
      "rel": "shared PA-denied Procedure",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": false,
      "weighting": "Cosine on PA-denial O/E",
      "pruning": "< 30 PA requests out",
      "window": "W12",
      "section": "4.7c",
      "nodesVia": "BE × BE (PA-denied Procedure)",
      "tellsUs": "BE × BE (PA-denied Procedure). Weighting: Cosine on PA-denial O/E",
      "tellsUsSource": "schema notes",
      "metrics": [],
      "base": "adj.base_prov_proc_pa",
      "listedUnder": [
        "adj.base_prov_proc_pa"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "be1",
            "col": "L"
          },
          {
            "id": "be2",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "be1",
            "t": "be2",
            "rel": "shared PA-denied Procedure",
            "label": "CPT 72148",
            "mid": "72148",
            "shared": [
              "p72148"
            ],
            "w": 1,
            "keep": 1
          }
        ]
      },
      "verify": {
        "mode": "adj",
        "ctx": 1,
        "via": "Procedure",
        "rels": [
          "PA_DENIED"
        ],
        "complete": 1
      }
    },
    {
      "id": "adj.prov_prov_within_be",
      "family": "adj",
      "tier": 2,
      "derivation": "filtered",
      "derivationLabel": "filtered",
      "viewKind": "projection",
      "parentIds": [
        "adj.base_prov_reason",
        "edge:BILLED_BY"
      ],
      "parents": [
        "adj.base_prov_reason"
      ],
      "edgeParents": [
        "BILLED_BY"
      ],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "within-group",
      "kind": "within-group",
      "nodeTypes": [
        "Provider",
        "Provider"
      ],
      "via": null,
      "rel": "same BE · similar denials",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": false,
      "weighting": "Jensen–Shannon divergence; top-NPI share",
      "pruning": "≥ 3 active NPIs",
      "window": "W12",
      "section": "4.7d",
      "nodesVia": "Provider × Provider inside one BE",
      "tellsUs": "Provider × Provider inside one BE. Weighting: Jensen–Shannon divergence; top-NPI share",
      "tellsUsSource": "schema notes",
      "metrics": [],
      "base": "adj.base_prov_reason",
      "listedUnder": [
        "adj.base_prov_reason"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "pat",
            "col": "L"
          },
          {
            "id": "lin",
            "col": "L"
          },
          {
            "id": "oka",
            "col": "R"
          },
          {
            "id": "rey",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "pat",
            "t": "oka",
            "rel": "within BE",
            "label": "Denial CARC 16 · within TIN 74-1102",
            "mid": "CARC 16",
            "shared": [
              "c16"
            ],
            "scope": [
              "be1"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "lin",
            "t": "rey",
            "rel": "within BE",
            "label": "Denial CARC 197 · within TIN 31-5580",
            "mid": "CARC 197",
            "shared": [
              "c197"
            ],
            "scope": [
              "be2"
            ],
            "w": 1,
            "keep": 1
          }
        ],
        "note": "pairs inside one TIN only"
      },
      "verify": {
        "mode": "adj"
      }
    },
    {
      "id": "adj.proc_proc_via_pa_requester",
      "family": "adj",
      "tier": 2,
      "derivation": "filtered",
      "derivationLabel": "filtered",
      "viewKind": "projection",
      "parentIds": [
        "adj.base_prov_proc_pa"
      ],
      "parents": [
        "adj.base_prov_proc_pa"
      ],
      "edgeParents": [],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "one-mode",
      "kind": "one-mode",
      "nodeTypes": [
        "Procedure",
        "Procedure"
      ],
      "via": "requesting Provider",
      "rel": "shared requesting Provider",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": false,
      "weighting": "Hypergeometric z (approval-twin variant)",
      "pruning": "FDR",
      "window": "W12",
      "section": "4.8",
      "nodesVia": "PA-denied Procedure × Procedure (requesting Provider)",
      "tellsUs": "Two procedures tend to be denied at PA for the same requesting providers.",
      "tellsUsSource": "handbook",
      "metrics": [
        {
          "name": "Community",
          "high": "PA denial bundle: a clinical pathway in conflict with policy (for example lumbar MRI, epidural steroid injection, and lumbar fusion denied together under conservative-therapy prerequisites)",
          "low": "Could also be a set of requesters who submit incomplete requests; check overturn basis",
          "meaning": null,
          "use": null,
          "caveat": null,
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Weighted degree",
          "high": "Procedure frequently co-denied",
          "low": "High-volume procedures dominate without z-scoring",
          "meaning": null,
          "use": null,
          "caveat": null,
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Betweenness",
          "high": "Procedure linking two denial bundles",
          "low": "Pathway overlap",
          "meaning": null,
          "use": null,
          "caveat": null,
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Approval-twin community",
          "high": "Gold-card bundle",
          "low": "Deterrence caveat",
          "meaning": null,
          "use": null,
          "caveat": null,
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "adj.base_prov_proc_pa",
      "listedUnder": [
        "adj.base_prov_proc_pa"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "p72148",
            "col": "L"
          },
          {
            "id": "p97140",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "p72148",
            "t": "p97140",
            "rel": "shared requesting Provider",
            "label": "Dr. Lin",
            "shared": [
              "lin"
            ],
            "w": 1,
            "keep": 1
          }
        ]
      },
      "verify": {
        "mode": "adj"
      }
    },
    {
      "id": "adj.mem_mem_via_experience",
      "family": "adj",
      "tier": 2,
      "derivation": "strict",
      "derivationLabel": "strict",
      "viewKind": "projection",
      "parentIds": [
        "virtual:adj.base_mem_experience"
      ],
      "parents": [],
      "edgeParents": [],
      "virtualParents": [
        "adj.base_mem_experience"
      ],
      "parentNotes": null,
      "shape": "one-mode",
      "kind": "one-mode",
      "nodeTypes": [
        "Member",
        "Member"
      ],
      "via": "adverse-experience tuple",
      "rel": "shared adverse experience",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": false,
      "weighting": "IDF-weighted shared tuples",
      "pruning": "Minimum shared weight; restricted; profiles only",
      "window": "W12",
      "section": "4.9",
      "nodesVia": "Member × Member (adverse-experience tuple)",
      "tellsUs": "Members who went through the same adverse experience, from the same source, in the same period.",
      "tellsUsSource": "handbook",
      "metrics": [
        {
          "name": "Component or community",
          "high": "Grievance hotspot with a common source",
          "low": "Small clusters suppressed",
          "meaning": null,
          "use": null,
          "caveat": null,
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Cluster growth rate across months",
          "high": "Emerging problem",
          "low": "Seasonal enrollment changes",
          "meaning": null,
          "use": null,
          "caveat": null,
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Members in two or more hotspots",
          "high": "Compounded adverse experience",
          "low": "Care management outreach; not targeting",
          "meaning": null,
          "use": null,
          "caveat": null,
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Timeliness breach rate in cluster",
          "high": "Late decisions are part of the experience",
          "low": "Clock rules differ by program",
          "meaning": null,
          "use": null,
          "caveat": null,
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Overturn rate in cluster",
          "high": "Members win on appeal: decisions at the source are wrong",
          "low": "Few member appeals",
          "meaning": null,
          "use": null,
          "caveat": null,
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "adj.base_proc_reason",
      "listedUnder": [
        "adj.base_proc_reason"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "m104",
            "col": "L"
          },
          {
            "id": "m387",
            "col": "L"
          },
          {
            "id": "m221",
            "col": "R"
          },
          {
            "id": "m412",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "m104",
            "t": "m387",
            "rel": "shared adverse experience",
            "label": "72148 + Cons. tx",
            "shared": [
              "p72148",
              "cons"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "m104",
            "t": "m412",
            "rel": "shared adverse experience",
            "label": "97140 + CARC 197",
            "shared": [
              "p97140",
              "c197"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "m221",
            "t": "m387",
            "rel": "shared adverse experience",
            "label": "99214 + CARC 16",
            "shared": [
              "p99214",
              "c16"
            ],
            "w": 1,
            "keep": 1
          }
        ],
        "note": "tuple = (procedure, denial reason)"
      },
      "verify": {
        "mode": "adj",
        "ctx": 1
      }
    },
    {
      "id": "adj.prov_proc_lifecycle",
      "family": "adj",
      "tier": 2,
      "derivation": "cross_mode",
      "derivationLabel": "cross-mode",
      "viewKind": "projection",
      "parentIds": [
        "adj.base_prov_proc_pa",
        "edge:UNDER_AUTH",
        "edge:HAS_PROC",
        "edge:CONTESTS"
      ],
      "parents": [
        "adj.base_prov_proc_pa"
      ],
      "edgeParents": [
        "UNDER_AUTH",
        "HAS_PROC",
        "CONTESTS"
      ],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "lifecycle",
      "kind": "lifecycle",
      "nodeTypes": [
        "Provider",
        "Procedure"
      ],
      "via": "lifecycle meta-path M",
      "rel": "PA → claim → appeal path",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": true,
      "restricted": false,
      "weighting": "Step conversion rates; full_path_oe",
      "pruning": "n_pa ≥ 20; mature cohorts",
      "window": "COHORT",
      "section": "4.10a",
      "nodesVia": "Provider → Procedure (lifecycle meta-path M)",
      "tellsUs": "Provider → Procedure (lifecycle meta-path M). Weighting: Step conversion rates; full_path_oe",
      "tellsUsSource": "schema notes",
      "metrics": [
        {
          "name": "full_path_oe",
          "high": "This provider–procedure pair repeatedly travels the most expensive, most abrasive route: denied twice, then reversed",
          "low": "Linkage errors",
          "meaning": null,
          "use": null,
          "caveat": null,
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "break_step",
          "high": "Where the process diverges from peers (for example PA denial rate normal, but overturn rate high)",
          "low": "Small counts per step",
          "meaning": null,
          "use": null,
          "caveat": null,
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "PathSim community",
          "high": "Providers sharing a failure pattern",
          "low": "Use with 4.1 to see whether denial profile and lifecycle pattern agree",
          "meaning": null,
          "use": null,
          "caveat": null,
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "reversal_yield (procedure)",
          "high": "PA reviews rarely change the final outcome",
          "low": "Deterrence",
          "meaning": null,
          "use": null,
          "caveat": null,
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "adj.base_prov_proc_pa",
      "listedUnder": [
        "adj.base_prov_proc_pa"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "pat",
            "col": "L"
          },
          {
            "id": "oka",
            "col": "L"
          },
          {
            "id": "lin",
            "col": "L"
          },
          {
            "id": "rey",
            "col": "L"
          },
          {
            "id": "p99214",
            "col": "R"
          },
          {
            "id": "p72148",
            "col": "R"
          },
          {
            "id": "p97140",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "pat",
            "t": "p97140",
            "rel": "lifecycle path",
            "label": "1 PA → 1 denied",
            "short": "1 PA",
            "w": 1,
            "dir": 1,
            "keep": 1
          },
          {
            "s": "oka",
            "t": "p72148",
            "rel": "lifecycle path",
            "label": "1 PA → 1 denied → 1 appeal",
            "mid": "1 PA → 1 denied",
            "short": "1 PA",
            "w": 1,
            "dir": 1,
            "keep": 1
          },
          {
            "s": "lin",
            "t": "p72148",
            "rel": "lifecycle path",
            "label": "2 PAs → 2 denied → 2 appeals",
            "mid": "2 PAs → 2 denied",
            "short": "2 PAs",
            "w": 2,
            "dir": 1,
            "keep": 1
          },
          {
            "s": "lin",
            "t": "p97140",
            "rel": "lifecycle path",
            "label": "1 PA → 1 denied → 1 appeal",
            "mid": "1 PA → 1 denied",
            "short": "1 PA",
            "w": 1,
            "dir": 1,
            "keep": 1
          },
          {
            "s": "rey",
            "t": "p97140",
            "rel": "lifecycle path",
            "label": "1 PA → 1 denied → 1 appeal",
            "mid": "1 PA → 1 denied",
            "short": "1 PA",
            "w": 1,
            "dir": 1,
            "keep": 1
          }
        ],
        "note": "counts along PA → denied claim → appeal"
      },
      "verify": {
        "mode": "score",
        "token": "PA"
      }
    },
    {
      "id": "adj.prov_prov_lifecycle_pathsim",
      "family": "adj",
      "tier": 2,
      "derivation": "mixed_relation",
      "derivationLabel": "mixed-relation",
      "viewKind": "projection",
      "parentIds": [
        "adj.prov_proc_lifecycle"
      ],
      "parents": [
        "adj.prov_proc_lifecycle"
      ],
      "edgeParents": [],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "lifecycle",
      "kind": "lifecycle",
      "nodeTypes": [
        "Provider",
        "Provider"
      ],
      "via": "meta-path M",
      "rel": "PathSim on PA → claim → appeal",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": false,
      "weighting": "PathSim",
      "pruning": "As 4.10a",
      "window": "COHORT",
      "section": "4.10b",
      "nodesVia": "Provider × Provider (meta-path M)",
      "tellsUs": "Provider × Provider (meta-path M). Weighting: PathSim",
      "tellsUsSource": "schema notes",
      "metrics": [],
      "base": "adj.base_prov_proc_pa",
      "listedUnder": [
        "adj.base_prov_proc_pa"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "pat",
            "col": "L"
          },
          {
            "id": "lin",
            "col": "L"
          },
          {
            "id": "oka",
            "col": "R"
          },
          {
            "id": "rey",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "pat",
            "t": "lin",
            "rel": "PathSim",
            "label": "PathSim 0.33",
            "w": 0.33,
            "keep": 1
          },
          {
            "s": "pat",
            "t": "rey",
            "rel": "PathSim",
            "label": "PathSim 1.00",
            "w": 1.0,
            "keep": 1
          },
          {
            "s": "oka",
            "t": "lin",
            "rel": "PathSim",
            "label": "PathSim 0.67",
            "w": 0.67,
            "keep": 1
          },
          {
            "s": "lin",
            "t": "rey",
            "rel": "PathSim",
            "label": "PathSim 0.33",
            "w": 0.33,
            "keep": 1
          }
        ],
        "note": "PathSim on provider × procedure lifecycle path counts"
      },
      "verify": {
        "mode": "score",
        "token": "PathSim"
      }
    },
    {
      "id": "adj.prov_prov_via_pa_denied_proc",
      "family": "adj",
      "tier": 2,
      "derivation": "filtered",
      "derivationLabel": "filtered",
      "viewKind": "projection",
      "parentIds": [
        "adj.base_prov_proc_pa"
      ],
      "parents": [
        "adj.base_prov_proc_pa"
      ],
      "edgeParents": [],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "one-mode",
      "kind": "one-mode",
      "nodeTypes": [
        "Provider",
        "Provider"
      ],
      "via": "PA-denied Procedure",
      "rel": "shared PA-denied Procedure",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": false,
      "weighting": "Cosine on PA-denial O/E",
      "pruning": "< 10 requests out; kNN 10",
      "window": "W12",
      "section": "4.11",
      "nodesVia": "Provider × Provider (PA-denied Procedure)",
      "tellsUs": "Two requesting providers fail PA on the same procedures.",
      "tellsUsSource": "handbook",
      "metrics": [
        {
          "name": "Community",
          "high": "Requesters failing the same criteria",
          "low": "Candidate group for documentation templates or peer-to-peer",
          "meaning": null,
          "use": null,
          "caveat": null,
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Betweenness",
          "high": "Provider bridging two failure groups",
          "low": "Multi-specialty; sensitive to k on the kNN 10 backbone",
          "meaning": null,
          "use": null,
          "caveat": null,
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Overlap with 4.1 community",
          "high": "PA failures and claim denials coincide",
          "low": "Shared root cause",
          "meaning": null,
          "use": null,
          "caveat": null,
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "adj.base_prov_proc_pa",
      "listedUnder": [
        "adj.base_prov_proc_pa"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "pat",
            "col": "L"
          },
          {
            "id": "lin",
            "col": "L"
          },
          {
            "id": "oka",
            "col": "R"
          },
          {
            "id": "rey",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "oka",
            "t": "lin",
            "rel": "shared PA-denied Procedure",
            "label": "CPT 72148",
            "mid": "72148",
            "shared": [
              "p72148"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "lin",
            "t": "rey",
            "rel": "shared PA-denied Procedure",
            "label": "CPT 97140",
            "mid": "97140",
            "shared": [
              "p97140"
            ],
            "w": 1,
            "keep": 1
          }
        ],
        "note": "Dr. Patel's only PA was approved"
      },
      "verify": {
        "mode": "adj"
      }
    },
    {
      "id": "adj.reason_reason_resubmission",
      "family": "adj",
      "tier": 3,
      "derivation": "temporal",
      "derivationLabel": "temporal",
      "viewKind": "temporal",
      "parentIds": [
        "edge:DENIED_FOR"
      ],
      "parents": [],
      "edgeParents": [
        "DENIED_FOR"
      ],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "directed-unipartite",
      "kind": "directed-unipartite",
      "nodeTypes": [
        "DenialReason",
        "DenialReason"
      ],
      "via": "resubmission",
      "rel": "resubmitted as",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": true,
      "restricted": false,
      "weighting": "Count; P(b ∣ a); P(paid ∣ a)",
      "pruning": "≥ 20 transitions",
      "window": "W12",
      "section": "4.12",
      "nodesVia": "DenialReason → DenialReason (resubmission)",
      "tellsUs": "DenialReason → DenialReason (resubmission). Weighting: Count; P(b ∣ a); P(paid ∣ a)",
      "tellsUsSource": "schema notes",
      "metrics": [
        {
          "name": "Self-loop rate",
          "high": "Corrections fail the same edit",
          "low": "Edit message is unclear, or the provider cannot fix it",
          "meaning": null,
          "use": null,
          "caveat": null,
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Out-strength to timely filing (CO-29)",
          "high": "Correction loops run out the filing clock",
          "low": "Rework cost turns into write-off",
          "meaning": null,
          "use": null,
          "caveat": null,
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "PageRank on the directed graph",
          "high": "Sink reasons where loops end",
          "low": "Usually final denials",
          "meaning": null,
          "use": null,
          "caveat": null,
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Cycles",
          "high": "Ping-pong between two edits",
          "low": "Edit sequencing conflict",
          "meaning": null,
          "use": null,
          "caveat": null,
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "adj.base_prov_reason",
      "listedUnder": [
        "adj.base_prov_reason"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "cons",
            "col": "L"
          },
          {
            "id": "c16",
            "col": "L"
          },
          {
            "id": "c197",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "cons",
            "t": "c197",
            "rel": "resubmitted as",
            "label": "resubmitted C-6101 → C-6111",
            "mid": "C-6101 → C-6111",
            "w": 1,
            "dir": 1,
            "keep": 1
          },
          {
            "s": "c16",
            "t": "cons",
            "rel": "resubmitted as",
            "label": "resubmitted C-6104 → C-6112",
            "mid": "C-6104 → C-6112",
            "w": 1,
            "dir": 1,
            "keep": 1
          }
        ],
        "note": "first denial reason → reason on the resubmitted claim"
      },
      "verify": {
        "mode": "score",
        "token": "→"
      }
    },
    {
      "id": "adj.base_lifecycle_states",
      "family": "adj",
      "tier": 3,
      "derivation": "state_graph",
      "derivationLabel": "state graph",
      "viewKind": "state_graph",
      "parentIds": [
        "edge:UNDER_AUTH",
        "edge:DENIED_FOR",
        "edge:CONTESTS"
      ],
      "parents": [],
      "edgeParents": [
        "UNDER_AUTH",
        "DENIED_FOR",
        "CONTESTS"
      ],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "lifecycle",
      "kind": "lifecycle",
      "nodeTypes": [
        "LifecycleState",
        "LifecycleState"
      ],
      "via": null,
      "rel": "state transition",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": true,
      "restricted": false,
      "weighting": "Transition counts and probabilities; median days; dollars at stake",
      "pruning": "Strata by provider, BE, procedure, reason family, LOB, state; mature cohorts",
      "window": "COHORT",
      "section": "2.5 (L1)",
      "nodesVia": "LifecycleState → LifecycleState (PA, claim, and appeal paths)",
      "tellsUs": "L1: process state → process state transitions (PA, claim, denial, appeal), walked from UNDER_AUTH, DENIED_FOR and CONTESTS edges in timestamp order (06 §2.5).",
      "tellsUsSource": "edge definition",
      "metrics": [
        {
          "name": "Transition probability p(s → t), used as the edge weight",
          "high": "Common conversion",
          "low": "Rare",
          "meaning": null,
          "use": "Conversion funnel by provider, procedure, reason family",
          "caveat": "Stratify; pooled funnels hide Simpson's paradox",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.7 Lifecycle state graph (L1)"
        },
        {
          "name": "Path variant frequency (top-k paths)",
          "high": "Dominant process route",
          "low": "Rare route",
          "meaning": null,
          "use": "Process mining; find unexpected routes (claim after PA denial)",
          "caveat": "Long tail; group variants",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.7 Lifecycle state graph (L1)"
        },
        {
          "name": "Absorption probability P(PAID ∣ PA denied)",
          "high": "PA denials are eventually paid anyway",
          "low": "PA denials hold",
          "meaning": null,
          "use": "UM effectiveness: reviews that changed nothing",
          "caveat": "Cohort maturity",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.7 Lifecycle state graph (L1)"
        },
        {
          "name": "Stickiness P(FIN ∣ first claim denial)",
          "high": "Denials hold",
          "low": "Denials eventually paid",
          "meaning": null,
          "use": "Payment integrity net yield (5.8)",
          "caveat": "Some FIN outcomes are provider write-offs, not correct denials",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.7 Lifecycle state graph (L1)"
        },
        {
          "name": "Expected touches and days to absorption (fundamental matrix N = (I − Q)⁻¹)",
          "high": "Long, expensive resolution",
          "low": "Quick",
          "meaning": null,
          "use": "Rework cost (5.9), abrasion",
          "caveat": "Requires a Markov assumption; check with empirical paths",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.7 Lifecycle state graph (L1)"
        },
        {
          "name": "Loop rate (DEN → RES → DEN)",
          "high": "Fix-and-fail cycles",
          "low": "Clean corrections",
          "meaning": null,
          "use": "Provider education, edit messaging",
          "caveat": "Some loops are intentional (staged edits)",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.7 Lifecycle state graph (L1)"
        },
        {
          "name": "Edge flow share (share of all paths through a transition)",
          "high": "Bottleneck transition",
          "low": "Peripheral",
          "meaning": null,
          "use": "Where process change has the largest effect",
          "caveat": "Equivalent to edge betweenness on the state graph",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.7 Lifecycle state graph (L1)"
        },
        {
          "name": "Path entropy per provider or procedure",
          "high": "Inconsistent handling",
          "low": "Predictable",
          "meaning": null,
          "use": "Variation in decision-making across reviewers or vendors",
          "caveat": "Rises with volume",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.7 Lifecycle state graph (L1)"
        },
        {
          "name": "P(PA approved after appeal)",
          "high": "Reversals common",
          "low": "Rare",
          "meaning": null,
          "use": "Directly feeds a CMS-0057-F public metric",
          "caveat": "Definition must match the CMS template",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.7 Lifecycle state graph (L1)"
        },
        {
          "name": "P(external level ∣ upheld) and external overturn rate",
          "high": "Disputes escalate and are reversed externally",
          "low": "Contained",
          "meaning": null,
          "use": "Regulatory exposure",
          "caveat": "External outcomes lag",
          "doNotInterpret": false,
          "missing": false,
          "group": "3.7 Lifecycle state graph (L1)"
        }
      ],
      "base": "adj.base_prov_proc_pa",
      "listedUnder": [
        "adj.base_prov_proc_pa"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "stPA",
            "col": "L"
          },
          {
            "id": "stCd",
            "col": "L"
          },
          {
            "id": "stPAd",
            "col": "C"
          },
          {
            "id": "stAp",
            "col": "C"
          },
          {
            "id": "stOv",
            "col": "R"
          },
          {
            "id": "stUp",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "stPA",
            "t": "stPAd",
            "rel": "transition",
            "label": "4 of 6 PAs",
            "mid": "4 of 6",
            "short": "4",
            "w": 4,
            "dir": 1,
            "keep": 1
          },
          {
            "s": "stPAd",
            "t": "stAp",
            "rel": "transition",
            "label": "2 of 4 denied PAs",
            "mid": "2 of 4",
            "short": "2",
            "w": 2,
            "dir": 1,
            "keep": 1
          },
          {
            "s": "stCd",
            "t": "stAp",
            "rel": "transition",
            "label": "4 of 6 denied claims",
            "mid": "4 of 6",
            "short": "4",
            "w": 4,
            "dir": 1,
            "keep": 1
          },
          {
            "s": "stAp",
            "t": "stOv",
            "rel": "transition",
            "label": "3 of 6 appeals",
            "mid": "3 of 6",
            "short": "3",
            "w": 3,
            "dir": 1,
            "keep": 1
          },
          {
            "s": "stAp",
            "t": "stUp",
            "rel": "transition",
            "label": "3 of 6 appeals",
            "mid": "3 of 6",
            "short": "3",
            "w": 3,
            "dir": 1,
            "keep": 1
          }
        ],
        "note": "counts from PA-118…PA-220, C-6101…C-6106, AP-07…AP-24; overturned = full + partial"
      },
      "verify": {
        "mode": "score",
        "token": "^\\d+ of \\d+ "
      }
    },
    {
      "id": "rx.presc_presc_via_mem",
      "family": "rx",
      "tier": 2,
      "derivation": "filtered",
      "derivationLabel": "filtered",
      "viewKind": "projection",
      "parentIds": [
        "rx.base_mem_presc"
      ],
      "parents": [
        "rx.base_mem_presc"
      ],
      "edgeParents": [],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "one-mode",
      "kind": "one-mode",
      "nodeTypes": [
        "Provider",
        "Provider"
      ],
      "via": "Member",
      "rel": "shared Member",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": false,
      "weighting": "Overlapping-supply members; hypergeometric z",
      "pruning": "TIN collapse; min support",
      "window": "W180",
      "section": "4.1",
      "nodesVia": "Prescriber × Prescriber (Member)",
      "tellsUs": "Prescribers p and q both supplied controlled drugs to the same member, with overlapping or near-sequential supply (Δ ≤ 30 days) in the window. In plain terms: they are co-supplying the same people.",
      "tellsUsSource": "handbook",
      "metrics": [
        {
          "name": "Edge z (shared members vs expected)",
          "high": "Pair co-supplies far more people than their sizes and geography predict",
          "low": "Ordinary overlap",
          "meaning": null,
          "use": null,
          "caveat": "Covering partners under different TINs",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Clustering coefficient (prescriber)",
          "high": "Patients rotate within a closed prescriber set",
          "low": "Open overlap",
          "meaning": null,
          "use": null,
          "caveat": "Multi-site groups not linked by TIN",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Community (Leiden on backbone) + profile",
          "high": "A rotation set; profile = dominant drug class, member count, counties",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "Without a dominant pattern → noise",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Betweenness",
          "high": "Prescriber links otherwise separate rotation sets",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "PCP coordinators are legitimately high",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "k-core",
          "high": "Prescriber sits in the dense core of co-supply",
          "low": "Periphery",
          "meaning": null,
          "use": null,
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "opioid_x_benzo edge weight",
          "high": "Many members get an opioid from p and a benzodiazepine from q at the same time",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "Same-TIN pairs belong in internal coordination, not outreach",
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "rx.base_mem_presc",
      "listedUnder": [
        "rx.base_mem_presc"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "pat",
            "col": "L"
          },
          {
            "id": "lin",
            "col": "L"
          },
          {
            "id": "oka",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "pat",
            "t": "oka",
            "rel": "shared Member",
            "label": "Member M-221",
            "mid": "M-221",
            "shared": [
              "m221"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "pat",
            "t": "lin",
            "rel": "shared Member",
            "label": "Member M-104",
            "mid": "M-104",
            "shared": [
              "m104"
            ],
            "w": 1,
            "keep": 1
          }
        ]
      },
      "verify": {
        "mode": "adj",
        "via": "Member",
        "complete": 1
      }
    },
    {
      "id": "rx.presc_presc_via_pharm",
      "family": "rx",
      "tier": 2,
      "derivation": "strict",
      "derivationLabel": "strict",
      "viewKind": "projection",
      "parentIds": [
        "rx.base_presc_pharm"
      ],
      "parents": [
        "rx.base_presc_pharm"
      ],
      "edgeParents": [],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "one-mode",
      "kind": "one-mode",
      "nodeTypes": [
        "Provider",
        "Provider"
      ],
      "via": "Pharmacy",
      "rel": "shared Pharmacy",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": false,
      "weighting": "Cosine with pharmacy IDF",
      "pruning": "Mail, specialty, LTC out",
      "window": "W180",
      "section": "4.2",
      "nodesVia": "Prescriber × Prescriber (Pharmacy)",
      "tellsUs": "The two prescribers' controlled Rx are dispensed at the same pharmacies, beyond what geography predicts. In plain terms: they feed the same counters.",
      "tellsUsSource": "handbook",
      "metrics": [
        {
          "name": "Edge weight / z",
          "high": "Prescribers route to the same small set of independent pharmacies",
          "low": "Separate dispensing patterns",
          "meaning": null,
          "use": null,
          "caveat": "Same building, same downstairs pharmacy",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Community",
          "high": "Feeder set for a pharmacy cluster",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "Neighborhoods form benign clusters; check distance",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Cross-county edge share",
          "high": "Feeder sets span counties",
          "low": "Local",
          "meaning": null,
          "use": null,
          "caveat": "Regional specialty centers",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Betweenness",
          "high": "Prescriber connects two pharmacy clusters",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "rx.base_presc_pharm",
      "listedUnder": [
        "rx.base_presc_pharm"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "pat",
            "col": "L"
          },
          {
            "id": "lin",
            "col": "L"
          },
          {
            "id": "oka",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "pat",
            "t": "oka",
            "rel": "shared Pharmacy",
            "label": "Pharmacy RX-12",
            "mid": "RX-12",
            "shared": [
              "rx12"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "pat",
            "t": "lin",
            "rel": "shared Pharmacy",
            "label": "RX-88, RX-12 · 2",
            "mid": "RX-88 +1 · 2",
            "shared": [
              "rx88",
              "rx12"
            ],
            "w": 2,
            "keep": 1
          },
          {
            "s": "oka",
            "t": "lin",
            "rel": "shared Pharmacy",
            "label": "Pharmacy RX-12",
            "mid": "RX-12",
            "shared": [
              "rx12"
            ],
            "w": 1,
            "keep": 1
          }
        ]
      },
      "verify": {
        "mode": "adj",
        "via": "Pharmacy",
        "complete": 1
      }
    },
    {
      "id": "rx.presc_presc_via_drug",
      "family": "rx",
      "tier": 2,
      "derivation": "strict",
      "derivationLabel": "strict",
      "viewKind": "projection",
      "parentIds": [
        "rx.base_presc_drug"
      ],
      "parents": [
        "rx.base_presc_drug"
      ],
      "edgeParents": [],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "one-mode",
      "kind": "one-mode",
      "nodeTypes": [
        "Provider",
        "Provider"
      ],
      "via": "Drug",
      "rel": "shared Drug",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": false,
      "weighting": "TF-IDF cosine",
      "pruning": "≥ 50 Rx per prescriber; kNN; Rx-all",
      "window": "W180",
      "section": "4.3",
      "nodesVia": "Prescriber × Prescriber (Drug)",
      "tellsUs": "Similar drug mix, at ingredient or GPI-6 class level. In plain terms: they practice alike.",
      "tellsUsSource": "handbook",
      "metrics": [
        {
          "name": "Community",
          "high": "Data-driven peer group (\"behavioral specialty\")",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "Similarity is not suspicion; this is the peer-definition tool",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Mismatch between taxonomy and behavioral community",
          "high": "Prescriber registered as one specialty practices like another (for example, a family-medicine NPI with a pain-clinic drug mix)",
          "low": "Consistent",
          "meaning": null,
          "use": null,
          "caveat": "NPPES taxonomy is self-reported and stale",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "kNN outlier score (local outlier factor)",
          "high": "Prescriber resembles no peers",
          "low": "Typical",
          "meaning": null,
          "use": null,
          "caveat": "Low-volume prescribers",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Neighborhood specialty-drug share",
          "high": "Early adopters of high-cost drugs",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "Academic centers",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Degree, clustering",
          "high": "Construction artifacts of the top-k graph",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "Each prescriber keeps about k neighbors; do not interpret",
          "doNotInterpret": true,
          "missing": false
        }
      ],
      "base": "rx.base_presc_drug",
      "listedUnder": [
        "rx.base_presc_drug"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "pat",
            "col": "L"
          },
          {
            "id": "lin",
            "col": "L"
          },
          {
            "id": "oka",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "pat",
            "t": "lin",
            "rel": "shared Drug",
            "label": "Drug oxycodone",
            "mid": "oxycodone",
            "shared": [
              "oxy"
            ],
            "w": 1,
            "keep": 1
          }
        ]
      },
      "verify": {
        "mode": "adj",
        "via": "Drug",
        "complete": 1
      }
    },
    {
      "id": "rx.pharm_pharm_via_mem",
      "family": "rx",
      "tier": 2,
      "derivation": "filtered",
      "derivationLabel": "filtered",
      "viewKind": "projection",
      "parentIds": [
        "rx.base_mem_pharm"
      ],
      "parents": [
        "rx.base_mem_pharm"
      ],
      "edgeParents": [],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "one-mode",
      "kind": "one-mode",
      "nodeTypes": [
        "Pharmacy",
        "Pharmacy"
      ],
      "via": "Member",
      "rel": "shared Member",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": false,
      "weighting": "Overlapping-supply members; gravity residual",
      "pruning": "Chain collapse; mail, specialty, LTC, households out",
      "window": "W180",
      "section": "4.4",
      "nodesVia": "Pharmacy × Pharmacy (Member)",
      "tellsUs": "The same members fill controlled drugs at both pharmacies with overlapping supply. In plain terms: shopping circuits.",
      "tellsUsSource": "handbook",
      "metrics": [
        {
          "name": "Edge O/E and pharmacy-to-pharmacy distance",
          "high": "Members split controlled fills between distant pharmacies more than expected",
          "low": "Natural neighborhood overlap",
          "meaning": null,
          "use": null,
          "caveat": "Commuters (home vs. work pharmacy)",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Community",
          "high": "Shopping circuit",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Betweenness",
          "high": "Pharmacy bridges circuits",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Connected components after backbone",
          "high": "Isolated circuits",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "rx.base_mem_pharm",
      "listedUnder": [
        "rx.base_mem_pharm"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "rx88",
            "col": "L"
          },
          {
            "id": "rx50",
            "col": "L"
          },
          {
            "id": "rx12",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "rx88",
            "t": "rx12",
            "rel": "shared Member",
            "label": "Member M-104",
            "mid": "M-104",
            "shared": [
              "m104"
            ],
            "w": 1,
            "keep": 1
          }
        ]
      },
      "verify": {
        "mode": "adj",
        "via": "Member",
        "complete": 1
      }
    },
    {
      "id": "rx.pharm_pharm_via_presc",
      "family": "rx",
      "tier": 2,
      "derivation": "strict",
      "derivationLabel": "strict",
      "viewKind": "projection",
      "parentIds": [
        "rx.base_presc_pharm"
      ],
      "parents": [
        "rx.base_presc_pharm"
      ],
      "edgeParents": [],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "one-mode",
      "kind": "one-mode",
      "nodeTypes": [
        "Pharmacy",
        "Pharmacy"
      ],
      "via": "Prescriber",
      "rel": "shared Prescriber",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": false,
      "weighting": "Cosine with prescriber IDF; overlap coefficient",
      "pruning": "High-pharmacy-degree prescribers out",
      "window": "W180",
      "section": "4.5",
      "nodesVia": "Pharmacy × Pharmacy (Prescriber)",
      "tellsUs": "Both pharmacies are fed by the same set of controlled-substance prescribers. In plain terms: sister pharmacies.",
      "tellsUsSource": "handbook",
      "metrics": [
        {
          "name": "Edge weight / overlap",
          "high": "Pharmacies share an unusual prescriber set",
          "low": "Independent sourcing",
          "meaning": null,
          "use": null,
          "caveat": "Neighboring pharmacies near a large clinic",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Community",
          "high": "Coordinated routing group or common ownership",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "Ownership is not in the canonical schema (open question)",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Volume split pattern",
          "high": "One prescriber's controlled Rx spread evenly across several sister pharmacies",
          "low": "Concentrated",
          "meaning": null,
          "use": null,
          "caveat": "Hypothesis: spreading volume to stay under per-store monitoring. Treat as a lead, not a finding",
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "rx.base_presc_pharm",
      "listedUnder": [
        "rx.base_presc_pharm"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "rx88",
            "col": "L"
          },
          {
            "id": "rx50",
            "col": "L"
          },
          {
            "id": "rx12",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "rx88",
            "t": "rx12",
            "rel": "shared Provider",
            "label": "Dr. Patel, Dr. Lin · 2",
            "mid": "Dr. Patel +1 · 2",
            "shared": [
              "pat",
              "lin"
            ],
            "w": 2,
            "keep": 1
          },
          {
            "s": "rx12",
            "t": "rx50",
            "rel": "shared Provider",
            "label": "Dr. Okafor",
            "shared": [
              "oka"
            ],
            "w": 1,
            "keep": 1
          }
        ]
      },
      "verify": {
        "mode": "adj",
        "via": "Provider",
        "complete": 1
      }
    },
    {
      "id": "rx.pharm_pharm_via_drug",
      "family": "rx",
      "tier": 2,
      "derivation": "strict",
      "derivationLabel": "strict",
      "viewKind": "projection",
      "parentIds": [
        "rx.base_pharm_drug"
      ],
      "parents": [
        "rx.base_pharm_drug"
      ],
      "edgeParents": [],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "one-mode",
      "kind": "one-mode",
      "nodeTypes": [
        "Pharmacy",
        "Pharmacy"
      ],
      "via": "Drug",
      "rel": "shared Drug",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": false,
      "weighting": "TF-IDF cosine",
      "pruning": "Ubiquitous generics out; kNN; Rx-all",
      "window": "W180",
      "section": "4.6",
      "nodesVia": "Pharmacy × Pharmacy (Drug)",
      "tellsUs": "Similar dispensing mix. In plain terms: these pharmacies behave alike.",
      "tellsUsSource": "handbook",
      "metrics": [
        {
          "name": "Community",
          "high": "Behavioral pharmacy type",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Distance from declared-type peers",
          "high": "A \"retail independent\" that dispenses like a specialty, compounding, or controlled-heavy pharmacy",
          "low": "Typical",
          "meaning": null,
          "use": null,
          "caveat": "New or misclassified pharmacies",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Share of high-reimbursement non-controlled products in the mix",
          "high": "Possible non-controlled scheme. OIG notes diversion of non-controlled drugs such as respiratory and antipsychotic medications (OIG 2015)",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "Specialty-adjacent pharmacies",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Degree, clustering",
          "high": "Construction artifacts of the kNN graph",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "Each pharmacy keeps about k neighbors; do not interpret",
          "doNotInterpret": true,
          "missing": false
        }
      ],
      "base": "rx.base_pharm_drug",
      "listedUnder": [
        "rx.base_pharm_drug"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "rx88",
            "col": "L"
          },
          {
            "id": "rx50",
            "col": "L"
          },
          {
            "id": "rx12",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "rx88",
            "t": "rx12",
            "rel": "shared Drug",
            "label": "Drug oxycodone",
            "mid": "oxycodone",
            "shared": [
              "oxy"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "rx12",
            "t": "rx50",
            "rel": "shared Drug",
            "label": "Drug metformin",
            "mid": "metformin",
            "shared": [
              "metf"
            ],
            "w": 1,
            "keep": 1
          }
        ]
      },
      "verify": {
        "mode": "adj",
        "via": "Drug",
        "complete": 1
      }
    },
    {
      "id": "rx.mem_mem_via_presc",
      "family": "rx",
      "tier": 2,
      "derivation": "strict",
      "derivationLabel": "strict",
      "viewKind": "projection",
      "parentIds": [
        "rx.base_mem_presc"
      ],
      "parents": [
        "rx.base_mem_presc"
      ],
      "edgeParents": [],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "one-mode",
      "kind": "one-mode",
      "nodeTypes": [
        "Member",
        "Member"
      ],
      "via": "Prescriber",
      "rel": "shared Prescriber",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": true,
      "weighting": "RA; ≥ 2 shared",
      "pruning": "Hub cap; households separated; restricted",
      "window": "W180",
      "section": "4.7",
      "nodesVia": "Member × Member (Prescriber)",
      "tellsUs": "Members who get controlled drugs from the same, *uncommon* prescribers. In plain terms: the same client base.",
      "tellsUsSource": "handbook",
      "metrics": [
        {
          "name": "Community",
          "high": "A prescriber's client base",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "Families, group homes",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "k-core",
          "high": "Members sharing several prescribers with each other",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "Small towns",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Home-county dispersion within the community",
          "high": "Members converge from many places",
          "low": "Local cluster",
          "meaning": null,
          "use": null,
          "caveat": "Regional pain centers",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Inflow rate (new members per month)",
          "high": "Growing client base",
          "low": "Stable",
          "meaning": null,
          "use": null,
          "caveat": "New practice",
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "rx.base_mem_presc",
      "listedUnder": [
        "rx.base_mem_presc"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "m104",
            "col": "L"
          },
          {
            "id": "m387",
            "col": "L"
          },
          {
            "id": "m221",
            "col": "R"
          },
          {
            "id": "m412",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "m104",
            "t": "m221",
            "rel": "shared Provider",
            "label": "Dr. Patel",
            "shared": [
              "pat"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "m104",
            "t": "m412",
            "rel": "shared Provider",
            "label": "Dr. Lin",
            "shared": [
              "lin"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "m221",
            "t": "m387",
            "rel": "shared Provider",
            "label": "Dr. Okafor",
            "shared": [
              "oka"
            ],
            "w": 1,
            "keep": 1
          }
        ]
      },
      "verify": {
        "mode": "adj",
        "via": "Provider",
        "complete": 1
      }
    },
    {
      "id": "rx.mem_mem_via_pharm",
      "family": "rx",
      "tier": 2,
      "derivation": "filtered",
      "derivationLabel": "filtered",
      "viewKind": "projection",
      "parentIds": [
        "rx.base_mem_pharm"
      ],
      "parents": [
        "rx.base_mem_pharm"
      ],
      "edgeParents": [],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "one-mode",
      "kind": "one-mode",
      "nodeTypes": [
        "Member",
        "Member"
      ],
      "via": "Pharmacy",
      "rel": "shared Pharmacy",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": true,
      "weighting": "RA + same-day co-fills",
      "pruning": "Type exclusions; independents only; restricted",
      "window": "W180",
      "section": "4.8",
      "nodesVia": "Member × Member (Pharmacy)",
      "tellsUs": "Members who fill controlled drugs at the same pharmacy on the same or adjacent days. On its own this is weak, because neighbors share a pharmacy.",
      "tellsUsSource": "handbook",
      "metrics": [
        {
          "name": "Same-day co-fill count",
          "high": "Members arrive together",
          "low": "Independent visits",
          "meaning": null,
          "use": null,
          "caveat": "Families, group homes",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Clique size",
          "high": "Escorted groups",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "Patient residence code distinguishes facilities",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Residence-code homogeneity",
          "high": "Facility residents (benign)",
          "low": "Community dwellers",
          "meaning": null,
          "use": null,
          "caveat": "Code completeness",
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "rx.base_mem_pharm",
      "listedUnder": [
        "rx.base_mem_pharm"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "m104",
            "col": "L"
          },
          {
            "id": "m387",
            "col": "L"
          },
          {
            "id": "m221",
            "col": "R"
          },
          {
            "id": "m412",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "m104",
            "t": "m221",
            "rel": "shared Pharmacy",
            "label": "Pharmacy RX-12",
            "mid": "RX-12",
            "shared": [
              "rx12"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "m104",
            "t": "m412",
            "rel": "shared Pharmacy",
            "label": "Pharmacy RX-88",
            "mid": "RX-88",
            "shared": [
              "rx88"
            ],
            "w": 1,
            "keep": 1
          }
        ]
      },
      "verify": {
        "mode": "adj",
        "via": "Pharmacy",
        "complete": 1
      }
    },
    {
      "id": "rx.mem_mem_via_presc_pharm",
      "family": "rx",
      "tier": 2,
      "derivation": "filtered",
      "derivationLabel": "filtered",
      "viewKind": "projection",
      "parentIds": [
        "rx.mem_presc_pharm_triad"
      ],
      "parents": [
        "rx.mem_presc_pharm_triad"
      ],
      "edgeParents": [],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "one-mode",
      "kind": "one-mode",
      "nodeTypes": [
        "Member",
        "Member"
      ],
      "via": "prescriber–pharmacy pair",
      "rel": "shared prescriber–pharmacy pair",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": true,
      "weighting": "Co-event count × pair IDF; synchrony",
      "pruning": "Household, LTC, clinic, MOUD out; restricted",
      "window": "W180",
      "section": "4.9",
      "nodesVia": "Member × Member (prescriber–pharmacy pair)",
      "tellsUs": "Members m and n both filled controlled drugs written by the same prescriber p at the same pharmacy ph within ±k days (default k = 2; Assumption), repeatedly. In plain terms: walked through the same prescriber and pharmacy together.",
      "tellsUsSource": "handbook",
      "metrics": [
        {
          "name": "Clique / k-core",
          "high": "A tight group repeatedly co-filling",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "Residual facilities",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Community size and member inflow",
          "high": "Size of the crew and its growth",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Synchrony",
          "high": "Lockstep arrivals",
          "low": "Independent timing",
          "meaning": null,
          "use": null,
          "caveat": "Facility cycle fills",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Home-ZIP dispersion",
          "high": "Members from many distant ZIPs converge on one pair",
          "low": "Local",
          "meaning": null,
          "use": null,
          "caveat": "Destination specialty clinics",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Drug homogeneity (same high-strength products)",
          "high": "Uniform \"script\" across members (PA DOH red flag: \"prescriber writes for the same or similar medications in the same strength and quantity for many patients\"; \"patients from a particular prescriber come in groups\")",
          "low": "Individualized",
          "meaning": null,
          "use": null,
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Cocktail presence (opioid + benzodiazepine + carisoprodol)",
          "high": "The combination DEA has cited in pharmacy enforcement (DEA 2023)",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "Rare but legitimate in complex pain",
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "rx.mem_presc_pharm_triad",
      "listedUnder": [
        "rx.mem_presc_pharm_triad"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "m104",
            "col": "L"
          },
          {
            "id": "m412",
            "col": "L"
          },
          {
            "id": "m221",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "m104",
            "t": "m412",
            "rel": "shared prescriber–pharmacy pair",
            "label": "Dr. Lin @ RX-88",
            "shared": [
              "lin",
              "rx88"
            ],
            "w": 1,
            "keep": 1
          }
        ],
        "note": "controlled-substance fills only, as in the triad"
      },
      "verify": {
        "mode": "adj"
      }
    },
    {
      "id": "rx.drug_drug_via_mem",
      "family": "rx",
      "tier": 2,
      "derivation": "filtered",
      "derivationLabel": "filtered",
      "viewKind": "projection",
      "parentIds": [
        "rx.base_mem_drug"
      ],
      "parents": [
        "rx.base_mem_drug"
      ],
      "edgeParents": [],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "one-mode",
      "kind": "one-mode",
      "nodeTypes": [
        "Drug",
        "Drug"
      ],
      "via": "Member",
      "rel": "shared Member",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": false,
      "weighting": "Members with ≥ 30 overlap days; lift",
      "pruning": "Class level for safety; Rx-all",
      "window": "W180 (CY for PQA measures)",
      "section": "4.10",
      "nodesVia": "Drug × Drug (Member)",
      "tellsUs": "Two drugs (or classes) held concurrently by the same members. In plain terms: taken together.",
      "tellsUsSource": "handbook",
      "metrics": [
        {
          "name": "Edge lift / z",
          "high": "Drugs co-held more than chance",
          "low": "Independent",
          "meaning": null,
          "use": null,
          "caveat": "Lift is unstable for rare drugs without shrinkage",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Risky-edge prevalence per 1,000 members (by LOB / state)",
          "high": "Population exposure",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "Visibility must be full",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Drug communities",
          "high": "Therapeutic clusters (diabetes / cardiometabolic, psychiatric, pain)",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "Shows structure; not a decision",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Member's risky-edge count (induced subgraph on that member's drugs)",
          "high": "Concentrated danger in one member",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "Measure exclusions (cancer, hospice) apply to the quality reading only",
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "rx.base_mem_drug",
      "listedUnder": [
        "rx.base_mem_drug"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "oxy",
            "col": "L"
          },
          {
            "id": "metf",
            "col": "L"
          },
          {
            "id": "alp",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "oxy",
            "t": "alp",
            "rel": "shared Member",
            "label": "Member M-104",
            "mid": "M-104",
            "shared": [
              "m104"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "oxy",
            "t": "metf",
            "rel": "shared Member",
            "label": "Member M-221",
            "mid": "M-221",
            "shared": [
              "m221"
            ],
            "w": 1,
            "keep": 1
          }
        ]
      },
      "verify": {
        "mode": "adj",
        "via": "Member",
        "complete": 1
      }
    },
    {
      "id": "rx.drug_drug_via_presc",
      "family": "rx",
      "tier": 2,
      "derivation": "strict",
      "derivationLabel": "strict",
      "viewKind": "projection",
      "parentIds": [
        "rx.base_presc_drug"
      ],
      "parents": [
        "rx.base_presc_drug"
      ],
      "edgeParents": [],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "one-mode",
      "kind": "one-mode",
      "nodeTypes": [
        "Drug",
        "Drug"
      ],
      "via": "Prescriber",
      "rel": "shared Prescriber",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": false,
      "weighting": "Cosine; PMI",
      "pruning": "Ubiquitous drugs out",
      "window": "W180",
      "section": "4.11",
      "nodesVia": "Drug × Drug (Prescriber)",
      "tellsUs": "Two drugs that tend to be written by the same prescribers. In plain terms: practice baskets.",
      "tellsUsSource": "handbook",
      "metrics": [
        {
          "name": "Community",
          "high": "Specialty formularies",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "Specialty structure dominates",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Edges linking a controlled drug to unrelated high-cost non-controlled drugs within a small prescriber set",
          "high": "A \"basket\" signature",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "Small samples",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Contrast with 4.10 (high in 4.11, low in 4.10)",
          "high": "Prescriber writes both drugs, but to different patients",
          "low": "Same patients",
          "meaning": null,
          "use": null,
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "rx.base_presc_drug",
      "listedUnder": [
        "rx.base_presc_drug"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "oxy",
            "col": "L"
          },
          {
            "id": "metf",
            "col": "L"
          },
          {
            "id": "alp",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "oxy",
            "t": "alp",
            "rel": "shared Provider",
            "label": "Dr. Lin",
            "shared": [
              "lin"
            ],
            "w": 1,
            "keep": 1
          }
        ]
      },
      "verify": {
        "mode": "adj",
        "via": "Provider",
        "complete": 1
      }
    },
    {
      "id": "rx.presc_pharm_via_mem",
      "family": "rx",
      "tier": 2,
      "derivation": "cross_mode",
      "derivationLabel": "cross-mode",
      "viewKind": "projection",
      "parentIds": [
        "rx.base_mem_presc",
        "rx.base_mem_pharm"
      ],
      "parents": [
        "rx.base_mem_presc",
        "rx.base_mem_pharm"
      ],
      "edgeParents": [],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "one-mode",
      "kind": "one-mode",
      "nodeTypes": [
        "Provider",
        "Pharmacy"
      ],
      "via": "Member",
      "rel": "shared Member",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": false,
      "weighting": "O/E vs gravity; mutual dependence",
      "pruning": "Clinic, health-system, I/T/U, mail, specialty, LTC out",
      "window": "W180",
      "section": "4.12",
      "nodesVia": "Prescriber × Pharmacy (Member)",
      "tellsUs": "Prescriber p's controlled patients flow to pharmacy ph far more than geography predicts, *and* ph depends on p. In plain terms: a closed pipeline.",
      "tellsUsSource": "handbook",
      "metrics": [
        {
          "name": "share_of_prescriber",
          "high": "Most of p's controlled Rx land at ph",
          "low": "Dispersed",
          "meaning": null,
          "use": null,
          "caveat": "In-clinic pharmacy",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "share_of_pharmacy",
          "high": "ph's controlled volume depends on p",
          "low": "Diversified",
          "meaning": null,
          "use": null,
          "caveat": "Rural single prescriber",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Mutual dependence = min(share_of_prescriber, share_of_pharmacy)",
          "high": "Closed loop",
          "low": "Open",
          "meaning": null,
          "use": null,
          "caveat": "Health-system and FQHC pharmacies",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "O/E vs gravity",
          "high": "Flow exceeds geography",
          "low": "Explained by geography",
          "meaning": null,
          "use": null,
          "caveat": "Unreliable locations",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Prescriber–pharmacy distance; member excess distance",
          "high": "Patients pass closer pharmacies",
          "low": "Local",
          "meaning": null,
          "use": null,
          "caveat": "Telehealth prescribers",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "CS share at both endpoints",
          "high": "Controlled-heavy pair",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "Pain clinics with an adjacent pharmacy (residualize by specialty)",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Pair onset and ramp",
          "high": "Pair appeared recently and grew fast",
          "low": "Long-standing",
          "meaning": null,
          "use": null,
          "caveat": "New practices",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Edge betweenness",
          "high": "Pair bridges otherwise separate clusters",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "—",
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "rx.base_mem_presc",
      "listedUnder": [
        "rx.base_mem_presc",
        "rx.base_mem_pharm"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "pat",
            "col": "L"
          },
          {
            "id": "oka",
            "col": "L"
          },
          {
            "id": "lin",
            "col": "L"
          },
          {
            "id": "rx88",
            "col": "R"
          },
          {
            "id": "rx12",
            "col": "R"
          },
          {
            "id": "rx50",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "pat",
            "t": "rx88",
            "rel": "shared Member",
            "label": "Member M-104",
            "mid": "M-104",
            "shared": [
              "m104"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "pat",
            "t": "rx12",
            "rel": "shared Member",
            "label": "M-104, M-221 · 2",
            "mid": "M-104 +1 · 2",
            "shared": [
              "m104",
              "m221"
            ],
            "w": 2,
            "keep": 1
          },
          {
            "s": "oka",
            "t": "rx12",
            "rel": "shared Member",
            "label": "Member M-221",
            "mid": "M-221",
            "shared": [
              "m221"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "oka",
            "t": "rx50",
            "rel": "shared Member",
            "label": "Member M-387",
            "mid": "M-387",
            "shared": [
              "m387"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "lin",
            "t": "rx88",
            "rel": "shared Member",
            "label": "M-104, M-412 · 2",
            "mid": "M-104 +1 · 2",
            "shared": [
              "m104",
              "m412"
            ],
            "w": 2,
            "keep": 1
          },
          {
            "s": "lin",
            "t": "rx12",
            "rel": "shared Member",
            "label": "Member M-104",
            "mid": "M-104",
            "shared": [
              "m104"
            ],
            "w": 1,
            "keep": 1
          }
        ],
        "note": "from PRESCRIBED_BY and DISPENSED_AT"
      },
      "verify": {
        "mode": "adj",
        "via": "Member",
        "complete": "cross"
      }
    },
    {
      "id": "rx.drug_drug_via_pharm",
      "family": "rx",
      "tier": 2,
      "derivation": "strict",
      "derivationLabel": "strict",
      "viewKind": "projection",
      "parentIds": [
        "rx.base_pharm_drug"
      ],
      "parents": [
        "rx.base_pharm_drug"
      ],
      "edgeParents": [],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "one-mode",
      "kind": "one-mode",
      "nodeTypes": [
        "Drug",
        "Drug"
      ],
      "via": "Pharmacy",
      "rel": "shared Pharmacy",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": false,
      "weighting": "Cosine",
      "pruning": "On demand",
      "window": "W180",
      "section": "4.14",
      "nodesVia": "Drug × Drug (Pharmacy)",
      "tellsUs": "Drugs dispensed by the same pharmacies (stocking co-occurrence).",
      "tellsUsSource": "handbook",
      "metrics": [
        {
          "name": "Community",
          "high": "Which drug sets define pharmacy types",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "Mostly formulary and type",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Drug pharmacy-degree vs. utilizers",
          "high": "Drug restricted to a few pharmacies (limited distribution, or steerage)",
          "low": "Broadly stocked",
          "meaning": null,
          "use": null,
          "caveat": "Needs the manufacturer distribution list to separate the two",
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "rx.base_pharm_drug",
      "listedUnder": [
        "rx.base_pharm_drug"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "oxy",
            "col": "L"
          },
          {
            "id": "metf",
            "col": "L"
          },
          {
            "id": "alp",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "oxy",
            "t": "alp",
            "rel": "shared Pharmacy",
            "label": "Pharmacy RX-12",
            "mid": "RX-12",
            "shared": [
              "rx12"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "oxy",
            "t": "metf",
            "rel": "shared Pharmacy",
            "label": "Pharmacy RX-12",
            "mid": "RX-12",
            "shared": [
              "rx12"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "alp",
            "t": "metf",
            "rel": "shared Pharmacy",
            "label": "Pharmacy RX-12",
            "mid": "RX-12",
            "shared": [
              "rx12"
            ],
            "w": 1,
            "keep": 1
          }
        ]
      },
      "verify": {
        "mode": "adj",
        "via": "Pharmacy",
        "complete": 1
      }
    },
    {
      "id": "rx.mem_mem_via_drug",
      "family": "rx",
      "tier": 3,
      "derivation": "knn_similarity",
      "derivationLabel": "kNN similarity",
      "viewKind": "knn",
      "parentIds": [
        "rx.base_mem_drug",
        "virtual:rx.mem_mem_via_drug_full"
      ],
      "parents": [
        "rx.base_mem_drug"
      ],
      "edgeParents": [],
      "virtualParents": [
        "rx.mem_mem_via_drug_full"
      ],
      "parentNotes": null,
      "shape": "one-mode",
      "kind": "one-mode",
      "nodeTypes": [
        "Member",
        "Member"
      ],
      "via": "Drug",
      "rel": "shared Drug",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": true,
      "weighting": "TF-IDF cosine",
      "pruning": "kNN; on demand; restricted",
      "window": "W180",
      "section": "4.15",
      "nodesVia": "Member × Member (Drug)",
      "tellsUs": "Members on similar regimens.",
      "tellsUsSource": "handbook",
      "metrics": [
        {
          "name": "kNN neighborhood",
          "high": "Clinical lookalikes",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "Not an integrity signal",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Similarity to members who completed MTM successfully",
          "high": "Likely to benefit from MTM",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "Selection bias in past MTM outcomes",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "kNN degree",
          "high": "—",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "Fixed at k by construction; meaningless",
          "doNotInterpret": true,
          "missing": false
        }
      ],
      "base": "rx.base_mem_drug",
      "listedUnder": [
        "rx.base_mem_drug"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "m104",
            "col": "L"
          },
          {
            "id": "m387",
            "col": "L"
          },
          {
            "id": "m221",
            "col": "R"
          },
          {
            "id": "m412",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "m104",
            "t": "m221",
            "rel": "shared Drug",
            "label": "Drug oxycodone",
            "mid": "oxycodone",
            "shared": [
              "oxy"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "m104",
            "t": "m412",
            "rel": "shared Drug",
            "label": "Drug oxycodone",
            "mid": "oxycodone",
            "shared": [
              "oxy"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "m221",
            "t": "m387",
            "rel": "shared Drug",
            "label": "Drug metformin",
            "mid": "metformin",
            "shared": [
              "metf"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "m221",
            "t": "m412",
            "rel": "shared Drug",
            "label": "Drug oxycodone",
            "mid": "oxycodone",
            "shared": [
              "oxy"
            ],
            "w": 1,
            "keep": 1
          }
        ]
      },
      "verify": {
        "mode": "adj",
        "via": "Drug",
        "complete": 1
      }
    },
    {
      "id": "rx.drug_dx_via_mem",
      "family": "rx",
      "tier": 2,
      "derivation": "cross_mode",
      "derivationLabel": "cross-mode",
      "viewKind": "projection",
      "parentIds": [
        "rx.base_mem_drug",
        "code.base_mem_dx"
      ],
      "parents": [
        "rx.base_mem_drug",
        "code.base_mem_dx"
      ],
      "edgeParents": [],
      "virtualParents": [],
      "parentNotes": null,
      "shape": "one-mode",
      "kind": "one-mode",
      "nodeTypes": [
        "Drug",
        "Diagnosis"
      ],
      "via": "Member",
      "rel": "shared Member",
      "relDiff": null,
      "relPairs": null,
      "relHub": null,
      "directed": false,
      "restricted": false,
      "weighting": "Lift vs reference indications",
      "pruning": "Lookback −365 / +30 days",
      "window": "W12",
      "section": "4.16",
      "nodesVia": "Drug × Diagnosis (Member)",
      "tellsUs": "Drug × Diagnosis (Member). Weighting: Lift vs reference indications",
      "tellsUsSource": "schema notes",
      "metrics": [
        {
          "name": "Drug indication-support rate",
          "high": "Utilizers usually have a reference-indication dx",
          "low": "Often unsupported",
          "meaning": null,
          "use": null,
          "caveat": "Off-label use is common for gabapentin and low-dose quetiapine",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Prescriber unsupported-share residual (CS and high-cost drugs)",
          "high": "Prescriber's Rx lack supporting dx more than peers' do",
          "low": "Peer-typical",
          "meaning": null,
          "use": null,
          "caveat": "Prescribers outside the plan's network leave no medical claims",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Member CS without a pain / ADHD / seizure / neuropathy / anxiety dx",
          "high": "Unexplained controlled use",
          "low": "Explained",
          "meaning": null,
          "use": null,
          "caveat": "New members (lookback truncated)",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Antipsychotic in children without a psychiatric dx",
          "high": "Monitoring flag (SUPPORT Act requires monitoring antipsychotics in children)",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "Behavioral-health carve-outs hide the dx",
          "doNotInterpret": false,
          "missing": false
        },
        {
          "name": "Lift of unexpected drug–dx pairs",
          "high": "Emerging off-label patterns",
          "low": "—",
          "meaning": null,
          "use": null,
          "caveat": "Needs volume",
          "doNotInterpret": false,
          "missing": false
        }
      ],
      "base": "rx.base_mem_drug",
      "listedUnder": [
        "rx.base_mem_drug"
      ],
      "inst": {
        "layout": "cols",
        "nodes": [
          {
            "id": "oxy",
            "col": "L"
          },
          {
            "id": "alp",
            "col": "L"
          },
          {
            "id": "metf",
            "col": "L"
          },
          {
            "id": "e119",
            "col": "R"
          },
          {
            "id": "i509",
            "col": "R"
          },
          {
            "id": "m545",
            "col": "R"
          }
        ],
        "edges": [
          {
            "s": "oxy",
            "t": "e119",
            "rel": "shared Member",
            "label": "M-104, M-221 · 2",
            "mid": "M-104 +1 · 2",
            "shared": [
              "m104",
              "m221"
            ],
            "w": 2,
            "keep": 1
          },
          {
            "s": "oxy",
            "t": "i509",
            "rel": "shared Member",
            "label": "Member M-104",
            "mid": "M-104",
            "shared": [
              "m104"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "oxy",
            "t": "m545",
            "rel": "shared Member",
            "label": "M-221, M-412 · 2",
            "mid": "M-221 +1 · 2",
            "shared": [
              "m221",
              "m412"
            ],
            "w": 2,
            "keep": 1
          },
          {
            "s": "alp",
            "t": "e119",
            "rel": "shared Member",
            "label": "Member M-104",
            "mid": "M-104",
            "shared": [
              "m104"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "alp",
            "t": "i509",
            "rel": "shared Member",
            "label": "Member M-104",
            "mid": "M-104",
            "shared": [
              "m104"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "metf",
            "t": "e119",
            "rel": "shared Member",
            "label": "Member M-221",
            "mid": "M-221",
            "shared": [
              "m221"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "metf",
            "t": "i509",
            "rel": "shared Member",
            "label": "Member M-387",
            "mid": "M-387",
            "shared": [
              "m387"
            ],
            "w": 1,
            "keep": 1
          },
          {
            "s": "metf",
            "t": "m545",
            "rel": "shared Member",
            "label": "Member M-221",
            "mid": "M-221",
            "shared": [
              "m221"
            ],
            "w": 1,
            "keep": 1
          }
        ],
        "note": "member diagnoses: Member–Diagnosis edges of the coding family (HAS_DX)"
      },
      "verify": {
        "mode": "adj",
        "via": "Member",
        "ctx": 1,
        "complete": "cross"
      }
    }
  ],
  "virtualParents": {
    "care.base_mem_sl": {
      "id": "care.base_mem_sl",
      "tier": 1,
      "derivation": "base_collapse",
      "nodes": "Member, ServiceLocation",
      "relations": "FOR_MEMBER + AT_LOCATION",
      "neededBy": "care.mem_mem_covisit (location branch), care.county_county_flow"
    },
    "org.base_be_identity": {
      "id": "org.base_be_identity",
      "tier": 1,
      "derivation": "base_collapse",
      "nodes": "BillingEntity, IdentityToken",
      "relations": "HAS_IDENTIFIER (non-canonical, SIU extension, 02 §2.5)",
      "neededBy": "org.be_be_via_identity"
    },
    "ref.base_prov_be_plan": {
      "id": "ref.base_prov_be_plan",
      "tier": 1,
      "derivation": "base_collapse",
      "nodes": "Provider, BillingEntity, Plan",
      "relations": "AFFILIATED_WITH, PARTICIPATES_IN (effective-dated)",
      "neededBy": "ref.prov_plan_participation (and through it V7 and V10). Member ENROLLED_IN is not part of it: plan applicability is the plan_id key on referral rows (03 §2.6)"
    },
    "adj.base_prov_proc_reason_triple": {
      "id": "adj.base_prov_proc_reason_triple",
      "tier": 1,
      "derivation": "hyperedge_marginal",
      "nodes": "Provider × Procedure × DenialReason",
      "relations": "RENDERED_BY + HAS_PROC + DENIED_FOR on one claim line",
      "neededBy": "adj.proc_reason_via_prov"
    },
    "adj.base_mem_experience": {
      "id": "adj.base_mem_experience",
      "tier": 1,
      "derivation": "base_collapse",
      "nodes": "Member, experience tuple",
      "relations": "Member-facing adverse events (06 §4.9 tuple)",
      "neededBy": "adj.mem_mem_via_experience"
    },
    "rx.base_mem_presc_pharm_drug": {
      "id": "rx.base_mem_presc_pharm_drug",
      "tier": 1,
      "derivation": "hyperedge_marginal",
      "nodes": "Member × Prescriber × Pharmacy × Drug",
      "relations": "FOR_MEMBER + PRESCRIBED_BY + DISPENSED_AT + HAS_DRUG on one paid fill (07 §2.1)",
      "neededBy": "The six rx.base_* bipartites and rx.mem_presc_pharm_triad"
    },
    "care.mem_mem_via_prov_full": {
      "id": "care.mem_mem_via_prov_full",
      "tier": 2,
      "derivation": "strict",
      "nodes": "Member × Member (Provider)",
      "relations": "CARE_FROM",
      "neededBy": "Rescued by care.mem_mem_knn_via_prov (kNN) and care.mem_mem_covisit (same date)"
    },
    "code.mem_mem_via_dx_full": {
      "id": "code.mem_mem_via_dx_full",
      "tier": 2,
      "derivation": "strict",
      "nodes": "Member × Member (Diagnosis)",
      "relations": "FOR_MEMBER + HAS_DX",
      "neededBy": "Rescued by code.mem_mem_via_dx"
    },
    "code.mem_mem_via_proc_full": {
      "id": "code.mem_mem_via_proc_full",
      "tier": 2,
      "derivation": "strict",
      "nodes": "Member × Member (Procedure)",
      "relations": "FOR_MEMBER + HAS_PROC",
      "neededBy": "Rescued by code.mem_mem_via_proc"
    },
    "code.claim_claim_via_dx_full": {
      "id": "code.claim_claim_via_dx_full",
      "tier": 2,
      "derivation": "strict",
      "nodes": "Claim × Claim (Diagnosis)",
      "relations": "HAS_DX",
      "neededBy": "Rescued by code.claim_claim_via_code (blocking)"
    },
    "code.claim_claim_via_proc_full": {
      "id": "code.claim_claim_via_proc_full",
      "tier": 2,
      "derivation": "strict",
      "nodes": "Claim × Claim (Procedure)",
      "relations": "HAS_PROC",
      "neededBy": "Rescued by code.claim_claim_via_code (blocking)"
    },
    "rx.mem_mem_via_drug_full": {
      "id": "rx.mem_mem_via_drug_full",
      "tier": 2,
      "derivation": "strict",
      "nodes": "Member × Member (Drug)",
      "relations": "ON_DRUG",
      "neededBy": "Rescued by rx.mem_mem_via_drug (kNN)"
    }
  },
  "foldedViews": [
    {
      "section": "V9",
      "edgeType": "REFERS_TO",
      "attribute": "plan_overlap_jaccard",
      "target": "ref.base_refers_to"
    }
  ],
  "catalog": {
    "m104": {
      "type": "Member",
      "name": "M-104"
    },
    "m221": {
      "type": "Member",
      "name": "M-221"
    },
    "m387": {
      "type": "Member",
      "name": "M-387"
    },
    "m412": {
      "type": "Member",
      "name": "M-412"
    },
    "m530": {
      "type": "Member",
      "name": "M-530"
    },
    "pat": {
      "type": "Provider",
      "name": "Dr. Patel",
      "role": "PCP"
    },
    "oka": {
      "type": "Provider",
      "name": "Dr. Okafor",
      "role": "Cardio"
    },
    "lin": {
      "type": "Provider",
      "name": "Dr. Lin",
      "role": "Ortho"
    },
    "rey": {
      "type": "Provider",
      "name": "Dr. Reyes",
      "role": "PCP"
    },
    "be1": {
      "type": "BillingEntity",
      "name": "74-1102"
    },
    "be2": {
      "type": "BillingEntity",
      "name": "31-5580"
    },
    "be3": {
      "type": "BillingEntity",
      "name": "52-7730"
    },
    "slE": {
      "type": "ServiceLocation",
      "name": "Elm St"
    },
    "slM": {
      "type": "ServiceLocation",
      "name": "Main St"
    },
    "co1": {
      "type": "County",
      "name": "Harris"
    },
    "co2": {
      "type": "County",
      "name": "Travis"
    },
    "sgPCP": {
      "type": "SpecialtyGroup",
      "name": "PCP"
    },
    "sgCar": {
      "type": "SpecialtyGroup",
      "name": "Cardio"
    },
    "sgOrt": {
      "type": "SpecialtyGroup",
      "name": "Ortho"
    },
    "clEM": {
      "type": "SpecialtyGroup",
      "name": "E/M",
      "pre": "Cluster"
    },
    "clMSK": {
      "type": "SpecialtyGroup",
      "name": "MSK",
      "pre": "Cluster"
    },
    "plTX": {
      "type": "Plan",
      "name": "MCD-TX"
    },
    "plDS": {
      "type": "Plan",
      "name": "DSNP-TX"
    },
    "e119": {
      "type": "Diagnosis",
      "name": "E11.9"
    },
    "i509": {
      "type": "Diagnosis",
      "name": "I50.9"
    },
    "m545": {
      "type": "Diagnosis",
      "name": "M54.5"
    },
    "p99214": {
      "type": "Procedure",
      "name": "99214"
    },
    "p72148": {
      "type": "Procedure",
      "name": "72148"
    },
    "p97140": {
      "type": "Procedure",
      "name": "97140"
    },
    "pd1": {
      "type": "ProcDxPair",
      "name": "99214~E11.9"
    },
    "pd2": {
      "type": "ProcDxPair",
      "name": "99214~I50.9"
    },
    "pd3": {
      "type": "ProcDxPair",
      "name": "72148~M54.5"
    },
    "pd4": {
      "type": "ProcDxPair",
      "name": "97140~M54.5"
    },
    "cons": {
      "type": "DenialReason",
      "name": "Cons. tx"
    },
    "c197": {
      "type": "DenialReason",
      "name": "CARC 197"
    },
    "c16": {
      "type": "DenialReason",
      "name": "CARC 16"
    },
    "rx88": {
      "type": "Pharmacy",
      "name": "RX-88"
    },
    "rx12": {
      "type": "Pharmacy",
      "name": "RX-12"
    },
    "rx50": {
      "type": "Pharmacy",
      "name": "RX-50"
    },
    "oxy": {
      "type": "Drug",
      "name": "oxycodone"
    },
    "alp": {
      "type": "Drug",
      "name": "alprazolam"
    },
    "metf": {
      "type": "Drug",
      "name": "metformin"
    },
    "tokA": {
      "type": "IdentityToken",
      "name": "Suite 210"
    },
    "tokE": {
      "type": "IdentityToken",
      "name": "EFT ••4471"
    },
    "stPA": {
      "type": "LifecycleState",
      "name": "PA requested"
    },
    "stPAd": {
      "type": "LifecycleState",
      "name": "PA denied"
    },
    "stCd": {
      "type": "LifecycleState",
      "name": "Claim denied"
    },
    "stAp": {
      "type": "LifecycleState",
      "name": "Appealed"
    },
    "stOv": {
      "type": "LifecycleState",
      "name": "Overturned"
    },
    "stUp": {
      "type": "LifecycleState",
      "name": "Upheld"
    },
    "c3101": {
      "type": "Claim",
      "name": "C-3101"
    },
    "c3103": {
      "type": "Claim",
      "name": "C-3103"
    },
    "c3104": {
      "type": "Claim",
      "name": "C-3104"
    },
    "c3105": {
      "type": "Claim",
      "name": "C-3105"
    },
    "c3106": {
      "type": "Claim",
      "name": "C-3106"
    },
    "c3107": {
      "type": "Claim",
      "name": "C-3107"
    },
    "c3108": {
      "type": "Claim",
      "name": "C-3108"
    },
    "c5101": {
      "type": "Claim",
      "name": "C-5101"
    },
    "c5102": {
      "type": "Claim",
      "name": "C-5102"
    },
    "c5103": {
      "type": "Claim",
      "name": "C-5103"
    },
    "c5104": {
      "type": "Claim",
      "name": "C-5104"
    },
    "c5105": {
      "type": "Claim",
      "name": "C-5105"
    },
    "c5106": {
      "type": "Claim",
      "name": "C-5106"
    },
    "c6101": {
      "type": "Claim",
      "name": "C-6101"
    },
    "c6102": {
      "type": "Claim",
      "name": "C-6102"
    },
    "c6103": {
      "type": "Claim",
      "name": "C-6103"
    },
    "c6104": {
      "type": "Claim",
      "name": "C-6104"
    },
    "c6105": {
      "type": "Claim",
      "name": "C-6105"
    },
    "c6106": {
      "type": "Claim",
      "name": "C-6106"
    },
    "c7101": {
      "type": "Claim",
      "name": "C-7101"
    },
    "c7102": {
      "type": "Claim",
      "name": "C-7102"
    },
    "c7103": {
      "type": "Claim",
      "name": "C-7103"
    },
    "c7105": {
      "type": "Claim",
      "name": "C-7105"
    },
    "c7107": {
      "type": "Claim",
      "name": "C-7107"
    },
    "c7108": {
      "type": "Claim",
      "name": "C-7108"
    }
  },
  "context": {
    "care": [
      [
        "m104",
        "slE",
        "AT_LOCATION"
      ],
      [
        "m104",
        "slE",
        "AT_LOCATION"
      ],
      [
        "m104",
        "slM",
        "AT_LOCATION"
      ],
      [
        "m221",
        "slE",
        "AT_LOCATION"
      ],
      [
        "m221",
        "slE",
        "AT_LOCATION"
      ],
      [
        "m221",
        "slM",
        "AT_LOCATION"
      ],
      [
        "m387",
        "slE",
        "AT_LOCATION"
      ],
      [
        "m412",
        "slM",
        "AT_LOCATION"
      ],
      [
        "m412",
        "slM",
        "AT_LOCATION"
      ],
      [
        "m104",
        "pat",
        "CARE_FROM"
      ],
      [
        "m104",
        "oka",
        "CARE_FROM"
      ],
      [
        "m104",
        "lin",
        "CARE_FROM"
      ],
      [
        "m221",
        "pat",
        "CARE_FROM"
      ],
      [
        "m221",
        "oka",
        "CARE_FROM"
      ],
      [
        "m221",
        "rey",
        "CARE_FROM"
      ],
      [
        "m387",
        "oka",
        "CARE_FROM"
      ],
      [
        "m412",
        "rey",
        "CARE_FROM"
      ],
      [
        "m412",
        "lin",
        "CARE_FROM"
      ],
      [
        "m104",
        "co1",
        "RESIDES_IN"
      ],
      [
        "m221",
        "co1",
        "RESIDES_IN"
      ],
      [
        "m387",
        "co2",
        "RESIDES_IN"
      ],
      [
        "m412",
        "co2",
        "RESIDES_IN"
      ],
      [
        "m530",
        "co2",
        "RESIDES_IN"
      ],
      [
        "m221",
        "rey",
        "ASSIGNED_PCP"
      ],
      [
        "m104",
        "be1",
        "BILLED_BY"
      ],
      [
        "m104",
        "be2",
        "BILLED_BY"
      ],
      [
        "m221",
        "be1",
        "BILLED_BY"
      ],
      [
        "m221",
        "be2",
        "BILLED_BY"
      ],
      [
        "m387",
        "be1",
        "BILLED_BY"
      ],
      [
        "m412",
        "be2",
        "BILLED_BY"
      ],
      [
        "m104",
        "pat",
        "ASSIGNED_PCP"
      ],
      [
        "m221",
        "pat",
        "ASSIGNED_PCP"
      ],
      [
        "m387",
        "pat",
        "ASSIGNED_PCP"
      ],
      [
        "m412",
        "rey",
        "ASSIGNED_PCP"
      ],
      [
        "m530",
        "rey",
        "ASSIGNED_PCP"
      ]
    ],
    "org": [
      [
        "pat",
        "be1",
        "AFFILIATED_WITH (declared)"
      ],
      [
        "oka",
        "be1",
        "AFFILIATED_WITH (declared)"
      ],
      [
        "lin",
        "be2",
        "AFFILIATED_WITH (declared)"
      ],
      [
        "rey",
        "be2",
        "AFFILIATED_WITH (declared)"
      ],
      [
        "pat",
        "be2",
        "AFFILIATED_WITH (declared)"
      ],
      [
        "pat",
        "slE",
        "PRACTICES_AT (declared)"
      ],
      [
        "oka",
        "slE",
        "PRACTICES_AT (declared)"
      ],
      [
        "lin",
        "slM",
        "PRACTICES_AT (declared)"
      ],
      [
        "rey",
        "slM",
        "PRACTICES_AT (declared)"
      ],
      [
        "pat",
        "slM",
        "PRACTICES_AT (declared)"
      ],
      [
        "be1",
        "slE",
        "BILLS_AT (declared)"
      ],
      [
        "be2",
        "slM",
        "BILLS_AT (declared)"
      ],
      [
        "be3",
        "slE",
        "BILLS_AT (declared)"
      ],
      [
        "be2",
        "tokA",
        "IDENTITY_TOKEN"
      ],
      [
        "be3",
        "tokA",
        "IDENTITY_TOKEN"
      ],
      [
        "be2",
        "tokE",
        "IDENTITY_TOKEN"
      ],
      [
        "be3",
        "tokE",
        "IDENTITY_TOKEN"
      ]
    ],
    "ref": [
      [
        "m104",
        "pat",
        "REFERRAL_FROM"
      ],
      [
        "m221",
        "pat",
        "REFERRAL_FROM"
      ],
      [
        "m104",
        "pat",
        "REFERRAL_FROM"
      ],
      [
        "m104",
        "oka",
        "REFERRAL_FROM"
      ],
      [
        "m412",
        "lin",
        "REFERRAL_FROM"
      ],
      [
        "m412",
        "rey",
        "REFERRAL_FROM"
      ],
      [
        "m387",
        "rey",
        "REFERRAL_FROM"
      ],
      [
        "m104",
        "oka",
        "REFERRAL_TO"
      ],
      [
        "m221",
        "oka",
        "REFERRAL_TO"
      ],
      [
        "m104",
        "lin",
        "REFERRAL_TO"
      ],
      [
        "m104",
        "lin",
        "REFERRAL_TO"
      ],
      [
        "m412",
        "oka",
        "REFERRAL_TO"
      ],
      [
        "m412",
        "lin",
        "REFERRAL_TO"
      ],
      [
        "m387",
        "oka",
        "REFERRAL_TO"
      ],
      [
        "pat",
        "be1",
        "AFFILIATED_WITH"
      ],
      [
        "oka",
        "be1",
        "AFFILIATED_WITH"
      ],
      [
        "lin",
        "be2",
        "AFFILIATED_WITH"
      ],
      [
        "rey",
        "be2",
        "AFFILIATED_WITH"
      ],
      [
        "be1",
        "plTX",
        "PARTICIPATES_IN"
      ],
      [
        "be2",
        "plTX",
        "PARTICIPATES_IN"
      ],
      [
        "be2",
        "plDS",
        "PARTICIPATES_IN"
      ],
      [
        "pat",
        "plTX",
        "IN_NETWORK"
      ],
      [
        "oka",
        "plTX",
        "IN_NETWORK"
      ],
      [
        "lin",
        "plTX",
        "IN_NETWORK"
      ],
      [
        "lin",
        "plDS",
        "IN_NETWORK"
      ],
      [
        "rey",
        "plTX",
        "IN_NETWORK"
      ],
      [
        "rey",
        "plDS",
        "IN_NETWORK"
      ],
      [
        "m104",
        "pat",
        "ASSIGNED_PCP"
      ],
      [
        "m221",
        "pat",
        "ASSIGNED_PCP"
      ],
      [
        "m387",
        "pat",
        "ASSIGNED_PCP"
      ],
      [
        "m412",
        "rey",
        "ASSIGNED_PCP"
      ],
      [
        "pat",
        "oka",
        "REFERS_TO"
      ],
      [
        "pat",
        "lin",
        "REFERS_TO"
      ],
      [
        "oka",
        "lin",
        "REFERS_TO"
      ],
      [
        "lin",
        "oka",
        "REFERS_TO"
      ],
      [
        "rey",
        "lin",
        "REFERS_TO"
      ],
      [
        "rey",
        "oka",
        "REFERS_TO"
      ]
    ],
    "pp": [
      [
        "pat",
        "sgPCP",
        "DECLARED_SPECIALTY"
      ],
      [
        "oka",
        "sgCar",
        "DECLARED_SPECIALTY"
      ],
      [
        "lin",
        "sgOrt",
        "DECLARED_SPECIALTY"
      ],
      [
        "rey",
        "sgPCP",
        "DECLARED_SPECIALTY"
      ],
      [
        "pat",
        "clEM",
        "IN_CLUSTER"
      ],
      [
        "oka",
        "clEM",
        "IN_CLUSTER"
      ],
      [
        "lin",
        "clMSK",
        "IN_CLUSTER"
      ],
      [
        "rey",
        "clMSK",
        "IN_CLUSTER"
      ]
    ],
    "code": [
      [
        "c5101",
        "e119",
        "HAS_DX"
      ],
      [
        "c5102",
        "e119",
        "HAS_DX"
      ],
      [
        "c5102",
        "i509",
        "HAS_DX"
      ],
      [
        "c5103",
        "e119",
        "HAS_DX"
      ],
      [
        "c5104",
        "m545",
        "HAS_DX"
      ],
      [
        "c5105",
        "i509",
        "HAS_DX"
      ],
      [
        "c5106",
        "m545",
        "HAS_DX"
      ],
      [
        "c5101",
        "p99214",
        "HAS_PROC"
      ],
      [
        "c5102",
        "p99214",
        "HAS_PROC"
      ],
      [
        "c5103",
        "p99214",
        "HAS_PROC"
      ],
      [
        "c5104",
        "p72148",
        "HAS_PROC"
      ],
      [
        "c5104",
        "p97140",
        "HAS_PROC"
      ],
      [
        "c5105",
        "p99214",
        "HAS_PROC"
      ],
      [
        "c5106",
        "p97140",
        "HAS_PROC"
      ]
    ],
    "adj": [
      [
        "cons",
        "c6101",
        "DENIED_FOR"
      ],
      [
        "cons",
        "c6102",
        "DENIED_FOR"
      ],
      [
        "c197",
        "c6102",
        "DENIED_FOR"
      ],
      [
        "c197",
        "c6103",
        "DENIED_FOR"
      ],
      [
        "c16",
        "c6104",
        "DENIED_FOR"
      ],
      [
        "c16",
        "c6104",
        "DENIED_FOR"
      ],
      [
        "c16",
        "c6105",
        "DENIED_FOR"
      ],
      [
        "cons",
        "c6106",
        "DENIED_FOR"
      ],
      [
        "lin",
        "p72148",
        "DENIED_LINE"
      ],
      [
        "lin",
        "p72148",
        "DENIED_LINE"
      ],
      [
        "lin",
        "p97140",
        "DENIED_LINE"
      ],
      [
        "rey",
        "p97140",
        "DENIED_LINE"
      ],
      [
        "pat",
        "p99214",
        "DENIED_LINE"
      ],
      [
        "pat",
        "p97140",
        "DENIED_LINE"
      ],
      [
        "oka",
        "p99214",
        "DENIED_LINE"
      ],
      [
        "oka",
        "p72148",
        "DENIED_LINE"
      ],
      [
        "m104",
        "p72148",
        "DENIED_LINE"
      ],
      [
        "m104",
        "p72148",
        "DENIED_LINE"
      ],
      [
        "m104",
        "p97140",
        "DENIED_LINE"
      ],
      [
        "m412",
        "p97140",
        "DENIED_LINE"
      ],
      [
        "m221",
        "p99214",
        "DENIED_LINE"
      ],
      [
        "m221",
        "p97140",
        "DENIED_LINE"
      ],
      [
        "m387",
        "p99214",
        "DENIED_LINE"
      ],
      [
        "m387",
        "p72148",
        "DENIED_LINE"
      ],
      [
        "m104",
        "cons",
        "DENIED_FOR"
      ],
      [
        "m104",
        "cons",
        "DENIED_FOR"
      ],
      [
        "m104",
        "c197",
        "DENIED_FOR"
      ],
      [
        "m412",
        "c197",
        "DENIED_FOR"
      ],
      [
        "m221",
        "c16",
        "DENIED_FOR"
      ],
      [
        "m221",
        "c16",
        "DENIED_FOR"
      ],
      [
        "m387",
        "c16",
        "DENIED_FOR"
      ],
      [
        "m387",
        "cons",
        "DENIED_FOR"
      ],
      [
        "lin",
        "p72148",
        "APPEALED"
      ],
      [
        "lin",
        "p72148",
        "APPEALED"
      ],
      [
        "rey",
        "p97140",
        "APPEALED"
      ],
      [
        "oka",
        "p72148",
        "APPEALED"
      ],
      [
        "pat",
        "p99214",
        "APPEALED"
      ],
      [
        "lin",
        "p97140",
        "APPEALED"
      ],
      [
        "be2",
        "p72148",
        "APPEALED"
      ],
      [
        "be2",
        "p72148",
        "APPEALED"
      ],
      [
        "be2",
        "p97140",
        "APPEALED"
      ],
      [
        "be1",
        "p72148",
        "APPEALED"
      ],
      [
        "be1",
        "p99214",
        "APPEALED"
      ],
      [
        "be2",
        "p97140",
        "APPEALED"
      ],
      [
        "be2",
        "p72148",
        "PA_DENIED"
      ],
      [
        "be2",
        "p97140",
        "PA_DENIED"
      ],
      [
        "be1",
        "p72148",
        "PA_DENIED"
      ],
      [
        "be2",
        "p97140",
        "PA_DENIED"
      ]
    ],
    "rx": [
      [
        "m104",
        "e119",
        "HAS_DX"
      ],
      [
        "m104",
        "i509",
        "HAS_DX"
      ],
      [
        "m221",
        "e119",
        "HAS_DX"
      ],
      [
        "m221",
        "m545",
        "HAS_DX"
      ],
      [
        "m387",
        "i509",
        "HAS_DX"
      ],
      [
        "m412",
        "m545",
        "HAS_DX"
      ]
    ]
  },
  "gaps": [
    {
      "id": "org.prov_be_diff",
      "kind": "projection",
      "missing": "tellsUs-handbook",
      "fallback": "schema notes"
    },
    {
      "id": "org.prov_sl_diff",
      "kind": "projection",
      "missing": "tellsUs-handbook",
      "fallback": "schema notes"
    },
    {
      "id": "org.be_sl_diff",
      "kind": "projection",
      "missing": "tellsUs-handbook",
      "fallback": "schema notes"
    },
    {
      "id": "org.be_be_via_prov_diff",
      "kind": "projection",
      "missing": "tellsUs-handbook",
      "fallback": "schema notes"
    },
    {
      "id": "ref.plan_innet_subgraph",
      "kind": "projection",
      "missing": "tellsUs-handbook",
      "fallback": "schema notes"
    },
    {
      "id": "ref.prov_plan_participation",
      "kind": "projection",
      "missing": "tellsUs-handbook",
      "fallback": "schema notes"
    },
    {
      "id": "ref.member_chains",
      "kind": "projection",
      "missing": "tellsUs-handbook",
      "fallback": "schema notes"
    },
    {
      "id": "ref.pcp_referrer_concordance",
      "kind": "projection",
      "missing": "tellsUs-handbook",
      "fallback": "schema notes"
    },
    {
      "id": "ref.snapshot_scenario_diff",
      "kind": "projection",
      "missing": "tellsUs-handbook",
      "fallback": "schema notes"
    },
    {
      "id": "ref.prov_prov_symmetrized",
      "kind": "projection",
      "missing": "tellsUs-handbook",
      "fallback": "schema notes"
    },
    {
      "id": "ref.prov_prov_symmetrized",
      "kind": "projection",
      "missing": "metrics"
    },
    {
      "id": "pp.declspec_cluster_alignment",
      "kind": "projection",
      "missing": "tellsUs-handbook",
      "fallback": "schema notes"
    },
    {
      "id": "code.dx_dx_progression",
      "kind": "projection",
      "missing": "tellsUs-handbook",
      "fallback": "schema notes"
    },
    {
      "id": "adj.be_be_via_reason",
      "kind": "projection",
      "missing": "tellsUs-handbook",
      "fallback": "schema notes"
    },
    {
      "id": "adj.be_be_via_appealed_proc",
      "kind": "projection",
      "missing": "tellsUs-handbook",
      "fallback": "schema notes"
    },
    {
      "id": "adj.be_be_via_appealed_proc",
      "kind": "projection",
      "missing": "metrics"
    },
    {
      "id": "adj.be_be_via_pa_denied_proc",
      "kind": "projection",
      "missing": "tellsUs-handbook",
      "fallback": "schema notes"
    },
    {
      "id": "adj.be_be_via_pa_denied_proc",
      "kind": "projection",
      "missing": "metrics"
    },
    {
      "id": "adj.prov_prov_within_be",
      "kind": "projection",
      "missing": "tellsUs-handbook",
      "fallback": "schema notes"
    },
    {
      "id": "adj.prov_prov_within_be",
      "kind": "projection",
      "missing": "metrics"
    },
    {
      "id": "adj.prov_proc_lifecycle",
      "kind": "projection",
      "missing": "tellsUs-handbook",
      "fallback": "schema notes"
    },
    {
      "id": "adj.prov_prov_lifecycle_pathsim",
      "kind": "projection",
      "missing": "tellsUs-handbook",
      "fallback": "schema notes"
    },
    {
      "id": "adj.prov_prov_lifecycle_pathsim",
      "kind": "projection",
      "missing": "metrics"
    },
    {
      "id": "adj.reason_reason_resubmission",
      "kind": "projection",
      "missing": "tellsUs-handbook",
      "fallback": "schema notes"
    },
    {
      "id": "rx.drug_dx_via_mem",
      "kind": "projection",
      "missing": "tellsUs-handbook",
      "fallback": "schema notes"
    }
  ]
};
