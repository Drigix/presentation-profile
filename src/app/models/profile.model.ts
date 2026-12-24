import {ProfileLink} from './profile-link.model';
import {Education} from './education.model';
import {ProfessionalExperience} from './professional-experience.model';
import {GroupSkill} from './skill.model';
import {Language} from './language.model';
import {Course} from './course.model';
import {Project} from './project.model';
import {Publication} from './publication.model';

export class Profile {
  firstName?: string;
  lastName?: string;
  img?: string;
  email?: string;
  phone?: string;
  livingPlace?: string;
  description?: string[];
  profileLinks?: ProfileLink[];
  education?: Education[];
  professionalExperiences?: ProfessionalExperience[];
  courses?: Course[];
  skillGroupByCategory?: GroupSkill[];
  projects?: Project[];
  publications?: Publication[];
  languages?: Language[];
}
