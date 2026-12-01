# jive-abstract-connector-task-board

The Jive abstract for task boards: boards and tasks. It declares the provider's resource types, each with its CRUD functions, and
builds a connector's contract from them. A connector extends it as
`jive-connector-task-board-<system>`: a Convex component exposing `TaskBoardComponentApi`, plus its connect code
([jive-abstract-connector](https://github.com/jive-sh/jive-abstract-connector)).

The definition is in `src/internal/public/task-board.ts`. A connector's scaffold writes its functions and validators from
it, and its build fails when the component differs from the contract.
