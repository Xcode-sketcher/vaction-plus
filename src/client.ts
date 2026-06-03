import { Connection, Client } from "@temporalio/client";
import { vactionWorkflow, aprovedVactionSignal, rejectedVactionSignal } from "./workflows";

async function run() {
    // Connect to the Temporal server
    const connection = await Connection.connect();
    const client = new Client({ connection });

    // Start a new workflow execution
    console.log("Starting workflow...");
    const handle = await client.workflow.start(vactionWorkflow, {
        args: ["João Silva"],
        taskQueue: "vaction-task-queue",
        workflowId: `vaction-workflow-${Date.now()}`,
    });

    // Simulate manager's decision after some time
    await new Promise(resolve => setTimeout(resolve, 2000));

    console.log("Simulating manager's decision: Approved");
    await handle.signal(aprovedVactionSignal, "João Silva");

}

run().catch((err) => {
    console.error(err);
    process.exit(1);
});