import { Profile } from '../../models/profile.model';
import { GroupSkill, Skill, SkillLevel, SkillUsage } from '../../models/skill.model';
import { CONST_SKILLS } from '../../models/skill.const';
import { TechCategory } from '../../enums/tech-category.enum';

export class SkillHelper {

  public static getAllSkills(): Skill[] {
    return CONST_SKILLS;
  }

  public static pick(codes: string[]): Skill[] {
    return CONST_SKILLS.filter(skill => codes.includes(skill.code!));
  }

  public static getLevel(skill: Skill): SkillLevel {
    const rating = skill.rating ?? 0;
    if (rating >= 4.5) {
      return 'strong';
    }
    return rating >= 3.5 ? 'good' : 'basic';
  }

  public static getEngineerSkills(): Skill[] {
    const skillCodes = [
      'JAVASCRIPT', 'TYPESCRIPT', 'ANGULAR',
      'JAVA', 'SPRING', 'HIBERNATE', 'GRADLE',
      'SQL', 'NOSQL', 'POSTGRESQL', 'NEO4J',
      'GITHUB',
      'DOCKER',
      'KAFKA', 'LINUX', 'ETL'
    ];
    return this.pick(skillCodes);
  }

  public static getMasterSkills(): Skill[] {
    const skillCodes = [
      'JAVA', 'SPRING', 'HIBERNATE', 'GRADLE', 'PYTHON',
      'NOSQL', 'COSMOSDB', 'NEO4J',
      'GITHUB',
      'DOCKER', 'KUBERNETES', 'LINUX', 'SCRUM'
    ];
    return this.pick(skillCodes);
  }

  public static getEnteSkills(): Skill[] {
    const skillCodes = [
      'JAVASCRIPT', 'TYPESCRIPT', 'ANGULAR', 'HTML', 'PRIMENG',
      'JAVA', 'SPRING', 'HIBERNATE', 'NESTJS', 'GRADLE',
      'SQL', 'NOSQL', 'POSTGRESQL', 'MYSQL', 'MONGODB',
      'GITLAB', 'JENKINS',
      'DOCKER',
      'IONIC', 'CAPACITOR',
      'KAFKA', 'LINUX'
    ];
    return this.pick(skillCodes);
  }

  public static getAssecoSkills(): Skill[] {
    const skillCodes = [
      'TYPESCRIPT', 'ANGULAR', 'HTML', 'PRIMENG', 'NGINX',
      'JAVA', 'SPRING', 'HIBERNATE', 'MAVEN',
      'SQL', 'ORACLE',
      'GITLAB', 'JENKINS', 'TEAMCITY',
      'DOCKER', 'KUBERNETES', 'SCRUM', 'JIRA'
    ];
    return this.pick(skillCodes);
  }

  public static getAreaMonitoringAppSkills(): Skill[] {
    const skillCodes = [
      'TYPESCRIPT', 'ANGULAR', 'HTML', 'PRIMENG',
      'JAVA', 'SPRING', 'HIBERNATE', 'GRADLE',
      'SQL', 'POSTGRESQL',
      'GITHUB', 'KAFKA', 'MICROSERVICES',
      'DOCKER',
    ];
    return this.pick(skillCodes);
  }

  public static getPersonalAgentAiSkills(): Skill[] {
    const skillCodes = [
      'JAVA', 'SPRING', 'GRADLE',
      'NOSQL', 'MONGODB',
      'GITHUB',
      'DOCKER',
    ];
    return this.pick(skillCodes);
  }

  public static getJetsonBasecallingSkills(): Skill[] {
    const skillCodes = [
      'PYTHON', 'LINUX',
      'COSMOSDB',
      'GITHUB',
      'DOCKER', 'KUBERNETES'
    ];
    return this.pick(skillCodes);
  }

  public static getBlockchainAnalysis(): Skill[] {
    const skillCodes = [
      'JAVA', 'NOSQL', 'NEO4J', 'ETL'
    ];
    return this.pick(skillCodes);
  }

  public static getSkillsGroupByCategories(): GroupSkill[] {
    const { FRONTEND, MOBILE, BACKEND, STREAM, DATABASE, CONTAINERS, CLOUD, BUILD_MANAGEMENT, VERSION_CONTROL, CICD, ARCHITECTURE, BIGDATA, AGILE } = TechCategory;
    return [
      this.group('skill.backend', [BACKEND, STREAM]),
      this.group('skill.frontendMobile', [FRONTEND, MOBILE]),
      this.group('skill.database', [DATABASE]),
      this.group('skill.containersCloud', [CONTAINERS, CLOUD]),
      this.group('skill.toolsCicd', [BUILD_MANAGEMENT, VERSION_CONTROL, CICD]),
      this.group('skill.architectureProcess', [ARCHITECTURE, BIGDATA, AGILE])
    ];
  }

  /** Zbiera z profilu wszystkie miejsca, w których pojawia się dana technologia. */
  public static getUsages(code: string, profile: Profile): SkillUsage[] {
    const uses = (item: { skills?: Skill[] }) => item.skills?.some(skill => skill.code === code);
    return [
      ...profile.professionalExperiences!.filter(uses)
        .map(item => ({ kind: 'work' as const, label: item.place!, anchor: item.id! })),
      ...profile.projects!.filter(uses)
        .map(item => ({ kind: 'project' as const, label: item.name!, anchor: `project-${item.id}` })),
      ...profile.publications!.filter(uses)
        .map(item => ({ kind: 'publication' as const, label: item.title!, anchor: `publication-${item.id}` })),
      ...profile.education!.filter(uses)
        .map(item => ({ kind: 'study' as const, label: item.title!, anchor: item.id! })),
      ...profile.courses!.filter(uses)
        .map(item => ({ kind: 'course' as const, label: item.courseName!, anchor: `certificate-${item.id}` }))
    ];
  }

  private static group(label: string, categories: TechCategory[]): GroupSkill {
    const skills = CONST_SKILLS
      .filter(skill => categories.includes(skill.techCategory as TechCategory))
      .sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
    return { label, skills };
  }
}
