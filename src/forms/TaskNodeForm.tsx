import type { TaskConfig } from '../types/workflow';

type Props = {
  value: TaskConfig;
  onChange: (next: TaskConfig) => void;
};

export function TaskNodeForm({ value, onChange }: Props) {
  return (
    <>
      <label>
        Owner
        <input value={value.owner} onChange={(event) => onChange({ ...value, owner: event.target.value })} />
      </label>
      <label>
        Due in (days)
        <input
          type="number"
          min={1}
          value={value.dueInDays}
          onChange={(event) => onChange({ ...value, dueInDays: Number(event.target.value) || 1 })}
        />
      </label>
      <label>
        Checklist
        <textarea
          rows={5}
          value={value.checklist}
          onChange={(event) => onChange({ ...value, checklist: event.target.value })}
        />
      </label>
    </>
  );
}
