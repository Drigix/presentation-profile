import { Profile } from '../../models/profile.model';
import { ProfileLink } from '../../models/profile-link.model';
import { Education } from '../../models/education.model';
import { ProfessionalExperience } from '../../models/professional-experience.model';
import { SkillHelper } from './skill.helper';
import { Course } from '../../models/course.model';
import { Project } from '../../models/project.model';
import { Publication } from '../../models/publication.model';
import { Language } from '../../models/language.model';
import { MY_LANGUAGE_LIST } from '../../models/language.const';

export class ProfileHelper {

  public static buildProfile(): Profile {
    const profile = new Profile();
    profile.firstName = 'Michał';
    profile.lastName = 'Ławinski';
    profile.email = 'michrarr@gmail.com';
    profile.phone = '791672387';
    profile.livingPlace = 'Gliwice';
    profile.img = 'assets/images/profile2.jpg';
    profile.description = this.buildProfileDescription();
    profile.profileLinks = this.buildProfileLinks();
    profile.education = this.buildProfileEducation();
    profile.professionalExperiences = this.buildProfileProfessionalExperiences();
    profile.courses = this.buildProfileCourses();
    profile.skillGroupByCategory = SkillHelper.getSkillsGroupByCategories();
    profile.projects = this.buildProfileProjects();
    profile.publications = this.buildProfilePublications();
    profile.languages = this.buildProfileLanguages();
    return profile;
  }

  public static buildProfileDescription(): string[] {
    return ['profile.description1', 'profile.description2', 'profile.description3']
  }

  public static buildProfileLinks(): ProfileLink[] {
    return [
      {
        type: 'linkedin',
        url: 'https://www.linkedin.com/in/michał-ławinski-64663123b/',
        icon: 'pi-linkedin',
      },
      {
        type: 'github',
        url: 'https://github.com/Drigix',
        icon: 'pi-github',
      }
    ];
  }

  public static buildProfileEducation(): Education[] {
    return [
      {
        place: 'education.sileasianUniversityOfTechnology',
        placeUrl: 'https://www.polsl.pl/rau/',
        placeImg: 'assets/images/logo-polsl.webp',
        faculty: 'education.automaticElectronicsAndComputerScience',
        field: 'education.computerScience',
        specialization: 'education.dataAndSystemsEngineering',
        id: 'education-master',
        title: 'education.master',
        shortTitle: 'education.masterShort',
        honours: true,
        titleProject: 'education.masterProject',
        titleProjectUrl: 'https://github.com/Drigix/jetson-basecalling',
        startDate: new Date(2024, 2, 1),
        endDate: new Date(2025, 8, 1),
        avgGrades: 4.83,
        skills: SkillHelper.getMasterSkills()
      },
      {
        place: 'education.sileasianUniversityOfTechnology',
        placeUrl: 'https://www.polsl.pl/rau/',
        placeImg: 'assets/images/logo-polsl.webp',
        faculty: 'education.automaticElectronicsAndComputerScience',
        field: 'education.computerScience',
        specialization: 'education.databasesAndSystemsEngineering',
        id: 'education-engineer',
        title: 'education.engineer',
        shortTitle: 'education.engineerShort',
        titleProject: 'education.engineerProject',
        titleProjectUrl: 'https://github.com/Drigix/area-monitoring-app',
        startDate: new Date(2020, 8, 1),
        endDate: new Date(2024, 1, 1),
        avgGrades: 4.2,
        skills: SkillHelper.getEngineerSkills()
      }
    ];
  }

  public static buildProfileProfessionalExperiences(): ProfessionalExperience[] {
    return [
      {
        id: 'experience-asseco',
        place: 'Asseco Poland',
        shortPlace: 'Asseco Poland',
        placeUrl: 'https://pl.asseco.com/',
        placeImg: 'assets/images/logo-asseco.webp',
        placeLocation: 'Przewozowa 32, 44-100 Gliwice',
        startDate: new Date(2024, 6, 1),
        endDate: undefined,
        teamRole: 'professionalExperience.fullstackDeveloper',
        field: 'professionalExperience.assecoField',
        description: 'professionalExperience.assecoDescription',
        highlights: ['professionalExperience.assecoHighlight1', 'professionalExperience.assecoHighlight2', 'professionalExperience.assecoHighlight3'],
        skills: SkillHelper.getAssecoSkills()
      },
      {
        id: 'experience-ente',
        place: 'ENTE Sp. z o.o.',
        shortPlace: 'ENTE',
        placeUrl: 'https://ente.com.pl/',
        placeImg: 'assets/images/logo-ente.webp',
        placeLocation: 'Antonio Gaudiego 7, 44-100 Gliwice',
        startDate: new Date(2022, 5, 1),
        endDate: new Date(2024, 5, 30),
        teamRole: 'professionalExperience.fullstackDeveloper',
        field: 'professionalExperience.enteField',
        description: 'professionalExperience.enteDescription',
        highlights: ['professionalExperience.enteHighlight1', 'professionalExperience.enteHighlight2', 'professionalExperience.enteHighlight3', 'professionalExperience.enteHighlight4'],
        skills: SkillHelper.getEnteSkills()
      }
    ];
  }

  public static buildProfileCourses(): Course[] {
    return [
      {
        id: 'udemy-aws-solutions-architect',
        company: 'Udemy',
        courseName: 'Ultimate AWS Certified Solutions Architect Associate 2026',
        courseImg: 'udemy-aws-solutions-architect',
        date: new Date(2026, 6, 11),
        description: 'course.udemyAwsSolutionsArchitect',
        skills: SkillHelper.pick(['AWS', 'CLOUD'])
      },
      {
        id: 'oracle-ai-foundations',
        company: 'Oracle',
        courseName: 'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate',
        courseImg: 'oracle-ai-foundations',
        date: new Date(2025, 10, 16),
        description: 'course.oracleAiFoundationsAssociate',
        skills: SkillHelper.pick(['OCI', 'CLOUD'])
      },
      {
        id: 'oracle-application-integration',
        company: 'Oracle',
        courseName: 'Oracle Cloud Infrastructure 2025 Certified Application Integration Professional',
        courseImg: 'oracle-application-integration',
        date: new Date(2025, 9, 26),
        description: 'course.oracleApplicationIntegrationProfessional',
        skills: SkillHelper.pick(['OCI', 'CLOUD'])
      },
      {
        id: 'oracle-data-platform',
        company: 'Oracle',
        courseName: 'Oracle Data Platform 2025 Certified Foundations Associate',
        courseImg: 'oracle-data-platform',
        date: new Date(2025, 7, 17),
        description: 'course.oracleDataPlatformFoundationsAssociate',
        skills: SkillHelper.pick(['OCI', 'CLOUD', 'ORACLE'])
      },
      {
        id: 'oracle-cloud-infrastructure',
        company: 'Oracle',
        courseName: 'Oracle Cloud Infrastructure 2025 Certified Foundations Associate',
        courseImg: 'oracle-cloud-infrastructure',
        date: new Date(2025, 6, 27),
        description: 'course.oracleCloudInfrastructure',
        skills: SkillHelper.pick(['OCI', 'CLOUD'])
      },
      {
        id: 'aws-cloud-foundations',
        company: 'AWS',
        courseName: 'AWS Academy Graduate: Cloud Foundations',
        courseImg: 'aws-cloud-foundations',
        date: new Date(2025, 4, 25),
        description: 'course.awsCloudFoundations',
        skills: SkillHelper.pick(['AWS', 'CLOUD'])
      },
      {
        id: 'datacamp-aws-cloud',
        company: 'DataCamp',
        courseName: 'AWS Cloud Technology and Services',
        date: new Date(2024, 3, 1),
        description: 'course.datacampAwsCloudTechnologyAndService',
        skills: SkillHelper.pick(['AWS', 'CLOUD'])
      },
      {
        id: 'datacamp-sql-associate',
        company: 'DataCamp',
        courseName: 'SQL Associate',
        courseImg: 'datacamp-sql-associate',
        date: new Date(2024, 2, 31),
        description: 'course.datacampAssociateSql',
        skills: SkillHelper.pick(['SQL'])
      },
      {
        id: 'altair-data-engineering-master',
        company: 'Altair RapidMiner',
        courseName: 'Data Engineering Master Certification',
        courseImg: 'altair-data-engineering-master',
        date: new Date(2024, 2, 1),
        description: 'course.altairDataEngineeringMaster',
        skills: SkillHelper.pick(['ETL'])
      },
      {
        id: 'altair-data-engineering-professional',
        company: 'Altair RapidMiner',
        courseName: 'Data Engineering Professional Certification',
        courseImg: 'altair-data-engineering-professional',
        date: new Date(2024, 2, 1),
        description: 'course.altairDataEngineeringProfessional',
        skills: SkillHelper.pick(['ETL'])
      },
      {
        id: 'altair-machine-learning-professional',
        company: 'Altair RapidMiner',
        courseName: 'Machine Learning Professional Certification',
        courseImg: 'altair-machine-learning-professional',
        date: new Date(2024, 2, 1),
        description: 'course.altairMachineLearningProfessional',
        skills: SkillHelper.pick([])
      }
    ];
  }

  public static buildProfileProjects(): Project[] {
    return [
      {
        id: 'jetson-basecalling',
        name: 'projects.jetsonBasecalling',
        description: 'projects.jetsonBasecallingDescription',
        githubUrl: 'https://github.com/Drigix/jetson-basecalling',
        skills: SkillHelper.getJetsonBasecallingSkills()
      },
      {
        id: 'personal-agent-ai',
        name: 'projects.personalAgentAi',
        description: 'projects.personalAgentAiDescription',
        githubUrl: 'https://github.com/Drigix/personal-agent-ai',
        skills: SkillHelper.getPersonalAgentAiSkills()
      },
      {
        id: 'k3s-on-jetson-nano-with-gpu',
        name: 'projects.k3sOnJetsonNano',
        description: 'projects.k3sOnJetsonNanoDescription',
        githubUrl: 'https://github.com/Drigix/k3s-on-jetson-nano-with-gpu',
        skills: SkillHelper.getJetsonBasecallingSkills()
      },
      {
        id: 'area-monitoring-app',
        name: 'projects.areaMonitoringApp',
        description: 'projects.areaMonitoringAppDescription',
        githubUrl: 'https://github.com/Drigix/area-monitoring-app',
        skills: SkillHelper.getAreaMonitoringAppSkills()
      },
      {
        id: 'blockchain-analysis',
        name: 'projects.blockchainAnalysis',
        description: 'projects.blockchainAnalysisDescription',
        githubUrl: 'https://github.com/Drigix/BlockchainAnalysis',
        skills: SkillHelper.getBlockchainAnalysis()
      }
    ];
  }

  public static buildProfilePublications(): Publication[] {
    return [
      {
        id: 'nanopore-basecalling',
        title: 'Performance–Energy Evaluation of Distributed Nanopore Basecalling for Mobile Edge Health Systems',
        authors: 'Michał Ławinski, Dariusz Mrozek',
        venue: 'ACM MobiDx ’26',
        pages: '3–8',
        date: new Date(2026, 9, 26),
        description: 'publications.nanoporeDescription',
        findings: [
          {name: 'SACall', description: 'publications.nanoporeSacall'},
          {name: 'RODAN', description: 'publications.nanoporeRodan'},
          {name: 'Chiron', description: 'publications.nanoporeChiron'}
        ],
        url: 'https://doi.org/10.1145/3842657.3842783',
        postUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7522924995652579328/',
        skills: SkillHelper.pick(['KUBERNETES'])
      }
    ];
  }

  public static buildProfileLanguages(): Language[] {
    return MY_LANGUAGE_LIST;
  }
}
