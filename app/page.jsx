"use client";
import Link from "next/link";
import TeamCard from "./components/TeamCard";
import DataSwiper from "./components/DataSwiper";
import BgButton from "./components/BgButton";
import FaqSection from "./components/FaqSection";
import TextInput from "./components/TextInput";
import { useState } from "react";
import { useEffect, useRef } from "react";
import { motion } from "motion/react";
const page = () => {
  const sections = [
    {
      left: "01",
      right: "Connect",
      description: (
        <>
          Our <strong>Modelling AI</strong> agent automatically proposes and
          validates with you on your key business context before finalizing
          them. Our multi-agent technology retains context memory, allowing ekai
          to perform better than stateless AI models. At the same time, our
          platform builds and updates documentation for physical, logical, and
          semantic data. Agentic data systems are worthless without enterprise
          business context—Ekai builds that context for you.
        </>
      ),
    },
    {
      left: "02",
      right: "Model",
      description: (
        <>
          Our <strong>Modelling AI</strong> agent automatically proposes and
          validates with you on your key business context before finalizing
          them. Our multi-agent technology retains context memory, allowing ekai
          to perform better than stateless AI models. At the same time, our
          platform builds and updates documentation for physical, logical, and
          semantic data. Agentic data systems are worthless without enterprise
          business context—Ekai builds that context for you.
        </>
      ),
    },
    {
      left: "03",
      right: "Discover",
      description: (
        <>
          Our <strong>Modelling AI</strong> agent automatically proposes and
          validates with you on your key business context before finalizing
          them. Our multi-agent technology retains context memory, allowing ekai
          to perform better than stateless AI models. At the same time, our
          platform builds and updates documentation for physical, logical, and
          semantic data. Agentic data systems are worthless without enterprise
          business context—Ekai builds that context for you.
        </>
      ),
    },
    {
      left: "04",
      right: "Contextualize",
      description: (
        <>
          Our <strong>Modelling AI</strong> agent automatically proposes and
          validates with you on your key business context before finalizing
          them. Our multi-agent technology retains context memory, allowing ekai
          to perform better than stateless AI models. At the same time, our
          platform builds and updates documentation for physical, logical, and
          semantic data. Agentic data systems are worthless without enterprise
          business context—Ekai builds that context for you.
        </>
      ),
    },
    {
      left: "05",
      right: "Generate",
      description: (
        <>
          Our <strong>Modelling AI</strong> agent automatically proposes and
          validates with you on your key business context before finalizing
          them. Our multi-agent technology retains context memory, allowing ekai
          to perform better than stateless AI models. At the same time, our
          platform builds and updates documentation for physical, logical, and
          semantic data. Agentic data systems are worthless without enterprise
          business context—Ekai builds that context for you.
        </>
      ),
    },
    {
      left: "06",
      right: "Publish",
      description: (
        <>
          Our <strong>Modelling AI</strong> agent automatically proposes and
          validates with you on your key business context before finalizing
          them. Our multi-agent technology retains context memory, allowing ekai
          to perform better than stateless AI models. At the same time, our
          platform builds and updates documentation for physical, logical, and
          semantic data. Agentic data systems are worthless without enterprise
          business context—Ekai builds that context for you.
        </>
      ),
    },
    {
      left: "07",
      right: "Insights",
      description: (
        <>
          Our <strong>Modelling AI</strong> agent automatically proposes and
          validates with you on your key business context before finalizing
          them. Our multi-agent technology retains context memory, allowing ekai
          to perform better than stateless AI models. At the same time, our
          platform builds and updates documentation for physical, logical, and
          semantic data. Agentic data systems are worthless without enterprise
          business context—Ekai builds that context for you.
        </>
      ),
    },
  ];

  const [activeIndex, setActiveIndex] = useState(null);
  const generalFaqs = [
    {
      question: "What does Ekai do?",
      answer:
        "Ekai is an AI-assisted analytics workspace that automates data modeling and documentation while keeping business context in mind.",
    },
    {
      question: "Who is Ekai for?",
      answer:
        "We like to say “Ekai is for everyone!” and we mean it. Ekai empowers everyone who has a passion for data, with or without IT skills. Ekai enables any business function to skip waiting on data teams and get straight to prepped data they need, speeding up time-to-value. Businesses can rapidly innovate in their own data domains. IT meanwhile, gets full documentation for easy governance.",
    },
    {
      question: "How can Ekai help me or my team?",
      answer:
        "Lorem ipsum, dolor sit amet consectetur adipisicing elit. At, minus? Ut quidem repudiandae quae assumenda molestias tempore neque eius corporis cupiditate nulla, sapiente porro saepe laboriosam eos consequuntur. Iure, non.",
    },
    {
      question: "Will my enterprise data remain safe with Ekai?",
      answer:
        "Lorem ipsum, dolor sit amet consectetur adipisicing elit. At, minus? Ut quidem repudiandae quae assumenda molestias tempore neque eius corporis cupiditate nulla, sapiente porro saepe laboriosam eos consequuntur. Iure, non.",
    },
    {
      question: "What data sources does Ekai support?",
      answer:
        "Lorem ipsum, dolor sit amet consectetur adipisicing elit. At, minus? Ut quidem repudiandae quae assumenda molestias tempore neque eius corporis cupiditate nulla, sapiente porro saepe laboriosam eos consequuntur. Iure, non.",
    },
    {
      question: "How long does it take to implement Ekai?",
      answer:
        "Lorem ipsum, dolor sit amet consectetur adipisicing elit. At, minus? Ut quidem repudiandae quae assumenda molestias tempore neque eius corporis cupiditate nulla, sapiente porro saepe laboriosam eos consequuntur. Iure, non.",
    },
  ];
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    role: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };
  const videoRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!videoRef.current) return;

      const rect = videoRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // Scroll progress (0 to 1) based on how much video is in view
      const progress = Math.min(Math.max(0, 1 - rect.top / windowHeight), 1);

      // Scale from 1 → 1.2 (20% zoom)
      const scale = 1 + progress * 0.2;

      videoRef.current.style.transform = `scale(${scale})`;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
  };
  return (
    <>
      <div className="sm:px-7 overflow-hidden">
        <div className="bg-white bg-[url(/images/main-bg.png)] bg-no-repeat bg-cover bg-center">
          <section className="sm:pt-[145px] pt-[100px] lg:pb-[170px] pb-[100px] xl:pb-[349px]">
            <motion.div
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
            >
              <div className="max-w-[1342px] px-5 mx-auto w-full">
                <div className="text-center">
                  <motion.h1
                    className="2xl:text-[92.844px] sm:text-5xl text-4xl md:text-6xl lg:text-7xl pb-7 text-black-1200 font-medium 2xl:leading-[94%]"
                    variants={fadeInUp}
                  >
                    Free
                    <span className="italic font-roboto-serif font-normal">
                      {" "}
                      your data. <br />
                    </span>
                    Empower everyone.
                  </motion.h1>
                  <div className="max-w-[913px] w-full mx-auto">
                    <motion.p
                      className="text-lg text-black-1100 font-normal leading-[25px] pb-8"
                      variants={fadeInUp}
                    >
                      Ekai is an agentic AI platform making your organization’s
                      data work easier for everyone—with value delivered faster.
                    </motion.p>
                    <motion.p
                      className="text-lg text-black-1100 font-normal leading-[25px] pb-[34px]"
                      variants={fadeInUp}
                    >
                      Through our self-service platform, any business function
                      can access and explore existing company analytical data
                      independently. Your data is finally understandable,
                      accessible, and actionable across your entire
                      organization.
                    </motion.p>
                  </div>
                  <motion.div className="pb-[82px]" variants={fadeInUp}>
                    <Link
                      href="#"
                      className="bg-white hover:bg-yellow-1200  rounded px-[27px] border-[0.63px] h-8 inline-flex items-center justify-center border-solid border-white-1100 text-[15px] font-normal text-black-1100"
                    >
                      Contact us
                    </Link>
                  </motion.div>
                </div>
                <div className="md:flex grid grid-cols-2 items-center gap-5 xl:gap-10 2xl:gap-[70px]">
                  <motion.div
                    className="bg-white-1100 border-solid border-yellow-1100 border-3 rounded-[20px] p-5 sm:p-4 lg:p-5 xl:p-[30px] after:content-[''] after:absolute after:top-1/2 after:-right-[73px] after:bg-yellow-1100 relative after:w-[70px] after:h-[3px]"
                    variants={fadeInUp}
                  >
                    <h3 className="xl:text-2xl flex items-start gap-2.5 font-medium text-black-1200 lg:text-xl text-sm md:text-lg lg:leading-7 leading-5 xl:leading-[94%] sm:-tracking-[0.72px] lg:flex-row flex-col">
                      <span>1.</span>{" "}
                      <p className="flex-1">Connect to data platforms</p>
                    </h3>
                  </motion.div>
                  <motion.div
                    className="bg-cream-1100 md:after:block after:hidden border-solid border-yellow-1100 border-3 rounded-[20px] p-5 sm:p-4 lg:p-5 xl:p-[30px] after:content-[''] after:absolute after:top-1/2 after:-right-[73px] after:bg-yellow-1100 relative after:w-[70px] after:h-[3px]"
                    variants={fadeInUp}
                  >
                    <h3 className="xl:text-2xl flex items-start gap-2.5 font-medium text-black-1200 lg:text-xl text-sm md:text-lg xl:leading-[94%] lg:leading-7 leading-5 sm:-tracking-[0.72px] lg:flex-row flex-col">
                      <span>2.</span>{" "}
                      <p className="flex-1">Provide analytical requirements</p>
                    </h3>
                  </motion.div>
                  <motion.div
                    className="bg-yellow-1200 border-solid border-yellow-1100 border-3 rounded-[20px] p-5 sm:p-4 lg:p-5 xl:p-[30px] after:content-[''] after:absolute after:top-1/2 after:-right-8 lg:after:-right-[73px] after:bg-yellow-1100 relative after:w-8 lg:after:w-[70px] after:h-[3px]"
                    variants={fadeInUp}
                  >
                    <h3 className="xl:text-2xl flex items-start gap-2.5 font-medium text-black-1200 lg:text-xl text-sm md:text-lg xl:leading-[94%] lg:leading-7 leading-5 sm:-tracking-[0.72px] lg:flex-row flex-col">
                      <span>3.</span>{" "}
                      <p className="flex-1">Generate code package</p>
                    </h3>
                  </motion.div>
                  <motion.div
                    className="bg-yellow-1100 border-solid border-yellow-1100 border-3 rounded-[20px] p-5 sm:p-4 lg:p-5 xl:p-[30px]"
                    variants={fadeInUp}
                  >
                    <h3 className="xl:text-2xl flex items-start gap-2.5 font-medium text-black-1200 lg:text-xl text-sm md:text-lg xl:leading-[94%] lg:leading-7 leading-5 sm:-tracking-[0.72px] lg:flex-row flex-col">
                      <span>4.</span>{" "}
                      <p className="flex-1">Publish and review</p>
                    </h3>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </section>
          <section className="xl:pb-[336px] lg:pb-[170px] pb-[100px]">
            <motion.div
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
            >
              <div className="max-w-[1218px] w-full mx-auto px-5">
                <div className="text-center pb-10 md:pb-[60px]">
                  <motion.h2
                    className="xl:text-[64px] lg:text-[54px] text-4xl md:text-5xl pb-5 md:pb-[45px] max-w-[920px] mx-auto w-full font-medium lg:leading-[94%] -tracking-[1.92px] text-black-1200"
                    variants={fadeInUp}
                  >
                    Your organization has{" "}
                    <span className="font-roboto-serif font-normal">
                      the data…
                    </span>{" "}
                    but why is it{" "}
                    <span className="font-roboto-serif font-normal">
                      so difficult
                    </span>{" "}
                    to use?
                  </motion.h2>
                  <motion.p
                    className="text-lg text-black-1100 font-normal max-w-[830px] xl:max-w-[913px] mx-auto w-full leading-[25px]"
                    variants={fadeInUp}
                  >
                    On average, data projects take{" "}
                    <span className="font-bold">3-6 months to complete. </span>
                    Collaboration between business and IT is often filled with
                    friction, reducing time to value, velocity
                    and—eventually—innovation.
                  </motion.p>
                </div>
                <div className="grid md:grid-cols-2 gap-7 lg:gap-10 pb-[84px]">
                  <div className="bg-cream-1100 p-5 lg:p-10 rounded-[20px]">
                    <motion.h3
                      className="lg:text-[40px] text-3xl max-w-[489px] w-full mx-auto font-medium text-center mb-[30px] text-black-1200 leading-[37px] -tracking-[1.2px]"
                      variants={fadeInUp}
                    >
                      Business teams face constant barriers
                    </motion.h3>
                    <motion.div
                      className="bg-white-1100 p-5 rounded-[20px] mb-3.5"
                      variants={fadeInUp}
                    >
                      <p className="text-lg font-normal leading-[25px] rounded-[20px] text-black-1100">
                        Business users don't have the skills to quickly test
                        data-driven ideas
                      </p>
                    </motion.div>
                    <motion.div
                      className="bg-white-1100 p-5 rounded-[20px] mb-3.5"
                      variants={fadeInUp}
                    >
                      <p className="text-lg font-normal leading-[25px] rounded-[20px] text-black-1100">
                        Accessing and exploring existing company data
                        independently is difficult
                      </p>
                    </motion.div>
                    <motion.div
                      className="bg-white-1100 p-5 rounded-[20px]"
                      variants={fadeInUp}
                    >
                      <p className="text-lg font-normal leading-[25px] rounded-[20px] text-black-1100">
                        Current standard reports and dashboards are not flexible
                        enough for fast, accurate real time self-service.
                      </p>
                    </motion.div>
                  </div>
                  <div className="bg-cream-1100 p-5 lg:p-10 rounded-[20px]">
                    <motion.h3
                      className="lg:text-[40px] text-3xl font-medium text-center mb-[30px] text-black-1200 leading-[37px] -tracking-[1.2px]"
                      variants={fadeInUp}
                    >
                      IT teams <br /> are overwhelmed
                    </motion.h3>
                    <motion.div
                      className="bg-white-1100 p-5 rounded-[20px] mb-3.5"
                      variants={fadeInUp}
                    >
                      <p className="text-lg font-normal leading-[25px] rounded-[20px] text-black-1100">
                        Small IT teams are burdened with too many projects and
                        limited capacity to support business needs
                      </p>
                    </motion.div>
                    <motion.div
                      className="bg-white-1100 p-5 rounded-[20px] mb-3.5"
                      variants={fadeInUp}
                    >
                      <p className="text-lg font-normal leading-[25px] rounded-[20px] text-black-1100">
                        Constant pressure to deliver quickly means either long
                        timelines to deliver or a bloated headcount
                      </p>
                    </motion.div>
                    <motion.div
                      className="bg-white-1100 p-5 rounded-[20px]"
                      variants={fadeInUp}
                    >
                      <p className="text-lg font-normal leading-[25px] rounded-[20px] text-black-1100">
                        Developing individual use cases for business units
                        consumes so much time that’s at odds with managing and
                        maintaining the data platform and infrastructure
                      </p>
                    </motion.div>
                  </div>
                </div>
                <motion.div className="text-center" variants={fadeInUp}>
                  <BgButton bgColor="bg-yellow-1200" />
                </motion.div>
              </div>
            </motion.div>
          </section>
          <section className="xl:pb-[336px] lg:pb-[170px] pb-[100px]">
            <motion.div
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
            >
              <div className="max-w-[1342px] px-5 mx-auto w-full">
                <div className="max-w-[1234px] px-5 mx-auto w-full pb-[60px] lg:text-left text-center">
                  <div className="flex items-start text-black-1200 lg:flex-row flex-col">
                    <div>
                      <motion.h2
                        className="2xl:text-[64px] text-4xl md:text-5xl md:text-[54px] lg:pb-0 pb-5 max-w-[684px] w-full font-medium md:leading-[94%] -tracking-[1.92px] text-black-1200"
                        variants={fadeInUp}
                      >
                        Ekai exists because using data{" "}
                        <span className="font-roboto-serif font-normal">
                          should
                        </span>{" "}
                        be easy
                      </motion.h2>
                    </div>
                    <div className="lg:max-w-[438px] w-full ml-auto">
                      <motion.p
                        className="text-lg font-normal leading-[25px] text-black-1100 pb-8"
                        variants={fadeInUp}
                      >
                        Our platform breaks through the data bottleneck and
                        makes data usable by anyone by automatically
                        transforming your business domain data into a
                        self-service intelligence layer.
                      </motion.p>
                      <motion.p
                        className="text-lg font-normal leading-[25px] text-black-1100"
                        variants={fadeInUp}
                      >
                        Then, any team member can explore data directly, ask
                        business questions, and get the answers they’re looking
                        for, regardless of technical skills.
                      </motion.p>
                    </div>
                  </div>
                </div>
              </div>
              <motion.div className="pb-[50px] -mx-5" variants={fadeInUp}>
                <DataSwiper></DataSwiper>
              </motion.div>
              <motion.div className="text-center" variants={fadeInUp}>
                <BgButton href="#how-work" text="Learn more" />
              </motion.div>
            </motion.div>
          </section>
          <section className="xl:pb-[336px] lg:pb-[170px] pb-[100px]">
            <motion.div
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
            >
              <div className="max-w-[1102px] mx-auto w-full px-5">
                <div className="text-center">
                  <motion.h2
                    className="xl:text-[64px] text-4xl md:text-5xl md:text-[54px] max-w-[684px] mx-auto w-full font-medium md:leading-[94%] -tracking-[1.92px] text-black-1200"
                    variants={fadeInUp}
                  >
                    Works with everything you{" "}
                    <span className="font-roboto-serif font-normal">
                      already
                    </span>{" "}
                    have
                  </motion.h2>
                  <motion.div
                    className="text-center  py-10 md:py-[60px]"
                    variants={fadeInUp}
                  >
                    <img src="images/work-img.png" alt="" className="mx-auto" />
                  </motion.div>
                  <motion.p
                    className="sm:text-2xl text-xl font-normal sm:leading-[33px] text-black-1100"
                    variants={fadeInUp}
                  >
                    Connect Ekai to your data tooling and it will keep your data
                    content up to date automatically. That includes data
                    platforms, catalogs, observability tools, and repositories
                    with no need to rip and replace.
                  </motion.p>
                </div>
              </div>
            </motion.div>
          </section>
          <section className="xl:pb-[336px] lg:pb-[170px] pb-[100px]">
            <motion.div
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
            >
              <div className="max-w-[1218px] px-5 mx-auto w-full">
                <div>
                  <motion.h2
                    className="xl:text-[64px] text-4xl md:text-5xl lg:text-[54px] text-center max-w-[874px] mx-auto w-full font-medium md:leading-[94%] -tracking-[1.92px] text-black-1200"
                    variants={fadeInUp}
                  >
                    With Ekai, data projects can be measured{" "}
                    <span className="font-roboto-serif font-normal">
                      in hours
                    </span>
                    , not months
                  </motion.h2>
                  <div className="md:py-[60px] pt-10 md:pt-[60px]">
                    <div className="grid md:grid-cols-2 gap-5 lg:gap-10 pb-[60px]">
                      <div className="rounded-[20px] overflow-hidden bg1 p-[3px]">
                        <div className="sm:p-10 p-6 h-full bg-white rounded-[20px]">
                          <div className="relative z-[5]">
                            <motion.h3
                              className="lg:text-[40px] text-3xl font-medium text-black-1200 pb-5 sm:pb-[30px] leading-[37px] -tracking-[1.2px]"
                              variants={fadeInUp}
                            >
                              11X faster data project execution
                            </motion.h3>
                            <motion.p
                              className="text-lg font-normal max-w-[489px] w-full leading-[25px] text-black-1100"
                              variants={fadeInUp}
                            >
                              Ekai has helped companies complete data projects
                              that would have taken months in mere hours. Our
                              platform removes delays and makes analytical use
                              cases available almost immediately.
                            </motion.p>
                          </div>
                        </div>
                      </div>
                      <div className="rounded-[20px] overflow-hidden bg1 p-[3px]">
                        <div className="sm:p-10 p-6 h-full bg-white rounded-[20px]">
                          <div className="relative z-[5]">
                            <motion.h3
                              className="lg:text-[40px] text-3xl font-medium text-black-1200 pb-5 sm:pb-[30px] leading-[37px] -tracking-[1.2px]"
                              variants={fadeInUp}
                            >
                              Self-service operation with no more waiting for
                              answers
                            </motion.h3>
                            <motion.p
                              className="text-lg font-normal max-w-[489px] w-full leading-[25px] text-black-1100"
                              variants={fadeInUp}
                            >
                              Our AI-assisted workflow means business teams can
                              work independently without worrying about breaking
                              things. Plus, our automated IT  processes ensure
                              everything is always kept up to date.
                            </motion.p>
                          </div>
                        </div>
                      </div>
                      <div className="rounded-[20px] overflow-hidden bg1 p-[3px]">
                        <div className="sm:p-10 p-6 h-full bg-white rounded-[20px]">
                          <div className="relative z-[5]">
                            <motion.h3
                              className="lg:text-[40px] text-3xl font-medium text-black-1200 pb-5 sm:pb-[30px] leading-[37px] -tracking-[1.2px]"
                              variants={fadeInUp}
                            >
                              Enterprise-grade security and governance
                            </motion.h3>
                            <motion.p
                              className="text-lg font-normal max-w-[489px] w-full leading-[25px] text-black-1100"
                              variants={fadeInUp}
                            >
                              All transformation and analytics code executes
                              within your environment and data never leaves your
                              infrastructure. IT maintains full control with
                              automated documentation, ensuring compliance and
                              governance at scale.
                            </motion.p>
                          </div>
                        </div>
                      </div>
                      <div className="rounded-[20px] overflow-hidden bg1 p-[3px]">
                        <div className="sm:p-10 p-6 h-full bg-white rounded-[20px]">
                          <div className="relative z-[5]">
                            <motion.h3
                              className="lg:text-[40px] text-3xl font-medium max-w-[400px] w-full text-black-1200 pb-5 sm:pb-[30px] leading-[37px] -tracking-[1.2px]"
                              variants={fadeInUp}
                            >
                              Significant cost savings over time
                            </motion.h3>
                            <motion.p
                              className="text-lg font-normal max-w-[454px] w-full leading-[25px] text-black-1100"
                              variants={fadeInUp}
                            >
                              Business teams reduce analytical development costs
                              by 70-80% while making your data available to
                              everyone. This time and cost savings can be
                              redistributed to other crucial projects.
                            </motion.p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <motion.div className="text-center" variants={fadeInUp}>
                      <BgButton></BgButton>
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.div>
          </section>
          <section className="xl:pb-[336px] lg:pb-[170px] pb-[100px]">
            <motion.div
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
            >
              <div className="max-w-[1242px] px-5 mx-auto w-full">
                <div className="flex items-center md:text-left text-center md:gap-0 gap-5 md:flex-row flex-col justify-between">
                  <motion.h2
                    className="2xl:text-[64px] text-4xl md:text-5xl xl:text-[54px] max-w-[684px] w-full font-medium leading-[110%] 2xl:leading-[94%] -tracking-[1.92px] text-black-1200"
                    variants={fadeInUp}
                  >
                    Backed by proud partners within the data and AI community
                  </motion.h2>
                  <motion.div variants={fadeInUp}>
                    <img
                      src="images/partners.png"
                      alt=""
                      className="md:h-auto h-[140px]"
                    />
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </section>
          <section className="xl:pb-[336px] lg:pb-[170px] pb-[100px]">
            <motion.div
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
            >
              <div className="max-w-[1045px] mx-auto w-full px-5">
                <motion.h2
                  className="2xl:text-[64px] text-4xl md:text-5xl md:text-[54px] text-center pb-10 md:pb-[60px] font-medium leading-[94%] -tracking-[1.92px] text-black-1200"
                  variants={fadeInUp}
                >
                  Ekai is for everyone
                </motion.h2>
                <div className="bg-cream-1100 rounded-[20px] p-5 xl:p-10 mb-10">
                  <ul>
                    <motion.li className="pb-5" variants={fadeInUp}>
                      <div className="xl:text-3xl text-xl sm:text-2xl bg-white-1100 rounded-[20px] p-5 text-black-1200 font-medium sm:flex-nowrap flex-wrap leading-7 flex items-center gap-5 sm:gap-[30px] am:-tracking-[0.9px]">
                        <p className="flex-1">Role/Function</p>
                        <p className="flex-1">Challenge</p>
                        <p className="flex-1">With Ekai</p>
                      </div>
                    </motion.li>
                    <motion.li
                      className="mb-5 bg1 rounded-[20px] p-[3px]"
                      variants={fadeInUp}
                    >
                      <Link
                        href="#"
                        className="group xl:text-3xl text-2xl rounded-[20px] relative z-[1] text-left p-5 bg-white-1100 transition-all duration-500 ease-in-out flex items-center justify-between  font-medium leading-7 text-black-1200 -tracking-[0.9px]"
                      >
                        <div className="flex items-center justify-between">
                          Sales
                        </div>
                        {/* transition box */}
                        <div className="max-h-0 opacity-0 overflow-hidden transition-all duration-500 ease-in-out group-hover:max-h-[500px] group-hover:opacity-100 flex items-center justify-between gap-[30px]">
                          <p className="text-lg font-normal max-w-[233px] w-full leading-[25px] text-black-1200 flex-1">
                            No real-time campaign visibility, manual analysis
                            delays optimization decisions.
                          </p>
                          <p className="text-lg font-normal max-w-[321px] w-full leading-[25px] text-black-1200 flex-1">
                            With an AI-assisted analytics workspace, marketing
                            won’t be stuck with reporting vanity metrics when
                            they want to be improving conversation rates.
                          </p>
                        </div>
                        <span className="group-hover:opacity-0 transition-all duration-500 ease-in-out absolute top-1/2 -translate-y-1/2 right-5">
                          <img src="images/down-arw.svg" alt="" />
                        </span>
                      </Link>
                    </motion.li>
                    <motion.li
                      className="mb-5 bg1 rounded-[20px] p-[3px]"
                      variants={fadeInUp}
                    >
                      <Link
                        href="#"
                        className="group xl:text-3xl text-2xl rounded-[20px] relative z-[1] text-left p-5 bg-white-1100 transition-all duration-500 ease-in-out flex items-center justify-between  font-medium leading-7 text-black-1200 -tracking-[0.9px]"
                      >
                        <div className="flex items-center justify-between">
                          Marketing
                        </div>
                        {/* transition box */}
                        <div className="max-h-0 opacity-0 overflow-hidden transition-all duration-500 ease-in-out group-hover:max-h-[500px] group-hover:opacity-100 flex items-center justify-between gap-[30px]">
                          <p className="text-lg font-normal max-w-[233px] w-full leading-[25px] text-black-1200 flex-1">
                            No real-time campaign visibility, manual analysis
                            delays optimization decisions.
                          </p>
                          <p className="text-lg font-normal max-w-[321px] w-full leading-[25px] text-black-1200 flex-1">
                            With an AI-assisted analytics workspace, marketing
                            won’t be stuck with reporting vanity metrics when
                            they want to be improving conversation rates.
                          </p>
                        </div>
                        <span className="group-hover:opacity-0 transition-all duration-500 ease-in-out absolute top-1/2 -translate-y-1/2 right-5">
                          <img src="images/down-arw.svg" alt="" />
                        </span>
                      </Link>
                    </motion.li>
                    <motion.li
                      className="mb-5 bg1 rounded-[20px] p-[3px]"
                      variants={fadeInUp}
                    >
                      <Link
                        href="#"
                        className="group xl:text-3xl text-2xl rounded-[20px] relative z-[1] text-left p-5 bg-white-1100 transition-all duration-500 ease-in-out flex items-center justify-between  font-medium leading-7 text-black-1200 -tracking-[0.9px]"
                      >
                        <div className="flex items-center justify-between">
                          Finance
                        </div>
                        {/* transition box */}
                        <div className="max-h-0 opacity-0 overflow-hidden transition-all duration-500 ease-in-out group-hover:max-h-[500px] group-hover:opacity-100 flex items-center justify-between gap-[30px]">
                          <p className="text-lg font-normal max-w-[233px] w-full leading-[25px] text-black-1200 flex-1">
                            No real-time campaign visibility, manual analysis
                            delays optimization decisions.
                          </p>
                          <p className="text-lg font-normal max-w-[321px] w-full leading-[25px] text-black-1200 flex-1">
                            With an AI-assisted analytics workspace, marketing
                            won’t be stuck with reporting vanity metrics when
                            they want to be improving conversation rates.
                          </p>
                        </div>
                        <span className="group-hover:opacity-0 transition-all duration-500 ease-in-out absolute top-1/2 -translate-y-1/2 right-5">
                          <img src="images/down-arw.svg" alt="" />
                        </span>
                      </Link>
                    </motion.li>
                    <motion.li
                      className="mb-5 bg1 rounded-[20px] p-[3px]"
                      variants={fadeInUp}
                    >
                      <Link
                        href="#"
                        className="group xl:text-3xl text-2xl rounded-[20px] relative z-[1] text-left p-5 bg-white-1100 transition-all duration-500 ease-in-out  flex items-center justify-between font-medium leading-7 text-black-1200 -tracking-[0.9px]"
                      >
                        <div className="flex items-center justify-between">
                          Head of Analytics
                        </div>
                        {/* transition box */}
                        <div className="max-h-0 opacity-0 overflow-hidden transition-all duration-500 ease-in-out group-hover:max-h-[500px] group-hover:opacity-100 flex items-center justify-between gap-[30px]">
                          <p className="text-lg font-normal max-w-[233px] w-full leading-[25px] text-black-1200 flex-1">
                            No real-time campaign visibility, manual analysis
                            delays optimization decisions.
                          </p>
                          <p className="text-lg font-normal max-w-[321px] w-full leading-[25px] text-black-1200 flex-1">
                            With an AI-assisted analytics workspace, marketing
                            won’t be stuck with reporting vanity metrics when
                            they want to be improving conversation rates.
                          </p>
                        </div>
                        <span className="group-hover:opacity-0 transition-all duration-500 ease-in-out absolute top-1/2 -translate-y-1/2 right-5">
                          <img src="images/down-arw.svg" alt="" />
                        </span>
                      </Link>
                    </motion.li>
                    <motion.li
                      className="mb-5 bg1 rounded-[20px] p-[3px]"
                      variants={fadeInUp}
                    >
                      <Link
                        href="#"
                        className="group xl:text-3xl text-2xl rounded-[20px] relative z-[1] text-left p-5 bg-white-1100 transition-all duration-500 ease-in-out flex items-center justify-between font-medium leading-7 text-black-1200 -tracking-[0.9px]"
                      >
                        <div className="flex items-center justify-between">
                          Data Engineer
                        </div>
                        {/* transition box */}
                        <div className="max-h-0 opacity-0 overflow-hidden transition-all duration-500 ease-in-out group-hover:max-h-[500px] group-hover:opacity-100 flex items-center justify-between gap-[30px]">
                          <p className="text-lg font-normal max-w-[233px] w-full leading-[25px] text-black-1200 flex-1">
                            No real-time campaign visibility, manual analysis
                            delays optimization decisions.
                          </p>
                          <p className="text-lg font-normal max-w-[321px] w-full leading-[25px] text-black-1200 flex-1">
                            With an AI-assisted analytics workspace, marketing
                            won’t be stuck with reporting vanity metrics when
                            they want to be improving conversation rates.
                          </p>
                        </div>
                        <span className="group-hover:opacity-0 transition-all duration-500 ease-in-out absolute top-1/2 -translate-y-1/2 right-5">
                          <img src="images/down-arw.svg" alt="" />
                        </span>
                      </Link>
                    </motion.li>
                  </ul>
                </div>
                <motion.div className="text-center" variants={fadeInUp}>
                  <motion.p
                    className="text-2xl text-black-1100 font-normal leading-[33px] max-w-[670px] mx-auto w-full pb-[41px]"
                    variants={fadeInUp}
                  >
                    These are just a few examples. Everyone that has a question
                    and access to ekai can connect the dots.
                  </motion.p>
                  <BgButton text="Contact us"></BgButton>
                </motion.div>
              </div>
            </motion.div>
          </section>
          <section className="xl:pb-[336px] lg:pb-[170px] pb-[100px]">
            <motion.div
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
            >
              <div className="max-w-[1275px] mx-auto w-full px-5">
                <motion.h2
                  className="xl:text-[64px] text-4xl md:text-5xl max-w-[700px] xl:max-w-[874px] mx-auto w-full text-center pb-10 md:pb-[60px] font-medium md:leading-[94%] -tracking-[1.92px] text-black-1200"
                  variants={fadeInUp}
                >
                  Meet the team making your data work for{" "}
                  <span className="font-roboto-serif">everyone</span>.
                </motion.h2>
                <div className="grid grid-cols-1 place-items-start md:grid-cols-2 lg:grid-cols-3 gap-5 xl:gap-8">
                  <TeamCard
                    name="Mo Aidrus"
                    role={"Co-founder \n& Chief Executive Officer"}
                    image="/images/team1.png"
                    description="As a x2 founder, and a long-time advocate for freeing trapped data value inside the enterprise, Mo spent 20+ years as Managing Director at Accenture & Rayn before setting out to build Ekai. Lorem ipsum dolor sit amet consectetur adipisicing elit. Reprehenderit aspernatur nulla dicta neque earum, tempora minus nesciunt quasi nemo quas voluptatem modi eaque!"
                    link="#"
                  />
                  <TeamCard
                    name="Hussnain Ahmed"
                    role={"Co-founder \n& Chief AI Officer"}
                    image="/images/team2.png"
                    description="Hussnain puts the AI in Ekai. He brings 20+ years of experience architecting innovative data strategy by introducing AI operations to tech teams. Lorem ipsum dolor sit amet consectetur adipisicing elit. Reprehenderit aspernatur nulla dicta neque earum, tempora minus nesciunt quasi nemo quas voluptatem modi eaque!"
                    link="#"
                  />
                  <TeamCard
                    name="Tero Miikki"
                    role={
                      "Chief Commercial Officer \n& Global Partnership Lead"
                    }
                    image="/images/team3.png"
                    description="Tero is a seasoned data leader and entrepreneur. As a CDO and data leader he has led major data/AI transformation and governance programs at UPM, a global manufacturing company & advanced engineering practices at Microsoft. Tero has also shaped data strategy at Sanoma Media Finland. With expertise in business development, go-to-market data cloud strategies, and IT procurement, Tero has served management teams, chaired governance boards, and overseen complex data ecosystems. In addition to his CCO role, Tero currently leads Ekai’s global GTM efforts including its partnership with Snowflake."
                    link="#"
                  />
                </div>
              </div>
            </motion.div>
          </section>
          <section
            className="xl:pb-[336px] lg:pb-[170px] pb-[100px]"
            id="how-work"
          >
            <motion.div
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
            >
              <div className="max-w-[1051px] px-5 w-full mx-auto">
                <div className="rounded-[20px] bg1 p-[3px]">
                  <div className="bg-white-1100 rounded-[20px] relative z-[5] p-5 md:p-10 xl:p-[60px]">
                    <div className="flex items-start justify-between md:gap-0 gap-5 md:flex-row flex-col">
                      <motion.h2
                        className="xl:text-[64px] text-4xl md:text-5xl lg:text-[54px] font-medium leading-[110%] xl:leading-[94%] -tracking-[1.92px] text-black-1200"
                        variants={fadeInUp}
                      >
                        How it works
                      </motion.h2>
                      <motion.p
                        className="text-lg font-normal leading-[25px] text-black-1100 max-w-[438px] w-full"
                        variants={fadeInUp}
                      >
                        Our platform understands your data and builds a logical
                        model as the foundation for your analytics. Guided by
                        our AI assistant, your team can easily create semantic
                        models tailored to your business use cases—making
                        getting the answers you need both easy and actionable.
                        Our autonomous AI agents are designed to handle each
                        step with a few questions from you.
                      </motion.p>
                    </div>
                    <div>
                      {/* Progress Bar */}
                      <motion.div variants={fadeInUp}>
                        <div className="w-full h-[30px] bg-cream-1100 rounded-full overflow-hidden my-[30px]">
                          <div
                            className="h-full bg-yellow-1200 transition-all duration-500"
                            style={{
                              width:
                                activeIndex !== null
                                  ? `${
                                      ((activeIndex + 1) / sections.length) *
                                      100
                                    }%`
                                  : "0%",
                            }}
                          />
                        </div>
                      </motion.div>
                      {/* List */}
                      <ul className="space-y-6">
                        {sections.map((section, i) => (
                          <motion.li
                            key={i}
                            onMouseEnter={() => setActiveIndex(i)}
                            onMouseLeave={() => setActiveIndex(null)}
                            className="cursor-pointer"
                            variants={fadeInUp}
                          >
                            <div
                              className={`xl:p-10 p-6 rounded-[20px] group text-black-1200 transition-colors duration-500 
      ${activeIndex === i ? "bg-yellow-1200" : "bg-cream-1100"}`}
                            >
                              {/* Top Row */}
                              <div className="flex justify-between items-center lg:text-[40px] text-2xl md:text-3xl font-medium lg:leading-[37px] -tracking-[1.2px]">
                                <span>{section.left}</span>
                                <span>{section.right}</span>
                              </div>

                              {/* Description (inside same card, hidden by default, show on hover) */}
                              <p
                                className={`text-black-1100 group-hover:mt-[30px]  text-lg font-normal  transition-all duration-500 ${
                                  activeIndex === i
                                    ? "opacity-100 max-h-[480px] sm:max-h-[280px] md:max-h-[194px] lg:max-h-40"
                                    : "opacity-0 max-h-0 overflow-hidden"
                                }`}
                              >
                                {section.description}
                              </p>
                            </div>
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
                <motion.div
                  className="text-center pt-[41px]"
                  variants={fadeInUp}
                >
                  <BgButton></BgButton>
                </motion.div>
              </div>
            </motion.div>
          </section>
          <section className="xl:pb-[336px] lg:pb-[170px] pb-[100px]">
            <motion.div
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
            >
              <div className="max-w-[911px] px-5 mx-auto w-full">
                <motion.h2
                  className="xl:text-[64px] xl:max-w-full max-w-[700px] mx-auto w-full text-4xl md:text-5xl text-center pb-[34px] font-medium leading-[110%] xl:leading-[94%] -tracking-[1.92px] text-black-1200"
                  variants={fadeInUp}
                >
                  See how data{" "}
                  <span className="font-roboto-serif font-normal">can</span> be
                  this easy in this short overview
                </motion.h2>
                <motion.div
                  className="relative overflow-hidden h-[600px]"
                  variants={fadeInUp}
                >
                  <video
                    ref={videoRef}
                    src="/video/demo.mp4"
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full h-full object-cover transition-transform duration-300 ease-out will-change-transform"
                  />
                </motion.div>
              </div>
            </motion.div>
          </section>
          <section className="xl:pb-[336px] lg:pb-[170px] pb-[100px]">
            <motion.div
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
            >
              <div className="max-w-[1030px] mx-auto px-5">
                <motion.h2
                  className="2xl:text-[64px] text-4xl md:text-5xl xl:text-[54px] text-center pb-10 md:pb-[60px] font-medium leading-[94%] -tracking-[1.92px] text-black-1200"
                  variants={fadeInUp}
                >
                  ekai - Business Data Lab pricing
                </motion.h2>
                <div className="grid md:grid-cols-2 place-items-start lg:grid-cols-3 gap-5 xl:gap-10">
                  <motion.div variants={fadeInUp}>
                    <Link
                      href="#get-in-touch"
                      className="p-[3px] hover:scale-[1.07] transition-all duration-500 rounded-[20px] bg1"
                    >
                      <div className="bg-cream-1100 rounded-[20px] p-5">
                        <h3 className="pb-[30px] text-3xl md:text-[40px] text-center font-medium leading-[37px] -tracking-[1.2px] text-black-1200">
                          Trial
                        </h3>
                        <div className="bg-white-1100 p-5 mb-[30px] rounded-[20px] min-h-[263px]">
                          <h4 className="text-3xl text-center text-black-1200 font-medium leading-7 pb-5 -tracking-[0.9px]">
                            Free
                          </h4>
                          <ol className="list-disc pl-8">
                            <li className="text-lg font-normal leading-[25px] text-black-1100">
                              10-day free trial
                            </li>
                            <li className="text-lg font-normal leading-[25px] text-black-1100">
                              One developer seat
                            </li>
                            <li className="text-lg font-normal leading-[25px] text-black-1100">
                              2 logical models (max 25 tables)
                            </li>
                            <li className="text-lg font-normal leading-[25px] text-black-1100">
                              5 semantic models
                            </li>
                          </ol>
                        </div>
                        <div>
                          <div>
                            <button
                              href="#"
                              className="p-5 border-2 w-full mb-3.5 border-yellow-1200 rounded-[20px] text-2xl xl:text-3xl font-medium leading-7 text-black-1200 -tracking-[0.9px] bg-cream-1100 h-[68px] flex items-center justify-center"
                            >
                              Starter
                            </button>
                          </div>
                          <ul>
                            <li className="mb-3.5">
                              <div className="bg-white-1100 flex items-center gap-2.5 rounded-[20px] p-5">
                                <span>
                                  <img src="images/check.svg" alt="" />
                                </span>
                                <p className="text-lg font-normal leading-[25px] text-black-1100 flex-1">
                                  Ekai cloud setup
                                </p>
                              </div>
                            </li>
                            <li className="mb-3.5">
                              <div className="bg-white-1100 flex items-center gap-2.5 rounded-[20px] p-5">
                                <span>
                                  <img src="images/check.svg" alt="" />
                                </span>
                                <p className="text-lg font-normal leading-[25px] text-black-1100 flex-1">
                                  Standard integrations
                                </p>
                              </div>
                            </li>
                            <li className="mb-3.5">
                              <div className="bg-white-1100 flex items-center gap-2.5 rounded-[20px] p-5">
                                <span>
                                  <img src="images/check.svg" alt="" />
                                </span>
                                <p className="text-lg font-normal leading-[25px] text-black-1100 flex-1">
                                  Logical data modelling
                                </p>
                              </div>
                            </li>
                            <li>
                              <div className="bg-white-1100 flex items-center gap-2.5 rounded-[20px] p-5">
                                <span>
                                  <img src="images/check.svg" alt="" />
                                </span>
                                <p className="text-lg font-normal leading-[25px] text-black-1100 flex-1">
                                  Semantic modelling
                                </p>
                              </div>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                  <motion.div variants={fadeInUp}>
                    <Link
                      href="#get-in-touch"
                      className="p-[3px] hover:scale-[1.07] transition-all duration-500 rounded-[20px] bg1"
                    >
                      <div className="bg-cream-1100 rounded-[20px] p-5">
                        <h3 className="pb-[30px] text-3xl md:text-[40px] text-center font-medium leading-[37px] -tracking-[1.2px] text-black-1200">
                          Enterprise
                        </h3>
                        <div className="bg-white-1100 p-5 mb-[30px] rounded-[20px] min-h-[263px]">
                          <h4 className="text-3xl text-center text-black-1200 font-medium leading-7 pb-5 -tracking-[0.9px]">
                            Custom pricing
                          </h4>
                          <ol className="list-disc pl-7">
                            <li className="text-lg font-normal leading-[25px] text-black-1100">
                              Unlimited seats
                            </li>
                            <li className="text-lg font-normal leading-[25px] text-black-1100">
                              Agreed logical models per month/instalment
                            </li>
                            <li className="text-lg font-normal leading-[25px] text-black-1100">
                              Agreed semantic models per month/instalment
                            </li>
                            <li className="text-lg font-normal leading-[25px] text-black-1100">
                              Agreed code runs with analytical questions
                            </li>
                          </ol>
                        </div>
                        <div>
                          <div>
                            <button
                              href="#"
                              className="p-5 w-full border-2 mb-3.5 bg-yellow-1200 border-yellow-1200 rounded-[20px] text-2xl xl:text-3xl font-medium leading-7 text-black-1200 -tracking-[0.9px]  h-[68px] flex items-center justify-center"
                            >
                              Managed Cloud
                            </button>
                          </div>
                          <ul>
                            <li className="mb-3.5">
                              <div className="bg-white-1100 flex items-center gap-2.5 rounded-[20px] p-5">
                                <span>
                                  <img src="images/check.svg" alt="" />
                                </span>
                                <p className="text-lg font-normal leading-[25px] text-black-1100 flex-1">
                                  Ekai managed cloud setup
                                </p>
                              </div>
                            </li>
                            <li className="mb-3.5">
                              <div className="bg-white-1100 flex items-center gap-2.5 rounded-[20px] p-5">
                                <span>
                                  <img src="images/check.svg" alt="" />
                                </span>
                                <p className="text-lg font-normal leading-[25px] text-black-1100 flex-1">
                                  Standard & custom integrations
                                </p>
                              </div>
                            </li>
                            <li className="mb-3.5">
                              <div className="bg-white-1100 flex items-center gap-2.5 rounded-[20px] p-5">
                                <span>
                                  <img src="images/check.svg" alt="" />
                                </span>
                                <p className="text-lg font-normal leading-[25px] text-black-1100 flex-1">
                                  Logical data modelling
                                </p>
                              </div>
                            </li>
                            <li className="mb-3.5">
                              <div className="bg-white-1100 flex items-center gap-2.5 rounded-[20px] p-5">
                                <span>
                                  <img src="images/check.svg" alt="" />
                                </span>
                                <p className="text-lg font-normal leading-[25px] text-black-1100 flex-1">
                                  Semantic modelling
                                </p>
                              </div>
                            </li>
                            <li className="mb-3.5">
                              <div className="bg-white-1100 flex items-center gap-2.5 rounded-[20px] p-5">
                                <span>
                                  <img src="images/check.svg" alt="" />
                                </span>
                                <p className="text-lg font-normal leading-[25px] text-black-1100 flex-1">
                                  Code run and analytics
                                </p>
                              </div>
                            </li>
                            <li className="mb-3.5">
                              <div className="bg-white-1100 flex items-center gap-2.5 rounded-[20px] p-5">
                                <span>
                                  <img src="images/check.svg" alt="" />
                                </span>
                                <p className="text-lg font-normal leading-[25px] text-black-1100 flex-1">
                                  Ekai 24/7 support
                                </p>
                              </div>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                  <motion.div variants={fadeInUp}>
                    <Link
                      href="#get-in-touch"
                      className="p-[3px] hover:scale-[1.07] transition-all duration-500 rounded-[20px] bg1"
                    >
                      <div className="bg-cream-1100 rounded-[20px] p-5">
                        <h3 className="pb-[30px] text-3xl md:text-[40px] text-center font-medium leading-[37px] -tracking-[1.2px] text-black-1200">
                          Enterprise+
                        </h3>
                        <div className="bg-white-1100 p-5 mb-[30px] rounded-[20px] min-h-[263px]">
                          <h4 className="text-3xl text-center text-black-1200 font-medium leading-7 pb-5 -tracking-[0.9px]">
                            Custom pricing
                          </h4>
                          <ol className="list-disc pl-7">
                            <li className="text-lg font-normal leading-[25px] text-black-1100">
                              Unlimited seats
                            </li>
                            <li className="text-lg font-normal leading-[25px] text-black-1100">
                              Agreed logical models per month/instalment
                            </li>
                            <li className="text-lg font-normal leading-[25px] text-black-1100">
                              Agreed semantic models per month/instalment
                            </li>
                            <li className="text-lg font-normal leading-[25px] text-black-1100">
                              Agreed code runs with analytical questions
                            </li>
                          </ol>
                        </div>
                        <div>
                          <div>
                            <button
                              href="#"
                              className="p-5 border-2 w-full mb-3.5 border-yellow-1100 rounded-[20px] text-2xl xl:text-3xl font-medium leading-7 text-black-1200 -tracking-[0.9px] bg-yellow-1100 h-[68px] flex items-center justify-center"
                            >
                              Customer Cloud
                            </button>
                          </div>
                          <ul>
                            <li className="mb-3.5">
                              <div className="bg-white-1100 flex items-center gap-2.5 rounded-[20px] p-5">
                                <span>
                                  <img src="images/check.svg" alt="" />
                                </span>
                                <p className="text-lg font-normal leading-[25px] text-black-1100 flex-1">
                                  Customer cloud setup
                                </p>
                              </div>
                            </li>
                            <li className="mb-3.5">
                              <div className="bg-white-1100 flex items-center gap-2.5 rounded-[20px] p-5">
                                <span>
                                  <img src="images/check.svg" alt="" />
                                </span>
                                <p className="text-lg font-normal leading-[25px] text-black-1100 flex-1">
                                  Standard & custom integrations
                                </p>
                              </div>
                            </li>
                            <li className="mb-3.5">
                              <div className="bg-white-1100 flex items-center gap-2.5 rounded-[20px] p-5">
                                <span>
                                  <img src="images/check.svg" alt="" />
                                </span>
                                <p className="text-lg font-normal leading-[25px] text-black-1100 flex-1">
                                  Logical data modelling
                                </p>
                              </div>
                            </li>
                            <li className="mb-3.5">
                              <div className="bg-white-1100 flex items-center gap-2.5 rounded-[20px] p-5">
                                <span>
                                  <img src="images/check.svg" alt="" />
                                </span>
                                <p className="text-lg font-normal leading-[25px] text-black-1100 flex-1">
                                  Semantic modelling
                                </p>
                              </div>
                            </li>
                            <li className="mb-3.5">
                              <div className="bg-white-1100 flex items-center gap-2.5 rounded-[20px] p-5">
                                <span>
                                  <img src="images/check.svg" alt="" />
                                </span>
                                <p className="text-lg font-normal leading-[25px] text-black-1100 flex-1">
                                  Code run and analytics
                                </p>
                              </div>
                            </li>
                            <li className="mb-3.5">
                              <div className="bg-white-1100 flex items-center gap-2.5 rounded-[20px] p-5">
                                <span>
                                  <img src="images/check.svg" alt="" />
                                </span>
                                <p className="text-lg font-normal leading-[25px] text-black-1100 flex-1">
                                  Ekai 24/7 support
                                </p>
                              </div>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                </div>
                <div className="text-center pt-[30px]">
                  <motion.p
                    className="text-lg leading-[25px] font-normal text-black-1100"
                    variants={fadeInUp}
                  >
                    Ekai also offers add-on pricing , volume, and payment
                    discounts. Contact one of our team to learn more.
                  </motion.p>
                </div>
              </div>
            </motion.div>
          </section>
          <section className="xl:pb-[336px] lg:pb-[170px] pb-[100px]">
            <motion.div
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
            >
              <div className="max-w-[1248px] mx-auto w-full px-5">
                <div className=" overflow-hidden bg2 p-[3px] rounded-[20px]">
                  <div className="bg-cream-1100 py-10 px-5 xl:px-[60px] rounded-[20px]">
                    <div className="relative z-[5] md:flex-row flex-col flex items-start justify-between gap-10 xl:gap-20">
                      <div>
                        <motion.h2
                          className="2xl:text-[64px] text-4xl md:text-5xl xl:text-[54px] text-center xl:pb-[60px] font-medium leading-[94%] -tracking-[1.92px] text-black-1200"
                          variants={fadeInUp}
                        >
                          FAQs
                        </motion.h2>
                      </div>
                      <div className="max-w-[815px] w-full">
                        <FaqSection faqs={generalFaqs} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </section>
          <section className="xl:pb-[336px] lg:pb-[170px] pb-[100px]">
            <motion.div
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
            >
              <div className="max-w-[1080px] px-5 mx-auto w-full">
                <div className="flex items-center justify-between lg:flex-row md:gap-0 gap-5 flex-col">
                  <div className="max-w-[595px] w-full">
                    <motion.h2
                      className="xl:text-[64px] text-4xl md:text-5xl pb-5 xl:pb-[30px] font-medium leading-[110%] xl:leading-[94%] -tracking-[1.92px] text-black-1200"
                      variants={fadeInUp}
                    >
                      Isn't it time to{" "}
                      <span className="font-roboto-serif font-normal">
                        liberate
                      </span>{" "}
                      your data?
                    </motion.h2>
                    <motion.p
                      className="text-lg font-normal leading-[25px] text-black-1100"
                      variants={fadeInUp}
                    >
                      While you're stuck waiting on answers, decisions stall.
                      Join enterprises who've cut their data project timelines
                      from 3-6 months down to a few hours
                    </motion.p>
                  </div>
                  <motion.div variants={fadeInUp}>
                    <BgButton></BgButton>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </section>
          <section
            className="xl:pb-[336px] lg:pb-[170px] pb-[100px]"
            id="get-in-touch"
          >
            <motion.div
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
            >
              <div className="max-w-[1128px] px-5 mx-auto w-full">
                <motion.h2
                  className="2xl:text-[64px] text-4xl md:text-[54px] text-center pb-10 md:pb-[60px] font-medium leading-[94%] -tracking-[1.92px] text-black-1200"
                  variants={fadeInUp}
                >
                  Get in touch
                </motion.h2>
                <div className="overflow-hidden bg2 p-[3px] rounded-[20px]">
                  <div className="bg-white-1100 rounded-[20px] p-5 md:p-10">
                    <div className="relative z-[5]">
                      <form onSubmit={handleSubmit} className="md:pb-0 pb-5">
                        <div className="grid md:grid-cols-2 gap-5 md:gap-[30px] pb-[30px]">
                          <div>
                            <TextInput
                              label="Name *"
                              type="text"
                              placeholder="Enter your name"
                              value={formData.name}
                              onChange={handleChange}
                              required
                              name="name"
                            />
                          </div>
                          <div>
                            <TextInput
                              label="Email *"
                              type="email"
                              placeholder="Enter your email"
                              value={formData.email}
                              onChange={handleChange}
                              required
                              name="email"
                            />
                          </div>
                          <div>
                            <TextInput
                              label="Company *"
                              type="text"
                              placeholder="Enter your company"
                              value={formData.message}
                              onChange={handleChange}
                              required
                              name="company"
                            />
                          </div>
                          <div>
                            <TextInput
                              label="Role"
                              type="text"
                              placeholder="Enter your company role"
                              value={formData.message}
                              onChange={handleChange}
                              required
                              name="role"
                            />
                          </div>
                        </div>
                        <div className="pb-10">
                          <TextInput
                            label="Message"
                            type="text"
                            placeholder="Let us know what you need help with"
                            value={formData.message}
                            onChange={handleChange}
                            required
                            name="message"
                          />
                        </div>
                        <motion.div className="text-center" variants={fadeInUp}>
                          <button
                            type="submit"
                            className="min-w-[214px] hover:bg-transparent border-solid border-3 border-transparent hover:border-yellow-1200 cursor-pointer h-12 text-[22.5px] text-black-1100 font-normal -tracking-[0.112px] inline-flex rounded-md items-center justify-center 
        bg-yellow-1200 
         
        "
                          >
                            Send
                          </button>
                        </motion.div>
                      </form>
                      <motion.p
                        className="text-lg font-normal leading-[25px]  pt-[5px] text-grey-1300"
                        variants={fadeInUp}
                      >
                        <span>*</span> Mandatory field
                      </motion.p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </section>
        </div>
      </div>
    </>
  );
};

export default page;
