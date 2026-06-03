import { Worker } from '@temporalio/worker';
import * as activities from './activities';

async function run() {
    const worker = await Worker.create({
        workflowsPath: require.resolve('./workflows'),
        activities,
        taskQueue: 'vaction-task-queue',
    });

    console.log('Worker started, waiting for tasks...');
    await worker.run();
}

run().catch((err) => {
    console.error('Worker failed to start:', err);
    process.exit(1);
})