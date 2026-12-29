import {
  faGit, faJava, faJenkins, faJira, faJs, faPython, faReact, faUnity
} from '@fortawesome/free-brands-svg-icons';
import { faCode, faDatabase } from '@fortawesome/free-solid-svg-icons';
import {
  codAzureDevOps, siClaude, siGithubCopilot, siHaskell, siInductiveAutomation,
  siRockwellAutomation
} from './brandIcons';

// icon: one icon, or a list of two to show side by side.
// projects: ids from projects.js. work: ids from experience.js.
// Both show as tags under the description, in different colours.
// todo: true marks a skill that still needs its description.

export const skillsData = [
  {
    id: 'unity',
    name: 'Unity & C#',
    icon: faUnity,
    proficiency: 90,
    yearsExperience: '3+',
    category: 'Game Development',
    description: `Unity and C# are tools I have been working with since 2020. I have gotten quite comfortable with prefabs, IEnumerators, Serialization, and transforms.

While at Eastside Games, I was responsible for debugging and maintaining four games at once. I utilized a lot of Unity-specific components including Addressables and Editor Scripts.

At BGC Engineering, I got to work in a more industry development environment. I also worked with WPF applications in C#. Most recently, I created a VR escape room game which was my first time working with the XR Interaction Toolkit. I've become quite familiar with tracking, continuous movement, and interaction mapping for 3D objects and UI.`,
    projects: ['spare-vr'],
    work: ['esg', 'bgc'],
    tags: ['Unity', 'C#', 'VR', 'XR Toolkit', 'Game Development', 'Addressables']
  },
  {
    id: 'python',
    name: 'Python',
    icon: faPython,
    proficiency: 85,
    yearsExperience: '5+',
    category: 'Backend',
    description: `Python was the first language I learned back in 2018. Since then, I've used it for a diverse range of projects including data parsing, machine learning, and computer vision.

I've worked extensively with libraries like pandas, NumPy, Matplotlib, SciPy, pillow, pip, and pytest. During my time at Microchip, I wrote automated tests in Python and managed dependencies for the team's test suite.

Some projects I've completed include: a dice roll simulator with statistical analysis, word counting and frequency analysis tools, k-means clustering implementation, gradient descent optimization, SIFT feature detection, and Laplacian pyramid image processing.`,
    work: ['mchp', 'bgc'],
    tags: ['Python', 'NumPy', 'pandas', 'ML', 'Data Science', 'Testing']
  },
  {
    id: 'java',
    name: 'Java',
    icon: faJava,
    proficiency: 80,
    yearsExperience: '4+',
    category: 'Backend',
    description: `I started learning Java in 2019 and it was my first object-oriented programming language. Through Java, I learned about cohesion and coupling, handling edge cases, and JUnit testing.

My first major project in Java was a dungeon map generator I created in 2020. It uses recursive space partitioning to divide a large space into smaller rooms, random point placement within those rooms, rectangle generation to define room boundaries, and Prim's algorithm to create a minimum spanning tree connecting all the rooms.

This project really solidified my understanding of data structures and algorithms, and taught me the importance of considering edge cases and writing maintainable code.`,
    projects: ['dungeon-gen'],
    tags: ['Java', 'OOP', 'Algorithms', 'Data Structures', 'JUnit']
  },
  {
    id: 'javascript',
    name: 'JavaScript & TypeScript',
    icon: faJs,
    proficiency: 75,
    yearsExperience: '3+',
    category: 'Frontend',
    description: `I started learning JavaScript in 2020 through a university course that covered web scraping, REST APIs, and testing frameworks. I worked with tools like Node.js, jQuery, and Mocha for testing.

I became particularly skilled with D3.js, creating various data visualizations including choropleth maps, parallel coordinates plots, and sunburst diagrams. These projects taught me how to work with complex data transformations and create interactive, responsive visualizations.

I've also started incorporating TypeScript into my workflow for better type safety and improved code quality in larger projects.`,
    projects: ['portfolio'],
    tags: ['JavaScript', 'TypeScript', 'Node.js', 'D3.js', 'REST APIs']
  },
  {
    id: 'react',
    name: 'React.js',
    icon: faReact,
    proficiency: 70,
    yearsExperience: '1+',
    category: 'Frontend',
    description: `React.js has been my recent learning focus. This portfolio website is actually my first major React project, which gave me hands-on experience with components, hooks, and state management.

I learned about different approaches to navigation (NavLinks vs useState for state management) and discovered the importance of component architecture and reusability. I also explored React's ecosystem including React Router, animation libraries, and styling approaches.

Currently, I'm also learning React Native by building a weather app with a friend, which is helping me understand the differences between web and mobile development in the React ecosystem.`,
    projects: ['portfolio'],
    tags: ['React', 'Hooks', 'State Management', 'Components', 'React Native']
  },
  {
    id: 'databases',
    name: 'Databases & SQL',
    icon: faDatabase,
    proficiency: 75,
    yearsExperience: '3+',
    category: 'Backend',
    description: `My first experience with databases and SQL was at Microchip in 2021, where I used SQL databases to store and organize test logs. I learned how to write efficient queries and manage data relationships.

At BGC Engineering, I expanded my knowledge to include NoSQL databases, specifically working with Cloud Firestore for data storage and real-time updates.

I also took a database design course in 2023 where I learned about BCNF (Boyce-Codd Normal Form) principles and designed a travel itinerary manager. Additionally, I studied Prolog and Datalog through a functional languages course, which gave me a different perspective on data querying and logic programming.`,
    work: ['mchp', 'bgc'],
    tags: ['SQL', 'NoSQL', 'Firestore', 'Database Design', 'Prolog', 'Datalog']
  },
  {
    id: 'git',
    name: 'Git',
    icon: faGit,
    proficiency: 85,
    yearsExperience: '5+',
    category: 'Tools',
    description: `I've been using Git since 2019 and have experience with various Git clients including GitHub Desktop, GitKraken, and Sourcetree. I'm comfortable with both GUI tools and command-line Git.

My Git skills go beyond basic commits and pushes. I'm proficient with stashing changes, rebasing for cleaner history, cherry-picking specific commits, and resolving merge conflicts. I've also worked with Git LFS for large file tracking and troubleshot various Git issues including credential management, buffer size limitations, and timeout problems.

Version control has been essential in all my work experiences, and I've learned the importance of clean commit history, meaningful commit messages, and proper branching strategies.`,
    work: ['mchp', 'esg', 'bgc'],
    tags: ['Git', 'GitHub', 'Version Control', 'GitKraken', 'Git LFS']
  },
  {
    id: 'jira',
    name: 'Jira & Azure DevOps',
    icon: [faJira, codAzureDevOps],
    proficiency: 80,
    yearsExperience: '2+',
    category: 'Tools',
    description: `I've used Jira in all my work terms and have experience with various Atlassian services. Each company had different workflows - from one-on-ones, to bi-weekly grooming sessions, to quarterly planning meetings.

I'm comfortable with creating and managing tickets, sprint planning, backlog grooming, and using JQL (Jira Query Language) for advanced searches and filtering. I understand the importance of clear ticket descriptions, acceptance criteria, and proper estimation.

This experience has taught me valuable skills in agile methodologies, project management, and cross-functional team communication.`,
    work: ['mchp', 'esg', 'bgc', 'brock'],
    tags: ['Jira', 'Agile', 'Sprint Planning', 'JQL', 'Atlassian']
  },
  {
    id: 'jenkins',
    name: 'Jenkins & Groovy',
    icon: faJenkins,
    proficiency: 70,
    yearsExperience: '2+',
    category: 'DevOps',
    description: `I first worked with Jenkins at Microchip, where I wrote test automation scripts using Jenkinsfiles and Groovy. I set up pipelines that automatically ran tests, tagged issues in Jira, and stored results in SQL databases.

At Eastside Games, I expanded my Jenkins knowledge by working with build automation for Unity projects. This included creating platform-specific builds, generating asset bundles, and automating uploads to Game Center for iOS.

These experiences taught me the value of continuous integration and how automation can significantly improve development workflows and catch issues early.`,
    work: ['mchp', 'esg'],
    tags: ['Jenkins', 'Groovy', 'CI/CD', 'Automation', 'Build Pipelines']
  },
  {
    id: 'ignition',
    name: 'Ignition',
    icon: siInductiveAutomation,
    category: 'Industrial Automation',
    todo: true, // TODO: write the description
    description: '',
    work: ['brock'],
    tags: []
  },
  {
    id: 'rockwell',
    name: 'Rockwell PLCs & Studio 5000',
    icon: siRockwellAutomation,
    category: 'Industrial Automation',
    todo: true, // TODO: write the description (Studio 5000, ladder logic)
    description: '',
    work: ['brock'],
    tags: []
  },
  {
    id: 'ai',
    name: 'AI Tools: Claude & Copilot',
    icon: [siClaude, siGithubCopilot],
    category: 'AI & Automation',
    todo: true, // TODO: write the description
    description: '',
    projects: ['ai-dispatch', 'portfolio'],
    work: ['brock'],
    tags: []
  },
  {
    id: 'other-languages',
    name: 'Other Languages',
    icon: [siHaskell, faCode], // faCode stands in for Pascal, which has no logo
    category: 'Languages',
    description: 'Pascal, Haskell',
    tags: ['Pascal', 'Haskell']
  }
];
