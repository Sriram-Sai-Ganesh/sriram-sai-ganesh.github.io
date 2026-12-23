// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-selected-projects",
          title: "selected projects",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-selected-presentations",
          title: "selected presentations",
          description: "Slides are my own; references point to papers by their original authors.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/slides/";
          },
        },{id: "nav-cv",
          title: "cv",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-cpc-osu-is-headed-to-the-icpc-north-american-championship-see-y-all-in-orlando",
          title: 'CPC@OSU is headed to the ICPC North American Championship. See y’all in Orlando!...',
          description: "",
          section: "News",},{id: "news-awarded-the-urs-scholarship-for-my-honors-thesis",
          title: 'Awarded the URS scholarship for my honors thesis.',
          description: "",
          section: "News",},{id: "news-defended-my-undergrad-thesis",
          title: 'Defended my undergrad thesis.',
          description: "",
          section: "News",},{id: "news-graduated-with-a-b-s-in-c-s-e-from-the-ohio-state-university-go-bucks-chestnut",
          title: 'Graduated with a B.S. in C.S.E. from The Ohio State University. Go Bucks!...',
          description: "",
          section: "News",},{id: "news-starting-my-mse-in-human-language-technologies-at-johns-hopkins",
          title: 'Starting my MSE in Human Language Technologies at Johns Hopkins 🐦',
          description: "",
          section: "News",},{id: "news-crisis-observatory-has-been-accepted-at-icdm-25",
          title: 'Crisis Observatory has been accepted at ICDM ‘25.',
          description: "",
          section: "News",},{id: "news-great-to-be-attending-tpc-26",
          title: 'Great to be attending TPC ‘26!',
          description: "",
          section: "News",},{id: "news-tinykgi-has-been-accepted-to-frontiers-in-cs",
          title: 'TinyKGI has been accepted to Frontiers in CS.',
          description: "",
          section: "News",},{id: "news-i-received-a-5-000-thinking-machines-research-grant-to-study-on-policy-distillation",
          title: 'I received a $5,000 Thinking Machines research grant to study on-policy distillation.',
          description: "",
          section: "News",},{id: "news-i-will-be-a-course-assistant-for-cs-465-665-nlp-this-fall",
          title: 'I will be a course assistant for CS 465/665 NLP this fall!',
          description: "",
          section: "News",},{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=NHUfWucAAAAJ", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/sriram-sai-ganesh", "_blank");
        },
      },{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%73%73%61%69%67%61%6E%31@%6A%68.%65%64%75", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/sriramsaiganesh", "_blank");
        },
      },{
        id: 'social-dblp',
        title: 'DBLP',
        section: 'Socials',
        handler: () => {
          window.open("https://dblp.org/pid/430/2239.html", "_blank");
        },
      },{
        id: 'social-researchgate',
        title: 'ResearchGate',
        section: 'Socials',
        handler: () => {
          window.open("https://www.researchgate.net/profile/Sriram-Sai-Ganesh/", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/0009-0009-1979-9290", "_blank");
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
