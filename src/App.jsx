import React from "react";
import Card from "./components/Card";

const App = () => {
  const jobOpenings = [
    {
      brandLogo:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPcRbaJvhBgd0YgBp_8nLiSylsEjA-79JncguHiPaRBw&s",
      companyName: "Google",
      datePosted: "5 days ago",
      post: "Frontend Developer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$45/hr",
      location: "Karachi, Pakistan",
    },
    {
      brandLogo:
        "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg",
      companyName: "Apple",
      datePosted: "2 weeks ago",
      post: "iOS Developer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$70/hr",
      location: "Lahore, Pakistan",
    },
    {
      brandLogo:
        "https://www.freeiconspng.com/thumbs/amazon-icon/amazon-icon-6.png",
      companyName: "Amazon",
      datePosted: "3 days ago",
      post: "Backend Engineer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$55/hr",
      location: "Islamabad, Pakistan",
    },
    {
      brandLogo:
        "https://cdn.pixabay.com/photo/2021/12/14/22/29/meta-6871457_1280.png",
      companyName: "Meta",
      datePosted: "1 week ago",
      post: "React Developer",
      tag1: "Part Time",
      tag2: "Junior Level",
      pay: "$40/hr",
      location: "Lahore, Pakistan",
    },
    {
      brandLogo:
        "https://images.seeklogo.com/logo-png/25/1/netflix-logo-png_seeklogo-256429.png",
      companyName: "Netflix",
      datePosted: "8 weeks ago",
      post: "UI Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$80/hr",
      location: "Karachi, Pakistan",
    },
    {
      brandLogo: "https://pngimg.com/uploads/microsoft/microsoft_PNG6.png",
      companyName: "Microsoft",
      datePosted: "4 days ago",
      post: "Cloud Engineer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$60/hr",
      location: "Lahore, Pakistan",
    },
    {
      brandLogo:
        "https://upload.wikimedia.org/wikipedia/commons/e/e8/Tesla_logo.png",
      companyName: "Tesla",
      datePosted: "6 days ago",
      post: "Software Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$75/hr",
      location: "Karachi, Pakistan",
    },
    {
      brandLogo:
        "https://www.theriver.asia/wp-content/uploads/2020/01/pngkey.com-airbnb-logo-png-605967.png",
      companyName: "Airbnb",
      datePosted: "10 days ago",
      post: "Full Stack Developer",
      tag1: "Remote",
      tag2: "Mid Level",
      pay: "$65/hr",
      location: "Remote (Pakistan)",
    },
    {
      brandLogo:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3r5Pp8196JW12Uxw4kiUZbcUEFFmoaJgQgNesHKkUCmbF9BlWturF2c0&s=10",
      companyName: "Uber",
      datePosted: "2 days ago",
      post: "Data Engineer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$50/hr",
      location: "Karachi, Pakistan",
    },
    {
      brandLogo:
        "https://iprsoftwaremedia.com/219/files/202512/692f56983d6332f89cbbc58b_nvidia-logo-horiz-wht-16x9/nvidia-logo-horiz-wht-16x9_thmb.png",
      companyName: "NVIDIA",
      datePosted: "3 weeks ago",
      post: "AI Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$85/hr",
      location: "Islamabad, Pakistan",
    },
  ];
  return (
    <div className="parent">
      {jobOpenings.map(function (elem, idx) {
        return <div key={idx}>
          <Card
          company={elem.companyName}
          post={elem.post}
          datePosted={elem.datePosted}
          location={elem.location}
          brandLogo={elem.brandLogo}
          pay={elem.pay}
          tag1={elem.tag1}
          tag2={elem.tag2}
        />
        </div>
        
      })}
    </div>
  );
};

export default App;
