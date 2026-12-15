import { type NomineeType } from '@/modules/voting/api/VotingApi';
import { type SelectOption } from '@/modules/backoffice/components/FormFields';

export const NOMINEE_TYPE_LABELS: Record<NomineeType, string> = {
  person: 'Persona',
  moment: 'Momento',
  image: 'Imagen',
};

export const NOMINEE_TYPE_OPTIONS: SelectOption<NomineeType>[] = Object.entries(
  NOMINEE_TYPE_LABELS
).map(([nomineeType, label]) => ({
  value: nomineeType as NomineeType,
  label,
}));
