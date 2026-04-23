import type { BasicConfig } from '../types/workflow';

type Props = {
  value: BasicConfig;
  onChange: (next: BasicConfig) => void;
};

export function BasicNodeForm({ value, onChange }: Props) {
  return (
    <label>
      Note
      <textarea rows={3} value={value.note} onChange={(event) => onChange({ ...value, note: event.target.value })} />
    </label>
  );
}
