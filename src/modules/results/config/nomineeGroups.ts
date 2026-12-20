import { type NomineeType } from '@/modules/voting/api/VotingApi';

interface NomineeGroup {
  type: NomineeType;
  title: string;
}

export const NOMINEE_GROUPS: NomineeGroup[] = [
  { type: 'person', title: 'Personas' },
  { type: 'moment', title: 'Momentos' },
  { type: 'image', title: 'Otros' },
];
