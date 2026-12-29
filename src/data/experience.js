// projects: collapsible sections at the bottom of a card, newest first.
export const experienceData = [
  {
    id: 'brock',
    company: 'Brock Solutions',
    // No position here: each project has its own role.
    period: 'December 2023 - Present',
    projects: [
      {
        id: 'bat-dashboard',
        title: 'BAT Operator Dashboard',
        role: 'Software Developer',
        period: 'December 2026 - Present',
        description: 'TBD'
      },
      {
        id: 'lap-iiot',
        title: 'LAP Ford IIoT',
        role: 'Software Development Lead',
        period: 'December 2025 - Present',
        description: 'TBD'
      },
      {
        id: 'oac-tank-farm',
        title: 'OAC Ford Tank Farm',
        role: 'Software Developer',
        period: 'November 2025 - January 2026',
        description: 'TBD'
      },
      {
        id: 'prince-rupert',
        title: 'Prince Rupert Grain',
        role: 'Software Developer',
        period: 'December 2023 - December 2025',
        description: 'TBD'
      }
    ]
  },
  {
    id: 'bgc',
    company: 'BGC Engineering',
    position: 'Software Developer',
    period: 'May - December 2022',
    logo: '/assets/images/experience-bgc.png',
    description: `My most recent work term was from May-December 2022 at BGC Engineering where I worked on their new Cambio3D project.

The project was for a new product the company was looking to develop and sell so it had more of a startup feel to it versus standard corporate culture. It was a combination of C#, Unity, and Python work. Some of the features I worked on included a point annotation system for the 3D models, water pressure tracking charts, implementing a way for users to manually update water loads, and setting up a continuous integration of weekly builds and automatically deploying them using an auto-update bootstrap I developed.`,
    highlights: [
      'Point annotation system for 3D models',
      'Water pressure tracking charts',
      'Manual water load updates',
      'Continuous integration & weekly builds',
      'Auto-update bootstrap development'
    ]
  },
  {
    id: 'esg',
    company: 'Eastside Games',
    position: 'Software Developer',
    period: 'May - December 2021',
    logo: '/assets/images/experience-esg.png',
    description: `From May-December 2021 I worked at Eastside Games. I was on their live-ops team where I was responsible for working on 4 different live games at once. The role was predominantly in C# using Unity.

I spent most of my time fixing bugs in these games. Some of my other responsibilities included implementing the first splash screen into the company's most recently released game, updating an older game's Game Center integration (which had broken due to deprecated code), and developing a framework for the studio's next game (which has since been released).`,
    highlights: [
      'Live-ops maintenance for 4 active games',
      'Bug fixes and stability improvements',
      'Splash screen implementation',
      'Game Center integration updates',
      'Framework development for new releases'
    ]
  },
  {
    id: 'mchp',
    company: 'Microchip Technologies',
    tag: 'Microchip', // shorter name for the skill tags
    position: 'Test Automation Engineer',
    period: 'January - April 2021',
    logo: '/assets/images/experience-mchp.png',
    description: `My first co-op was from January-April 2021 at Microchip Technologies. I worked as a test automation developer in Python writing automated tests for OTN (Optical Transport Network) processors.

Most of my work was spent using Python to write these automated tests. I also utilized SQL databases to organize and store test logs, and managed Python dependencies for the team's test suite. I worked with Jenkins for continuous integration and learned Groovy scripting to help automate the testing pipeline.`,
    highlights: [
      'Python automated testing for OTN processors',
      'SQL database management for test logs',
      'Python dependency management',
      'Jenkins & Groovy scripting',
      'Test pipeline automation'
    ]
  }
];
