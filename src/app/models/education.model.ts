import {Skill} from './skill.model';

export class Education {
  id?: string;
  place?: string;
  placeImg?: string;
  placeUrl?: string;
  faculty?: string;
  field?: string;
  specialization?: string;
  startDate?: Date;
  endDate?: Date;
  title?: string;
  shortTitle?: string;
  honours?: boolean;
  titleProject?: string;
  titleProjectUrl?: string;
  avgGrades?: number;
  skills?: Skill[];
}
