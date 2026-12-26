# Deep modules

A deep module hides a lot of behavior behind a small interface. Drawn as a box, it is narrow at the top and tall underneath, which is why some people call it a vertical module.

```text
deep                     shallow
┌───────────┐            ┌─────────────────────────────┐
│ interface │            │          interface          │
├───────────┤            ├─────────────────────────────┤
│           │            │       implementation        │
│ implemen- │            └─────────────────────────────┘
│ tation    │
│           │
└───────────┘
```

## Vocabulary

Use these words exactly. Mixing in “component”, “service”, “API” or “boundary” makes it unclear which idea is meant.

| Term | Meaning |
| --- | --- |
| **Module** | Anything with an interface and an implementation, at any scale. It can be a function, a class, a package or a slice through several tiers. |
| **Interface** | Everything a caller must know to use the module correctly. This covers types, invariants, call order, error modes, required configuration and performance. |
| **Implementation** | The code inside the module. |
| **Depth** | How much behavior a caller or test can exercise for each piece of interface it has to learn. |
| **Shallow** | Describes a module whose interface is nearly as complex as its implementation. |
| **Seam** | The place where behavior can change without editing the code there. A module's interface lives at a seam, and choosing where to put it is its own decision. |
| **Adapter** | A concrete thing that fills the slot at a seam, such as an HTTP client in production and an in-memory version in tests. |
| **Leverage** | What callers gain from depth. They learn one interface and get more capability from it. |
| **Locality** | What maintainers gain from depth. Changes, bugs and knowledge stay in one place. |

## Principles

- **Judge depth by the interface.** A deep module can contain many small parts. Those parts can have internal seams used by its own tests, as long as callers never see them.
- **Use the deletion test.** If deleting a module makes its complexity vanish, it was a pass-through. If the complexity reappears across callers, the module was earning its place.
- **Test through the interface.** Callers and tests use the same seam. Needing to test past it suggests the module has the wrong shape.
- **Wait for a second adapter.** With one adapter the seam is a guess. With two, something really varies there.

## Questions for an interface

- Can it have fewer entry points?
- Can the parameters be simpler, with the common case as the default?
- Which rule, call order or error can the module handle itself?
- Can a type make the wrong use impossible?
- Could the implementation be replaced without editing a caller?

## Example

This interface makes every caller learn the call order, the cache and the retry rule:

```typescript
const key = buildInvoiceKey(customerId, month);
let invoice = await cache.get(key);
if (!invoice) {
  const lines = await withRetry(() => billing.fetchLines(customerId, month));
  invoice = applyDiscounts(lines, await loadPlan(customerId));
  await cache.set(key, invoice);
}
```

The deep version leaves callers one thing to know:

```typescript
const invoice = await invoices.forMonth(customerId, month);
```

The key, cache, retry and discount rules are still there. They now have one owner and one place to test.

## Shape code that is easy to test

- Accept dependencies as arguments. A function that receives a payment gateway can run against a fake one.
- Return results. `calculateDiscount(cart)` is easier to check than a function that changes the cart.
- Keep the surface small. Fewer entry points and parameters need fewer tests and less setup.

## What depth does not mean

- **More lines behind fewer lines.** Counting lines rewards padding. Count what the caller has to learn.
- **One large file.** The implementation can be split into as many files as it needs.
- **A folder layout.** Moving files leaves the interface exactly as wide as before.
- **Only the type signature.** A two-argument function that must be called after another one has a wider interface than it shows.
- **A generic wrapper.** Passing the same calls through another name adds something to learn and hides nothing.

The idea of deep modules comes from John Ousterhout’s *A Philosophy of Software Design*, and seams from Michael Feathers’s *Working Effectively with Legacy Code*. The vocabulary and principles are adapted from Matt Pocock’s [Codebase Design](https://github.com/mattpocock/skills/blob/688f28b1fffc493a91d0d92f4a41ec1a8a853194/skills/engineering/codebase-design/SKILL.md).
