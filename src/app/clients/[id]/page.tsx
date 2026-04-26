import { notFound } from "next/navigation";
import { ActionCard } from "../../../components/action-card";
import { clients, getRecommendedActionsForClient } from "../../../lib/mock-data";

export default function ClientDetailPage({ params }: { params: { id: string } }) {
  const client = clients.find((item) => item.id === params.id);
  if (!client) return notFound();

  const actions = getRecommendedActionsForClient(client.id);

  return (
    <main style={{ padding: 24 }}>
      <h1>{client.name}</h1>

      <section style={{ marginBottom: 24 }}>
        <h2>What to do next</h2>
        {actions.length === 0 ? (
          <p>No recommended actions for this client.</p>
        ) : (
          <ol>
            {actions.map((action) => (
              <li key={action.id} style={{ marginBottom: 12 }}>
                <strong>{action.title}</strong>
                <p>
                  <strong>Why:</strong> {action.why}
                </p>
                <p>
                  <strong>Steps:</strong>
                </p>
                <ul>
                  {action.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        )}
      </section>

      <section>
        <h2>All Action Details</h2>
        {actions.map((action) => (
          <ActionCard key={action.id} action={action} />
        ))}
      </section>
    </main>
  );
}
