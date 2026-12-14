import { FiSearch } from 'react-icons/fi';

import { cn } from '@/lib/cn';
import { INPUT_CLASS_NAME } from '@/modules/backoffice/components/FormField';
import { NOMINEE_TYPE_LABELS } from '@/modules/backoffice/config/nomineeTypeLabels';
import { type NomineeType } from '@/modules/voting/api/VotingApi';

export type NomineeTypeFilter = NomineeType | 'all';

interface ListFiltersProps {
  searchPlaceholder: string;
  searchText: string;
  typeFilter: NomineeTypeFilter;
  onSearchTextChange: (searchText: string) => void;
  onTypeFilterChange: (typeFilter: NomineeTypeFilter) => void;
}

const TYPE_FILTER_OPTIONS: { value: NomineeTypeFilter; label: string }[] = [
  { value: 'all', label: 'Todos' },
  ...Object.entries(NOMINEE_TYPE_LABELS).map(([nomineeType, label]) => ({
    value: nomineeType as NomineeType,
    label,
  })),
];

const normalizeForSearch = (text: string) =>
  text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase();

export const matchesListFilters = (
  name: string,
  nomineeType: NomineeType,
  searchText: string,
  typeFilter: NomineeTypeFilter
) =>
  (typeFilter === 'all' || nomineeType === typeFilter) &&
  normalizeForSearch(name).includes(normalizeForSearch(searchText));

const ListFilters = ({
  searchPlaceholder,
  searchText,
  typeFilter,
  onSearchTextChange,
  onTypeFilterChange,
}: ListFiltersProps) => (
  <div className="space-y-3">
    <label className="relative block">
      <FiSearch className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
      <input
        type="search"
        placeholder={searchPlaceholder}
        aria-label={searchPlaceholder}
        value={searchText}
        onChange={event => onSearchTextChange(event.target.value)}
        className={cn(INPUT_CLASS_NAME, 'pl-9')}
      />
    </label>
    <div className="flex flex-wrap gap-2">
      {TYPE_FILTER_OPTIONS.map(option => (
        <button
          key={option.value}
          type="button"
          aria-pressed={option.value === typeFilter}
          onClick={() => onTypeFilterChange(option.value)}
          className={cn(
            'font-mono-retro rounded-full px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] transition-colors',
            option.value === typeFilter
              ? 'bg-cyan-300 text-ink'
              : 'bg-white/5 text-white/55 hover:text-white'
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  </div>
);

export default ListFilters;
