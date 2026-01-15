const aboutTabs = document.querySelectorAll(".tab");
const aboutContent = document.querySelectorAll(".tab-content");
document.addEventListener
("DOMContentLoaded", () => {
    if(aboutTabs) {
        aboutTabs[0].click();
    }
});

aboutTabs.forEach((tab) =>{
    tab.addEventListener("click",(e) =>
    {
        e.preventDefault();

        aboutTabs.forEach((a) => {
            a.classList.remove("active");
        });
        tab.classList.add("active");

        aboutContent.forEach((c) => {
            c.classList.remove("active");
        });

          const activeTab = tab.dataset.section;

        document.getElementById(activeTab).classList.add("active");


        if(activeTab === "education") {
            const education = document.querySelector(".education-list");
            education.classList.add("active");
            const educationList = [{
                id: 1,
                Date:"2020 - 2024",
                Degree: "Bachelor of Technology in Computer Science and Engineering",
                Institution: "Bhai Gurdas Institute of Engineering and Technology, Sangrur(Punjab)",
                Details: "Relevant Coursework: Data Structures, Algorithms, Database Management Systems, Web Development, Software Engineering."
            },
             {
                id: 2,
                Date:"2018 - 2020",
                Degree: "Higher Secondary Education",
                Institution: "Govt. Sr. Sec. School(PCM-Science), Kuddi Kalan(Barnala)",
                Details: "+12 with Science Stream, focusing on Physics, Chemistry, Mathematics, and Computer Science."
             }, {
                id: 3,
                Date:"2017 - 2018",
                Degree: "Secondary Education",
                Institution: "LBR Sarvhitkari School, Handiaya(Barnala)",
                Details:"10th Grade with a strong foundation in core subjects including Mathematics, Science, Social Studies, and English."
             }];

             const educationContent = educationList.map((ele)=> {
                return`
                <div class="education-box"key=${ele.id}>
                            <h4>${ele.Date}</h4>
                            <h3>${ele.Degree}</h3>
                            <div class="institution-name">
                                <span></span>
                                <p>${ele.Institution}</p>
                            </div>
                            <p>${ele?.Details}</p>
                            </div>
                `;
             })
             .join("");

             if(education) {
                education.innerHTML = educationContent;

             }
        }
         else if(activeTab === "skills") {
            const skills = document.querySelector(".skills-list");
          
            const skillsList = [{
                id:1,
                name: "HTML - HyperText Markup Language",
                icon: "assets/skills/html.png"
            },
                {
                  id:2,
                  name: "CSS - Cascading Style Sheets",
                  icon: "assets/skills/css.png"
                },
                {
                    id:3,
                    name: "JavaScript",
                    icon: "assets/skills/js.png"
                },
                {
                    id:4,
                    name: "SQL - Structured Query Language",
                    icon: "assets/skills/mongodb.png"
                },
                {
                    id:5,
                    name: "Python",
                    icon: "assets/skills/python.jpg"
                },
                {
                    id:6,
                    name: "PowerBI",
                    icon: "assets/skills/powerbi.png"
                },
                {
                    id:7,
                    name: "Git - Version Control System",
                    icon: "assets/skills/github.png"
                },
                {
                    id:8,
                    name: "Bootstrap - CSS Framework",
                    icon: "assets/skills/bootstrap.png"
                } ];

           const SkillContent = skillsList.map((ele) =>{
            return`
             <div class="skill-box" key = ${ele?.id}>
                            <img src = ${ele?.icon} 
                             alt = ${ele?.name}
                              title = ${ele?.name}
                              loading ="lazy" />
                        </div>
                        `;
           })
              .join("");

              if(skills) {
                skills.innerHTML = SkillContent;
        }  
    }
    else if(activeTab === "about-me") {
        const myInfo = document.querySelector(".my-info");

        const infoList = [{
            id:1,
            key: "Name : ",
            value: "Akash Sharma",
        },
        {
            id:2,
            key: " Country : ",
            value: " India",
        },
        {
              id:3,
            key: " Address : ",
            value: "Handiaya, Barnala(Punjab)",
        } ];

    const infoContent = infoList.map((ele)=>{
        return`
        <div class="info-box" key = ${ele?.id}>
        <span> ${ele?.key} </span>
        <span> ${ele?.value} </span>
        </div>
        `;
    })
    .join(""); 

    if(myInfo){
        myInfo.innerHTML = infoContent;
    }
    }
    });
});