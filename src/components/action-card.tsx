import { RecommendedAction } from "../types/recommended-action";

export function ActionCard({ action }: { action: RecommendedAction }) {
  return (
    <article style={{ border: "1px solid #d1d5db", borderRadius: 8, padding: 16, marginBottom: 12 }}>
      <h3>{action.title}</h3>
      <p>
        <strong>Priority:</strong> {action.priority} | <strong>Category:</strong> {action.category}
      </p>
      <p>
        <strong>Why this matters:</strong> {action.why}
      </p>
      <p>
        <strong>Prerequisites:</strong>
      </p>
      <ul>
        {action.prerequisites.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <p>
        <strong>Exact steps:</strong>
      </p>
      <ol>
        {action.steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
      <p>
        <strong>Validation checks:</strong>
      </p>
      <ul>
        {action.validation.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <p>
        <strong>Expected outcome:</strong> {action.expectedOutcome}
      </p>
      <p>
        <strong>Fallback:</strong> {action.fallback}
      </p>
      <p>
        <strong>Estimated effort:</strong> {action.estimatedEffort}
      </p>
      <p>
        <strong>Owner:</strong> {action.ownerRole}
      </p>
      <p>
        <strong>Status:</strong> {action.status}
      </p>
    </article>
  );
}
