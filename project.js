const projectList = [
    {
        id: 1,
        number: "01",
        title: "FullStack Thread",
        description: "Info",
        taskStack: ["MongoDB","Express","React","node.js"],
        image:"assets/projects/project1.webp",
        liveLink: "#",
        githubLink: "#",
    },
    {
            id: 2,
        number: "02",
        title: "FullStack Website",
        description: "Info",
        taskStack: ["MongoDB","Express","React","node.js"],
        image:"assets/projects/project2.webp",
        liveLink: "#",
        githubLink: "#",
    }
]

const project = document.querySelector(".project");
let currentIndex = 0;
const renderProject = (index) => {
   const projectContent = projectList[index];

   const previousDisabled = currentIndex === 0;

   const nextDisabled = currentIndex === projectList.length - 1;

   project.innerHTML = `<div class="project-info">
     <h3>${projectContent?.number}</h3>
    <h4>${projectContent?.title}</h4>
      <p>${projectContent?.description}</p> 
       <div class="text-stack">
       ${projectContent?.taskStack?.map((tech , i)=>{
            return`
            <span key=${i}>${tech}</span>
            `;
         }).join(",")
        }
     </div>
      <hr/>
        <div class="links">
         <a href=${projectContent?.liveLink}> <i class='bx  bx-arrow-in-up-right-square'></i>  </a> 
         <a href=${projectContent?.githubLink}> <i class="fa-brands fa-github"></i>  </a>
          </div>
          </div>
           <div class="carousel">
                <img src=${projectContent?.image} alt=${projectContent?.title} />
                <div class="arrows">
                    <a href="#" id="previous"  class=${previousDisabled?"disabled-btn": ""}>
                    <i class='bx  bx-arrow-to-left'></i> </a>
                    <a href="#"  id="next"  class=${nextDisabled?"disabled-btn": ""}>
                    <i class='bx  bx-arrow-to-right'></i> </a>
                </div>
            </div>
   `;

   document.getElementById('previous').addEventListener("click",(e)=>{
    e.preventDefault();
      if (currentIndex > 0){
        currentIndex --;
        renderProject(currentIndex);
      }
   });

     document.getElementById('next').addEventListener("click",(e)=>{
    e.preventDefault();
      if(currentIndex < projectList.length -1){
        currentIndex ++;
        renderProject(currentIndex);
      }
   });
};

renderProject(currentIndex);






