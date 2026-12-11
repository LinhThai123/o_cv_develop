import type { SiteContent } from "./types";

const education = [
  {
    period: "10/2019 – 06/2024",
    school: "Hanoi Open University",
    detail: "Information technology",
  },
];

export const content: SiteContent = {
  pitch:
    "Backend developer. I build APIs, databases, and the integrations a business system needs when the data gets large.",
  cv: {
    general: {
      role: "general",
      headline: "Backend Developer",
      location: "Hoang Mai, Hanoi",
      fit: "A fit for backend work, Java Spring Boot, business systems, and large data sets.",
      intro: [
        "I build backend systems that can grow: database design, performance, and application security.",
        "The aim is Senior Backend Developer within three years, then Solution Architect.",
      ],
      education,
      stats: [
        { value: "10,000+", label: "questions in the Trang Nguyen STEM bank" },
        { value: "< 200 ms", label: "average API response on the VietinBank collateral system" },
        { value: "8", label: "collateral modules delivered on schedule" },
        { value: "13", label: "people on the STEM project" },
      ],
      jobs: [
        {
          period: "10/2024 – 08/2025",
          org: "Trang Nguyen STEM",
          title: "Backend Developer",
          summary:
            "A STEM education system: curriculum, question bank, realtime online exams, and automatic grading. Team of 13.",
          points: [
            "Built APIs for the curriculum framework, exam periods, practice periods, sittings, and candidate results.",
            "Graded automatically on a multi-dimensional score matrix, with protection around the score.",
            "Computed rank and classification, then generated certificates.",
            "Added Redis caching and query indexes. A middleware reads the language from the request header.",
            "Microservices and domain-driven design. Spring Security with OAuth 2.0 and JWT.",
            "PostgreSQL, MongoDB, Flyway, Redis, and Kafka. REST APIs.",
            "More than 10,000 questions, classified by difficulty, topic, and subject. Realtime exams for thousands of students. Weekly and monthly learning reports.",
          ],
        },
        {
          period: "10/2024 – 08/2025",
          org: "VietinBank — collateral system",
          title: "Backend Developer",
          summary:
            "Collateral management and trading: an admin CMS, a customer site, multi-level approval, and Core Banking. Team of 7.",
          points: [
            "Modules for factories, accounts at other credit institutions, VietinBank accounts, guarantees, goods and precious metals, valuable papers, and debt-sale notices.",
            "REST APIs for each asset type, with validation and error handling.",
            "Approval from the officer to the department head, then the unit head, with status tracking.",
            "Bulk-created assets from Excel, with an error reported per row.",
            "Designed the PostgreSQL schema and tuned queries and indexes for large data.",
            "Connected Core Banking for asset data, DCRM for loan data, and the email server.",
            "Bid records: search, filter, notes, and export. Permissions follow role and unit.",
            "Eight modules delivered on schedule. Average API response under 200 ms. Supported digitizing debt handling.",
            "Domain-driven design, Spring Boot, Spring Data JPA, Spring Security, Flyway, and Redis.",
          ],
        },
        {
          period: "10/2024 – 08/2025",
          org: "Vietnam Defence Expo 2024",
          title: "Backend Developer",
          summary:
            "A site for content and visitor registration at the international defence exhibition. CMS plus a public site. Team of 6.",
          points: [
            "Visitor registration with the fields the business required.",
            "Managed and printed visitor badges with a QR code. Managed VIP guests and booth registration.",
            "Synchronized data with Viettel over a REST API.",
            "Scheduled jobs for data sync and email, running around the clock.",
            "Admin and visitor flows covered. Responsive layout. More than one language.",
            ".NET Framework, ASP.NET Web Forms, SharePoint 2013/2016, MS SQL, SharePoint lists, MailKit, and HttpClient.",
          ],
        },
      ],
      projects: [
        {
          name: "Trang Nguyen STEM",
          summary: "A 10,000+ question bank, realtime exams, and matrix grading.",
          tags: ["Spring Boot", "PostgreSQL", "Redis"],
          status: "10/2024 – 08/2025",
          kind: "project",
          slug: "trang-nguyen-stem",
        },
        {
          name: "VietinBank collateral",
          summary: "Eight collateral modules, multi-level approval, APIs under 200 ms.",
          tags: ["Spring Boot", "PostgreSQL"],
          status: "10/2024 – 08/2025",
          kind: "project",
          slug: "qlts-vietinbank",
        },
        {
          name: "Defence Expo 2024",
          summary: "Visitor registration, QR badges, and a Viettel data sync.",
          tags: [".NET", "SharePoint", "MS SQL"],
          status: "10/2024 – 08/2025",
          kind: "project",
          slug: "defence-expo-2024",
        },
      ],
      skills: [
        { title: "Languages", items: ["Java", "JavaScript", "TypeScript", "C#"] },
        {
          title: "Frameworks",
          items: [
            "Spring Boot",
            "Hibernate",
            "Spring Security",
            "NestJS",
            ".NET Core",
            "Next.js",
            "Angular",
            "Vue.js",
          ],
        },
        {
          title: "Interface",
          items: ["HTML", "CSS", "Tailwind CSS", "Bootstrap"],
        },
        {
          title: "Data",
          items: ["PostgreSQL", "MySQL", "MS SQL", "Oracle", "MongoDB", "Redis"],
        },
        {
          title: "Architecture",
          items: ["Microservices", "REST", "Event-driven", "Clean Architecture", "Domain-Driven Design"],
        },
        {
          title: "Tools",
          items: ["Git", "GitLab", "GitHub", "Jira", "Trello"],
        },
      ],
      languages: [{ name: "Vietnamese", detail: "native" }],
    },
    integration: {
      role: "integration",
      headline: "Backend Developer — systems integration",
      location: "Hoang Mai, Hanoi",
      fit: "A fit for bank-system connections, partner APIs, data sync, and mail.",
      intro: [
        "The work I kept on these projects is the point where one system has to talk to another: Core Banking, loan files, a partner gateway, and a mail server.",
        "APIs validate input, errors come back clearly, and a background job does the sync so it does not depend on someone clicking.",
      ],
      education,
      stats: [
        { value: "3", label: "outside systems connected: Core Banking, DCRM, Viettel" },
        { value: "24/7", label: "data sync and mail on Defence Expo" },
        { value: "< 200 ms", label: "average API response on the collateral system" },
        { value: "QR", label: "visitor badges printed from a registration" },
      ],
      jobs: [
        {
          period: "10/2024 – 08/2025",
          org: "VietinBank — collateral system",
          title: "Backend Developer",
          summary: "Multi-level approval and the gateways that read asset and loan data.",
          points: [
            "Connected Core Banking for asset data, DCRM for loan data, and the email server.",
            "Approval runs officer → department head → unit head, with status tracking.",
            "Bulk asset import from Excel, with validation and a per-row error report.",
            "Permissions by role and unit. Customer bids can be searched, filtered, noted, and exported.",
          ],
        },
        {
          period: "10/2024 – 08/2025",
          org: "Vietnam Defence Expo 2024",
          title: "Backend Developer",
          summary: "Visitor registration, QR badges, and the Viettel sync. Team of 6.",
          points: [
            "Visitor registration with the fields the business required. VIP records and booth registration.",
            "Printed visitor badges with a QR code.",
            "Synchronized data with Viettel over REST.",
            "Scheduled jobs for sync and email, running 24/7.",
          ],
        },
        {
          period: "10/2024 – 08/2025",
          org: "Trang Nguyen STEM",
          title: "Backend Developer",
          summary: "Realtime exams, grading, and reports for thousands of students.",
          points: [
            "Redis cache and indexes so question-bank queries hold up under load.",
            "Middleware that picks the language from the request header.",
            "Matrix grading with protection around the score.",
          ],
        },
      ],
      projects: [
        {
          name: "VietinBank collateral",
          summary: "Core Banking, DCRM, the email server, and three-level approval.",
          tags: ["Spring Boot", "PostgreSQL", "Redis"],
          status: "10/2024 – 08/2025",
          kind: "project",
          slug: "qlts-vietinbank",
        },
        {
          name: "Defence Expo 2024",
          summary: "REST to Viettel, plus sync and mail jobs.",
          tags: [".NET", "SharePoint"],
          status: "10/2024 – 08/2025",
          kind: "project",
          slug: "defence-expo-2024",
        },
        {
          name: "Trang Nguyen STEM",
          summary: "Cache, language detection, and matrix grading.",
          tags: ["Redis", "Kafka"],
          status: "10/2024 – 08/2025",
          kind: "project",
          slug: "trang-nguyen-stem",
        },
      ],
      skills: [
        {
          title: "Integration",
          items: ["REST API", "HttpClient", "Scheduled jobs", "MailKit", "OAuth 2.0 / JWT"],
        },
        {
          title: ".NET",
          items: [".NET Framework", "ASP.NET Web Forms", "SharePoint 2013/2016", "MS SQL"],
        },
        {
          title: "Java",
          items: ["Spring Boot", "Spring Security", "Spring Data JPA", "Flyway"],
        },
        {
          title: "Exchange",
          items: ["PostgreSQL", "Redis", "Excel import", "Kafka"],
        },
      ],
      languages: [{ name: "Vietnamese", detail: "native" }],
    },
  },
  projects: [
    {
      slug: "trang-nguyen-stem",
      title: "Trang Nguyen STEM",
      summary:
        "A STEM education system: curriculum, question bank, realtime online exams, grading, and competency reports.",
      status: "10/2024 – 08/2025",
      tags: ["Java", "Spring Boot", "PostgreSQL", "MongoDB", "Redis", "Kafka"],
      body: [
        "I was a backend developer on a team of 13. The system manages the curriculum, a bank of more than 10,000 questions, realtime online exams, automatic grading on a multi-dimensional matrix, student competency, and reports. It supports multiple languages and math formulas.",
        "My part: APIs for the curriculum, exam periods, practice periods, sittings, and results. Matrix grading with score protection. Rank, classification, and generated certificates. Redis cache, query indexes, and a middleware that reads the language from the request header.",
        "The record I keep: questions classified by difficulty, topic, and subject. Automatic grading handled realtime sittings for thousands of students. Learning reports by week and by month.",
        "Microservices and domain-driven design. Spring Security with OAuth 2.0 and JWT. PostgreSQL, MongoDB, Flyway. Kafka for messaging.",
      ],
    },
    {
      slug: "qlts-vietinbank",
      title: "VietinBank collateral system",
      summary:
        "Collateral management and trading for VietinBank, with an admin CMS and a customer website.",
      status: "10/2024 – 08/2025",
      tags: ["Spring Boot", "PostgreSQL", "Redis", "Flyway"],
      body: [
        "I was a backend developer on a team of 7. The system covers many asset types, multi-level approval, and a Core Banking connection.",
        "Modules I built: factories, accounts at other credit institutions, VietinBank accounts, guarantees, goods and precious metals, valuable papers, and debt-sale notices. Each has a REST API for create, read, update, and delete, with validation and error handling.",
        "Approval runs from the officer to the department head, then the unit head. Assets can be created in bulk from Excel. The PostgreSQL schema was designed and indexed for large data.",
        "Core Banking supplies asset data, DCRM supplies loan data, and the email server sends mail. Bids can be searched, filtered, noted, and exported. Permissions follow role and unit.",
        "Eight modules finished on schedule. Average API response stayed under 200 ms on large data. The system supports VietinBank's debt-digitization process.",
      ],
    },
    {
      slug: "defence-expo-2024",
      title: "Vietnam Defence Expo 2024",
      summary:
        "A website for content and visitor registration at Vietnam's 2024 international defence exhibition.",
      status: "10/2024 – 08/2025",
      tags: [".NET", "SharePoint", "MS SQL"],
      body: [
        "I was a backend developer on a team of 6. The system has an admin CMS and a site for visitors.",
        "I built visitor registration, badge management and printing with a QR code, VIP records, and booth registration.",
        "Data syncs with Viettel over a REST API. Scheduled jobs handle sync and email.",
        "Admin and visitor flows covered the agreed business rules. QR badges print. The interface is responsive. Sync and mail run 24/7. The site is multilingual.",
        "Stack: .NET Framework, ASP.NET Web Forms, SharePoint 2013/2016, MS SQL, SharePoint lists and document libraries, MailKit, Newtonsoft.Json, HttpClient.",
      ],
    },
  ],
  products: [
    {
      slug: "trang-nguyen-stem",
      title: "Trang Nguyen STEM",
      summary: "Online exams, a question bank, and competency reports for a STEM program.",
      status: "Delivered",
      tags: ["Microservices", "Kafka", "Redis"],
      body: [
        "One system for a school program: curriculum, papers, sittings, and results on the same set of APIs.",
        "Questions are split by subject, topic, and difficulty. A sitting runs in realtime. The score comes from a multi-dimensional matrix.",
        "Reports are weekly and monthly. The request language is read from a header.",
      ],
    },
    {
      slug: "qlts-vietinbank",
      title: "VietinBank collateral",
      summary: "A collateral book, an approval flow, and a site where customers follow a transaction.",
      status: "Delivered",
      tags: ["DDD", "PostgreSQL", "Redis"],
      body: [
        "A CMS for bank officers and a website for customers. Each asset type is a module. They share one approval flow.",
        "Status moves through three levels. An Excel file is the way to add many assets at once.",
        "Asset and loan figures come from the bank systems that already hold them.",
      ],
    },
    {
      slug: "defence-expo-2024",
      title: "Defence Expo 2024",
      summary: "Visitor registration, QR badges, and booths for a defence exhibition.",
      status: "Delivered",
      tags: ["SharePoint", "QR", "Multilingual"],
      body: [
        "Visitors register on the web. Organizers manage the file, print a badge, and track VIP guests in the CMS.",
        "The QR code on a badge points at the registration. Booths have their own registration flow.",
        "Exhibition data syncs with Viettel on a job, not on a manual click each time something changes.",
      ],
    },
  ],
  posts: [],
  services: [
    {
      title: "Backend APIs",
      summary: "REST APIs for create, read, update, and delete, with validation and a clear error for each case.",
      points: [
        "Spring Boot or .NET, depending on the system already running.",
        "Permissions by role, and by unit when the business needs it.",
        "OAuth 2.0 and JWT when sign-in has to be centralized.",
      ],
    },
    {
      title: "Data and performance",
      summary: "Schema, migrations, indexes, and cache for queries on large data.",
      points: ["PostgreSQL, MS SQL, or MongoDB, depending on the problem.", "Flyway for schema changes.", "Redis for repeated reads."],
    },
    {
      title: "Outside systems",
      summary: "Read data from a system that already exists, and move repeated work onto a job.",
      points: ["REST to a partner, with error handling.", "Excel import for bulk entry.", "Scheduled jobs for sync and mail."],
    },
  ],
  reviews: [],
  legal: {
    privacy: {
      title: "Privacy",
      paragraphs: [
        "This site presents the professional record of Nguyen Van Linh. The contact form sends the name, email, and message you type.",
        "A message is forwarded only after outgoing mail is configured. The site does not create a customer account.",
        "A NEXT_LOCALE cookie stores the choice of Vietnamese or English.",
        "To ask about a message you sent, write to Linhthai130100@gmail.com.",
      ],
    },
    terms: {
      title: "Terms",
      paragraphs: [
        "The project pages describe work Nguyen Van Linh did on Trang Nguyen STEM, the VietinBank collateral system, and Vietnam Defence Expo 2024.",
        "System and client names appear because they are part of that project record. Confidential detail of each system is not published here.",
        "You may read the public pages. Reusing the project descriptions verbatim in another profile needs the consent of the person named.",
      ],
    },
    refund: {
      title: "Refunds",
      paragraphs: [
        "This website is a professional record. Nothing is for sale on it.",
        "Refund terms for a piece of work belong in that work's quote, not on this page.",
      ],
    },
    seller: {
      title: "Contact details",
      paragraphs: [
        "Nguyen Van Linh. Backend developer.",
        "Email: Linhthai130100@gmail.com. Phone: 0966 351 634.",
        "Address on the CV: 87B Alley 337, Dinh Cong ward, Hoang Mai, Hanoi.",
        "Facebook: https://www.facebook.com/linhnv.130100/",
      ],
    },
  },
};
