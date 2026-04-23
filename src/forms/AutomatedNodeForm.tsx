import type { Automation, AutomatedConfig } from '../types/workflow';

type Props = {
  value: AutomatedConfig;
  automations: Automation[];
  onChange: (next: AutomatedConfig) => void;
};

export function AutomatedNodeForm({ value, automations, onChange }: Props) {
  const selectedAutomation = automations.find((automation) => automation.id === value.automationId);

  const updateNodeConfig = (next: Partial<AutomatedConfig>) => {
    onChange({ ...value, ...next });
  };

  const updateParam = (key: string, paramValue: string) => {
    updateNodeConfig({
      params: {
        ...value.params,
        [key]: paramValue,
      },
    });
  };

  return (
    <>
      <label>
        Automation
        <select
          value={value.automationId}
          onChange={(event) => updateNodeConfig({ automationId: event.target.value })}
        >
          {automations.length === 0 ? <option value="">Loading automations...</option> : null}
          {automations.map((automation) => (
            <option key={automation.id} value={automation.id}>
              {automation.name}
            </option>
          ))}
        </select>
      </label>

      {selectedAutomation?.params.map((param) => (
        <label key={param.key}>
          {param.label}
          <input
            value={value.params[param.key] ?? ''}
            placeholder={param.placeholder}
            onChange={(event) => updateParam(param.key, event.target.value)}
          />
        </label>
      ))}

      <label className="inline-input">
        <input
          type="checkbox"
          checked={value.retryOnFailure}
          onChange={(event) => updateNodeConfig({ retryOnFailure: event.target.checked })}
        />
        Retry on failure
      </label>
    </>
  );
}
