'use client';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Header from '@/components/common/Header';
import Button from '@/components/ui/Button';
interface StatisticProps {
  value: string;
  label: string;
}
interface ServiceCardProps {
  title: string;
  description: string;
  buttonText: string;
  backgroundColor: string;
  icon?: string;
  onButtonClick?: () => void;
}
interface TestimonialProps {
  quote: string;
  author: string;
  position: string;
  rating: string;
  project: string;
  country: string;
  logo?: string;
}
interface SuccessStoryProps {
  title: string;
  description: string;
  image: string;
}
interface TechnologyButtonProps {
  name: string;
  icon: string;
}
interface BlogPostProps {
  title: string;
  description: string;
  image: string;
}
const StatisticCard: React.FC<StatisticProps> = ({ value, label }) => (
  <div className="flex flex-col gap-1 sm:gap-2 justify-center items-center w-full px-4 sm:px-5 lg:px-6">
    <h3 className="text-[20px] sm:text-[24px] md:text-[28px] lg:text-[32px] font-semibold leading-tight bg-gradient-to-r from-[#3c6bfe] to-[#9d84f2] bg-clip-text text-transparent">
      {value}
    </h3>
    <p className="text-[10px] sm:text-[12px] md:text-[14px] text-white text-center leading-tight">
      {label}
    </p>
  </div>
);
const ServiceCard: React.FC<ServiceCardProps> = ({ 
  title, 
  description, 
  buttonText, 
  backgroundColor, 
  icon,
  onButtonClick 
}) => (
  <div className={`${backgroundColor} rounded-xl p-4 sm:p-6 w-full max-w-[308px] mx-auto`}>
    <div className="flex flex-col gap-4 sm:gap-6">
      {/* Service Badge and Icon */}
      <div className="flex justify-between items-start">
        <button className="bg-white-light border border-white-overlay rounded-2xl px-3 sm:px-4 py-2 text-[8px] sm:text-[10px] font-normal text-white capitalize">
          Our Services
        </button>
        {icon && (
          <div className="w-[120px] sm:w-[148px] h-[120px] sm:h-[176px]">
            <img src={icon} alt={title} className="w-full h-full object-contain" />
          </div>
        )}
      </div>
      {/* Content */}
      <div className="flex flex-col gap-3 sm:gap-4">
        <h3 className="text-[18px] sm:text-[20px] md:text-[24px] font-semibold text-white leading-tight">
          {title}
        </h3>
        <p className="text-[12px] sm:text-[14px] font-medium text-white-light leading-relaxed">
          {description}
        </p>
        {/* CTA Button */}
        <button 
          onClick={onButtonClick}
          className="bg-black rounded-[28px] px-3 sm:px-4 py-2 sm:py-3 flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors"
        >
          <span className="text-[10px] sm:text-[12px] font-normal text-white">
            {buttonText}
          </span>
          <img 
            src="/images/img_auto_layout_horizontal.svg" 
            alt="Arrow" 
            className="w-6 h-6 sm:w-8 sm:h-8"
          />
        </button>
      </div>
    </div>
  </div>
);
const TestimonialCard: React.FC<TestimonialProps> = ({ 
  quote, 
  author, 
  position, 
  rating, 
  project, 
  country, 
  logo 
}) => (
  <div className="bg-card-light rounded-xl sm:rounded-[20px] p-4 sm:p-6 w-full max-w-[400px] mx-auto">
    <div className="flex flex-col gap-4 sm:gap-6">
      {/* Quote Icon */}
      <img src="/images/img_bi_quote.svg" alt="Quote" className="w-6 h-6 sm:w-8 sm:h-8" />
      {/* Quote Text */}
      <p className="text-[14px] sm:text-[16px] font-semibold text-white leading-relaxed">
        {quote}
      </p>
      {/* Author Info */}
      <div className="flex flex-col gap-1">
        <p className="text-[12px] sm:text-[14px] font-bold text-white text-right">
          {author}
        </p>
        <p className="text-[10px] sm:text-[12px] font-normal text-white-transparent text-right">
          {position}
        </p>
      </div>
      {/* Divider */}
      <div className="w-full h-[1px] bg-white-overlay"></div>
      {/* Project Details */}
      <div className="flex justify-between items-start">
        <div className="flex flex-col gap-1">
          <p className="text-[8px] sm:text-[10px] font-normal text-white-transparent">
            Star Rating - {rating}
          </p>
          <p className="text-[8px] sm:text-[10px] font-normal text-white-transparent">
            Project - {project}
          </p>
          <p className="text-[8px] sm:text-[10px] font-normal text-white-transparent">
            Country - {country}
          </p>
        </div>
        {logo && (
          <img src={logo} alt="Company Logo" className="w-12 h-6 sm:w-16 sm:h-8 object-contain" />
        )}
      </div>
    </div>
  </div>
);
const SuccessStoryCard: React.FC<SuccessStoryProps> = ({ title, description, image }) => (
  <div className="relative w-full max-w-[400px] mx-auto rounded-[20px] overflow-hidden">
    <img src={image} alt={title} className="w-full h-[200px] sm:h-[304px] object-cover" />
    {/* Overlay Content */}
    <div className="absolute inset-0 flex flex-col justify-between p-4 sm:p-6">
      {/* Top Badge */}
      <div className="flex justify-between items-start">
        <button className="bg-white-transparent shadow-lg rounded-xl px-3 py-1 text-[8px] sm:text-[10px] font-semibold text-primary capitalize">
          Success Stories
        </button>
        <div className="w-8 h-8 sm:w-10 sm:h-10 bg-white rounded-full flex items-center justify-center">
          <img src="/images/img_frame_20382.svg" alt="Icon" className="w-4 h-4 sm:w-6 sm:h-6" />
        </div>
      </div>
      {/* Bottom Content */}
      <div className="bg-white rounded-tl-[20px] p-3 sm:p-4 shadow-lg">
        <h3 className="text-[16px] sm:text-[20px] font-semibold text-primary mb-1">
          {title}
        </h3>
        <p className="text-[8px] sm:text-[10px] font-normal text-primary">
          {description}
        </p>
      </div>
    </div>
  </div>
);
const TechnologyButton: React.FC<TechnologyButtonProps> = ({ name, icon }) => (
  <button className="bg-white-overlay border border-white-overlay rounded-lg px-3 sm:px-4 py-2 flex items-center gap-2 hover:bg-white-medium transition-colors">
    <img src={icon} alt={name} className="w-4 h-4 sm:w-5 sm:h-5" />
    <span className="text-[12px] sm:text-[14px] font-semibold text-white">
      {name}
    </span>
  </button>
);
const BlogPostCard: React.FC<BlogPostProps> = ({ title, description, image }) => (
  <div className="bg-overlay-medium rounded-[20px] p-4 sm:p-5 w-full max-w-[412px] mx-auto">
    <div className="flex flex-col gap-3 sm:gap-4">
      {/* Image */}
      <div className="w-full h-[150px] sm:h-[212px] rounded-lg overflow-hidden">
        <img src={image} alt={title} className="w-full h-full object-cover" />
      </div>
      {/* Content */}
      <div className="flex justify-between items-start gap-3">
        <h3 className="text-[14px] sm:text-[16px] font-semibold text-white leading-tight flex-1">
          {title}
        </h3>
        <div className="w-8 h-8 sm:w-10 sm:h-10 bg-white rounded-full flex items-center justify-center flex-shrink-0">
          <img src="/images/img_frame_20382_black_900.svg" alt="Arrow" className="w-4 h-4 sm:w-6 sm:h-6" />
        </div>
      </div>
      <p className="text-[10px] sm:text-[12px] font-normal text-white-medium leading-relaxed">
        {description}
      </p>
    </div>
  </div>
);
export default function HomePage() {
  const [currentTime, setCurrentTime] = useState('');
  useEffect(() => {
    const now = new Date();
    setCurrentTime(now.toLocaleTimeString());
  }, []);
  const statistics = [
    { value: "200%", label: "Revenue Growth" },
    { value: "4X", label: "Speed to Market" },
    { value: "73%", label: "New Orders" },
    { value: "10K+", label: "Active Users" }
  ];
  const services = [
    {
      title: "MVP",
      description: "We specialize in custom MVP development, focusing on tailored prototyping services to meet diverse client needs and ensure rapid market launch.",
      buttonText: "Talk to a Product Expert",
      backgroundColor: "bg-accent",
      icon: "/images/img_frame.svg"
    },
    {
      title: "SaaS",
      description: "Take your business to new heights with our all-inclusive SaaS development services, delivering seamless and digital experiences that are platform-agnostic and tailored to your customers' needs.",
      buttonText: "Talk to a Product Expert",
      backgroundColor: "bg-danger",
      icon: "/images/img_frame_red_400.png"
    },
    {
      title: "AI",
      description: "We develop tailored AI solutions, leveraging machine learning, NLP, and computer vision to automate, optimize, and enhance decision-making processes",
      buttonText: "Talk to a Product Expert",
      backgroundColor: "bg-warning",
      icon: "/images/img_frame_lime_400.svg"
    },
    {
      title: "B2B & B2C Commerce Transformation",
      description: "We elevate B2B and B2C commerce, specializing in Shopify, Prestashop, Magento, and Woocommerce to boost online orders and enhance customer shopping experiences, keeping you competitive.",
      buttonText: "Talk to a Ecommerce Expert",
      backgroundColor: "bg-success",
      icon: "/images/img_frame_light_green_a200.svg"
    }
  ];
  const testimonials = [
    {
      quote: "We are Campion Savings Club based in Zimbabwe, South Africa, UK, USA and Australia. Chromezy is very professional, efficient, and reliable.",
      author: "JEFTA MUGWENI",
      position: "(CEO), Campion Savings Club",
      rating: "5 / 5",
      project: "Custom CRM MVP Development",
      country: "Zimbabwe",
      logo: "/images/img_frame_34991.png"
    },
    {
      quote: "Highly responsive with keen attention to detail. Assisted in building my e-commerce platform, mapping transformative areas, resulting in exceptional customer experience.",
      author: "BRANDON LAU",
      position: "(CEO), KIRI Journey",
      rating: "5 / 5",
      project: "E-commerce Development",
      country: "HongKong",
      logo: "/images/img_frame_34991.png"
    },
    {
      quote: "They are swift to respond and implement faster. Thanks to Chromezy for providing expert developers and on-time delivery to help scale our Cloud-based ERP SaaS solution that helped us automate workflows, and get an analytics dashboard for swift decision-making.",
      author: "MARC DOLLON",
      position: "CTO, MasterStudy",
      rating: "5 / 5",
      project: "SaaS-Based Cloud ERP",
      country: "United States",
      logo: "/images/img_frame_34991.png"
    }
  ];
  const successStories = [
    {
      title: "FinConnect",
      description: "Customer Relationship Management (CRM)",
      image: "/images/img_rectangle_3157.png"
    },
    {
      title: "HealthSync",
      description: "Health Tracking App for Patients and Doctors",
      image: "/images/img_rectangle_3157_304x400.png"
    },
    {
      title: "Commerce360",
      description: "Online Store, Multivendor Marketplace & E-commerce Apps",
      image: "/images/img_rectangle_3157_1.png"
    },
    {
      title: "PrintwithAI",
      description: "Web-to-Print Software / Online Design Tool / Product Designer Tool",
      image: "/images/img_rectangle_3157_2.png"
    },
    {
      title: "PM Insights",
      description: "Project Management Tool (SaaS & Hosted)",
      image: "/images/img_rectangle_3157_3.png"
    }
  ];
  const webTechnologies = [
    { name: "React", icon: "/images/img_frame_cyan_a400_03.svg" },
    { name: "Node", icon: "/images/img_frame_green_600.svg" },
    { name: "Angular", icon: "/images/img_frame_deep_orange_a700.svg" },
    { name: "Vue", icon: "/images/img_frame_green_300.svg" },
    { name: "ExpressJS", icon: "/images/img_frame_20x20.png" },
    { name: "AdobeXD", icon: "/images/img_frame_gray_900_03.svg" },
    { name: "Figma", icon: "/images/img_frame_deep_purple_a200.svg" },
    { name: "Whimsical", icon: "/images/img_frame_gray_900_03.svg" }
  ];
  const mobileTechnologies = [
    { name: "Flutter", icon: "/images/img_frame_light_blue_a200_01.svg" },
    { name: "Kotlin", icon: "/images/img_frame_1.png" },
    { name: "Swift", icon: "/images/img_frame_2.png" },
    { name: "React Native", icon: "/images/img_frame_cyan_a400_03.svg" },
    { name: "AdobeXD", icon: "/images/img_frame_gray_900_03.svg" },
    { name: "Figma", icon: "/images/img_frame_deep_purple_a200.svg" }
  ];
  const ecommerceTechnologies = [
    { name: "Shopify", icon: "/images/img_frame_gray_900_03.svg" },
    { name: "WooCommerce", icon: "/images/img_frame_gray_900_03.svg" },
    { name: "Prestashop", icon: "/images/img_frame_gray_900_03.svg" }
  ];
  const analyticsTechnologies = [
    { name: "Python", icon: "/images/img_frame_3.png" },
    { name: "PowerBI", icon: "/images/img_frame_white_a700.png" },
    { name: "Tableau", icon: "/images/img_frame_deep_orange_700_01.svg" },
    { name: "Amazon QuickSight", icon: "/images/img_frame_deep_orange_700_01.svg" },
    { name: "Apache Spark", icon: "/images/img_frame_deep_orange_700_01.svg" }
  ];
  const cloudTechnologies = [
    { name: "Azure", icon: "/images/img_frame_light_blue_700.svg" },
    { name: "AWS", icon: "/images/img_frame_white_a700_20x20.svg" },
    { name: "Docker", icon: "/images/img_frame_blue_500.svg" },
    { name: "Kubernetes", icon: "/images/img_frame_blue_a700_01.svg" },
    { name: "Google Cloud", icon: "/images/img_frame_blue_a200_01.svg" },
    { name: "Ola Krutrim", icon: "/images/img_frame_gray_900_03.svg" }
  ];
  const blogPosts = [
    {
      title: "Successful MVP Launches That Changed the Game.",
      description: "Discover the secrets behind game-changing MVP launches! From lean startups to industry giants, explore how these innovative launches disrupted markets and paved the way for success. Click to uncover the strategies that revolutionized product development.",
      image: "/images/img_rectangle_3160.png"
    },
    {
      title: "How Our AI Product Development Company is Pioneering Innovation?",
      description: "Discover how our product development company pioneers innovation. From groundbreaking technologies to creative strategies, we are shaping the future. Click to explore our journey and join us in revolutionizing industries.",
      image: "/images/img_rectangle_3160_212x372.png"
    },
    {
      title: "Optimizing E-commerce Sales with AI-Driven Product Recommendations.",
      description: "Boost your e-commerce sales with AI-powered product recommendations. Learn how smart algorithms can enhance customer experience and drive conversions. Read our blog for actionable insights!",
      image: "/images/img_rectangle_3160_1.png"
    }
  ];
  return (
    <div className="w-full min-h-screen bg-[#151a2c] overflow-x-hidden">
      {/* Background Images */}
      <div className="fixed inset-0 z-0">
        <img 
          src="/images/img_texture.png" 
          alt="Background Texture" 
          className="absolute top-0 left-0 w-full h-[600px] sm:h-[800px] md:h-[1024px] object-cover opacity-50"
        />
        <img 
          src="/images/img_group_20469.png" 
          alt="Background Pattern" 
          className="absolute top-[800px] sm:top-[1200px] md:top-[1691px] left-0 w-full h-[2000px] sm:h-[2800px] md:h-[3490px] object-cover opacity-30"
        />
      </div>
      {/* Main Content */}
      <div className="relative z-10">
        {/* Header */}
        <Header />
        {/* Hero Section */}
        <section className="relative w-full">
          {/* Background Image */}
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
            style={{ backgroundImage: "url('/images/img_group_20468.png')" }}
          />
          {/* Hero Images */}
          <div className="absolute inset-0 pointer-events-none">
            <img 
              src="/images/img_image_14.png" 
              alt="Hero Image 1" 
              className="absolute top-[100px] sm:top-[138px] left-0 w-[150px] sm:w-[200px] md:w-[278px] h-[300px] sm:h-[500px] md:h-[668px] object-contain opacity-80"
            />
            <img 
              src="/images/img_image_16.png" 
              alt="Hero Image 2" 
              className="absolute top-[150px] sm:top-[200px] md:top-[268px] left-1/2 transform -translate-x-1/2 w-[300px] sm:w-[500px] md:w-[724px] h-[250px] sm:h-[350px] md:h-[506px] object-contain opacity-90"
            />
            <img 
              src="/images/img_image_8.png" 
              alt="Hero Image 3" 
              className="absolute top-[80px] sm:top-[98px] right-0 w-[150px] sm:w-[250px] md:w-[330px] h-[150px] sm:h-[250px] md:h-[350px] object-contain opacity-80"
            />
          </div>
          <div className="relative w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 md:py-24 lg:py-32">
            <div className="flex flex-col gap-8 sm:gap-12 md:gap-16 items-center text-center">
              {/* AI Badge */}
              <div className="flex items-center gap-2 sm:gap-3 bg-transparent rounded-full px-4 sm:px-6 py-2 sm:py-3">
                <img 
                  src="/images/img_mdi_magic.svg" 
                  alt="AI Magic" 
                  className="w-3 h-3 sm:w-4 sm:h-4"
                />
                <span className="text-[12px] sm:text-[14px] md:text-[16px] font-medium text-[#ecf4bd]">
                  Introducing AI Automation
                </span>
              </div>
              {/* Main Heading */}
              <h1 className="text-[32px] sm:text-[48px] md:text-[56px] lg:text-[64px] font-semibold leading-tight">
                <span className="text-white">from </span>
                <span className="text-[#11deff]">CONCEPT</span>
                <span className="text-white"> to </span>
                <span className="text-[#4380ff]">REALITY</span>
              </h1>
              {/* Subtitle */}
              <h2 className="text-[18px] sm:text-[20px] md:text-[24px] font-normal text-[#bdf4cf] leading-relaxed max-w-4xl">
                We Engineer your Software Success & Digital Transformation.
              </h2>
              {/* Description */}
              <p className="text-[14px] sm:text-[16px] font-normal text-white leading-relaxed max-w-3xl">
                At Chromezy, we translate your ideas into market-ready solutions quickly and precisely. 
                Leveraging the power of technology and prioritizing user needs, we deliver products that 
                are both cutting-edge and user-centric.
              </p>
              {/* Statistics */}
              <div className="w-full max-w-4xl bg-transparent rounded-lg p-6 sm:p-8 md:p-10 mx-4 sm:mx-8 md:mx-16">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 md:gap-12">
                  {statistics.map((stat, index) => (
                    <StatisticCard key={index} value={stat.value} label={stat.label} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* Company Logos */}
        <section className="w-full py-12 sm:py-16 md:py-20">
          <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            {/* Top Line */}
            <div className="w-full h-[1px] bg-white-medium mb-8 sm:mb-12"></div>
            {/* Logos */}
            <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-6 md:gap-8 lg:gap-12">
              {[1, 2, 3, 4, 5, 6, 7].map((_, index) => (
                <div key={index} className="w-[80px] sm:w-[100px] md:w-[120px] lg:w-[148px] h-[40px] sm:h-[50px] md:h-[60px] lg:h-[72px]">
                  <img 
                    src="/images/img_frame_34991.png" 
                    alt={`Partner Logo ${index + 1}`} 
                    className="w-full h-full object-contain opacity-60 hover:opacity-100 transition-opacity"
                  />
                </div>
              ))}
            </div>
            {/* Bottom Line */}
            <div className="w-full h-[1px] bg-white-medium mt-8 sm:mt-12"></div>
          </div>
        </section>
        {/* Product Engineering Section */}
        <section className="relative w-full py-16 sm:py-20 md:py-24">
          {/* Background Elements */}
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-[300px] sm:w-[400px] md:w-[444px] h-[300px] sm:h-[400px] md:h-[444px] rounded-full bg-gradient-to-b from-[#085cff] to-transparent opacity-30 blur-3xl"></div>
          <div className="absolute top-1/2 right-0 w-[400px] sm:w-[500px] md:w-[638px] h-[400px] sm:h-[500px] md:h-[638px]">
            <img 
              src="/images/img_image_7.png" 
              alt="Background Decoration" 
              className="w-full h-full object-contain opacity-40"
            />
          </div>
          <div className="relative w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-8 sm:gap-12 md:gap-16">
              {/* Section Header */}
              <div className="flex flex-col gap-3 sm:gap-4">
                <h2 className="text-[28px] sm:text-[32px] md:text-[40px] font-semibold text-white uppercase leading-tight">
                  Product Engineering
                </h2>
                <p className="text-[14px] sm:text-[16px] font-normal text-white-light leading-relaxed max-w-2xl">
                  Discover the impact of bespoke digital solutions tailored precisely to your business's 
                  distinct requirements. Our experienced team of professionals ensures you receive 
                  outstanding results that consistently exceed your expectations.
                </p>
              </div>
              {/* Services Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
                {services.map((service, index) => (
                  <ServiceCard
                    key={index}
                    title={service.title}
                    description={service.description}
                    buttonText={service.buttonText}
                    backgroundColor={service.backgroundColor}
                    icon={service.icon}
                    onButtonClick={() => console.log(`Clicked ${service.title}`)}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>
        {/* Client Testimonials Section */}
        <section className="w-full py-16 sm:py-20 md:py-24">
          <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-8 sm:gap-12 md:gap-16">
              {/* Section Header */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 sm:gap-6">
                <div className="flex flex-col gap-3 sm:gap-4">
                  <h2 className="text-[28px] sm:text-[32px] md:text-[40px] font-semibold text-white uppercase leading-tight">
                    Our Happy Clients
                  </h2>
                  <p className="text-[14px] sm:text-[16px] font-normal text-white-light leading-relaxed">
                    Dummy ipsum dolor sit amet, consectetur adipiscing elit
                  </p>
                </div>
                {/* Navigation Buttons */}
                <div className="flex items-center gap-2 sm:gap-4">
                  <button className="w-8 h-8 sm:w-10 sm:h-10 bg-white-medium rounded-full flex items-center justify-center hover:bg-white-overlay transition-colors">
                    <img 
                      src="/images/img_size_large_color_default.svg" 
                      alt="Previous" 
                      className="w-4 h-4 sm:w-5 sm:h-5"
                    />
                  </button>
                  <button className="w-8 h-8 sm:w-10 sm:h-10 bg-white-medium rounded-full flex items-center justify-center hover:bg-white-overlay transition-colors">
                    <img 
                      src="/images/img_size_large_color_default_white_a700.svg" 
                      alt="Next" 
                      className="w-4 h-4 sm:w-5 sm:h-5"
                    />
                  </button>
                </div>
              </div>
              {/* Testimonials Slider */}
              <div className="overflow-x-auto">
                <div className="flex gap-4 sm:gap-6 md:gap-8 min-w-max pb-4">
                  {testimonials.map((testimonial, index) => (
                    <TestimonialCard key={index} {...testimonial} />
                  ))}
                </div>
              </div>
            </div>
          </div>
          {/* Background Decoration */}
          <div className="absolute top-1/2 right-0 w-[250px] sm:w-[300px] md:w-[350px] h-[250px] sm:h-[300px] md:h-[350px] -mt-16">
            <img 
              src="/images/img_image_7.png" 
              alt="Background Decoration" 
              className="w-full h-full object-contain opacity-30"
            />
          </div>
        </section>
        {/* Success Stories Section */}
        <section className="w-full py-16 sm:py-20 md:py-24 bg-overlay-light">
          <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 sm:gap-12 md:gap-16">
              {/* Section Header */}
              <div className="lg:col-span-1">
                <div className="flex flex-col gap-4 sm:gap-6">
                  <h2 className="text-[28px] sm:text-[32px] md:text-[40px] font-semibold text-white uppercase leading-tight max-w-xs">
                    Success Stories
                  </h2>
                  <p className="text-[14px] sm:text-[16px] font-normal text-white-light leading-relaxed">
                    Dummy ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et 
                    velit interdum, ac aliquet odio mattis.
                  </p>
                </div>
              </div>
              {/* Success Stories Grid */}
              <div className="lg:col-span-2">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
                  {successStories.slice(0, 4).map((story, index) => (
                    <SuccessStoryCard key={index} {...story} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* Technologies Section */}
        <section className="relative w-full py-16 sm:py-20 md:py-24">
          {/* Background Elements */}
          <div className="absolute top-0 left-0 w-[200px] sm:w-[300px] md:w-[364px] h-[400px] sm:h-[500px] md:h-[650px]">
            <img 
              src="/images/img_69.png" 
              alt="Background Element" 
              className="w-full h-full object-contain opacity-40"
            />
          </div>
          <div className="absolute top-1/2 right-0 w-[400px] sm:w-[500px] md:w-[638px] h-[400px] sm:h-[500px] md:h-[638px] -mt-32">
            <img 
              src="/images/img_image_7.png" 
              alt="Background Decoration" 
              className="w-full h-full object-contain opacity-30"
            />
          </div>
          <div className="relative w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 md:gap-16">
              {/* Left Column - Innovation Card */}
              <div className="flex flex-col justify-center">
                <div className="bg-gradient-to-b from-[#282e6c33] to-[#bdd5f433] rounded-[80px] p-8 sm:p-12 md:p-16 shadow-lg">
                  <div className="flex flex-col gap-6 sm:gap-8 items-center text-center">
                    <h2 className="text-[28px] sm:text-[32px] md:text-[40px] font-semibold text-white uppercase leading-tight">
                      Innovative Technologies Keeping Us Ahead
                    </h2>
                    <p className="text-[14px] sm:text-[16px] font-normal text-white-light leading-relaxed">
                      Discover the impact of bespoke digital solutions tailored precisely to your 
                      business's distinct requirements.
                    </p>
                    <div className="w-full max-w-[300px] sm:max-w-[376px] h-[250px] sm:h-[300px] md:h-[376px]">
                      <img 
                        src="/images/img_image_12.png" 
                        alt="Innovation Illustration" 
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </div>
                </div>
              </div>
              {/* Right Column - Technology Lists */}
              <div className="flex flex-col gap-6 sm:gap-8 md:gap-12 justify-center">
                {/* Web App Development */}
                <div className="flex flex-col gap-3 sm:gap-4">
                  <div className="flex items-center gap-6 sm:gap-8 md:gap-10">
                    <span className="text-[28px] sm:text-[32px] md:text-[40px] font-semibold text-white-overlay">
                      01
                    </span>
                    <div className="flex flex-col gap-3 sm:gap-4 flex-1">
                      <h3 className="text-[16px] sm:text-[18px] md:text-[20px] font-semibold text-white">
                        Web App Development
                      </h3>
                      <div className="flex flex-wrap gap-2 sm:gap-3">
                        {webTechnologies.map((tech, index) => (
                          <TechnologyButton key={index} name={tech.name} icon={tech.icon} />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                {/* Mobile App Development */}
                <div className="flex flex-col gap-3 sm:gap-4">
                  <div className="flex items-center gap-6 sm:gap-8 md:gap-10">
                    <span className="text-[28px] sm:text-[32px] md:text-[40px] font-semibold text-white-overlay">
                      02
                    </span>
                    <div className="flex flex-col gap-3 sm:gap-4 flex-1">
                      <h3 className="text-[16px] sm:text-[18px] md:text-[20px] font-semibold text-white">
                        Mobile App Development
                      </h3>
                      <div className="flex flex-wrap gap-2 sm:gap-3">
                        {mobileTechnologies.map((tech, index) => (
                          <TechnologyButton key={index} name={tech.name} icon={tech.icon} />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                {/* E-commerce */}
                <div className="flex flex-col gap-3 sm:gap-4">
                  <div className="flex items-center gap-6 sm:gap-8 md:gap-10">
                    <span className="text-[28px] sm:text-[32px] md:text-[40px] font-semibold text-white-overlay">
                      03
                    </span>
                    <div className="flex flex-col gap-3 sm:gap-4 flex-1">
                      <h3 className="text-[16px] sm:text-[18px] md:text-[20px] font-semibold text-white">
                        E-commerce
                      </h3>
                      <div className="flex flex-wrap gap-2 sm:gap-3">
                        {ecommerceTechnologies.map((tech, index) => (
                          <TechnologyButton key={index} name={tech.name} icon={tech.icon} />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                {/* Analytics */}
                <div className="flex flex-col gap-3 sm:gap-4">
                  <div className="flex items-center gap-6 sm:gap-8 md:gap-10">
                    <span className="text-[28px] sm:text-[32px] md:text-[40px] font-semibold text-white-overlay">
                      04
                    </span>
                    <div className="flex flex-col gap-3 sm:gap-4 flex-1">
                      <h3 className="text-[16px] sm:text-[18px] md:text-[20px] font-semibold text-white">
                        Analytics
                      </h3>
                      <div className="flex flex-wrap gap-2 sm:gap-3">
                        {analyticsTechnologies.map((tech, index) => (
                          <TechnologyButton key={index} name={tech.name} icon={tech.icon} />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                {/* Data & Cloud */}
                <div className="flex flex-col gap-3 sm:gap-4">
                  <div className="flex items-center gap-6 sm:gap-8 md:gap-10">
                    <span className="text-[28px] sm:text-[32px] md:text-[40px] font-semibold text-white-overlay">
                      05
                    </span>
                    <div className="flex flex-col gap-3 sm:gap-4 flex-1">
                      <h3 className="text-[16px] sm:text-[18px] md:text-[20px] font-semibold text-white">
                        Data & Cloud
                      </h3>
                      <div className="flex flex-wrap gap-2 sm:gap-3">
                        {cloudTechnologies.map((tech, index) => (
                          <TechnologyButton key={index} name={tech.name} icon={tech.icon} />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* Featured Insights Section */}
        <section className="relative w-full py-16 sm:py-20 md:py-24">
          {/* Background Decoration */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[250px] sm:w-[300px] md:w-[350px] h-[250px] sm:h-[300px] md:h-[350px]">
            <img 
              src="/images/img_image_7.png" 
              alt="Background Decoration" 
              className="w-full h-full object-contain opacity-20"
            />
          </div>
          <div className="relative w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-8 sm:gap-12 md:gap-16">
              {/* Section Header */}
              <div className="flex flex-col gap-3 sm:gap-4">
                <h2 className="text-[28px] sm:text-[32px] md:text-[40px] font-semibold text-white uppercase leading-tight">
                  Featured Insights
                </h2>
                <p className="text-[14px] sm:text-[16px] font-normal text-white-light leading-relaxed max-w-2xl">
                  Were you looking to explore a specific topic? You are in the right spot.
                </p>
              </div>
              {/* Blog Posts Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
                {blogPosts.map((post, index) => (
                  <BlogPostCard key={index} {...post} />
                ))}
              </div>
            </div>
          </div>
        </section>
        {/* Contact Section */}
        <section className="relative w-full py-16 sm:py-20 md:py-24">
          {/* Background Elements */}
          <div className="absolute bottom-0 left-0 w-[400px] sm:w-[500px] md:w-[570px] h-[400px] sm:h-[500px] md:h-[570px] rounded-full">
            <img 
              src="/images/img_gradient.png" 
              alt="Gradient Background" 
              className="w-full h-full object-contain opacity-60"
            />
          </div>
          <div className="relative w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-info-light rounded-[80px] p-6 sm:p-8 md:p-12 lg:p-16">
              <div 
                className="bg-info rounded-[80px] p-8 sm:p-12 md:p-16 lg:p-20 bg-cover bg-center"
                style={{ backgroundImage: "url('/images/img_.png')" }}
              >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 md:gap-16 items-center">
                  {/* Left Column - Contact Info */}
                  <div className="flex flex-col gap-6 sm:gap-8 items-center text-center">
                    {/* Character Illustration */}
                    <div className="w-[200px] sm:w-[250px] md:w-[320px] h-[200px] sm:h-[250px] md:h-[314px]">
                      <img 
                        src="/images/img_3d_cartoon_youn.png" 
                        alt="Contact Character" 
                        className="w-full h-full object-contain"
                      />
                    </div>
                    {/* Contact Title */}
                    <div className="flex flex-col gap-2 sm:gap-4">
                      <h2 className="text-[28px] sm:text-[32px] md:text-[40px] font-bold text-white uppercase leading-tight">
                        Contact Us
                      </h2>
                      <p className="text-[12px] sm:text-[14px] font-normal text-white text-center leading-relaxed">
                        Talk with us to know how we can make you a part of a thriving digital landscape
                      </p>
                    </div>
                    {/* Contact Details */}
                    <div className="bg-success-light rounded-xl p-4 sm:p-5 md:p-6 w-full max-w-md">
                      <div className="flex flex-col gap-4 sm:gap-5">
                        {/* Phone */}
                        <div className="flex justify-between items-center">
                          <div className="flex items-center gap-2 sm:gap-3">
                            <img 
                              src="/images/img_phone.svg" 
                              alt="Phone" 
                              className="w-5 h-5 sm:w-6 sm:h-6"
                            />
                            <span className="text-[10px] sm:text-[12px] font-normal text-white">
                              Phone
                            </span>
                          </div>
                          <span className="text-[14px] sm:text-[16px] font-semibold text-white">
                            +1 315 308 0901
                          </span>
                        </div>
                        {/* Divider */}
                        <div className="w-full h-[1px] bg-overlay-light"></div>
                        {/* Email */}
                        <div className="flex justify-between items-center">
                          <div className="flex items-center gap-2 sm:gap-3">
                            <img 
                              src="/images/img_mail.svg" 
                              alt="Email" 
                              className="w-5 h-5 sm:w-6 sm:h-6"
                            />
                            <span className="text-[10px] sm:text-[12px] font-normal text-white">
                              Email
                            </span>
                          </div>
                          <span className="text-[14px] sm:text-[16px] font-semibold text-white">
                            sales@chromezy.com
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Right Column - Contact Form */}
                  <div className="bg-light rounded-[20px] p-6 sm:p-8 md:p-10 relative">
                    {/* Form Header */}
                    <div className="flex justify-between items-start mb-6 sm:mb-8">
                      <h3 className="text-[20px] sm:text-[24px] font-semibold text-primary capitalize">
                        Let us talk!
                      </h3>
                      <div className="w-[80px] sm:w-[100px] md:w-[108px] h-[80px] sm:h-[100px] md:h-[108px]">
                        <img 
                          src="/images/img_material_symbol.png" 
                          alt="Form Icon" 
                          className="w-full h-full object-contain"
                        />
                      </div>
                    </div>
                    {/* Contact Form */}
                    <form className="flex flex-col gap-4 sm:gap-5 md:gap-6">
                      {/* Name Field */}
                      <div className="flex flex-col gap-1 sm:gap-2">
                        <label className="text-[10px] sm:text-[12px] font-normal text-primary">
                          What is your name?
                        </label>
                        <div className="bg-white-transparent rounded border-0 p-2 sm:p-3 min-h-[36px] flex items-center">
                          <img 
                            src="/images/img_blinking_cursor.svg" 
                            alt="Cursor" 
                            className="w-6 h-6 sm:w-7 sm:h-7"
                          />
                        </div>
                      </div>
                      {/* Email Field */}
                      <div className="flex flex-col gap-1 sm:gap-2">
                        <label className="text-[10px] sm:text-[12px] font-normal text-primary">
                          What is your email address?
                        </label>
                        <div className="bg-white-transparent rounded border-0 p-2 sm:p-3 min-h-[36px]"></div>
                      </div>
                      {/* Phone Field */}
                      <div className="flex flex-col gap-1 sm:gap-2">
                        <label className="text-[10px] sm:text-[12px] font-normal text-primary">
                          What is your phone number?
                        </label>
                        <div className="bg-white-transparent rounded border-0 p-2 sm:p-3 min-h-[36px]"></div>
                      </div>
                      {/* Service Field */}
                      <div className="flex flex-col gap-1 sm:gap-2">
                        <label className="text-[10px] sm:text-[12px] font-normal text-primary">
                          What are you looking for?
                        </label>
                        <div className="bg-white-transparent rounded border-0 p-2 sm:p-3 min-h-[36px]"></div>
                      </div>
                      {/* Message Field */}
                      <div className="flex flex-col gap-1 sm:gap-2">
                        <label className="text-[10px] sm:text-[12px] font-normal text-primary">
                          How can we help you?
                        </label>
                        <div className="bg-white-transparent rounded border-0 p-2 sm:p-3 min-h-[80px] sm:min-h-[104px]"></div>
                      </div>
                      {/* Submit Button */}
                      <Button
                        type="submit"
                        variant="primary"
                        size="lg"
                        className="bg-black text-white rounded-[28px] capitalize mt-4 sm:mt-6"
                        fullWidth
                      >
                        Send request
                      </Button>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* Footer */}
        <footer className="w-full bg-header py-12 sm:py-16 md:py-20">
          <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-12 sm:gap-16 md:gap-20">
              {/* Main Footer Content */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 sm:gap-12 md:gap-16">
                {/* Company Info */}
                <div className="flex flex-col gap-6 sm:gap-8">
                  {/* Logo */}
                  <div className="w-[150px] sm:w-[180px] md:w-[200px] h-[30px] sm:h-[35px] md:h-[40px]">
                    <img 
                      src="/images/img_logo_final_1.svg" 
                      alt="Chomesy Logo" 
                      className="w-full h-full object-contain"
                    />
                  </div>
                  {/* Description */}
                  <p className="text-[10px] sm:text-[12px] font-normal text-white-transparent leading-relaxed max-w-md">
                    Not just about software & Product development; we are your tech partners, crafting 
                    modern digital solutions for next-gen excellence!
                  </p>
                  {/* Legal Links */}
                  <div className="flex items-center gap-3 sm:gap-4 text-[10px] sm:text-[12px] font-normal text-white-transparent">
                    <span>Terms</span>
                    <span>|</span>
                    <button className="hover:text-white transition-colors">Privacy</button>
                  </div>
                  {/* Contact Info */}
                  <div className="flex flex-col gap-3 sm:gap-4">
                    <div className="flex items-center gap-3 sm:gap-4">
                      <img 
                        src="/images/img_phone_light_blue_a700.svg" 
                        alt="Phone" 
                        className="w-3 h-3 sm:w-4 sm:h-4"
                      />
                      <span className="text-[14px] sm:text-[16px] font-semibold text-white">
                        +1 315 308 0901
                      </span>
                    </div>
                    <div className="flex items-center gap-3 sm:gap-4">
                      <img 
                        src="/images/img_mail_light_blue_a700.svg" 
                        alt="Email" 
                        className="w-3 h-3 sm:w-4 sm:h-4"
                      />
                      <span className="text-[14px] sm:text-[16px] font-semibold text-white">
                        sales@chromezy.com
                      </span>
                    </div>
                  </div>
                </div>
                {/* Navigation Links */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-12 lg:col-span-2">
                  {/* Company Links */}
                  <div className="flex flex-col gap-4 sm:gap-6">
                    <div className="flex flex-col gap-3 sm:gap-4 py-3 sm:py-4">
                      {['Home', 'About Us', 'Career', 'Case Study'].map((item, index) => (
                        <div key={index}>
                          <div className="flex justify-between items-center">
                            <button className="text-[12px] sm:text-[14px] font-normal text-white-transparent hover:text-white transition-colors">
                              {item}
                            </button>
                            <img 
                              src="/images/img_frame_white_a700_12x12.svg" 
                              alt="Arrow" 
                              className="w-2 h-2 sm:w-3 sm:h-3"
                            />
                          </div>
                          {index < 3 && <div className="w-full h-[1px] bg-white-light mt-3 sm:mt-4"></div>}
                        </div>
                      ))}
                    </div>
                    <div className="py-1 sm:py-2">
                      <div className="flex justify-between items-center">
                        <span className="text-[16px] sm:text-[20px] font-semibold text-white">
                          Join the Team
                        </span>
                        <img 
                          src="/images/img_frame_white_a700_12x12.svg" 
                          alt="Arrow" 
                          className="w-2 h-2 sm:w-3 sm:h-3"
                        />
                      </div>
                    </div>
                  </div>
                  {/* Services Links */}
                  <div className="flex flex-col gap-4 sm:gap-6">
                    <div className="flex flex-col gap-3 sm:gap-4 py-3 sm:py-4">
                      {['AI', 'MVP', 'SaaS', 'E-commerce'].map((item, index) => (
                        <div key={index}>
                          <div className="flex justify-between items-center">
                            <button className="text-[12px] sm:text-[14px] font-normal text-white-transparent hover:text-white transition-colors">
                              {item}
                            </button>
                            <img 
                              src="/images/img_frame_white_a700_12x12.svg" 
                              alt="Arrow" 
                              className="w-2 h-2 sm:w-3 sm:h-3"
                            />
                          </div>
                          {index < 3 && <div className="w-full h-[1px] bg-white-light mt-3 sm:mt-4"></div>}
                        </div>
                      ))}
                    </div>
                    <div className="py-1 sm:py-2">
                      <div className="flex justify-between items-center">
                        <span className="text-[16px] sm:text-[20px] font-semibold text-accent">
                          Work with us
                        </span>
                        <img 
                          src="/images/img_frame_white_a700_12x12.svg" 
                          alt="Arrow" 
                          className="w-2 h-2 sm:w-3 sm:h-3"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Footer Bottom */}
              <div className="flex flex-col gap-4 sm:gap-6">
                {/* Divider */}
                <div className="w-full h-[1px] bg-white-overlay"></div>
                {/* Copyright and Social */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 sm:gap-6">
                  {/* Copyright */}
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-[10px] sm:text-[12px] font-normal text-white-transparent">
                    <span>Copyright © 2024</span>
                    <span>|</span>
                    <span>Chromezy, All Rights Reserved</span>
                    <span>|</span>
                    <span>
                      Designed by <span className="underline">PairaLabs</span>
                    </span>
                  </div>
                  {/* Social Links */}
                  <div className="flex items-center gap-3 sm:gap-4">
                    <span className="text-[10px] sm:text-[12px] font-normal text-white-transparent">
                      Connect with us:
                    </span>
                    <div className="flex items-center gap-3 sm:gap-4">
                      <img 
                        src="/images/img_frame_white_a700_24x24.svg" 
                        alt="Social 1" 
                        className="w-5 h-5 sm:w-6 sm:h-6 hover:opacity-80 transition-opacity cursor-pointer"
                      />
                      <img 
                        src="/images/img_frame_24x24.svg" 
                        alt="Social 2" 
                        className="w-5 h-5 sm:w-6 sm:h-6 hover:opacity-80 transition-opacity cursor-pointer"
                      />
                      <img 
                        src="/images/img_frame_4.svg" 
                        alt="Social 3" 
                        className="w-5 h-5 sm:w-6 sm:h-6 hover:opacity-80 transition-opacity cursor-pointer"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}