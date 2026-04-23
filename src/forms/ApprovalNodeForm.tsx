import type { ApprovalConfig } from '../types/workflow';

type Props = {
  value: ApprovalConfig;
  onChange: (next: ApprovalConfig) => void;
};

export function ApprovalNodeForm({ value, onChange }: Props) {
  return (
    <>
      <label>
        Approver role
        <input value={value.approverRole} onChange={(event) => onChange({ ...value, approverRole: event.target.value })} />
      </label>
      <label>
        SLA (hours)
        <input
          type="number"
          min={1}
          value={value.slaHours}
          onChange={(event) => onChange({ ...value, slaHours: Number(event.target.value) || 1 })}
        />
      </label>
    </>
  );
}
