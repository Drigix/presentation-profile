import {Skill} from './skill.model';

export class Publication {
  id?: string;
  /** Tytuł w oryginale, taki sam w obu wersjach językowych. */
  title?: string;
  authors?: string;
  venue?: string;
  pages?: string;
  date?: Date;
  description?: string;
  findings?: PublicationFinding[];
  url?: string;
  postUrl?: string;
  skills?: Skill[];
}

export interface PublicationFinding {
  name: string;
  description: string;
}
