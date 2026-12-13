import { Check } from 'lucide-react';
import type { TripChoiceGroup } from '@/lib/trip-options';

type Props = {
  id: string;
  label: string;
  groups: TripChoiceGroup[];
  selected: string[];
  onToggle: (id: string) => void;
  error?: string;
};

const ChoiceChips = ({ id, label, groups, selected, onToggle, error }: Props) => (
  <div>
    <div className="flex items-baseline justify-between gap-3 mb-4">
      <p id={id} className="text-sm font-medium text-gray-700">{label}</p>
      <span className="text-xs font-semibold text-[#b45309]" aria-live="polite">
        {selected.length ? `${selected.length} selected` : 'Choose one or more'}
      </span>
    </div>
    <div role="group" aria-labelledby={id} className="space-y-5">
      {groups.map((group) => (
        <div key={group.title}>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gray-500 mb-2">{group.title}</p>
          <div className="flex flex-wrap gap-2">
            {group.items.map((item) => {
              const on = selected.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => onToggle(item.id)}
                  className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-full border px-3.5 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309] focus-visible:ring-offset-1 ${
                    on
                      ? 'border-[#b45309] bg-amber-50 text-[#92400e]'
                      : 'border-gray-300 bg-white text-gray-700 hover:border-gray-500'
                  }`}
                >
                  {on ? <Check className="h-4 w-4" aria-hidden="true" /> : item.icon && <span aria-hidden="true">{item.icon}</span>}
                  {item.name}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
    {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
  </div>
);

export default ChoiceChips;
