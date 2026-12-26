# Deepen a module

Use the terms in [the vocabulary](deep-modules.md).

## Classify each dependency

The kind of dependency decides where the seam goes and how the module is tested.

| Dependency | How to deepen | How to test |
| --- | --- | --- |
| **In-process.** Computation or in-memory state, with no I/O. | Merge the shallow modules behind one interface. No adapter is needed. | Call the interface directly. |
| **Replaceable locally.** A database or filesystem with a realistic local version. | Keep the seam internal and leave it out of the module's interface. | Run the module against the local version. |
| **Remote and yours.** Another process or server your team owns. | Keep the logic in the module and put the transport behind an adapter. | Use an in-memory adapter, and check the real transport separately. |
| **External.** A third party you do not control. | Pass the dependency in at a narrow seam, described in your own terms. | Use a fake adapter, and check it against the real provider's contract. |

Add a seam only when two adapters are justified. Production and test usually count as two when the real dependency is slow, remote or outside your control. Keep internal seams internal, even when the module's own tests use them.

## Replace the tests

- Write tests at the new interface and check outcomes a caller can observe.
- Once those tests cover the behavior, delete the ones written against the old shallow modules.
- A test that breaks when only the implementation changes is reaching past the interface.
- Put a regression test at the interface for any bug that came from how callers combined the old modules.

## Move in safe steps

1. Capture the current behavior through an entry point that will survive the change.
2. Add the new interface over the existing code.
3. Move callers to it one at a time and keep the checks passing.
4. Pull the old modules inside and remove their public access.
5. Delete the pass-throughs, unused options and tests they leave behind.

## Keep the interface closed

Use the strongest mechanism the language already has, so an outside import of the internals fails a check.

- **Rust:** private modules and `pub(crate)`, with a separate crate when the compiler should enforce the seam.
- **TypeScript:** the package's `exports` map, or an import rule that allows only its entry points. Several small entry points work better than one file that re-exports everything.
- **Go:** `internal/` packages.
- **Python:** an import rule in the project's linter, since a leading underscore is only a convention.

When adding such a rule, prove that it works. Run it on clean code, add a forbidden import and watch it fail, then remove the import and run it again.

Adapted from Matt Pocock’s [Deepening](https://github.com/mattpocock/skills/blob/688f28b1fffc493a91d0d92f4a41ec1a8a853194/skills/engineering/codebase-design/DEEPENING.md) and [Setup TS Deep Modules](https://github.com/mattpocock/skills/blob/688f28b1fffc493a91d0d92f4a41ec1a8a853194/skills/in-progress/setup-ts-deep-modules/SKILL.md).
