---
name: improve-architecture
description: "Find where a codebase needs deep (vertical) modules that hide complexity behind a small interface, or design the interface of one module. Use for “improve the architecture”, “what is worth refactoring here?”, “how do we make this change easy?” or “this module exposes too much”."
---

# Improve the architecture

Look for places where shallow modules could become one **deep module**, with a lot of behavior behind a small interface. Callers have less to learn, and each change or bug stays in one place. Read [the vocabulary](references/deep-modules.md) first and use its terms exactly.

Finish with a recommendation or an agreed interface. Leave the source unchanged until the user asks for the implementation.

If the user already named the module and wants its interface, go straight to [shaping it](#shape-the-chosen-module).

## Choose where to look

Start from the module, pain point or upcoming change the user named. For an upcoming change, find the last similar one and see which files it touched and what it broke. With no direction, count which files keep changing in recent history and start with those. A deeper module pays off where the code will change again.

Name things the way the project's code, schema and docs do.

## Look for friction

Trace real entry points and their callers. For a broad scan, give a read-only explorer a fresh context when delegation is available, then confirm its claims in the code yourself. Look for:

- one concept that takes several small files to understand
- an interface nearly as hard to learn as the code behind it
- callers repeating the same steps, flags, call order or error handling
- sibling files that copy the same sequence with small differences
- storage, transport or format details that callers have to know
- functions split out so they could be tested, while the bugs live in how callers combine them
- behavior that tests can only reach by mocking internals

Apply the **deletion test** to each suspect. Imagine the module gone. If the complexity vanishes, the module was a pass-through and can be merged away. If the same complexity reappears in every caller, the module earns its place. If nothing would break, it may have no users. Look for users outside the repository before proposing to delete it.

Then look for evidence of the cost, such as commits that had to change these files together, one bug fixed in several callers, or copies that drifted apart. If the available history is too short to tell, say so.

## Report the candidates

Report in chat, strongest first, with at most five candidates. For each one give:

- **Files:** the modules involved.
- **Problem:** the friction, with code references and any history that shows its cost.
- **Change:** what would move behind one interface, in plain language.
- **Gain:** what callers stop needing to know, what now changes in one place, and which tests become simpler or unnecessary.
- **Before and after:** a small diagram of each, when it shows something the text does not.
- **Strength:** *Strong* when the cost shows in callers or history and the code will change again soon. *Worth exploring* when the friction is real and the payoff depends on something still unknown, which you name. *Speculative* when only the shape looks wrong.

Close with the one you would do first and why. If every candidate is speculative, say the architecture is holding up and stop there. Otherwise ask which one to explore, along with any fact only the user knows that would change the order. Leave detailed interfaces for that step.

When the user asks for a visual report, follow [the report guide](references/visual-report.md).

## Shape the chosen module

Take one candidate per session. Read [how to deepen a module](references/deepening.md) and classify its dependencies.

Open with a concrete proposal, showing the interface, one real caller rewritten to use it, and what it hides. Then settle only the choices that would change that proposal, in numbered rounds as in [`decide`](../decide/SKILL.md). Answer from the code whatever the code can answer.

When two shapes are plausible or the interface will be costly to change later, [design it twice](references/design-it-twice.md) before recommending one.

If the user rejects a candidate for a lasting reason, name the type, constraint or test that would make the reason visible in the code.

Finish with the agreed interface, the order of steps that keeps the code working, and the tests to add and remove. Use [`build`](../build/SKILL.md) when the user asks to implement it and [`issue`](../issue/SKILL.md) when they ask to record it.

Adapted from Matt Pocock’s [Improve Codebase Architecture](https://github.com/mattpocock/skills/blob/688f28b1fffc493a91d0d92f4a41ec1a8a853194/skills/engineering/improve-codebase-architecture/SKILL.md) and [Codebase Design](https://github.com/mattpocock/skills/blob/688f28b1fffc493a91d0d92f4a41ec1a8a853194/skills/engineering/codebase-design/SKILL.md).
