export interface Certificate {
  title: string;
  provider: string;
  link: string;
}

export const FEATURED_CERTIFICATES: ReadonlyArray<Certificate> = [
  {
    title: "AI Foundations Associate",
    provider: "Oracle",
    link: "/certificates/Oracle (AI Foundations Associate).pdf",
  },
  {
    title: "Python",
    provider: "Coursera / University of Michigan",
    link: "/certificates/Python (Coursera).pdf",
  },
  {
    title: "TypeScript",
    provider: "Programming Hub",
    link: "/certificates/Dhruv Krishna Vaid_TypeScript.pdf",
  },
  {
    title: "Fundamentals of Digital Marketing",
    provider: "Google Digital Garage",
    link: "/certificates/Google (Fundamentals of Digital Marketing).pdf",
  },
  {
    title: "Ethical Hacking",
    provider: "Eduonix",
    link: "/certificates/Eduonix (Ethical hacking).pdf",
  },
  {
    title: "Network Security Fundamentals",
    provider: "BitDegree",
    link: "/certificates/Bitdegree (Network Security).pdf",
  },
];

export interface CertificateGroup {
  title: string;
  certificates: ReadonlyArray<Certificate>;
}

export const CERTIFICATE_GROUPS: ReadonlyArray<CertificateGroup> = [
  {
    title: "Security and networking",
    certificates: [
      {
        title: "Ethical Hacking",
        provider: "Eduonix",
        link: "/certificates/Eduonix (Ethical hacking).pdf",
      },
      {
        title: "Ethical Hacking",
        provider: "Programming Hub",
        link: "/certificates/Dhruv Krishna Vaid_Ethical Hacking.pdf",
      },
      {
        title: "Advanced Hacking",
        provider: "Programming Hub",
        link: "/certificates/Dhruv Krishna Vaid_Hacking Advanced.pdf",
      },
      {
        title: "Network Security Fundamentals",
        provider: "BitDegree",
        link: "/certificates/Bitdegree (Network Security).pdf",
      },
    ],
  },
  {
    title: "Web and app development",
    certificates: [
      {
        title: "Bootstrap",
        provider: "BitDegree",
        link: "/certificates/Bitdegree (Bootstrap).pdf",
      },
      {
        title: "HTML5 and CSS3",
        provider: "BitDegree / Stone River",
        link: "/certificates/Bitdegree (HTML5 and CSS3).pdf",
      },
      {
        title: "Responsive Web Design",
        provider: "BitDegree",
        link: "/certificates/Bitdegree (Responsive Web Design).pdf",
      },
      {
        title: "Animations",
        provider: "Grasshopper (Google Area 120)",
        link: "/certificates/Grasshopper (Animations).pdf",
      },
      {
        title: "Animations II",
        provider: "Grasshopper (Google Area 120)",
        link: "/certificates/Grasshopper (Animations II).pdf",
      },
      {
        title: "Intro to Webpages",
        provider: "Grasshopper (Google Area 120)",
        link: "/certificates/Grasshopper (Intro to Webpages).pdf",
      },
      {
        title: "Flutter",
        provider: "Programming Hub",
        link: "/certificates/Dhruv Krishna Vaid_Flutter.pdf",
      },
      {
        title: "PHP",
        provider: "Programming Hub",
        link: "/certificates/Dhruv Krishna Vaid_Php.pdf",
      },
    ],
  },
  {
    title: "Programming languages",
    certificates: [
      {
        title: "Python",
        provider: "Coursera / University of Michigan",
        link: "/certificates/Python (Coursera).pdf",
      },
      {
        title: "JavaScript",
        provider: "BitDegree",
        link: "/certificates/Bitdegree (JavaScript).pdf",
      },
      {
        title: "TypeScript",
        provider: "Programming Hub",
        link: "/certificates/Dhruv Krishna Vaid_TypeScript.pdf",
      },
      {
        title: "Dart",
        provider: "Programming Hub",
        link: "/certificates/Dhruv Krishna Vaid_Dart.pdf",
      },
      {
        title: "C Programming",
        provider: "Programming Hub",
        link: "/certificates/Dhruv Krishna Vaid_C Programming.pdf",
      },
      {
        title: "Coding Fundamentals",
        provider: "Grasshopper (Google Area 120)",
        link: "/certificates/Grasshopper (Coding Fundamentals).pdf",
      },
      {
        title: "Coding Fundamentals II",
        provider: "Grasshopper (Google Area 120)",
        link: "/certificates/Grasshopper (Coding Fundamentals II).pdf",
      },
      {
        title: "Array Methods",
        provider: "Grasshopper (Google Area 120)",
        link: "/certificates/Grasshopper (Array Methods).pdf",
      },
      {
        title: "Intro to Coding",
        provider: "BitDegree",
        link: "/certificates/Bitdegree (Intro to Coding).pdf",
      },
    ],
  },
  {
    title: "Tools, AI and emerging tech",
    certificates: [
      {
        title: "AI Foundations Associate",
        provider: "Oracle",
        link: "/certificates/Oracle (AI Foundations Associate).pdf",
      },
      {
        title: "Git",
        provider: "Programming Hub",
        link: "/certificates/Dhruv Krishna Vaid_Git.pdf",
      },
      {
        title: "Introduction to Blockchain",
        provider: "BitDegree",
        link: "/certificates/Bitdegree (Blockchain).pdf",
      },
      {
        title: "Automation",
        provider: "Grasshopper (Google Area 120)",
        link: "/certificates/Grasshopper (Automation).pdf",
      },
      {
        title: "Using a Code Editor",
        provider: "Grasshopper (Google Area 120)",
        link: "/certificates/Grasshopper (Using a Code Editor).pdf",
      },
    ],
  },
  {
    title: "Digital strategy and professional skills",
    certificates: [
      {
        title: "Fundamentals of Digital Marketing",
        provider: "Google Digital Garage",
        link: "/certificates/Google (Fundamentals of Digital Marketing).pdf",
      },
      {
        title: "Career Edge",
        provider: "TCS iON",
        link: "/certificates/TCS iON (Career Edge).pdf",
      },
      {
        title: "Intro to Interviewing",
        provider: "Grasshopper (Google Area 120)",
        link: "/certificates/Grasshopper (Intro to Interviewing).pdf",
      },
    ],
  },
];
