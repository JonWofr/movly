# Features

> Where this document and the design disagree, the design wins (see [README](README.md)).

## Core features

- **Garage sales with deadlines**
- **For buyers:**
  - See urgent garage sales.
  - Search for several items at once and get the best-matching garage sales. For example, if Tim searches for "work chair, work desk, monitor", Frank's garage sale shows up as the best match.
  - Search for single items.
- **For sellers:**
  - One link to their garage sale to share in WhatsApp, Facebook groups and so on, bringing traffic to the platform.
- **Chat between buyer and seller**

## Additional features

- Bundle discounts and urgency discounts
- Fast actions between buyer and seller (below)

## Fast actions

Fast actions replace common chat messages with one-tap actions. Every fast action that is performed shows up in the chat right away.

| Action                     | Why                                                                                                                   | Requires                                                    | Buyer                                                                                                                   | Seller                                                                                                                 |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Reservation request        | No need to ask "is this still available?" in the chat                                                                 | All requested items are still available                     | Can request a reservation for items                                                                                     | Can accept or decline reservation requests                                                                             |
| Create reservation         | For when the buyer asks in the chat instead of using a reservation request                                            | At least one item is still available                        | –                                                                                                                       | Can create a reservation for the buyer for available items                                                             |
| Cancel reservation         | Plans change, or the reservation needs editing (add or remove an item etc.)                                           | Active reservation                                          | Can cancel reservations. A meetup for the reservation is cancelled too                                                  | Can cancel reservations, with a reason. A meetup for the reservation is cancelled too                                  |
| Make offer                 | No need to ask "would you sell this for amount x?" in the chat                                                        | The seller allows offers for the items                      | Can make an offer for items                                                                                             | Can accept, decline or counter. Accepting creates a reservation                                                        |
| Counter offer              | Simple way to negotiate                                                                                               | Active negotiation                                          | Can accept, decline or counter the seller's offer. Accepting creates a reservation                                      | Can accept, decline or counter the buyer's offer. Accepting creates a reservation                                      |
| Propose meetup             | Instead of agreeing on a time in writing; an accepted meetup can be added to a calendar and is shown more prominently | Active reservation, no active meetup yet                    | Can propose a meetup; can accept or decline the seller's proposal or suggest another time. Accepting creates the meetup | Can propose a meetup; can accept or decline the buyer's proposal or suggest another time. Accepting creates the meetup |
| Suggest another time       | Simple way to agree on the meetup time                                                                                | Active proposal                                             | Can accept or decline the seller's proposal or suggest another time. Accepting creates the meetup                       | Can accept or decline the buyer's proposal or suggest another time. Accepting creates the meetup                       |
| Create meetup              | For when buyer and seller agreed on a time without proposals                                                          | Active reservation, no active meetup yet                    | –                                                                                                                       | Can create a meetup                                                                                                    |
| Cancel meetup              | Plans change and the meetup time needs to change                                                                      | Active meetup                                               | Can cancel the meetup                                                                                                   | Can cancel the meetup                                                                                                  |
| Mark as paid and collected | Updates the garage sale and starts the review process                                                                 | Active reservation                                          | –                                                                                                                       | Can mark as paid and collected                                                                                         |
| Review seller              | Builds trust on the platform                                                                                          | Marked as paid and collected, no review for this meetup yet | Can review the seller                                                                                                   | –                                                                                                                      |
| Review buyer               | Builds trust on the platform                                                                                          | Marked as paid and collected, no review for this meetup yet | –                                                                                                                       | Can review the buyer                                                                                                   |

## Personas

- **Josy, 32:** has lived in a villa in Bali for a couple of years and is moving to Lombok. She has accumulated plants, furniture and decoration that she can't all take with her. Her ticket is booked and she has a date by which the house must be cleared. She doesn't want to spend much time selling her things.
- **Tim, 28:** a digital nomad and software engineer who just arrived in Bali and moved into a homestay. There's no good workplace there and he needs to work from the homestay, so he wants to buy a full work setup, ideally cheap and quick.
- **Frank, 29:** spent a couple of months in Bali and bought a whole work setup for his work as a web designer. He's relocating to Thailand and wants to sell it.
- **Amy, 34:** spent a couple of months in a guesthouse in Bali and has decided to leave. She bought some kitchen things and decorations that she now needs to sell or leave behind.
- **Jon, 27:** has been living in a guesthouse and wants to move to a villa. For the villa he needs plants, furniture and decoration.

How they connect:

- Jon would benefit from buying from Josy, who has lived in a villa.
- Tim would benefit from buying the work setup he wants from another digital nomad who stayed in a homestay, like Frank.
- Amy would benefit from someone moving into a guesthouse who is looking for the same things.
