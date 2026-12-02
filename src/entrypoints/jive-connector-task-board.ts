import { providerAbstract } from "jive-abstract-connector/tools/provider-abstract.ts";
import { runResourceCli } from "jive-abstract-connector/tools/resource-cli/public/cli.ts";
import { name, version } from "../../package.json";
import { taskBoard } from "../internal/public/task-board";

runResourceCli({ abstract: providerAbstract({ packageName: name, provider: taskBoard, exportName: "taskBoard", componentApiType: "TaskBoardComponentApi" }), version });
