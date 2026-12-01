// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "Publications",
          description: "Research publications on conditional gradient methods, convex optimization, machine learning, and scientific computing.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-book",
          title: "Book",
          description: "A SIAM monograph on Frank-Wolfe algorithms for constrained optimization, machine learning, and large-scale data science.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/book/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "Curriculum vitae of Alejandro Carderera, Staff Applied Researcher at GitHub.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "news-paper-locally-accelerated-conditional-gradients-accepted-at-aistats-2020",
          title: 'Paper “Locally Accelerated Conditional Gradients” accepted at AISTATS 2020.',
          description: "",
          section: "News",},{id: "news-paper-parameter-free-locally-accelerated-conditional-gradients-accepted-at-icml-2021",
          title: 'Paper “Parameter-Free Locally Accelerated Conditional Gradients” accepted at ICML 2021.',
          description: "",
          section: "News",},{id: "news-paper-simple-steps-are-all-you-need-frank-wolfe-and-generalized-self-concordant-functions-accepted-at-neurips-2021",
          title: 'Paper “Simple Steps are all you Need: Frank-Wolfe and Generalized Self-Concordant Functions” accepted...',
          description: "",
          section: "News",},{id: "news-completed-my-ph-d-in-machine-learning-at-georgia-institute-of-technology-advised-by-prof-sebastian-pokutta",
          title: 'Completed my Ph.D. in Machine Learning at Georgia Institute of Technology, advised by...',
          description: "",
          section: "News",},{id: "news-joined-quantfury-as-a-quantitative-researcher-working-on-ml-for-algorithmic-trading",
          title: 'Joined Quantfury as a Quantitative Researcher, working on ML for algorithmic trading.',
          description: "",
          section: "News",},{id: "news-joined-github-as-a-senior-applied-researcher-working-on-copilot",
          title: 'Joined GitHub as a Senior Applied Researcher, working on Copilot.',
          description: "",
          section: "News",},{id: "news-book-conditional-gradient-methods-from-core-principles-to-ai-applications-published-by-siam-also-available-on-arxiv",
          title: 'Book “Conditional Gradient Methods: From Core Principles to AI Applications” published by SIAM....',
          description: "",
          section: "News",},{id: "news-promoted-to-staff-applied-researcher-at-github-copilot",
          title: 'Promoted to Staff Applied Researcher at GitHub Copilot.',
          description: "",
          section: "News",},{id: "news-helped-launch-reviewbench-an-open-benchmark-for-ai-code-review-agents-read-the-launch-post",
          title: 'Helped launch ReviewBench, an open benchmark for AI code review agents. Read the...',
          description: "",
          section: "News",},{id: "news-spoke-at-github-universe-2026-with-cooper-nederhood-on-how-github-taught-copilot-to-remember-and-when-to-forget-we-discussed-how-coding-agents-can-learn-across-tasks-and-why-retaining-more-context-can-sometimes-hurt-performance-view-slides",
          title: 'Spoke at GitHub Universe 2026 with Cooper Nederhood on “How GitHub taught Copilot...',
          description: "",
          section: "News",},{id: "news-timothée-defoin-and-i-wrote-a-post-for-the-github-blog-more-agents-fewer-blind-spots-inside-github-copilot-code-review-our-team-designed-a-code-review-system-that-combines-agents-running-models-from-different-families-at-the-same-cost-per-pull-request-it-can-catch-more-bugs-than-a-single-agent-using-a-stronger-model",
          title: 'Timothée Defoin and I wrote a post for the GitHub Blog: More agents,...',
          description: "",
          section: "News",},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%61%6C%65%6A%61%6E%64%72%6F.%63%61%72%64%65%72%65%72%61@%67%6D%61%69%6C.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/alejandro-carderera", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/alejandrocarderera", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=HvCPD1IAAAAJ", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
