# Design it twice

The first interface that comes to mind is rarely the best one. Compare designs that really differ before recommending one.

## Frame the problem

Tell the user what any design must satisfy: the constraints, the dependencies and their [kind](deepening.md#classify-each-dependency), and the callers that matter most. Include a short code sketch to make the constraints concrete. Continue without waiting for a reply.

## Produce the designs

Give each design a different priority:

1. **Smallest interface.** One to three entry points, each doing as much as possible.
2. **Most common caller.** The usual case takes almost no effort.
3. **Room to grow.** Different uses and extensions fit without changing callers.
4. **Replaceable dependencies.** Use this one when the module crosses to something remote or external.

When delegation is available, ask independent agents for the designs in parallel. Give each one a fresh context, the same evidence, [the vocabulary](deep-modules.md), the project's own terms and one priority. Otherwise write the designs one after another, finishing each before comparing.

Every design includes:

- the interface, with its types, invariants, call order and errors
- a real caller rewritten to use it
- what it hides
- its dependencies and adapters
- where it gives callers a lot, and where it gives them little

## Recommend one

First check each design's factual claims, such as library behavior and call sites, against the source. Fix or drop a design that rests on a wrong fact.

Show the designs one at a time, then compare depth, locality and where each puts the seam. Recommend one and explain why. Combine designs when their parts fit together and the interface stays small.

Adapted from Matt Pocock’s [Design It Twice](https://github.com/mattpocock/skills/blob/688f28b1fffc493a91d0d92f4a41ec1a8a853194/skills/engineering/codebase-design/DESIGN-IT-TWICE.md), with the fact check from his [pending update](https://github.com/mattpocock/skills/pull/1351). The principle comes from John Ousterhout’s *A Philosophy of Software Design*.
