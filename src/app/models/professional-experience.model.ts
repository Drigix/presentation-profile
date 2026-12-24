import {Skill} from './skill.model';

export class ProfessionalExperience {
  id?: string;
  place?: string;
  /** Krótka nazwa na oś czasu. */
  shortPlace?: string;
  placeImg?: string;
  placeUrl?: string;
  placeLocation?: string;
  startDate?: Date;
  endDate?: Date;
  teamRole?: string;
  field?: string;
  description?: string;
  highlights?: string[];
  skills?: Skill[];
}
