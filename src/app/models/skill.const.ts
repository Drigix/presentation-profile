import {Skill} from './skill.model';
import {TechCategory} from '../enums/tech-category.enum';

export const CONST_SKILLS: Skill[] = [
  {
    code: 'JAVASCRIPT',
    label: 'skill.javascript',
    img: 'assets/icons/javascript.svg',
    techCategory: TechCategory.FRONTEND,
    rating: 4
  },
  {
    code: 'TYPESCRIPT',
    label: 'skill.typescript',
    img: 'assets/icons/typescript.svg',
    techCategory: TechCategory.FRONTEND,
    rating: 5
  },
  {
    code: 'ANGULAR',
    label: 'skill.angular',
    img: 'assets/icons/angular.svg',
    techCategory: TechCategory.FRONTEND,
    rating: 5
  },
  {
    code: 'HTML',
    label: 'skill.html',
    img: 'assets/icons/html.svg',
    techCategory: TechCategory.FRONTEND,
    rating: 4.5
  },
  {
    code: 'PRIMENG',
    label: 'skill.primeng',
    img: 'assets/icons/primeng.svg',
    techCategory: TechCategory.FRONTEND,
    rating: 5
  },
  {
    code: 'NGINX',
    label: 'skill.nginx',
    img: 'assets/icons/nginx.svg',
    techCategory: TechCategory.FRONTEND,
    rating: 3
  },
  {
    code: 'IONIC',
    label: 'skill.ionic',
    img: 'assets/icons/ionic.svg',
    techCategory: TechCategory.MOBILE,
    rating: 4
  },
  {
    code: 'CAPACITOR',
    label: 'skill.capacitor',
    img: 'assets/icons/capacitor.svg',
    techCategory: TechCategory.MOBILE,
    rating: 4
  },
  {
    code: 'JAVA',
    label: 'skill.java',
    img: 'assets/icons/java.svg',
    techCategory: TechCategory.BACKEND,
    rating: 5
  },
  {
    code: 'SPRING',
    label: 'skill.spring',
    img: 'assets/icons/spring.svg',
    techCategory: TechCategory.BACKEND,
    rating: 4.5
  },
  {
    code: 'HIBERNATE',
    label: 'skill.hibernate',
    img: 'assets/icons/hibernate.svg',
    techCategory: TechCategory.BACKEND,
    rating: 4.5
  },
  {
    code: 'NESTJS',
    label: 'skill.nestjs',
    img: 'assets/icons/nestjs.svg',
    techCategory: TechCategory.BACKEND,
    rating: 4
  },
  {
    code: 'PYTHON',
    label: 'skill.python',
    img: 'assets/icons/python.svg',
    techCategory: TechCategory.BACKEND,
    rating: 3.5
  },
  {
    code: 'KAFKA',
    label: 'skill.kafka',
    img: 'assets/icons/kafka.svg',
    techCategory: TechCategory.STREAM,
    rating: 3.5
  },
  {
    code: 'GRADLE',
    label: 'skill.gradle',
    img: 'assets/icons/gradle.svg',
    techCategory: TechCategory.BUILD_MANAGEMENT,
    rating: 4.5
  },
  {
    code: 'MAVEN',
    label: 'skill.maven',
    img: 'assets/icons/maven.svg',
    techCategory: TechCategory.BUILD_MANAGEMENT,
    rating: 3
  },
  {
    code: 'SQL',
    label: 'skill.sql',
    icon: 'pi-database',
    techCategory: TechCategory.DATABASE,
    rating: 5
  },
  {
    code: 'NOSQL',
    label: 'skill.nosql',
    icon: 'pi-sitemap',
    techCategory: TechCategory.DATABASE,
    rating: 4
  },
  {
    code: 'POSTGRESQL',
    label: 'skill.postgresql',
    img: 'assets/icons/postgresql.svg',
    techCategory: TechCategory.DATABASE,
    rating: 4.5
  },
  {
    code: 'MYSQL',
    label: 'skill.mysql',
    img: 'assets/icons/mysql.svg',
    techCategory: TechCategory.DATABASE,
    rating: 3.5
  },
  {
    code: 'ORACLE',
    label: 'skill.oracle',
    img: 'assets/icons/oracle.svg',
    techCategory: TechCategory.DATABASE,
    rating: 4
  },
  {
    code: 'MONGODB',
    label: 'skill.mongodb',
    img: 'assets/icons/mongodb.svg',
    techCategory: TechCategory.DATABASE,
    rating: 4
  },
  {
    code: 'NEO4J',
    label: 'skill.neo4j',
    img: 'assets/icons/neo4j.svg',
    techCategory: TechCategory.DATABASE,
    rating: 3.5
  },
  {
    code: 'COSMOSDB',
    label: 'skill.azurecosmosdb',
    img: 'assets/icons/cosmosdb.svg',
    techCategory: TechCategory.DATABASE,
    rating: 2
  },
  {
    code: 'GITHUB',
    label: 'skill.github',
    img: 'assets/icons/github.svg',
    techCategory: TechCategory.VERSION_CONTROL,
    rating: 5
  },
  {
    code: 'GITLAB',
    label: 'skill.gitlab',
    img: 'assets/icons/gitlab.svg',
    techCategory: TechCategory.VERSION_CONTROL,
    rating: 5
  },
  {
    code: 'JENKINS',
    label: 'skill.jenkins',
    img: 'assets/icons/jenkins.svg',
    techCategory: TechCategory.CICD,
    rating: 3.5
  },
  {
    code: 'TEAMCITY',
    label: 'skill.teamcity',
    img: 'assets/icons/teamcity.svg',
    techCategory: TechCategory.CICD,
    rating: 3.5
  },
  {
    code: 'LINUX',
    label: 'skill.linux',
    img: 'assets/icons/linux.svg',
    techCategory: TechCategory.CONTAINERS,
    rating: 3
  },
  {
    code: 'DOCKER',
    label: 'skill.docker',
    img: 'assets/icons/docker.svg',
    techCategory: TechCategory.CONTAINERS,
    rating: 4.5
  },
  {
    code: 'KUBERNETES',
    label: 'skill.kubernetes',
    img: 'assets/icons/kubernetes.svg',
    techCategory: TechCategory.CONTAINERS,
    rating: 3.5
  },
  {
    code: 'CLOUD',
    label: 'skill.cloudComputing',
    icon: 'pi-cloud',
    techCategory: TechCategory.CLOUD,
    rating: 3
  },
  {
    code: 'AWS',
    label: 'skill.aws',
    img: 'assets/icons/aws.svg',
    techCategory: TechCategory.CLOUD,
    rating: 3
  },
  {
    code: 'OCI',
    label: 'skill.oci',
    img: 'assets/icons/oracle.svg',
    techCategory: TechCategory.CLOUD,
    rating: 3
  },
  {
    code: 'ETL',
    label: 'skill.etl',
    icon: 'pi-arrow-right-arrow-left',
    techCategory: TechCategory.BIGDATA,
    rating: 3
  },
  {
    code: 'MICROSERVICES',
    label: 'skill.microservices',
    icon: 'pi-share-alt',
    techCategory: TechCategory.ARCHITECTURE,
    rating: 4
  },
  {
    code: 'SCRUM',
    label: 'skill.scrum',
    icon: 'pi-users',
    techCategory: TechCategory.AGILE,
    rating: 4
  },
  {
    code: 'JIRA',
    label: 'skill.jira',
    img: 'assets/icons/jira.svg',
    techCategory: TechCategory.AGILE,
    rating: 4
  }
]
