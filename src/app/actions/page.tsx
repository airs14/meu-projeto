import { ActionCard } from "../../components/action-card";
import { clients, getAllRecommendedActions } from "../../lib/mock-data";

export default function ActionsPage() {
  const allActions = getAllRecommendedActions();

  const globalActions = allActions.filter((action) => !action.clientId);
  const clientActions = allActions.filter((action) => !!action.clientId);
  const criticalFirst = allActions.filter((action) => action.priority === "Critical");
  const highVolumeClientIds = new Set(clients.filter((client) => client.volumeTier === "High").map((client) => client.id));
  const highVolumeActions = allActions.filter((action) => action.clientId && highVolumeClientIds.has(action.clientId));
  const blockedActions = allActions.filter((action) => action.status === "Blocked");
  const completedActions = allActions.filter((action) => action.status === "Done");

  return (
    <main style={{ padding: 24 }}>
      <h1>Recommended Actions</h1>

      <section>
        <h2>Global Actions</h2>
        {globalActions.length === 0 ? <p>No global actions.</p> : globalActions.map((action) => <ActionCard key={action.id} action={action} />)}
      </section>

      <section>
        <h2>Client-Specific Actions</h2>
        {clientActions.map((action) => (
          <ActionCard key={action.id} action={action} />
        ))}
      </section>

      <section>
        <h2>Critical First</h2>
        {criticalFirst.map((action) => (
          <ActionCard key={action.id} action={action} />
        ))}
      </section>

      <section>
        <h2>High-Volume Clients</h2>
        {highVolumeActions.map((action) => (
          <ActionCard key={action.id} action={action} />
        ))}
      </section>

      <section>
        <h2>Blocked Actions</h2>
        {blockedActions.length === 0 ? <p>No blocked actions.</p> : blockedActions.map((action) => <ActionCard key={action.id} action={action} />)}
      </section>

      <section>
        <h2>Completed Actions</h2>
        {completedActions.length === 0 ? <p>No completed actions.</p> : completedActions.map((action) => <ActionCard key={action.id} action={action} />)}
      </section>
    </main>
  );
}
