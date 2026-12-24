import {Skill} from './skill.model';

export class Course {
  id?: string;
  company?: string;
  courseName?: string;
  /** Nazwa pliku w assets/images/certificates, bez rozszerzenia. */
  courseImg?: string;
  date?: Date;
  description?: string;
  skills?: Skill[];
}
