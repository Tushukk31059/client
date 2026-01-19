import React, { useState, useEffect, useRef } from "react";
import "./css/Homepage.css";
import { FaMoon, FaSun } from "react-icons/fa";
import virtual from "./images/virtual.png"
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import heartImg from "./images/download.svg"
import demo1 from "./images/demo1.jpg"
import demo2 from "./images/demo2.jpg"
import demo3 from "./images/demo3.jpg"
import demo4 from "./images/demo4.jpg"
import demo5 from "./images/demo5.jpg"
import demo6 from "./images/demo6.jpg"

const Homepage = () => {
  // _________________gallery part_________________
  const DATA = {
  seminar: [
heartImg,
    demo2,
    demo3,
    demo4,
    demo5,
    heartImg,
    demo2,
    demo3,
    demo4,
    demo5
    
  ],
  campus: [
 demo1,
    demo2,
    demo3,
    demo4,
    demo5
  ],
  staff: [
   demo1,
    demo2,
    demo3,
    demo4,
    demo5
  ],
  celebrations: [
   demo1,
    demo2,
    demo3,
    demo4,
    demo5
  ]
};
 const [activeTab, setActiveTab] = useState("seminar");
  const [activeIndex, setActiveIndex] = useState(0);
// _____________________________________
  const [darkMode, setDarkMode] = useState(false);
  const logosTop = [
    "Google",
    "NTT Data",
    "Reliance",
    "Akamai",
    "PayPal",
    "Nykaa",
    "Vimeo",
    "Ajio",
    "Workspan"
  ];

  const logosBottom = [
    "Fyers",
    "Porter",
    "Apna",
    "Sigmoid",
    "Inference",
    "ABM",
    "Monotype",
    "Interra",
    "Lummo"
  ];
// ____________mentor videos________________
 const videos = [
  { id: 1, title: "Video 1", youtubeId: "dQw4w9WgXcQ" },
  { id: 2, title: "Video 2", youtubeId: "Ke90Tje7VS0" },
  { id: 3, title: "Video 3", youtubeId: "TlB_eWDSMt4" },
  { id: 4, title: "Video 4", youtubeId: "9bZkp7q19f0" },
  { id: 5, title: "Video 5", youtubeId: "3tmd-ClpJxA" },
];

// _______________
  useEffect(() => {
    document.body.className = darkMode ? "dark" : "";
  }, [darkMode]);
const courses = [
  { title: "React Mastery", instructor: "John", rating: 4.8, reviews: 1200, price: "₹999", image: demo1 },
  { title: "Node.js Bootcamp", instructor: "Sarah", rating: 4.7, reviews: 980, price: "₹899", image: demo2},
  { title: "MERN Stack", instructor: "Alex", rating: 4.9, reviews: 2100, price: "₹1299", image: demo3},

  /* 🔥 NEXT 6 CARDS */
  { title: "Python AI", instructor: "Emma", rating: 4.8, reviews: 1400, price: "₹1099", image: demo4},
  { title: "Data Science", instructor: "Mark", rating: 4.6, reviews: 870, price: "₹1199", image: demo5 },
  { title: "UI/UX Design", instructor: "Lisa", rating: 4.7, reviews: 760, price: "₹799", image: demo6},
  { title: "AWS Cloud", instructor: "David", rating: 4.9, reviews: 1900, price: "₹1499", image: demo4 },
  { title: "DevOps", instructor: "Chris", rating: 4.8, reviews: 1100, price: "₹1399", image: demo3 },
  { title: "Cyber Security", instructor: "Sophia", rating: 4.7, reviews: 650, price: "₹999", image:demo6 },
];
// _________________heart shape data____________________
const steps = [
  {
    title: "Info Session",
    desc:
      "A 30-minute online session where you're walked through everything about the Mesa program."
  },
  {
    title: "Take the Mesa Admissions Test (MAT)",
    desc:
      "The MAT goes beyond standard tests with video & written sections and on-the-spot prompts."
  },
  {
    title: "Submit Your Application Form",
    desc:
      "Tell us about your journey, leadership roles, and projects you’ve worked on."
  },
  {
    title: "Group Discussion & Interview",
    desc:
      "Shortlisted candidates move through group discussion and final interviews."
  },
  {
    title: "Receive the Verdict",
    desc:
      "Results are shared within 10 working days after the final interview."
  }
];
 const sectionRef = useRef(null);
const [activeStep, setActiveStep] = useState(-1);
const [started, setStarted] = useState(false);

 useEffect(() => {
  let observer;

  // Delay observer until after first render
  const timer = setTimeout(() => {
    observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
        }
      },
      {
        root: null,
        rootMargin: "0px 0px -150px 0px", // start only when user scrolls DOWN
        threshold: 0
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
  }, 300); // <-- critical delay

  return () => {
    clearTimeout(timer);
    if (observer) observer.disconnect();
  };
}, [started]);

useEffect(() => {
  if (!started) return;

  let i = 0;
  const interval = setInterval(() => {
    setActiveStep(i);
    i++;
    if (i === steps.length) clearInterval(interval);
  }, 800);

  return () => clearInterval(interval);
}, [started]);




  // __________________slider_____________________
  // ===== FIX FOR SLIDER =====
const sliderRef = useRef(null);
const [lastVisibleIndex, setLastVisibleIndex] = useState(2);

const updateVisibleCards = () => {
  const slider = sliderRef.current;
  if (!slider) return;

  const cards = slider.querySelectorAll(".card-hover-wrapper");
  const sliderRect = slider.getBoundingClientRect();
  let visible = [];

  cards.forEach((card, index) => {
    const rect = card.getBoundingClientRect();
    if (rect.left >= sliderRect.left && rect.right <= sliderRect.right) {
      visible.push(index);
    }
  });

  if (visible.length) {
    setLastVisibleIndex(visible[visible.length - 1]);
  }
};

useEffect(() => {
  updateVisibleCards();
  const slider = sliderRef.current;
  slider.addEventListener("scroll", updateVisibleCards);
  window.addEventListener("resize", updateVisibleCards);

  return () => {
    slider.removeEventListener("scroll", updateVisibleCards);
    window.removeEventListener("resize", updateVisibleCards);
  };
}, []);

const scrollRight = () => {
  const slider = sliderRef.current;
  const card = slider.querySelector(".card-hover-wrapper");
  const gap = 20;
  slider.scrollBy({
    left: (card.offsetWidth + gap) * 3,
    behavior: "smooth",
  });
};

const scrollLeft = () => {
  const slider = sliderRef.current;
  const card = slider.querySelector(".card-hover-wrapper");
  const gap = 20;
  slider.scrollBy({
    left: -(card.offsetWidth + gap) * 3,
    behavior: "smooth",
  });
};
const items = [
  { title: "Artificial Intelligence", img: demo1 },
  { title: "Generative AI", img: demo2},
  { title: "AR/VR", img: demo3 },
  { title: "Blockchain", img: demo4},
  { title: "Metaverse", img: demo5},
  { title: "Data Analytics", img: demo6},
];
// ____mentor____
  const [active, setActive] = useState(2); // middle index

  const prev = () => {
    setActive((prev) => (prev === 0 ? items.length - 1 : prev - 1));
  };

  const next = () => {
    setActive((prev) => (prev === items.length - 1 ? 0 : prev + 1));
  };

  const getClass = (index) => {
    if (index === active) return "center";
    if (index === (active - 1 + items.length) % items.length) return "left";
    if (index === (active + 1) % items.length) return "right";
    return "hidden";
  }
  return (
    <>
      <nav className="navbar">
        {/* Logo */}
        <div className="logo">
          <img src={virtual} alt="Logo" className="logo-img" />

        </div>
        


        {/* Menu */}
        <ul className="menu">
          <li>Home</li>
          <li>About</li>
          <li>
            Courses
          </li>
          <li>Contact</li>
        </ul>

        {/* Right Actions */}
        <div className="actions">
          <button
            className="theme-btn"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? <FaSun /> : <FaMoon />}
          </button>

          <button className="login-btn">Login</button>
          <button className="call-btn">Request A Call</button>
        </div>
      </nav>
      {/* ________________________________hero section________________________________ */}
      <div className="hero">
        <h1 className="hero-title">Become the Top 1% in Tech</h1>

        <div className="hero-wrapper">
          {/* LEFT */}
          <div className="hero-left">
            <div className="video-card">
              <div className="video-wrapper">
                <iframe width="560" height="315" src="https://www.youtube.com/embed/nLIC8S0bkbM?si=KYg55MIP8HDdeK8B" 
                title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
              </div>
              <span className="name-tag">Anshuman Singh</span>
            </div>

            <div className="stats">
              <div className="stat">
                <h2>1200+</h2>
                <p>Placement Partners</p>
              </div>
              <div className="stat">
                <h2>15K+</h2>
                <p>Careers Transformed</p>
              </div>
              <div className="stat">
                <h2>100+</h2>
                <p>Capstone Projects</p>
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div className="glow-card">
          <div className="hero-right">
            <h3>Book a Live Class, For Free!</h3>

            <form>
              <label>Your Topic of Interest*</label>
              <select>
                <option>Select Program</option>
                <option>Full Stack</option>
                <option>Backend</option>
                <option>Data Science</option>
              </select>

              <input type="text" placeholder="Enter Name" />
              <input type="email" placeholder="Enter Email" />

              <div className="phone-box">
                <select>
                  <option>+91</option>
                  <option>+1</option>
                </select>
                <input type="text" placeholder="Enter Phone" style={{width:"350px"}}/>
              </div>

              <button type="submit">BOOK FREE LIVE CLASS</button>

              <p className="limited">👥 Limited Seats Left</p>
              <p className="login">
                Already have an account? <span>Click here</span>
              </p>
            </form>
          </div>
          </div>
        </div>
      </div>
      {/* ______________________________almuni section_________________________ */}
      <div className="alumni">
        <h2>Our Alumni Work At</h2>

        {/* TOP ROW (RIGHT) */}
        <div className="marquee">
          <div className="marquee-track marquee-right">
            {[...logosTop, ...logosTop].map((logo, index) => (
              <div className="logo" key={index}>
                {logo}
              </div>
            ))}
          </div>
        </div>

        {/* BOTTOM ROW (LEFT) */}
        <div className="marquee">
          <div className="marquee-track marquee-left">
            {[...logosBottom, ...logosBottom].map((logo, index) => (
              <div className="logo" key={index}>
                {logo}
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* __________________________bottom info bar_____________________ */}
      <div className="bottom-bar">
        <div className="bottom-left">
          <span>🏅 Certification</span>
          <span>📞 +91-98881-22442</span>
          <span>✉️ info.techcadd@gmail.com</span>
        </div>

        <div className="bottom-right">
          <a href="#" className="social facebook">
            <FaFacebookF />
          </a>

          <a href="3" className="social instagram">
            <FaInstagram />
          </a>

          <a href="#" className="social linkedin">
            <FaLinkedinIn />
          </a>

          <a href="#" className="social whatsapp">
            <FaWhatsapp />
          </a>
        </div>
      </div>
      {/* _______________________________slider____________________ */}
  <div className="slider-wrapper">
      <button className="arrow left" onClick={scrollLeft}>❮</button>

      <div className="slider" ref={sliderRef}>
        {courses.map((course, index) => (
          <div
            className={`card-hover-wrapper ${
              index === lastVisibleIndex ? "open-left" : ""
            }`}
            key={index}
          >
            {/* MAIN CARD */}
            <div className="course-card">
              <div className="image-wrapper">
                <img src={course.image} alt={course.title} />
              </div>

              <div className="card-content">
                <h3>{course.title}</h3>
                <p className="instructor">{course.instructor}</p>
                <div className="rating">⭐ {course.rating}</div>
                <p className="price">{course.price}</p>
              </div>
            </div>

            {/* HOVER PREVIEW */}
            <div className="hover-preview">
              <h3>{course.title}</h3>
              <span className="badge">Bestseller</span>
              <p className="updated">Updated Dec 2025</p>

              <ul>
                <li>✔ Hands-on projects</li>
                <li>✔ Industry ready</li>
                <li>✔ Lifetime access</li>
              </ul>

              <button className="preview-btn">View Course</button>
            </div>
          </div>
        ))}
      </div>

      <button className="arrow right" onClick={scrollRight}>❯</button>
    </div>

{/* ___________________heart filling module_________________________ */}
  <section ref={sectionRef} className="stepper-wrapper">
        <h2 className="heading">A step-by-step guide</h2>

        <div className="stepper">
          <div
            className="progress-line"
            style={{
              width:
                activeStep >= 0
                  ? `${(activeStep / (steps.length - 1)) * 100}%`
                  : "0%"
            }}
          />

          {steps.map((step, index) => (
            <div className="step" key={index}>
              {/* IMAGE + NUMBER */}
              <div className={`heart-wrapper ${index <= activeStep ? "filled" : ""}`}>
                <img src={heartImg} alt="step" className="heart-img" />
                <span className="heart-number">{index + 1}</span>
              </div>

              {index <= activeStep && (
                <div className="content">
                  <h4>{step.title}</h4>
                  <p>{step.desc}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
{/* 
      <div style={{ height: "500px" }} /> */}
{/* _____________________________mentor section_____________________________ */}
  <section className="tech-section">
      <button className="arrow left-arrow" onClick={prev}>
        &#10094;
      </button>

      <div className="tech-container">
     <div className="image-row carousel-mode">
  {items.map((item, index) => (
    <div
      key={index}
      className={`image-card ${
        index === active ? "center" : "side"
      }`}
    >
      <img src={item.img} alt={item.title} />
      <span className="card-title">{item.title}</span>
    </div>
  ))}
</div>

      </div>

      <button className="arrow right-arrow" onClick={next}>
        &#10095;
      </button>
    </section>
{/* ________________________________gallery_________________________________ */}
 <section className="stack-section">
  <h2>Technologies That Power Next-Gen Experiences</h2>

  <div className="stack-layout">
    {/* LEFT SIDEBAR */}
    <div className="stack-menu">
      {Object.keys(DATA).map((key) => (
        <button
          key={key}
          className={activeTab === key ? "active" : ""}
          onClick={() => {
            setActiveTab(key);
            setActiveIndex(0);
          }}
        >
          {key.toUpperCase()}
        </button>
      ))}
    </div>

    {/* RIGHT IMAGES */}
    <div className="stack-gallery">
      {DATA[activeTab].map((img, index) => (
        <div
          key={index}
          className={`stack-item ${
            activeIndex === index ? "active" : ""
          }`}
          onMouseEnter={() => setActiveIndex(index)}
        >
          <img src={img} alt="" />
        </div>
      ))}
    </div>
  </div>
</section>
    </>
  );
}
export default Homepage
