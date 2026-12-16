# Council setup and preferences

Use `~/.red/council.yml` in the host user's home directory. Read it before delegating and check the host's currently usable models and effort levels at the start of each council. Treat stored choices as user preferences that require a live capability check.

## Discover available choices

Use the host's model and delegation capabilities to identify which models the current session can run and which reasoning efforts each model supports. Group the selectable models by provider, show their display names, and indicate when a model offers only the host default. An entry in a public catalog is insufficient evidence of a usable route. If selection or effort is unavailable in this host, show the available default and explain the limitation.

In RedCode, use the `models` tool for exact provider IDs, model IDs and supported variants. For user-selected models, pass the resolved `provider/model` to the delegation tool. Append `#variant` only for a user-selected effort that the model advertises. On other hosts, use their supported model and effort inputs.

## Confirm and save preferences

- On first use or when asked to configure Council, show the available choices in chat before launching any delegates. Ask the user to choose up to three models, one per provider, and an effort for each. Suggest a panel from the available providers and use the host default as the suggested effort. End the turn and wait for the user's reply before saving or delegating. A setup-only request can be completed without a review target.
- Once the user chooses, create `~/.red/` if needed and save the confirmed choices to `council.yml`. Use the exact IDs reported by the host. Use `default` to let the host choose the effort and omit an effort override when delegating. Read the file back to confirm it saved. If the file is unreadable or invalid, report the problem and confirm replacement before rewriting it. If the write fails, report that the choice is still session-only.
- On later requests, prefer the user's choices for the current round over the saved choices. Save a change only when the user configures Council or asks to save it. A temporarily unavailable provider or a one-off override leaves the saved selection intact.

Store only the approved provider, model and effort identifiers. The values below illustrate the shape and should be replaced with the user's choices.

```yaml
members:
  - provider: "provider-id"
    model: "model-id"
    effort: "default"
```

## Offer a partial panel

A full panel uses three distinct providers. If fewer are available or a chosen model or effort is unavailable, show the runnable participants and the missing seats. Offer in chat to run the partial panel or revise the choices. Wait for the user's acceptance before launching, unless they already asked for that smaller panel or saved it as their preference and all of its members remain usable. If none can run, explain the blocker and offer to configure the panel again. Report the actual participants and the effort when the host confirms it. Otherwise label the effort as requested.
