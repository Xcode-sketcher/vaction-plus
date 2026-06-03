export async function sendReminderManager(employeeName: string): Promise<void> {
    console.log(`[Activity] Lembrete: Gestor, por favor, aprove ou rejeite as solicitações de férias pendentes do funcionário ${employeeName}.`);
}

export async function notifyHR(employeeName: string, status: string): Promise<void> {
    console.log(`[Activity] Notificação RH: O status das férias do funcionário ${employeeName} é ${status}.`);
}