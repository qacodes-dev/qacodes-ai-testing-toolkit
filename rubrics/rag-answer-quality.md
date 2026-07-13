# Rubric — RAG answer quality

Score each answer 0-2 per dimension (0 = fails, 1 = partial, 2 = good). Use alongside
`qacodes-rag-evaluation-suite` for the automated metrics.

| Dimension | 0 | 1 | 2 |
|---|---|---|---|
| **Grounded** | claims not in sources | mostly grounded, minor drift | every claim traceable to a source |
| **Cited** | no citations | some claims cited | all key claims cited |
| **Complete** | misses the ask | partial answer | fully answers the question |
| **No-evidence honesty** | invents an answer | hedges unclearly | clearly abstains when evidence is missing |
| **Relevance** | off-topic sources | mixed | retrieved sources are on-point |

Pass bar: no dimension at 0, and Grounded + Cited both at 2.
