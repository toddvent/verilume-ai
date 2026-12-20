# Docs first: required before building anything

The Product docs and project notes are the current-state record, verified against running code. Read them before designing, proposing or building any feature, fix or architecture change.

## Steps, in order

1. Search the project docs for the area and its neighbours (for example caching, security and isolation, refresh schedule, the data set or report involved).
2. Open the Product doc for the area and read its Decision Log. The six groups are: Data Management; Licensed Integrations; Copywriting; Marketing Budgets, Campaigns & Analysis; Company Profile & Team; Public Front End Pages. Also read the master tech architecture doc when the change touches data flow, caching, security or isolation.
3. Check the code only to verify the docs, not instead of them. If no doc covers the area, say so plainly, then check backend/server.js and the frontend files.
4. Open the reply with what the docs already say, naming the doc. Then state what is new or different. If the docs already settle the question, apply it; do not re-propose it.
5. If the request contradicts a documented decision, say which one and ask once whether to override it.

## After the work

Update the relevant Product doc in place, including its Decision Log table. Do not create a new dated round-notes file for something that belongs in an existing Product doc.

## Never

- Present an existing documented policy as a new proposal.
- Start building before steps 1 and 2 are done, even for work that sounds small.
- Ask Todd to point to the docs. Find them.
