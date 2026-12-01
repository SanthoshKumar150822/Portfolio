import React, { Component } from 'react';
import ReactGA from 'react-ga4';

export class AboutSanthosh extends Component {

    constructor() {
        super();
        this.screens = {};
        this.state = {
            screen: () => { },
            active_screen: "about", // by default 'about' screen is active
            navbar: false,
        }
    }

    componentDidMount() {
        this.screens = {
            "about": <About />,
            "education": <Education />,
            "skills": <Skills />,
            "projects": <Projects />,
            "achievements": <Achievements />,
            "research": <Research />,
            "resume": <Resume />,
        }

        let lastVisitedScreen = localStorage.getItem("about-section");
        if (lastVisitedScreen === null || lastVisitedScreen === undefined || !(lastVisitedScreen in this.screens)) {
            lastVisitedScreen = "about";
        }

        // focus last visited screen
        this.changeScreen(document.getElementById(lastVisitedScreen));
    }

    changeScreen = (e) => {
        const screen = e.id || e.target.id;

        // store this state
        localStorage.setItem("about-section", screen);

        // google analytics
        ReactGA.send({ hitType: "pageview", page: `/${screen}`, title: "Custom Title" });


        this.setState({
            screen: this.screens[screen],
            active_screen: screen
        });
    }

    showNavBar = () => {
        this.setState({ navbar: !this.state.navbar });
    }

    renderNavLinks = () => {
        return (
            <>
                <div id="about" tabIndex="0" onFocus={this.changeScreen} className={(this.state.active_screen === "about" ? " bg-ub-orange bg-opacity-100 hover:bg-opacity-95" : " hover:bg-gray-50 hover:bg-opacity-5 ") + " w-28 md:w-full md:rounded-none rounded-sm cursor-default outline-none py-1.5 focus:outline-none duration-100 my-0.5 flex justify-start items-center pl-2 md:pl-2.5"}>
                    <img className=" w-3 md:w-4" alt="about santhosh" src="./themes/Yaru/status/about.svg" />
                    <span className=" ml-1 md:ml-2 text-gray-50 ">About Me</span>
                </div>
                <div id="education" tabIndex="0" onFocus={this.changeScreen} className={(this.state.active_screen === "education" ? " bg-ub-orange bg-opacity-100 hover:bg-opacity-95" : " hover:bg-gray-50 hover:bg-opacity-5 ") + " w-28 md:w-full md:rounded-none rounded-sm cursor-default outline-none py-1.5 focus:outline-none duration-100 my-0.5 flex justify-start items-center pl-2 md:pl-2.5"}>
                    <img className=" w-3 md:w-4" alt="santhosh's education" src="./themes/Yaru/status/education.svg" />
                    <span className=" ml-1 md:ml-2 text-gray-50 ">Education</span>
                </div>
                <div id="skills" tabIndex="0" onFocus={this.changeScreen} className={(this.state.active_screen === "skills" ? " bg-ub-orange bg-opacity-100 hover:bg-opacity-95" : " hover:bg-gray-50 hover:bg-opacity-5 ") + " w-28 md:w-full md:rounded-none rounded-sm cursor-default outline-none py-1.5 focus:outline-none duration-100 my-0.5 flex justify-start items-center pl-2 md:pl-2.5"}>
                    <img className=" w-3 md:w-4" alt="santhosh's skills" src="./themes/Yaru/status/skills.svg" />
                    <span className=" ml-1 md:ml-2 text-gray-50 ">Skills</span>
                </div>
                <div id="projects" tabIndex="0" onFocus={this.changeScreen} className={(this.state.active_screen === "projects" ? " bg-ub-orange bg-opacity-100 hover:bg-opacity-95" : " hover:bg-gray-50 hover:bg-opacity-5 ") + " w-28 md:w-full md:rounded-none rounded-sm cursor-default outline-none py-1.5 focus:outline-none duration-100 my-0.5 flex justify-start items-center pl-2 md:pl-2.5"}>
                    <img className=" w-3 md:w-4" alt="santhosh's projects" src="./themes/Yaru/status/projects.svg" />
                    <span className=" ml-1 md:ml-2 text-gray-50 ">Projects</span>
                </div>
                <div id="achievements" tabIndex="0" onFocus={this.changeScreen} className={(this.state.active_screen === "achievements" ? " bg-ub-orange bg-opacity-100 hover:bg-opacity-95" : " hover:bg-gray-50 hover:bg-opacity-5 ") + " w-28 md:w-full md:rounded-none rounded-sm cursor-default outline-none py-1.5 focus:outline-none duration-100 my-0.5 flex justify-start items-center pl-2 md:pl-2.5"}>
                    <img className=" w-3 md:w-4" alt="santhosh's achievements" src="./themes/Yaru/status/experience.svg" />
                    <span className=" ml-1 md:ml-2 text-gray-50 ">Achievements</span>
                </div>
                <div id="research" tabIndex="0" onFocus={this.changeScreen} className={(this.state.active_screen === "research" ? " bg-ub-orange bg-opacity-100 hover:bg-opacity-95" : " hover:bg-gray-50 hover:bg-opacity-5 ") + " w-28 md:w-full md:rounded-none rounded-sm cursor-default outline-none py-1.5 focus:outline-none duration-100 my-0.5 flex justify-start items-center pl-2 md:pl-2.5"}>
                    <img className=" w-3 md:w-4" alt="santhosh's research" src="./themes/Yaru/status/external-link.svg" />
                    <span className=" ml-1 md:ml-2 text-gray-50 ">Research</span>
                </div>
                <div id="resume" tabIndex="0" onFocus={this.changeScreen} className={(this.state.active_screen === "resume" ? " bg-ub-orange bg-opacity-100 hover:bg-opacity-95" : " hover:bg-gray-50 hover:bg-opacity-5 ") + " w-28 md:w-full md:rounded-none rounded-sm cursor-default outline-none py-1.5 focus:outline-none duration-100 my-0.5 flex justify-start items-center pl-2 md:pl-2.5"}>
                    <img className=" w-3 md:w-4" alt="santhosh's resume" src="./themes/Yaru/status/download.svg" />
                    <span className=" ml-1 md:ml-2 text-gray-50 ">Resume</span>
                </div>
            </>
        );
    }

    render() {
        return (
            <div className="w-full h-full flex bg-ub-cool-grey text-white select-none relative">
                <div className="md:flex hidden flex-col w-1/4 md:w-1/5 text-sm overflow-y-auto windowMainScreen border-r border-black">
                    {this.renderNavLinks()}
                </div>
                <div onClick={this.showNavBar} className="md:hidden flex flex-col items-center justify-center absolute bg-ub-cool-grey rounded w-6 h-6 top-1 left-1">
                    <div className=" w-3.5 border-t border-white"></div>
                    <div className=" w-3.5 border-t border-white" style={{ marginTop: "2pt", marginBottom: "2pt" }}></div>
                    <div className=" w-3.5 border-t border-white"></div>
                    <div className={(this.state.navbar ? " visible animateShow z-30 " : " invisible ") + " md:hidden text-xs absolute bg-ub-cool-grey py-0.5 px-1 rounded-sm top-full mt-1 left-0 shadow border-black border border-opacity-20"}>
                        {this.renderNavLinks()}
                    </div>
                </div>
                <div className="flex flex-col w-3/4 md:w-4/5 justify-start items-center flex-grow bg-ub-grey overflow-y-auto windowMainScreen">
                    {this.state.screen}
                </div>
            </div>
        );
    }
}

export default AboutSanthosh;

export const displayAboutSanthosh = () => {
    // Shows the standalone glassmorphism portfolio (public/portfolio) inside the window.
    return <iframe src="./portfolio/index.html" frameBorder="0" title="About Santhosh" className="h-full w-full bg-ub-cool-grey"></iframe>;
}

function SectionHeading({ children }) {
    return (
        <div className=" font-medium relative text-2xl mt-2 md:mt-4 mb-4">
            {children}
            <div className="absolute pt-px bg-white mt-px top-full w-full">
                <div className="bg-white absolute rounded-full p-0.5 md:p-1 top-0 transform -translate-y-1/2 left-full"></div>
                <div className="bg-white absolute rounded-full p-0.5 md:p-1 top-0 transform -translate-y-1/2 right-full"></div>
            </div>
        </div>
    );
}

function About() {
    return (
        <>
            <div className="w-20 md:w-28 my-4 bg-white rounded-full overflow-hidden">
                <img className="w-full" src="./images/santhosh/profile.jpg" alt="Santhosh Kumar" />
            </div>
            <div className=" mt-4 md:mt-8 text-lg md:text-2xl text-center px-1">
                <div>my name is <span className="font-bold">Santhosh Kumar</span> ,</div>
                <div className="font-normal ml-1">I'm an <span className="text-pink-600 font-bold">AWS DevOps &amp; Cloud Engineer!</span></div>
            </div>
            <div className=" mt-4 relative md:my-8 pt-px bg-white w-32 md:w-48">
                <div className="bg-white absolute rounded-full p-0.5 md:p-1 top-0 transform -translate-y-1/2 left-0"></div>
                <div className="bg-white absolute rounded-full p-0.5 md:p-1 top-0 transform -translate-y-1/2 right-0"></div>
            </div>
            <ul className=" mt-4 leading-tight tracking-tight text-sm md:text-base w-5/6 md:w-3/4 emoji-list">
                <li className=" list-pc">I hold a <span className=" font-medium">Master's degree in Computer Applications</span> from CHRIST (Deemed to be University), Bangalore, and I currently work as an <span className="font-medium">AWS Cloud Engineer</span>, designing and hardening cloud infrastructure day to day. ( Reach me at <a className='text-underline' href='mailto:santhoshkumar150822@gmail.com'><u>santhoshkumar150822@gmail.com</u></a> :) )</li>
                <li className=" mt-3 list-building">Alongside cloud work, I build IoT & embedded systems that solve real, practical problems — from smart shoes to automated level crossings.</li>
                <li className=" mt-3 list-time">I lead by example, take responsibility from the front, and believe learning never stops — I'm always exploring new technologies and sharing what I learn.</li>
                <li className=" mt-3 list-star">I'm a lifelong fan of Dr APJ Abdul Kalam and Lt. Col. MS Dhoni — two people whose discipline and leadership continue to inspire how I work.</li>
            </ul>
        </>
    )
}

function Education() {
    return (
        <>
            <SectionHeading>Education</SectionHeading>
            <ul className=" w-10/12  mt-4 ml-4 px-0 md:px-1">
                <li className="list-disc">
                    <div className=" text-lg md:text-xl text-left font-bold leading-tight">
                        CHRIST (Deemed to be University), Bangalore
                    </div>
                    <div className=" text-sm text-gray-400 mt-0.5">Master's Degree</div>
                    <div className=" text-sm md:text-base">Computer Applications (MCA)</div>
                </li>
            </ul>
            <ul className=" tracking-tight text-sm md:text-base w-10/12 emoji-list mt-6">
                <li className=" list-arrow text-sm md:text-base leading-tight tracking-tight">
                    Focused on IoT, Mobile Application Development, Software Development & Web Development during my studies.
                </li>
            </ul>
        </>
    )
}

function Skills() {
    const cloudSkills = [
        "Amazon EC2", "AWS Lambda", "Amazon S3", "Amazon VPC", "AWS IAM & Identity Center",
        "Amazon Cognito", "AWS KMS", "AWS GuardDuty", "AWS Security Hub", "AWS Organizations",
        "AWS CloudFormation", "AWS Systems Manager", "Amazon CloudWatch & CloudTrail",
        "Amazon DynamoDB", "AWS Step Functions", "Amazon EventBridge",
    ];
    const iotSkills = [
        "AWS IoT Core", "AWS IoT Greengrass", "Amazon Kinesis", "Arduino / Embedded C",
        "RFID Systems", "Sensor Networks", "Machine Learning for Predictive Health", "Python",
    ];
    const activities = [
        "AWS Administration", "AWS Security Implementation", "AWS Resource Tagging",
        "Cloud Migration", "Cost Estimation & Optimization", "AWS Architecture Design", "AWS Audit",
    ];

    return (
        <>
            <SectionHeading>Technical Skills</SectionHeading>
            <ul className=" tracking-tight text-sm md:text-base w-10/12 emoji-list">
                <li className=" list-arrow text-sm md:text-base mt-4 leading-tight tracking-tight">
                    <div>My core expertise is <strong className="text-ubt-gedit-orange">AWS cloud infrastructure & DevOps</strong>, backed by hands-on IoT & embedded systems experience.</div>
                </li>
            </ul>
            <div className="w-full md:w-10/12 flex flex-wrap mt-4">
                <div className="px-2 w-full md:w-1/2">
                    <div className=" text-sm text-center md:text-base font-bold mb-2">Cloud & AWS</div>
                    <div className="flex flex-wrap justify-center items-start w-full">
                        {cloudSkills.map((s, i) => (
                            <span key={i} className="px-2 py-1 m-1 text-xs md:text-sm border border-yellow-500 text-yellow-400 rounded-full">{s}</span>
                        ))}
                    </div>
                </div>
                <div className="px-2 w-full md:w-1/2 mt-4 md:mt-0">
                    <div className=" text-sm text-center md:text-base font-bold mb-2">IoT & Embedded</div>
                    <div className="flex flex-wrap justify-center items-start w-full">
                        {iotSkills.map((s, i) => (
                            <span key={i} className="px-2 py-1 m-1 text-xs md:text-sm border border-blue-400 text-blue-300 rounded-full">{s}</span>
                        ))}
                    </div>
                </div>
            </div>
            <div className="w-full md:w-10/12 mt-6">
                <div className=" text-sm text-center md:text-base font-bold mb-2">Activities</div>
                <div className="flex flex-wrap justify-center items-start w-full">
                    {activities.map((s, i) => (
                        <span key={i} className="px-2 py-1 m-1 text-xs md:text-sm border border-green-400 text-green-300 rounded-full">{s}</span>
                    ))}
                </div>
            </div>
        </>
    )
}

function Projects() {
    const project_list = [
        {
            name: "smart shoe in health care",
            image: "./images/santhosh/projects/smart-shoe-prototype.jpg",
            description: [
                "Predicts walking pattern, fall detection, skeletal disorders, knee injury & foot ulcers using a force resistive sensor, accelerometer & gyroscope.",
                "ML model turns sensor readings into predictions & treatment suggestions; medical report with charts & graphs is emailed to the user.",
            ],
            domains: ["iot", "ml", "healthcare"]
        },
        {
            name: "smart water tank governance system",
            image: "./images/santhosh/projects/water-tank-1.jpg",
            description: [
                "Automates the motor ON/OFF based on water level, plus voice, mobile & web control.",
                "Monitors turbidity, salinity & temperature; sends status & predictions to the user via SMS. Saves water & waiting time, and helps senior citizens & disabled persons.",
            ],
            domains: ["iot", "automation"]
        },
        {
            name: "smart level crossing system",
            image: "./images/santhosh/projects/level-crossing-1.jpg",
            description: [
                "Gates close automatically when a train is detected; if an object is stuck between the gates, the locomotive pilot, station master, recovery team, fire services, police & hospital are alerted instantly.",
                "Also stops any approaching train on the same or opposite track. Built to prevent level-crossing accidents and reduce manual effort & error.",
            ],
            domains: ["iot", "safety"]
        },
        {
            name: "smart attendance system using rfid",
            image: "./images/santhosh/projects/security-rfid-1.jpg",
            description: [
                "Maintains entry/exit records for schools, colleges & industries.",
                "RFID reader captures the tag's UID with date & time and uploads it to the cloud — Roll Number for students, Employee ID for staff.",
            ],
            domains: ["iot", "rfid"]
        },
        {
            name: "smart security system using rfid",
            image: "./images/santhosh/projects/security-rfid-2.jpg",
            description: [
                "Restricts access to sensitive areas in malls, banks, museums, government offices, industries, universities, research centers & labs.",
                "Only UIDs on the authorized list unlock access when tapped at the reader.",
            ],
            domains: ["iot", "rfid", "security"]
        },
    ];

    const tag_colors = {
        "iot": "blue-400",
        "ml": "yellow-600",
        "healthcare": "pink-400",
        "automation": "green-500",
        "safety": "red-500",
        "rfid": "purple-500",
        "security": "gray-300",
    }

    return (
        <>
            <SectionHeading>Projects</SectionHeading>
            {
                project_list.map((project, index) => {
                    return (
                        <div key={index} className="flex w-full flex-col px-4">
                            <div className="w-full py-2 px-2 my-2 border border-gray-50 border-opacity-10 rounded flex flex-col md:flex-row items-start gap-3">
                                <img src={project.image} alt={project.name} className="w-full md:w-40 h-28 object-cover rounded flex-shrink-0" />
                                <div className="flex-1">
                                    <div className=" text-base md:text-lg mb-1">{project.name}</div>
                                    <ul className=" tracking-normal leading-tight text-sm font-light ml-4">
                                        {
                                            project.description.map((desc, i) => (
                                                <li key={i} className="list-disc mt-1 text-gray-100">{desc}</li>
                                            ))
                                        }
                                    </ul>
                                    <div className="flex flex-wrap items-start justify-start text-xs py-2">
                                        {
                                            project.domains.map((domain, i) => (
                                                <span key={i} className={`px-1.5 py-0.5 w-max border border-${tag_colors[domain]} text-${tag_colors[domain]} m-1 rounded-full`}>{domain}</span>
                                            ))
                                        }
                                    </div>
                                </div>
                            </div>
                        </div>
                    )
                })
            }
        </>
    )
}

function Achievements() {
    const certificates = [
        { img: "best-paper-award.jpg", title: "Best Paper Award", venue: "NIT Trichy" },
        { img: "degree-in-a-day.jpg", title: "Degree in a Day", venue: "NIT Pondicherry" },
        { img: "clueminati.jpg", title: "Clueminati", venue: "Jamal Mohamed College, Trichy" },
        { img: "hackathon-srm.jpg", title: "Hackathon", venue: "SRM University, Chennai" },
        { img: "game-dev-yadava.jpg", title: "Game Development", venue: "Yadava College, Madurai" },
        { img: "debugging-gandhigram.jpg", title: "Debugging", venue: "Gandhigram University, Dindugul" },
        { img: "debugging-saraswathi.jpg", title: "Debugging", venue: "Saraswathi Narayanan College, Madurai" },
        { img: "best-salesman.jpg", title: "Best Salesman", venue: "National Engineering College, Kovilpatti" },
        { img: "web-designing.jpg", title: "Web Designing", venue: "Saraswathi Narayanan College, Madurai" },
        { img: "best-poster.jpg", title: "Best Poster", venue: "CAPS, CHRIST University Bangalore" },
        { img: "best-poster-presentation.jpg", title: "Best Poster Presentation", venue: "CAPS, CHRIST University Bangalore" },
        { img: "poster-overall.jpg", title: "Overall Poster Presentation", venue: "CAPS, CHRIST University Bangalore" },
        { img: "hackathon-nitpy.jpg", title: "Hackathon", venue: "NIT Pondicherry" },
    ];

    return (
        <>
            <SectionHeading>Achievements</SectionHeading>
            <div className="w-10/12 flex flex-wrap justify-center gap-4 mb-6">
                {
                    certificates.map((c, i) => (
                        <a key={i} href={`./images/santhosh/certificates/${c.img}`} target="_blank" rel="noreferrer" className="w-32 flex flex-col items-center border border-gray-50 border-opacity-10 rounded p-2 hover:bg-gray-50 hover:bg-opacity-5">
                            <img src={`./images/santhosh/certificates/${c.img}`} alt={c.title} className="w-full h-20 object-cover rounded mb-1" />
                            <div className="text-xs text-center leading-tight">{c.title}</div>
                            <div className="text-xs text-gray-400 text-center leading-tight">{c.venue}</div>
                        </a>
                    ))
                }
            </div>
            <div className=" font-medium text-lg mb-2 w-10/12 text-center">Snaps</div>
            <div className="w-10/12 flex flex-wrap justify-center gap-2 mb-8">
                {
                    Array.from({ length: 25 }, (_, i) => `snap-${String(i + 1).padStart(2, "0")}.jpg`).map((img, i) => (
                        <a key={i} href={`./images/santhosh/snaps/${img}`} target="_blank" rel="noreferrer">
                            <img src={`./images/santhosh/snaps/${img}`} alt={`snap ${i + 1}`} className="w-16 h-16 object-cover rounded hover:opacity-80" />
                        </a>
                    ))
                }
            </div>
        </>
    )
}

function Research() {
    return (
        <>
            <SectionHeading>Research Works</SectionHeading>
            <p className=" w-10/12 text-sm md:text-base leading-relaxed text-center">
                Research articles are currently under review in reputed journals and will be published soon. To protect intellectual property, the articles are temporarily unavailable to showcase here.
            </p>
        </>
    )
}

function Resume() {
    return (
        <iframe className="h-full w-full" src="https://drive.google.com/file/d/1DABwAuN0BQi0tIXoINojuk15arOox_Qk/preview" title="santhosh kumar resume" frameBorder="0"></iframe>
    )
}
