import {
    defineSignal,
    setHandler,
    proxyActivities,
    condition,
} from "@temporalio/workflow";
import type * as activities from "./activities";

// Define proxy activities with a timeout of 1 minute
const { sendReminderManager, notifyHR } = proxyActivities<typeof activities>({
    startToCloseTimeout: "1 minute",
});

// Define a signal to receive the manager's decision
export const aprovedVactionSignal = defineSignal<[string]>("vactionAproved");
export const rejectedVactionSignal = defineSignal<[string]>("vactionRejected");

export async function vactionWorkflow(employeeName: string): Promise<string>
{
    let status: 'pending' | 'approved' | 'rejected' = 'pending';

    // Registering signal handlers to update the status
    setHandler(aprovedVactionSignal, async () => {
        status = "approved";
    });

    setHandler(rejectedVactionSignal, async () => {
        status = "rejected";
    });

    while (status === "pending") {
        // Send a reminder to the manager
        await sendReminderManager(employeeName);

        // Condition returns true when the status is no longer pending, or false if timeout occurs
        const response = await condition(() => status !== "pending", "7 days");

        if (!response) {
            await sendReminderManager(employeeName);
        }
    }

    // Notify HR of the final decision
    if (status === "approved") {
        await notifyHR(employeeName, status);
    }

    return `Workflow completed final status: ${status}`;
}