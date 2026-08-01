import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { syncLeadToCRM } from '../utils/syncLeads';
import {
  ShieldCheck, GraduationCap, Heart, Star, ChevronDown, CheckCircle, Trophy, CheckCircle2,
  Quote, Maximize2, X, Send, Award, Calendar, Landmark, Coins,
  TrendingUp, Sparkles, AlertCircle, Play, ChevronRight, ChevronLeft, Users,
  Percent, FileText, Check, Shield, Zap, Target, BookOpen, MapPin, Phone, Mail,
  Clock, Share2, Eye, Handshake
} from 'lucide-react';
import CardSlider from '../components/CardSlider';
import portraitImg from '../assets/rahul-portrait.jpeg';
import awardImg from '../assets/rahul-award.jpeg';
import awardWideImg from '../assets/rahul-award-wide.jpg';
import eventImg from '../assets/rahul-event.jpeg';
import licLogo from '../assets/LIC1.png';
import iciciLogo from '../assets/ICICI2.png';
import starLogo from '../assets/STAR3.png';
import licHflLogo from '../assets/LIC HFL4.png';
import dnsBankLogo from '../assets/DNS BANK5.png';

const associates = [
  { name: "LIC", src: licLogo },
  { name: "ICICI Lombard", src: iciciLogo },
  { name: "Star Health", src: starLogo },
  { name: "LIC HFL", src: licHflLogo },
  { name: "DNS Bank", src: dnsBankLogo },
];

const CHECKUP_QUESTIONS = [
  { text: "Do you have life insurance coverage of at least 10 times your annual income?", icon: ShieldCheck },
  { text: "Do you know how much monthly income you will need after retirement?", icon: Trophy },
  { text: "Have you estimated the total cost of your children's education & marriage?", icon: Award },
  { text: "Does your family have at least ₹5 lakh health insurance cover?", icon: Heart },
  { text: "Will all your loans be paid off if something happens to you?", icon: ShieldCheck },
  { text: "Can your family manage monthly expenses for 6 months without any income?", icon: AlertCircle },
  { text: "Do you regularly invest for your long-term financial goals?", icon: Trophy },
  { text: "Are you confident that your current investments will meet your future needs?", icon: Award },
  { text: "Do you have an emergency fund equal to 6 months of expenses?", icon: AlertCircle },
  { text: "Do you have a written financial plan guided by a professional advisor?", icon: CheckCircle2 }
];

export default function Home({ onOpenModal }) {
  const [activeFaq, setActiveFaq] = useState(null);
  const [activeBtn, setActiveBtn] = useState(1);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [lightboxImg, setLightboxImg] = useState(null);
  const [activeJourneyStep, setActiveJourneyStep] = useState(0);

  // Multi-step Checkup Form State
  const [checkupQIndex, setCheckupQIndex] = useState(0);
  const [checkupAnswers, setCheckupAnswers] = useState(Array(10).fill(null));
  const [checkupShowDetails, setCheckupShowDetails] = useState(false);
  const [checkupShowResults, setCheckupShowResults] = useState(false);
  const [checkupUserData, setCheckupUserData] = useState({ name: '', ageCategory: '', incomeRange: '' });
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const [toastMessage, setToastMessage] = useState('');

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage('');
    }, 3000);
  };

  const handleShare = async (e, item, type = 'service') => {
    e.preventDefault();
    e.stopPropagation();

    const hash = encodeURIComponent(item.title.replace(/\s+/g, '-').toLowerCase());
    const shareUrl = `${window.location.origin}/${type === 'blog' ? 'blog' : 'services'}#${hash}`;
    const shareText = `Check out ${item.title}: ${item.desc || ''}`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: item.title,
          text: shareText,
          url: shareUrl
        });
        showToast('Shared successfully!');
        return;
      } catch (err) {
        if (err.name !== 'AbortError') {
          console.error('Error sharing:', err);
        } else {
          return;
        }
      }
    }

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(shareUrl);
        showToast('Link copied to clipboard!');
      } else {
        throw new Error('Clipboard API not available');
      }
    } catch (err) {
      try {
        const textArea = document.createElement('textarea');
        textArea.value = shareUrl;
        textArea.style.position = 'fixed';
        textArea.style.opacity = '0';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        const successful = document.execCommand('copy');
        document.body.removeChild(textArea);
        if (successful) {
          showToast('Link copied to clipboard!');
        } else {
          throw new Error('execCommand copy failed');
        }
      } catch (fallbackErr) {
        console.error('Fallback copy failed:', fallbackErr);
        window.prompt('Copy link to share:', shareUrl);
      }
    }
  };

  // SIP Calculator State
  const [sipAmount, setSipAmount] = useState(10000);
  const [expectedReturn, setExpectedReturn] = useState(12);
  const [sipYears, setSipYears] = useState(15);
  const [calcResults, setCalcResults] = useState({ invested: 0, returns: 0, total: 0 });

  // Recalculate SIP
  useEffect(() => {
    const P = sipAmount;
    const i = (expectedReturn / 12) / 100;
    const n = sipYears * 12;

    const total = P * (((Math.pow(1 + i, n) - 1) / i) * (1 + i));
    const invested = P * n;
    const returns = total - invested;

    setCalcResults({
      invested: Math.round(invested),
      returns: Math.round(returns),
      total: Math.round(total)
    });
  }, [sipAmount, expectedReturn, sipYears]);

  // Mobile testimonial index and autoplay
  const [mobileIndex, setMobileIndex] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => {
      setMobileIndex((prev) => (prev + 1) % 6);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  // Swipe support for mobile testimonial slider
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);

  const handleTouchStart = (e) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) {
      setMobileIndex((prev) => (prev + 1) % 6);
    } else if (isRightSwipe) {
      setMobileIndex((prev) => (prev - 1 + 6) % 6);
    }
    setTouchStart(null);
    setTouchEnd(null);
  };

  // Testimonials intersection observer for scroll animation (animates once)
  const testimonialSectionRef = useRef(null);
  const [testimonialSectionInView, setTestimonialSectionInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTestimonialSectionInView(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (testimonialSectionRef.current) {
      observer.observe(testimonialSectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleCheckupAnswer = (val) => {
    const nextAnswers = [...checkupAnswers];
    nextAnswers[checkupQIndex] = val;
    setCheckupAnswers(nextAnswers);

    if (checkupQIndex < 9) {
      setCheckupQIndex(prev => prev + 1);
    } else {
      setCheckupShowDetails(true);
    }
  };

  const handleCheckupBack = () => {
    if (checkupShowDetails) {
      setCheckupShowDetails(false);
    } else if (checkupQIndex > 0) {
      setCheckupQIndex(prev => prev - 1);
    }
  };

  const onCheckupDetailsSubmit = (data) => {
    setCheckupUserData(data);
    setCheckupShowDetails(false);
    setCheckupShowResults(true);

    const score = checkupAnswers.filter(a => a === true).length * 10;
    const timestampId = Date.now();
    const fullName = (data.name || data.fullName || '').trim();
    const service = `Financial Health Checkup (Score: ${score}/100)`;

    const payload = {
      fullName: fullName,
      name: fullName,
      phone: data.phone || data.mobile || '',
      mobile: data.phone || data.mobile || '',
      email: data.email || '',
      serviceRequired: service,
      service: service,
      timestamp: timestampId,
      type: 'Checkup',
      notes: `Financial Health Checkup Score: ${score}/100 | Age: ${data.ageCategory || 'N/A'} | Income: ${data.incomeRange || 'N/A'}`
    };

    syncLeadToCRM(payload);
  };

  const resetCheckupQuiz = () => {
    setCheckupQIndex(0);
    setCheckupAnswers(Array(10).fill(null));
    setCheckupShowDetails(false);
    setCheckupShowResults(false);
    setCheckupUserData({ name: '', ageCategory: '', incomeRange: '' });
  };

  const calculatedCheckupScore = checkupAnswers.filter(a => a === true).length * 10;

  // Recommendations for questions where user answered "No"
  const checkupRecommendations = [
    { text: "Do you have life insurance coverage of at least 10 times your annual income?", recommendation: "Term life cover of 10x income is crucial to protect your family's future." },
    { text: "Do you know how much monthly income you will need after retirement?", recommendation: "You should estimate your post-retirement monthly expenses adjusting for inflation." },
    { text: "Have you estimated the total cost of your children's education & marriage?", recommendation: "Calculate and start investing specifically for children's future education and marriage." },
    { text: "Does your family have at least ₹5 lakh health insurance cover?", recommendation: "Ensure your family is protected with a health insurance policy of at least ₹5 lakhs." },
    { text: "Will all your loans be paid off if something happens to you?", recommendation: "Safeguard your family against outstanding debt using liability/loan protection insurance." },
    { text: "Can your family manage monthly expenses for 6 months without any income?", recommendation: "Create an emergency fund or cash reserve to handle sudden income stops." },
    { text: "Do you regularly invest for your long-term financial goals?", recommendation: "Start systematic long-term investing (SIPs) to capture compounding." },
    { text: "Are you confident that your current investments will meet your future needs?", recommendation: "Review your existing asset mix to ensure it aligns with future financial targets." },
    { text: "Do you have an emergency fund equal to 6 months of expenses?", recommendation: "Maintain a separate liquid emergency fund of at least 6 months of expenses." },
    { text: "Do you have a written financial plan guided by a professional advisor?", recommendation: "Get a written financial plan drafted by a certified professional advisor." }
  ].map((q, idx) => {
    if (checkupAnswers[idx] === false) {
      return q.recommendation;
    }
    return null;
  }).filter(Boolean);

  let checkupStatus = "Warning";
  let checkupStatusColor = "bg-red-600 text-white";
  let checkupCircleColor = "bg-red-600";
  let checkupRiskText = "High financial risk detected. Immediate financial planning is strongly recommended.";

  if (calculatedCheckupScore >= 80) {
    checkupStatus = "Excellent";
    checkupStatusColor = "bg-emerald-600 text-white";
    checkupCircleColor = "bg-emerald-600";
    checkupRiskText = "Low financial risk. Your financial foundations are exceptionally strong.";
  } else if (calculatedCheckupScore >= 50) {
    checkupStatus = "Needs Improvement";
    checkupStatusColor = "bg-amber-500 text-white";
    checkupCircleColor = "bg-amber-500";
    checkupRiskText = "Moderate financial risk detected. Review recommendations to improve your score.";
  }

  const testimonials = [
    {
      name: "Dr. Shriniketan Kale",
      role: "Oncologist",
      text: "We medical professionals too need to manage large cashflow for our financial security. Rahul has clear concepts for professional indemnity, income replacement for family and retirement cashflow.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120&h=120",
      youtubeLink: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
    },
    {
      name: "Mrs. Samprada Bidkar",
      role: "Govt. Officer, DIO Nashik",
      text: "It was really wonderful to plan my retirement cashflow with Rahul's principled guidance. He has helped me to plan my family pension system akin to pre 2004 government pension. Now I have no tension.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120&h=120",
      youtubeLink: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
    },
    {
      name: "Mr. Mahesh Patil",
      role: "Industrialist",
      text: "Financial planning needs after sales services like renewal, loans and claims. Rahul Kulkarni has great acumen for this and has helped our industry in settling claims.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=120&h=120",
      youtubeLink: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
    },
    {
      name: "Mr. Sumit Kulkarni",
      role: "Cognizant IT Professional",
      text: "I was really unplanned with big salary and company facility. Mr. Rahul Kulkarni conceptually helped to secure my early retirement, lifestyle and replace income.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=120&h=120",
      youtubeLink: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
    },
    {
      name: "Arun Kumbhar",
      role: "Development Officer LIC",
      text: "Rahul has great love for learning & very serious about handling customers money. He is great motivator for my team adviser. He has developed own office with staff and infrastructure for long term customer care.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=120&h=120",
      youtubeLink: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
    },
    {
      name: "Prof. Dr. Rahul Sakpal",
      role: "MD Pathologist",
      text: "Family health insurance is must for medical emergencies. Rahul has helped me to secure and service my health claim in right way.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=120&h=120",
      youtubeLink: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
    }
  ];

  const faqs = [
    {
      q: "When is the right time to start retirement planning?",
      a: "The earlier you start, the more you can benefit from the power of compound growth. Ideally, retirement planning should begin between the ages of 25 and 30. However, even if you're starting late, the best time to start is now."
    },
    {
      q: "Are there any tax benefits in retirement planning?",
      a: "Yes, many retirement plans such as the National Pension System (NPS), Public Provident Fund (PPF), pension plans, and life insurance-based retirement options offer tax benefits under Section 80C of the Income Tax Act. These benefits can help you save taxes while building a secure retirement fund."
    },
    {
      q: "Is retirement planning possible even if my income is low?",
      a: "Absolutely! Retirement planning is important for everyone. Whether your income is low or high, a proper customized plan can be created to help you invest an affordable amount and secure your future."
    },
    {
      q: "Is this service available online, or do I need to visit in person?",
      a: "This service is 100% online. There is no need to travel or visit anywhere. You can receive planning and consultation through Zoom or phone calls. No matter where you are, we're here to help you."
    },
    {
      q: "If I already have a policy, do I still need a new plan?",
      a: "Even if you already have a policy, it is important to review it. Not every policy is suitable for retirement planning. We analyze your existing policy and help you determine whether it is sufficient or if you need a new retirement plan."
    }
  ];

  const journeySteps = [
    {
      step: "01",
      title: "Understand Goals",
      desc: "An in-depth consultation aligning on educational aspirations, retirement target dates, and debt protections.",
      detail: "We focus on real numbers, understanding what age you seek retirement, and what liabilities require immediate shields."
    },
    {
      step: "02",
      title: "Financial Analysis",
      desc: "Audit of current term limits, tax brackets, and active high-cost policies to detect coverage gaps.",
      detail: "Many clients discover they are underinsured. We model your inflation adjustments to build a realistic timeline."
    },
    {
      step: "03",
      title: "Strategy Planning",
      desc: "Design of a customized asset allocation timeline utilizing term protection, SIPs, and annuities.",
      detail: "No product pitch. We design a clean ratio model outlining precisely how much capital maps to safety, growth, and cashflow."
    },
    {
      step: "04",
      title: "Implementation",
      desc: "Seamless setup of coverage policies, tax-saving schemes, and automated direct fund SIPs.",
      detail: "We handle 100% of the paperwork, coordination with institutional providers, and active KYC declarations."
    },
    {
      step: "05",
      title: "Ongoing Support",
      desc: "Dedicated support hotline for claims settlement assistance and annual target re-balancing reviews.",
      detail: "You get a dedicated point of contact. If claims occur, our team takes charge of hospital desk submissions directly."
    }
  ];

  const galleryImages = [
    { src: portraitImg, caption: "Rahul Kulkarni - Thumbs Up Portrait", type: "Featured Portrait", pos: "object-top" },
    { src: awardImg, caption: "National Award Recognition Plaque", type: "Awards", pos: "object-top" },
    { src: eventImg, caption: "LIC Chairman's Club Ceremony On-stage Showcase", type: "Success Wall", pos: "object-center" }
  ];
  const services = [
    {
      icon: Target,
      title: "Customised Planning",
      desc: "Tailored wealth strategies and asset allocations aligned with your unique family milestones and risk profiles.",
      colorTheme: {
        iconBg: "bg-indigo-50 text-indigo-500",
        headingHover: "group-hover:text-indigo-650",
        borderHover: "hover:border-indigo-500/30 hover:shadow-[0_15px_35px_rgba(99,102,241,0.06)]"
      }
    },
    {
      icon: Heart,
      title: "Health Insurance Planning",
      desc: "High-limit medical floaters, critical illness buffers, and cash-free claim settlement coordinate.",
      colorTheme: {
        iconBg: "bg-red-50 text-red-500",
        headingHover: "group-hover:text-red-650",
        borderHover: "hover:border-red-500/30 hover:shadow-[0_15px_35px_rgba(239,68,68,0.06)]"
      }
    },
    {
      icon: Landmark,
      title: "Retirement Planning",
      desc: "Lock guaranteed annuity payouts for life using tax-saving options to maintain full independence.",
      colorTheme: {
        iconBg: "bg-amber-50 text-amber-500",
        headingHover: "group-hover:text-amber-650",
        borderHover: "hover:border-amber-500/30 hover:shadow-[0_15px_35px_rgba(245,158,11,0.06)]"
      }
    },
    {
      icon: TrendingUp,
      title: "Investment Planning",
      desc: "Systematic Investment Plans (SIP) mapping capital to long-term index targets.",
      colorTheme: {
        iconBg: "bg-sky-50 text-sky-500",
        headingHover: "group-hover:text-sky-650",
        borderHover: "hover:border-sky-500/30 hover:shadow-[0_15px_35px_rgba(14,165,233,0.06)]"
      }
    },
    {
      icon: Coins,
      title: "Tax Planning",
      desc: "Optimize capital declarations under Sec 80C, 80D, and 10(10D) to legally retain high yields.",
      colorTheme: {
        iconBg: "bg-yellow-50 text-yellow-600",
        headingHover: "group-hover:text-yellow-650",
        borderHover: "hover:border-yellow-500/30 hover:shadow-[0_15px_35px_rgba(234,179,8,0.06)]"
      }
    },
    {
      icon: GraduationCap,
      title: "Child Education Planning",
      desc: "Establish educational trusts matching inflation milestones, securing tuition reserves.",
      isPremium: true,
      colorTheme: {
        iconBg: "bg-rose-50 text-rose-500",
        headingHover: "group-hover:text-rose-650",
        borderHover: "hover:border-rose-500/30 hover:shadow-[0_15px_35px_rgba(239,70,111,0.06)]"
      }
    },
    {
      icon: "WC",
      title: "Wealth Creation",
      desc: "High-net-worth preservation models, re-balancing strategies, and sovereign debt assets allocation mapping.",
      isGold: true,
      colorTheme: {
        iconBg: "bg-amber-50 text-amber-600",
        headingHover: "group-hover:text-amber-650",
        borderHover: "hover:border-amber-500/30 hover:shadow-[0_15px_35px_rgba(245,158,11,0.06)]"
      }
    },
    {
      icon: Target,
      title: "Financial Goal Planning",
      desc: "Comprehensive safety-to-growth ratio design matching custom family timeline targets.",
      colorTheme: {
        iconBg: "bg-violet-50 text-violet-500",
        headingHover: "group-hover:text-violet-650",
        borderHover: "hover:border-violet-500/30 hover:shadow-[0_15px_35px_rgba(139,92,246,0.06)]"
      }
    }
  ];

  const renderServiceCard = (service, idx) => {
    const IconComponent = service.icon;
    const isCustomIcon = typeof service.icon === 'string';
    const theme = service.colorTheme;

    return (
      <div className={`w-80 md:w-96 min-h-[290px] bg-white dark:bg-slate-800 p-8 rounded-3xl border flex flex-col justify-between group transition-all duration-300 shadow-md hover:shadow-2xl hover:-translate-y-2 ${theme.borderHover} ${service.isGold ? 'border-amber-400/80 shadow-amber-500/5' : 'border-slate-200 dark:border-slate-700'
        } ${service.isPremium ? 'bg-gradient-to-br from-blue-50/60 to-white dark:from-slate-800 dark:to-slate-800' : ''}`}>
        <div>
          <div className={`h-13 w-13 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform mb-6 font-extrabold text-sm shadow-sm ${theme.iconBg}`}>
            {isCustomIcon ? <span className="text-lg font-black">{service.icon}</span> : <IconComponent className="h-6.5 w-6.5" />}
          </div>
          <h3 className={`font-sans text-xl md:text-2xl font-extrabold text-slate-900 dark:text-white mb-3 transition-colors ${theme.headingHover}`}>{service.title}</h3>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
            {service.desc}
          </p>
        </div>
        <div className="flex items-center justify-between w-full mt-6 pt-4 border-t border-slate-100 dark:border-slate-700">
          <button
            type="button"
            onClick={(e) => handleShare(e, service, 'services')}
            className="text-xs font-extrabold text-slate-600 dark:text-slate-400 hover:text-blue-700 dark:hover:text-blue-400 inline-flex items-center gap-1.5 uppercase cursor-pointer"
            title="Share Service"
          >
            <Share2 className="h-4 w-4" />
            Share
          </button>
          <Link to="/services" className="text-xs font-extrabold text-blue-700 dark:text-blue-400 group-hover:translate-x-1.5 transition-transform inline-flex items-center gap-1 uppercase tracking-wide">
            Explore <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    );
  };


  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 90, damping: 14 } }
  };

  const pillarsContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
      }
    }
  };

  const pillarsCardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15
      }
    }
  };

  const mvvContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const missionVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const visionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const valuesVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const statsContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const statsCardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="relative min-h-screen pt-20"
    >

      {/* 1. HERO SECTION */}
      <section className="relative w-full flex flex-col lg:flex-row lg:min-h-[650px] overflow-hidden bg-[#FAF8F5]">
        {/* Full-bleed Widescreen Banner Image */}
        <div className="relative w-full lg:absolute lg:inset-0 lg:z-0 lg:h-full lg:w-full order-2 lg:order-none px-6 sm:px-12 lg:px-0 pb-12 lg:pb-0">
          <div className="w-full aspect-[2/3] max-w-sm mx-auto lg:max-w-none lg:aspect-auto lg:h-full rounded-3xl lg:rounded-none overflow-hidden shadow-lg lg:shadow-none border border-slate-200 bg-white dark:bg-slate-800 p-3 lg:p-0 lg:border-none lg:bg-transparent">
            <picture className="w-full h-full">
              <source media="(min-width: 1024px)" srcSet={awardWideImg} />
              <img
                src={awardImg}
                alt="Rahul Kulkarni Award Recognition Banner"
                className="w-full h-full object-cover object-top lg:object-[85%_0%] lg:scale-[1.04] lg:origin-center rounded-2xl lg:rounded-none"
                loading="lazy"
              />
            </picture>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-6 sm:px-12 lg:px-16 xl:px-24 w-full relative z-10 pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-16 order-1 lg:order-none">
          {/* Content container — hero-light-section pins text to dark regardless of dark mode */}
          <div className="hero-light-section force-light-section w-full lg:w-[55%]">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6 lg:space-y-8"
            >
              {/* Premium pill badge */}
              <div className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full border-2 border-emerald-600/30 bg-emerald-50 dark:bg-slate-800 backdrop-blur-md shadow-md animate-float-badge max-w-full mt-2">
                <span className="live-pulse-dot shrink-0"></span>
                <Sparkles className="h-4.5 w-4.5 text-amber-500 shrink-0" />
                <span className="text-sm sm:text-base font-black tracking-wide text-emerald-950 dark:text-emerald-100 uppercase">
                  Premium Financial Brand
                </span>
              </div>
              <h1 className="font-sans text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white leading-[1.12] tracking-tight">
                <span className="text-gradient-emerald">Secure</span> Your Family's Future <br className="hidden sm:inline" />
                With <span className="text-gradient-gold">Smart</span> Insurance Planning
              </h1>

              <p className="text-base sm:text-lg lg:text-xl text-slate-700 dark:text-slate-200 max-w-xl leading-relaxed font-medium">
                Expert advice on Term Life Insurance, Retirement Cashflow, SIP Wealth Creation & 100% Cashless Health Insurance.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-4 pt-3">
                <motion.button
                  whileHover={{ scale: 1.04, boxShadow: "0 15px 30px -5px rgba(4, 120, 87, 0.4)" }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => { setActiveBtn(1); onOpenModal(); }}
                  className={`rounded-xl px-8 py-4 text-sm font-extrabold tracking-wider uppercase shadow-xl transition-all duration-300 cursor-pointer ${activeBtn === 1
                    ? 'bg-gradient-to-r from-emerald-700 via-emerald-800 to-emerald-900 text-white border border-emerald-700'
                    : 'bg-white text-emerald-900 border-2 border-emerald-700 shadow-md hover:bg-emerald-700 hover:text-white'
                    }`}
                >
                  Book Free Consultation
                </motion.button>
                <motion.a
                  whileHover={{ scale: 1.04, boxShadow: "0 15px 30px -5px rgba(217, 119, 6, 0.3)" }}
                  whileTap={{ scale: 0.97 }}
                  href="#checkup-section"
                  onClick={() => setActiveBtn(2)}
                  className={`rounded-xl px-8 py-4 text-sm font-extrabold tracking-wider uppercase flex items-center justify-center shadow-md cursor-pointer transition-all duration-300 ${activeBtn === 2
                    ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-white border border-amber-500 shadow-xl'
                    : 'bg-white text-slate-800 border-2 border-slate-300 hover:border-amber-500 hover:text-amber-600'
                    }`}
                >
                  Financial Health Checkup
                </motion.a>
              </div>

              {/* Badges with individual icons and stacked text */}
              <div className="grid grid-cols-3 gap-3 sm:gap-x-8 sm:gap-y-4 pt-6 border-t border-slate-300/60 max-w-xl">
                <div className="flex flex-col sm:flex-row items-center text-center sm:text-left gap-2 sm:gap-3">
                  <div className="p-2.5 rounded-2xl bg-emerald-100 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 shadow-inner">
                    <Clock className="h-6 w-6 sm:h-7 sm:w-7 shrink-0" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white leading-none">18+ Years</span>
                    <span className="text-[10px] sm:text-[11px] text-slate-600 dark:text-slate-400 uppercase tracking-wider font-bold mt-1">Experience</span>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row items-center text-center sm:text-left gap-2 sm:gap-3">
                  <div className="p-2.5 rounded-2xl bg-teal-100 dark:bg-teal-950/50 text-teal-700 dark:text-teal-300 shadow-inner">
                    <Users className="h-6 w-6 sm:h-7 sm:w-7 shrink-0" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white leading-none">1,000+</span>
                    <span className="text-[10px] sm:text-[11px] text-slate-600 dark:text-slate-400 uppercase tracking-wider font-bold mt-1">Protected Families</span>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row items-center text-center sm:text-left gap-2 sm:gap-3">
                  <div className="p-2.5 rounded-2xl bg-amber-100 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400 shadow-inner">
                    <Award className="h-6 w-6 sm:h-7 sm:w-7 shrink-0" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white leading-none">MDRT USA</span>
                    <span className="text-[10px] sm:text-[11px] text-slate-600 dark:text-slate-400 uppercase tracking-wider font-bold mt-1">Qualified Member</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. OUR ASSOCIATES SECTION (Single Row Animated Marquee) */}
      <section className="py-10 bg-[#FAF8F5] dark:bg-slate-900 border-y border-slate-200/60 dark:border-slate-800 relative overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-7xl h-36 bg-emerald-500/5 blur-3xl pointer-events-none" />

        {/* Heading */}
        <motion.div
          className="text-center mb-6 px-4 relative z-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <span className="text-sm font-extrabold tracking-widest text-emerald-700 dark:text-emerald-400 uppercase">Trusted Alliances</span>
          <h2 className="font-sans text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-1">Our Esteemed Associates</h2>
          <motion.div
            className="mx-auto mt-3 h-1.5 bg-gradient-to-r from-emerald-600 to-amber-500 rounded-full"
            initial={{ width: 0 }}
            whileInView={{ width: 64 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
          />
        </motion.div>

        {/* Continuous scrolling marquee — Single smooth row */}
        <div className="relative w-full overflow-hidden">
          {/* Left fade edge */}
          <div className="absolute left-0 top-0 bottom-0 w-24 sm:w-36 z-20 bg-gradient-to-r from-[#FAF8F5] dark:from-slate-900 to-transparent pointer-events-none" />
          {/* Right fade edge */}
          <div className="absolute right-0 top-0 bottom-0 w-24 sm:w-36 z-20 bg-gradient-to-l from-[#FAF8F5] dark:from-slate-900 to-transparent pointer-events-none" />

          <div
            className="associates-track flex items-center gap-6 w-max py-2"
            style={{
              animation: 'ticker-slide 35s linear infinite',
            }}
          >
            {[...associates, ...associates].map((logo, idx) => (
              <motion.div
                key={idx}
                whileHover={{
                  y: -6,
                  scale: 1.05,
                  boxShadow: '0 16px 35px -5px rgba(4,120,87,0.2)',
                  borderColor: '#047857',
                  transition: { type: 'spring', stiffness: 300, damping: 20 },
                }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center justify-center w-[250px] sm:w-[270px] h-[130px] p-4 bg-white dark:bg-slate-800/90 border-2 border-slate-200/80 dark:border-slate-700/60 rounded-2xl shadow-md cursor-pointer shrink-0 overflow-hidden group transition-all"
              >
                <img
                  src={logo.src}
                  alt={logo.name}
                  className="w-full h-full object-contain object-center block group-hover:scale-105 transition-transform"
                  loading="lazy"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>




      {/* 3. ABOUT RAHUL KULKARNI (Storytelling layout & timeline) */}
      <section className="py-24 bg-[#FAF8F5]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">

            {/* Left Column Story */}
            <div className="lg:col-span-6 space-y-6">
              <span className="text-sm font-extrabold tracking-widest text-emerald-700 dark:text-emerald-400 uppercase">Who I Am</span>
              <h2 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white leading-tight">
                Crafting Roadmaps to <span className="text-gradient-emerald">Financial Freedom</span>
              </h2>
              <p className="text-base sm:text-lg lg:text-xl text-slate-700 dark:text-slate-200 leading-relaxed font-normal">
                I started my career as a media professional with Satyavedh Magazine and Akashwani, before transitioning to Financial Welfare Planning under the guidance of Mr. Arun Kumbhar. With over 18 years of experience, I specialize in securing family lifestyles, retirement cashflows, and industrial risk management.
              </p>

              {/* Vision, Mission & Values Section */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={mvvContainerVariants}
                className="glass-card p-6 rounded-3xl border-2 border-slate-200 dark:border-slate-700/60 mt-6 shadow-md"
              >
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:divide-x sm:divide-slate-200 dark:sm:divide-slate-700">
                  {/* Vision Column */}
                  <div className="flex flex-col items-center text-center px-2">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-100 dark:bg-indigo-950/40 text-indigo-600 mb-3 shadow-inner">
                      <Eye className="h-6 w-6" />
                    </div>
                    <h4 className="font-sans text-base sm:text-lg font-extrabold text-indigo-700 dark:text-indigo-400 leading-none mb-1.5">Vision</h4>
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed font-bold">
                      Dignity & Lifestyle Protection
                    </p>
                  </div>

                  {/* Mission Column */}
                  <div className="flex flex-col items-center text-center px-2 sm:pl-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-100 dark:bg-rose-950/40 text-rose-600 mb-3 shadow-inner">
                      <Target className="h-6 w-6" />
                    </div>
                    <h4 className="font-sans text-base sm:text-lg font-extrabold text-rose-700 dark:text-rose-400 leading-none mb-1.5">Mission</h4>
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed font-bold">
                      Financial Literacy
                    </p>
                  </div>

                  {/* Core Values Column */}
                  <div className="flex flex-col items-center text-center px-2 sm:pl-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 mb-3 shadow-inner">
                      <Handshake className="h-6 w-6" />
                    </div>
                    <h4 className="font-sans text-base sm:text-lg font-extrabold text-emerald-700 dark:text-emerald-400 leading-none mb-1.5">Core Values</h4>
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed font-bold">
                      Risk Assessments, Customised Planning & Servicing
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Right Column Career Timeline */}
            <div className="lg:col-span-6 bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
              <h3 className="font-serif text-xl font-bold text-slate-800 mb-6">Professional Journey</h3>

              <div className="space-y-6 relative before:absolute before:left-6 before:top-2 before:bottom-2 before:w-[1px] before:bg-slate-200">
                {/* 2015 */}
                <div className="flex gap-6 relative items-start">
                  <div className="h-7 w-12 rounded-full bg-gold-500 text-white font-mono text-[10px] font-bold flex items-center justify-center shrink-0 shadow-md">
                    2015
                  </div>
                  <div>
                    <h4 className="font-serif text-sm font-bold text-slate-800">Youngest LIC Galaxy Club Member</h4>
                    <p className="text-[11px] text-slate-500 mt-1">Achieved elite status as the youngest member in the region, managing complex wealth portfolios.</p>
                  </div>
                </div>

                {/* 2019 */}
                <div className="flex gap-6 relative items-start">
                  <div className="h-7 w-12 rounded-full bg-primary text-white font-mono text-[10px] font-bold flex items-center justify-center shrink-0 shadow-md">
                    2019
                  </div>
                  <div>
                    <h4 className="font-serif text-sm font-bold text-slate-800">MDRT USA Recognition</h4>
                    <p className="text-[11px] text-slate-500 mt-1">Inducted into the Million Dollar Round Table (USA) for peak compliance standards.</p>
                  </div>
                </div>

                {/* 2022 */}
                <div className="flex gap-6 relative items-start">
                  <div className="h-7 w-12 rounded-full bg-primary text-white font-mono text-[10px] font-bold flex items-center justify-center shrink-0 shadow-md">
                    2022
                  </div>
                  <div>
                    <h4 className="font-serif text-sm font-bold text-slate-800">Financial Journey Starts</h4>
                    <p className="text-[11px] text-slate-500 mt-1">Began LIC advisory in Pune with a focus on term protection and claim processing.</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. FAMILY FIRST PHILOSOPHY (Interactive Flip Cards) */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <span className="text-sm font-semibold tracking-widest text-primary uppercase">Core Philosophy</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-800 mt-2">
              Every Financial Decision Begins With Family
            </h2>
            <div className="mx-auto mt-4 h-1 w-20 bg-primary rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

            {/* Card 1: Family Protection */}
            <div className="flip-card">
              <div className="flip-card-inner">
                <div className="flip-card-front p-6 flex flex-col justify-between items-center text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-100 dark:bg-indigo-950/40 text-indigo-600 mt-4 shadow-inner">
                    <Shield className="h-7 w-7 text-indigo-600" />
                  </div>
                  <div>
                    <h3 className="font-sans text-xl font-extrabold text-indigo-700 dark:text-indigo-400">Family Protection</h3>
                    <p className="mt-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed font-medium px-1">
                      Securing high-cover pure term structures to buffer children's lifestyle against loan burdens.
                    </p>
                  </div>
                  <span className="text-xs text-indigo-600 dark:text-indigo-400 font-extrabold uppercase tracking-wider mb-2">Hover for details</span>
                </div>
                <div className="flip-card-back !bg-gradient-to-br !from-indigo-700 !to-indigo-500 !border-indigo-500/20 p-6 flex flex-col justify-center items-center text-center text-white">
                  <h4 className="font-sans text-lg font-extrabold mb-2">Term Allocation</h4>
                  <p className="text-xs sm:text-sm leading-relaxed mb-4 font-medium">
                    10x-15x income replacement mapping, corporate health floaters, and MWP Act trusts.
                  </p>
                  <div className="bg-white/20 backdrop-blur-md px-3.5 py-2 rounded-xl text-xs font-black uppercase tracking-wide">
                    100% Clean Protection Focus
                  </div>
                </div>
              </div>
            </div>

            {/* Card 2: Child Education Planning */}
            <div className="flip-card">
              <div className="flip-card-inner">
                <div className="flip-card-front p-6 flex flex-col justify-between items-center text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-100 dark:bg-rose-950/40 text-rose-600 mt-4 shadow-inner">
                    <GraduationCap className="h-7 w-7 text-rose-600" />
                  </div>
                  <div>
                    <h3 className="font-sans text-xl font-extrabold text-rose-700 dark:text-rose-400">Child Education Planning</h3>
                    <p className="mt-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed font-medium px-1">
                      Fulfillment funds mapped to expected tuition inflation ratios in India or abroad.
                    </p>
                  </div>
                  <span className="text-xs text-rose-600 dark:text-rose-400 font-extrabold uppercase tracking-wider mb-2">Hover for details</span>
                </div>
                <div className="flip-card-back !bg-gradient-to-br !from-rose-700 !to-rose-500 !border-rose-500/20 p-6 flex flex-col justify-center items-center text-center text-white">
                  <h4 className="font-sans text-lg font-extrabold mb-2">Milestone Advisory</h4>
                  <p className="text-xs sm:text-sm leading-relaxed mb-4 font-medium">
                    Target-date index mapping, sovereign gold bonds setup, and tax-exempt tuition reserves.
                  </p>
                  <div className="bg-white/20 backdrop-blur-md px-3.5 py-2 rounded-xl text-xs font-black uppercase tracking-wide">
                    Beat College Inflation
                  </div>
                </div>
              </div>
            </div>

            {/* Card 3: Retirement Security */}
            <div className="flip-card">
              <div className="flip-card-inner">
                <div className="flip-card-front p-6 flex flex-col justify-between items-center text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100 dark:bg-amber-950/40 text-amber-600 mt-4 shadow-inner">
                    <Heart className="h-7 w-7 text-amber-600" />
                  </div>
                  <div>
                    <h3 className="font-sans text-xl font-extrabold text-amber-700 dark:text-amber-400">Retirement Security</h3>
                    <p className="mt-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed font-medium px-1">
                      Regular tax-free annuity plans that maintain self-sufficiency post-employment.
                    </p>
                  </div>
                  <span className="text-xs text-amber-600 dark:text-amber-400 font-extrabold uppercase tracking-wider mb-2">Hover for details</span>
                </div>
                <div className="flip-card-back !bg-gradient-to-br !from-amber-600 !to-amber-500 !border-amber-500/20 p-6 flex flex-col justify-center items-center text-center text-white">
                  <h4 className="font-sans text-lg font-extrabold mb-2">Guaranteed Annuity</h4>
                  <p className="text-xs sm:text-sm leading-relaxed mb-4 font-medium">
                    Systematic retirement withdrawals review, NPS allocation, and rate locking structures.
                  </p>
                  <div className="bg-white/20 backdrop-blur-md px-3.5 py-2 rounded-xl text-xs font-black uppercase tracking-wide">
                    Secure Lifetime Cashflow
                  </div>
                </div>
              </div>
            </div>

            {/* Card 4: Legacy Planning */}
            <div className="flip-card">
              <div className="flip-card-inner">
                <div className="flip-card-front p-6 flex flex-col justify-between items-center text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-100 dark:bg-teal-950/40 text-teal-600 mt-4 shadow-inner">
                    <Landmark className="h-7 w-7 text-teal-600" />
                  </div>
                  <div>
                    <h3 className="font-sans text-xl font-extrabold text-teal-700 dark:text-teal-400">Legacy Planning</h3>
                    <p className="mt-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed font-medium px-1">
                      Structured estate allocation avoiding inheritance disputes and minimizing capital taxes.
                    </p>
                  </div>
                  <span className="text-xs text-teal-600 dark:text-teal-400 font-extrabold uppercase tracking-wider mb-2">Hover for details</span>
                </div>
                <div className="flip-card-back !bg-gradient-to-br !from-teal-700 !to-teal-500 !border-teal-500/20 p-6 flex flex-col justify-center items-center text-center text-white">
                  <h4 className="font-sans text-lg font-extrabold mb-2">Estate Handover</h4>
                  <p className="text-xs sm:text-sm leading-relaxed mb-4 font-medium">
                    Nomination reviews, legal Will assistance, and high-net-worth estate preservation tactics.
                  </p>
                  <div className="bg-white/20 backdrop-blur-md px-3.5 py-2 rounded-xl text-xs font-black uppercase tracking-wide">
                    Zero Probate Delays
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. SERVICES (Premium Bento Grid Layout) */}
      <section className="py-24 bg-[#FAF8F5] border-y border-slate-200/40 services-light-section">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <span className="text-sm font-semibold tracking-widest text-primary uppercase">Advisory Avenues</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-800 mt-2">
              Our Bento Portfolio Solutions
            </h2>
            <div className="mx-auto mt-4 h-1 w-20 bg-primary rounded-full" />
          </div>
        </div>

        <div className="w-full overflow-hidden">
          <CardSlider
            items={services}
            renderItem={renderServiceCard}
            duration={25}
          />
        </div>
      </section>

      {/* 6. WALL OF ACHIEVEMENTS (Featuring IMAGE 2 as Parallax Banner) */}
      <section className="relative overflow-hidden py-28 bg-[#0F172A]">
        {/* Parallax Image Backdrop */}
        <div className="absolute inset-0 z-0 opacity-30">
          <img
            src={eventImg}
            alt="Rahul Kulkarni Award stage event"
            className="w-full h-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A] via-[#0F172A]/90 to-transparent" />
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-xl space-y-6">
            <span className="text-sm font-extrabold tracking-widest text-amber-400 uppercase">Success Wall</span>
            <h2 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
              LIC Chairman's Club National Stage Honors
            </h2>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
              Rahul Kulkarni onstage receiving corporate excellence awards. Delivering peak performance compliance and transparent trust.
            </p>

            <div className="grid grid-cols-2 gap-6 pt-4">
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                whileHover={{ y: -6, scale: 1.03 }}
                className="p-5 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-md shadow-lg transition-all"
              >
                <span className="block font-sans text-xl sm:text-2xl font-extrabold text-amber-400">MDRT (USA)</span>
                <span className="text-xs sm:text-sm uppercase tracking-wider text-slate-200 font-bold mt-1.5 block">Six Times In a Row</span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
                whileHover={{ y: -6, scale: 1.03 }}
                className="p-5 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-md shadow-lg transition-all"
              >
                <span className="block font-sans text-xl sm:text-2xl font-extrabold text-amber-400">Galaxy Club</span>
                <span className="text-xs sm:text-sm uppercase tracking-wider text-slate-200 font-bold mt-1.5 block">Youngest LIC Member</span>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. AWARDS & RECOGNITION (Featuring IMAGE 3 as centerpiece with spotlight) */}
      <section className="py-24 bg-white dark:bg-slate-900 border-b border-slate-200/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

            {/* Centerpiece Spotlight Image */}
            <div className="lg:col-span-6 flex justify-center relative">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl -z-10" />

              <div className="relative group w-full max-w-md rounded-3xl border-2 border-amber-500 bg-white dark:bg-slate-800 p-3 shadow-2xl">
                <motion.img
                  src={awardImg}
                  alt="Rahul Kulkarni Award holding plaque"
                  className="w-full max-h-[560px] object-cover object-top rounded-2xl"
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 0.4 }}
                  loading="lazy"
                />
              </div>
            </div>

            {/* Accreditation details */}
            <div className="lg:col-span-6 space-y-6">
              <span className="text-sm font-extrabold tracking-widest text-emerald-700 dark:text-emerald-400 uppercase">Accreditation Spotlight</span>
              <h2 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white leading-tight">
                Global MDRT Ethics Compliance
              </h2>
              <p className="text-base sm:text-lg text-slate-700 dark:text-slate-200 leading-relaxed font-normal">
                As a standard qualifier for the global Million Dollar Round Table, Rahul Kulkarni executes portfolio audits using standard compliance rules, rejecting toxic products and building sustainable generational wealth.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                <div className="flex gap-3.5 items-start">
                  <div className="h-10 w-10 rounded-xl bg-emerald-100 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 flex items-center justify-center shrink-0 shadow-inner">
                    <Award className="h-5.5 w-5.5" />
                  </div>
                  <div>
                    <h4 className="font-sans text-base font-extrabold text-slate-900 dark:text-white">Global MDRT Standard</h4>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1 font-medium leading-relaxed">Conferred for strict adherence to client fiduciary duties and risk safety.</p>
                  </div>
                </div>

                <div className="flex gap-3.5 items-start">
                  <div className="h-10 w-10 rounded-xl bg-emerald-100 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 flex items-center justify-center shrink-0 shadow-inner">
                    <Award className="h-5.5 w-5.5" />
                  </div>
                  <div>
                    <h4 className="font-sans text-base font-extrabold text-slate-900 dark:text-white">Elite Stewardship Medal</h4>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1 font-medium leading-relaxed">Achieved peak LIC Chairman's Club parameters consecutive terms.</p>
                  </div>
                </div>
              </div>

              <div className="pt-6">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 px-7 py-3.5 text-xs font-extrabold uppercase tracking-wider text-white transition-all shadow-md cursor-pointer"
                >
                  Explore Qualifications
                  <ChevronRight className="h-4.5 w-4.5 text-amber-400" />
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 8. FINANCIAL JOURNEY ROADMAP (Interactive timeline) */}
      <section className="py-24 bg-[#FAF8F5] border-b border-slate-200/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <span className="text-sm font-semibold tracking-widest text-primary uppercase">Methodology</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-800 mt-2">
              Financial Journey Roadmap
            </h2>
            <div className="mx-auto mt-4 h-1 w-20 bg-primary rounded-full" />
          </div>

          {/* Timeline Step Cards — Staggered upward scroll animation */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 sm:gap-6 mb-12 max-w-6xl mx-auto">

            {/* Step 01 */}
            <motion.button
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0 }}
              onClick={() => setActiveJourneyStep(0)}
              className={`relative p-6 sm:p-7 rounded-3xl border-2 text-center cursor-pointer overflow-hidden transition-all duration-300 focus:outline-none flex flex-col justify-center min-h-[130px] ${activeJourneyStep === 0
                ? 'bg-emerald-700 border-emerald-700 shadow-xl shadow-emerald-700/35 -translate-y-2 scale-[1.04]'
                : 'bg-white dark:bg-slate-800/80 border-slate-200/80 dark:border-slate-700/60 shadow-md hover:shadow-lg hover:-translate-y-1 hover:border-emerald-600'
                }`}
            >
              <motion.span
                animate={activeJourneyStep === 0 ? { scale: [1, 1.18, 1] } : { scale: 1 }}
                transition={{ duration: 0.4, ease: 'easeInOut' }}
                className={`block text-base sm:text-lg font-black font-mono mb-2 ${activeJourneyStep === 0 ? 'text-amber-300' : 'text-slate-900 dark:text-slate-100 font-extrabold'}`}
              >{journeySteps[0].step}</motion.span>
              <span className={`block font-sans text-base sm:text-lg font-black tracking-tight leading-snug ${activeJourneyStep === 0 ? 'text-white' : 'text-slate-900 dark:text-white'}`}>{journeySteps[0].title}</span>
            </motion.button>

            {/* Step 02 */}
            <motion.button
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.12 }}
              onClick={() => setActiveJourneyStep(1)}
              className={`relative p-6 sm:p-7 rounded-3xl border-2 text-center cursor-pointer overflow-hidden transition-all duration-300 focus:outline-none flex flex-col justify-center min-h-[130px] ${activeJourneyStep === 1
                ? 'bg-emerald-700 border-emerald-700 shadow-xl shadow-emerald-700/35 -translate-y-2 scale-[1.04]'
                : 'bg-white dark:bg-slate-800/80 border-slate-200/80 dark:border-slate-700/60 shadow-md hover:shadow-lg hover:-translate-y-1 hover:border-emerald-600'
                }`}
            >
              <motion.span
                animate={activeJourneyStep === 1 ? { scale: [1, 1.18, 1] } : { scale: 1 }}
                transition={{ duration: 0.4, ease: 'easeInOut' }}
                className={`block text-base sm:text-lg font-black font-mono mb-2 ${activeJourneyStep === 1 ? 'text-amber-300' : 'text-slate-900 dark:text-slate-100 font-extrabold'}`}
              >{journeySteps[1].step}</motion.span>
              <span className={`block font-sans text-base sm:text-lg font-black tracking-tight leading-snug ${activeJourneyStep === 1 ? 'text-white' : 'text-slate-900 dark:text-white'}`}>{journeySteps[1].title}</span>
            </motion.button>

            {/* Step 03 */}
            <motion.button
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.24 }}
              onClick={() => setActiveJourneyStep(2)}
              className={`relative p-6 sm:p-7 rounded-3xl border-2 text-center cursor-pointer overflow-hidden transition-all duration-300 focus:outline-none flex flex-col justify-center min-h-[130px] ${activeJourneyStep === 2
                ? 'bg-emerald-700 border-emerald-700 shadow-xl shadow-emerald-700/35 -translate-y-2 scale-[1.04]'
                : 'bg-white dark:bg-slate-800/80 border-slate-200/80 dark:border-slate-700/60 shadow-md hover:shadow-lg hover:-translate-y-1 hover:border-emerald-600'
                }`}
            >
              <motion.span
                animate={activeJourneyStep === 2 ? { scale: [1, 1.18, 1] } : { scale: 1 }}
                transition={{ duration: 0.4, ease: 'easeInOut' }}
                className={`block text-base sm:text-lg font-black font-mono mb-2 ${activeJourneyStep === 2 ? 'text-amber-300' : 'text-slate-900 dark:text-slate-100 font-extrabold'}`}
              >{journeySteps[2].step}</motion.span>
              <span className={`block font-sans text-base sm:text-lg font-black tracking-tight leading-snug ${activeJourneyStep === 2 ? 'text-white' : 'text-slate-900 dark:text-white'}`}>{journeySteps[2].title}</span>
            </motion.button>

            {/* Step 04 */}
            <motion.button
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.36 }}
              onClick={() => setActiveJourneyStep(3)}
              className={`relative p-6 sm:p-7 rounded-3xl border-2 text-center cursor-pointer overflow-hidden transition-all duration-300 focus:outline-none flex flex-col justify-center min-h-[130px] ${activeJourneyStep === 3
                ? 'bg-emerald-700 border-emerald-700 shadow-xl shadow-emerald-700/35 -translate-y-2 scale-[1.04]'
                : 'bg-white dark:bg-slate-800/80 border-slate-200/80 dark:border-slate-700/60 shadow-md hover:shadow-lg hover:-translate-y-1 hover:border-emerald-600'
                }`}
            >
              <motion.span
                animate={activeJourneyStep === 3 ? { scale: [1, 1.18, 1] } : { scale: 1 }}
                transition={{ duration: 0.4, ease: 'easeInOut' }}
                className={`block text-base sm:text-lg font-black font-mono mb-2 ${activeJourneyStep === 3 ? 'text-amber-300' : 'text-slate-900 dark:text-slate-100 font-extrabold'}`}
              >{journeySteps[3].step}</motion.span>
              <span className={`block font-sans text-base sm:text-lg font-black tracking-tight leading-snug ${activeJourneyStep === 3 ? 'text-white' : 'text-slate-900 dark:text-white'}`}>{journeySteps[3].title}</span>
            </motion.button>

            {/* Step 05 */}
            <motion.button
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.48 }}
              onClick={() => setActiveJourneyStep(4)}
              className={`relative p-6 sm:p-7 rounded-3xl border-2 text-center cursor-pointer overflow-hidden transition-all duration-300 focus:outline-none flex flex-col justify-center min-h-[130px] ${activeJourneyStep === 4
                ? 'bg-emerald-700 border-emerald-700 shadow-xl shadow-emerald-700/35 -translate-y-2 scale-[1.04]'
                : 'bg-white dark:bg-slate-800/80 border-slate-200/80 dark:border-slate-700/60 shadow-md hover:shadow-lg hover:-translate-y-1 hover:border-emerald-600'
                }`}
            >
              <motion.span
                animate={activeJourneyStep === 4 ? { scale: [1, 1.18, 1] } : { scale: 1 }}
                transition={{ duration: 0.4, ease: 'easeInOut' }}
                className={`block text-base sm:text-lg font-black font-mono mb-2 ${activeJourneyStep === 4 ? 'text-amber-300' : 'text-slate-900 dark:text-slate-100 font-extrabold'}`}
              >{journeySteps[4].step}</motion.span>
              <span className={`block font-sans text-base sm:text-lg font-black tracking-tight leading-snug ${activeJourneyStep === 4 ? 'text-white' : 'text-slate-900 dark:text-white'}`}>{journeySteps[4].title}</span>
            </motion.button>

          </div>


          {/* Active step details panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeJourneyStep}
              initial={{ opacity: 0, y: 30, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 150, damping: 20 }}
              className="max-w-3xl mx-auto bg-white dark:bg-slate-800 rounded-3xl p-8 border-2 border-slate-200 dark:border-slate-700/60 shadow-md flex flex-col md:flex-row gap-8 items-start relative overflow-hidden"
            >
              {/* Background accent highlight element */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

              <motion.div
                initial={{ scale: 0.7, rotate: -25, opacity: 0 }}
                animate={{ scale: 1, rotate: 0, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.05 }}
                className="h-16 w-16 rounded-2xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 flex items-center justify-center font-sans text-2xl font-black shrink-0 shadow-inner"
              >
                {journeySteps[activeJourneyStep].step}
              </motion.div>

              <motion.div
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: { opacity: 0 },
                  visible: {
                    opacity: 1,
                    transition: { staggerChildren: 0.1, delayChildren: 0.1 }
                  }
                }}
                className="space-y-3 relative z-10"
              >
                <motion.h4
                  variants={{
                    hidden: { opacity: 0, x: 20 },
                    visible: { opacity: 1, x: 0 }
                  }}
                  className="font-sans text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white"
                >
                  {journeySteps[activeJourneyStep].title}
                </motion.h4>
                <motion.p
                  variants={{
                    hidden: { opacity: 0, x: 20 },
                    visible: { opacity: 1, x: 0 }
                  }}
                  className="text-sm sm:text-base text-emerald-700 dark:text-emerald-400 font-extrabold"
                >
                  {journeySteps[activeJourneyStep].desc}
                </motion.p>
                <motion.p
                  variants={{
                    hidden: { opacity: 0, y: 10 },
                    visible: { opacity: 1, y: 0 }
                  }}
                  className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed font-normal"
                >
                  {journeySteps[activeJourneyStep].detail}
                </motion.p>
              </motion.div>
            </motion.div>
          </AnimatePresence>

        </div>
      </section>

      {/* 9. WHY CHOOSE RAHUL KULKARNI (Premium animated cards) */}
      <section className="py-24 bg-white dark:bg-slate-900 transition-colors duration-300 relative overflow-hidden">
        {/* Subtle background glow orbs */}
        <div className="absolute top-1/2 left-0 w-72 h-72 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <span className="text-sm font-extrabold tracking-widest text-emerald-700 dark:text-emerald-400 uppercase">Why Choose Us</span>
            <h2 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white mt-2">
              The Five Pillars of Trust
            </h2>
            <div className="mx-auto mt-4 h-1.5 w-24 bg-gradient-to-r from-emerald-600 to-amber-500 rounded-full" />
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={pillarsContainerVariants}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6"
          >

            {/* Card 1: Customised Planning */}
            <motion.div
              variants={pillarsCardVariants}
              whileHover={{ y: -12, scale: 1.04 }}
              transition={{ type: "spring", stiffness: 280, damping: 18 }}
              className="relative p-7 rounded-3xl bg-[#FAF8F5] dark:bg-slate-800/60 border-2 border-slate-200/80 dark:border-slate-700/60 shadow-md hover:border-emerald-600 dark:hover:border-emerald-500 pillar-card-hover cursor-pointer group flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-5">
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 0 }}
                  className="h-12 w-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 flex items-center justify-center shadow-inner group-hover:scale-110 group-hover:bg-emerald-600 group-hover:text-white transition-all"
                >
                  <Target className="h-6 w-6" />
                </motion.div>
                <span className="text-xs font-black font-mono text-emerald-800 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-950/50 px-2.5 py-1 rounded-full border border-emerald-300 dark:border-emerald-800">
                  01
                </span>
              </div>
              <div>
                <h3 className="font-sans text-base sm:text-lg font-extrabold text-slate-900 dark:text-white mb-2 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">Customised Planning</h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal">Tailored wealth strategies aligned with your unique family milestones and risk profiles.</p>
              </div>
            </motion.div>

            {/* Card 2: Trusted Guidance */}
            <motion.div
              variants={pillarsCardVariants}
              whileHover={{ y: -12, scale: 1.04 }}
              transition={{ type: "spring", stiffness: 280, damping: 18 }}
              className="relative p-7 rounded-3xl bg-[#FAF8F5] dark:bg-slate-800/60 border-2 border-slate-200/80 dark:border-slate-700/60 shadow-md hover:border-emerald-600 dark:hover:border-emerald-500 pillar-card-hover cursor-pointer group flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-5">
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 0.45 }}
                  className="h-12 w-12 rounded-2xl bg-teal-100 dark:bg-teal-950/60 text-teal-700 dark:text-teal-400 flex items-center justify-center shadow-inner group-hover:scale-110 group-hover:bg-emerald-600 group-hover:text-white transition-all"
                >
                  <Users className="h-6 w-6" />
                </motion.div>
                <span className="text-xs font-black font-mono text-teal-800 dark:text-teal-300 bg-teal-100 dark:bg-teal-950/50 px-2.5 py-1 rounded-full border border-teal-300 dark:border-teal-800">
                  02
                </span>
              </div>
              <div>
                <h3 className="font-sans text-base sm:text-lg font-extrabold text-slate-900 dark:text-white mb-2 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">Trusted Guidance</h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal">18+ years navigating claims, tax transitions, and market cycles safely.</p>
              </div>
            </motion.div>

            {/* Card 3: Transparent Advice */}
            <motion.div
              variants={pillarsCardVariants}
              whileHover={{ y: -12, scale: 1.04 }}
              transition={{ type: "spring", stiffness: 280, damping: 18 }}
              className="relative p-7 rounded-3xl bg-[#FAF8F5] dark:bg-slate-800/60 border-2 border-slate-200/80 dark:border-slate-700/60 shadow-md hover:border-emerald-600 dark:hover:border-emerald-500 pillar-card-hover cursor-pointer group flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-5">
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 0.9 }}
                  className="h-12 w-12 rounded-2xl bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center shadow-inner group-hover:scale-110 group-hover:bg-amber-500 group-hover:text-white transition-all"
                >
                  <ShieldCheck className="h-6 w-6" />
                </motion.div>
                <span className="text-xs font-black font-mono text-amber-800 dark:text-amber-300 bg-amber-100 dark:bg-amber-950/50 px-2.5 py-1 rounded-full border border-amber-300 dark:border-amber-800">
                  03
                </span>
              </div>
              <div>
                <h3 className="font-sans text-base sm:text-lg font-extrabold text-slate-900 dark:text-white mb-2 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">Transparent Advice</h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal">Clear commissions disclosure. We reject toxic endowment policies.</p>
              </div>
            </motion.div>

            {/* Card 4: Long-Term Support */}
            <motion.div
              variants={pillarsCardVariants}
              whileHover={{ y: -12, scale: 1.04 }}
              transition={{ type: "spring", stiffness: 280, damping: 18 }}
              className="relative p-7 rounded-3xl bg-[#FAF8F5] dark:bg-slate-800/60 border-2 border-slate-200/80 dark:border-slate-700/60 shadow-md hover:border-emerald-600 dark:hover:border-emerald-500 pillar-card-hover cursor-pointer group flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-5">
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 1.35 }}
                  className="h-12 w-12 rounded-2xl bg-indigo-100 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-400 flex items-center justify-center shadow-inner group-hover:scale-110 group-hover:bg-emerald-600 group-hover:text-white transition-all"
                >
                  <Zap className="h-6 w-6" />
                </motion.div>
                <span className="text-xs font-black font-mono text-indigo-800 dark:text-indigo-300 bg-indigo-100 dark:bg-indigo-950/50 px-2.5 py-1 rounded-full border border-indigo-300 dark:border-indigo-800">
                  04
                </span>
              </div>
              <div>
                <h3 className="font-sans text-base sm:text-lg font-extrabold text-slate-900 dark:text-white mb-2 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">Long-Term Support</h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal">Dedicated claims coordination hotline operating 24/7 during emergencies.</p>
              </div>
            </motion.div>

            {/* Card 5: Family-Centric Approach */}
            <motion.div
              variants={pillarsCardVariants}
              whileHover={{ y: -12, scale: 1.04 }}
              transition={{ type: "spring", stiffness: 280, damping: 18 }}
              className="relative p-7 rounded-3xl bg-[#FAF8F5] dark:bg-slate-800/60 border-2 border-slate-200/80 dark:border-slate-700/60 shadow-md hover:border-emerald-600 dark:hover:border-emerald-500 pillar-card-hover cursor-pointer group flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-5">
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 1.8 }}
                  className="h-12 w-12 rounded-2xl bg-rose-100 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 flex items-center justify-center shadow-inner group-hover:scale-110 group-hover:bg-rose-500 group-hover:text-white transition-all"
                >
                  <Heart className="h-6 w-6" />
                </motion.div>
                <span className="text-xs font-black font-mono text-rose-800 dark:text-rose-300 bg-rose-100 dark:bg-rose-950/50 px-2.5 py-1 rounded-full border border-rose-300 dark:border-rose-800">
                  05
                </span>
              </div>
              <div>
                <h3 className="font-sans text-base sm:text-lg font-extrabold text-slate-900 dark:text-white mb-2 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">Family-Centric Approach</h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal">We protect family livelihood first before index speculation structures.</p>
              </div>
            </motion.div>

          </motion.div>
        </div>
      </section>

      {/* 10. INTERACTIVE SIP CALCULATOR */}
      <section className="py-24 bg-[#FAF8F5] border-y border-slate-200/40">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="bg-white rounded-3xl p-8 md:p-12 border border-slate-100 shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

              <div className="lg:col-span-7 space-y-6">
                <span className="text-sm font-bold tracking-widest text-primary uppercase flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-gold-500" /> Compound Interest Planning
                </span>
                <h3 className="font-sans text-3xl sm:text-4xl font-black text-slate-900 dark:text-white">
                  Interactive SIP Calculator
                </h3>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 font-medium">
                  Select parameters below to calculate estimated returns on mutual funds compounding.
                </p>

                <div className="space-y-6 pt-4">
                  <div>
                    <div className="flex justify-between text-base font-extrabold text-slate-700 dark:text-slate-200 mb-2">
                      <span>Monthly Installment (₹)</span>
                      <span className="text-primary font-black text-lg">₹ {sipAmount.toLocaleString('en-IN')}</span>
                    </div>
                    <input
                      type="range"
                      min="2000"
                      max="150000"
                      step="1000"
                      value={sipAmount}
                      onChange={(e) => setSipAmount(Number(e.target.value))}
                      className="w-full accent-primary cursor-pointer h-2 bg-slate-200 rounded-lg"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-base font-extrabold text-slate-700 dark:text-slate-200 mb-2">
                      <span>Expected Return Rate (%)</span>
                      <span className="text-primary font-black text-lg">{expectedReturn}% p.a.</span>
                    </div>
                    <input
                      type="range"
                      min="6"
                      max="24"
                      step="0.5"
                      value={expectedReturn}
                      onChange={(e) => setExpectedReturn(Number(e.target.value))}
                      className="w-full accent-primary cursor-pointer h-2 bg-slate-200 rounded-lg"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-base font-extrabold text-slate-700 dark:text-slate-200 mb-2">
                      <span>Duration (Years)</span>
                      <span className="text-primary font-black text-lg">{sipYears} Years</span>
                    </div>
                    <input
                      type="range"
                      min="2"
                      max="40"
                      step="1"
                      value={sipYears}
                      onChange={(e) => setSipYears(Number(e.target.value))}
                      className="w-full accent-primary cursor-pointer h-2 bg-slate-200 rounded-lg"
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#FAF8F5] border-2 border-slate-200/80 rounded-3xl p-6 md:p-8 flex flex-col justify-between space-y-6 shadow-sm">
                <div>
                  <h4 className="font-sans text-lg font-black text-slate-900 border-b border-slate-200/60 pb-3">Future Projection</h4>

                  <div className="mt-5 space-y-4">
                    <div className="flex justify-between text-sm sm:text-base">
                      <span className="text-slate-600 font-extrabold">Invested Principal:</span>
                      <span className="font-black text-slate-900">₹ {calcResults.invested.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between text-sm sm:text-base">
                      <span className="text-slate-600 font-extrabold">Interest Growth:</span>
                      <span className="font-black text-amber-600">+ ₹ {calcResults.returns.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between text-base sm:text-lg border-t-2 border-slate-200/60 pt-4">
                      <span className="text-slate-900 font-black">Total Maturity Value:</span>
                      <span className="font-mono text-xl sm:text-2xl font-black text-emerald-700">₹ {calcResults.total.toLocaleString('en-IN')}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <p className="text-[10px] text-slate-400 leading-relaxed italic">
                    *Returns calculated at historical index benchmarks. Mutual fund investments are subject to market risks.
                  </p>
                  <button
                    onClick={onOpenModal}
                    className="w-full flex items-center justify-center gap-1.5 rounded-lg bg-primary py-2.5 text-xs font-bold tracking-wider text-white uppercase hover:bg-secondary cursor-pointer shadow-sm"
                  >
                    Allocate Systematic SIP
                  </button>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* 11. CLIENT SUCCESS STORIES */}
      <section
        ref={testimonialSectionRef}
        className="relative py-24 bg-[#FAF8F5] dark:bg-slate-900 overflow-hidden border-t border-slate-200/50"
      >
        {/* Background Particles / Elements for a Premium Feel */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
          <div className="absolute top-1/4 left-10 w-80 h-80 rounded-full bg-emerald-500/5 blur-[120px]" />
          <div className="absolute bottom-1/4 right-10 w-96 h-96 rounded-full bg-amber-500/5 blur-[150px]" />
          {/* Subtle grid pattern */}
          <div className="absolute inset-0 opacity-[0.02] bg-[radial-gradient(#047857_1px,transparent_1px)] [background-size:24px_24px]" />
          {/* Breathing particle floaters */}
          <div className="absolute top-12 left-1/3 w-3.5 h-3.5 rounded-full bg-emerald-500/20 animate-pulse" style={{ animationDuration: '3.5s' }} />
          <div className="absolute top-1/3 right-1/4 w-2.5 h-2.5 rounded-full bg-amber-500/25 animate-ping" style={{ animationDuration: '5s' }} />
          <div className="absolute bottom-24 left-1/4 w-3 h-3 rounded-full bg-emerald-500/20 animate-pulse" style={{ animationDuration: '4.5s' }} />
          <div className="absolute bottom-12 right-1/3 w-2 h-2 rounded-full bg-amber-500/30 animate-pulse" style={{ animationDuration: '3s' }} />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <span className="text-sm font-extrabold tracking-widest text-emerald-700 dark:text-emerald-400 uppercase">Real Feedback</span>
            <h2 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white mt-1">Client Success Stories</h2>
            <div className="mx-auto mt-4 h-1.5 w-24 bg-gradient-to-r from-emerald-600 to-amber-500 rounded-full" />
          </div>

          {/* Desktop & Tablet View: 3x2 Grid (Desktop) and 2x3 Grid (Tablet) */}
          <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, idx) => {
              const cardVariants = {
                hidden: { opacity: 0, y: 45, scale: 0.96 },
                visible: (i) => ({
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  transition: {
                    duration: 0.7,
                    delay: i * 0.12,
                    ease: [0.25, 1, 0.5, 1]
                  }
                })
              };

              return (
                <motion.div
                  key={idx}
                  custom={idx}
                  initial="hidden"
                  whileInView="visible"
                  whileHover={{ y: -8, scale: 1.02 }}
                  viewport={{ once: true, amount: 0.1 }}
                  variants={cardVariants}
                  className="h-full"
                >
                  <div className={`testimonial-card testimonial-float-${idx} h-full bg-white dark:bg-slate-800/80 p-8 rounded-3xl border-2 border-slate-200/80 dark:border-slate-700/60 flex flex-col justify-between shadow-md hover:border-emerald-600 dark:hover:border-emerald-500 transition-all duration-300 group`}>
                    <div className="space-y-5">
                      <div className="flex items-center justify-between">
                        <div className="flex gap-1 animate-star-pulse">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <Star key={i} className="h-5 w-5 fill-current text-amber-500 drop-shadow-xs" />
                          ))}
                        </div>
                        <Quote className="h-9 w-9 text-emerald-600/20 dark:text-emerald-400/20 shrink-0 group-hover:rotate-12 transition-transform" />
                      </div>

                      <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed italic font-normal">
                        "{testimonial.text}"
                      </p>
                    </div>

                    <div className="pt-6 mt-6 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        <img
                          src={testimonial.image}
                          alt={testimonial.name}
                          className="w-12 h-12 rounded-full object-cover border-2 border-emerald-500/40 shadow-sm shrink-0 group-hover:border-emerald-600 transition-colors"
                          loading="lazy"
                        />
                        <div>
                          <span className="block font-sans text-base font-extrabold text-slate-900 dark:text-white">
                            {testimonial.name}
                          </span>
                          <span className="block text-xs text-emerald-700 dark:text-emerald-400 font-bold mt-0.5">
                            {testimonial.role}
                          </span>
                        </div>
                      </div>

                      {testimonial.youtubeLink && (
                        <a
                          href={testimonial.youtubeLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-red-50 hover:bg-red-100 text-red-600 transition-all hover:scale-108 shadow-sm border border-red-200/40 cursor-pointer shrink-0"
                          title="Watch on YouTube"
                        >
                          <svg className="h-4.5 w-4.5 fill-current text-red-600" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.517 3.545 12 3.545 12 3.545s-7.516 0-9.387.507A3.003 3.003 0 0 0 .502 6.163C0 8.07 0 12 0 12s0 3.93.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.871.507 9.387.507 9.387.507s7.517 0 9.387-.507a3.003 3.003 0 0 0 2.11-2.11C24 15.93 24 12 24 12s0-3.93-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                          </svg>
                          <span className="text-xs font-black tracking-wide text-red-600">Video</span>
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Mobile View: Autoplay Swipeable Slider */}
          <div className="block md:hidden relative w-full overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${mobileIndex * 100}%)` }}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              {testimonials.map((testimonial, idx) => (
                <div key={idx} className="w-full shrink-0 px-2 pb-6">
                  <div className="testimonial-card bg-white dark:bg-slate-800 p-8 rounded-3xl border-2 border-slate-200 dark:border-slate-700 flex flex-col justify-between shadow-lg min-h-[310px]">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex gap-1 animate-star-pulse">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <Star key={i} className="h-5 w-5 fill-current text-amber-500" />
                          ))}
                        </div>
                        <Quote className="h-8 w-8 text-emerald-600/20 shrink-0" />
                      </div>

                      <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed italic">
                        "{testimonial.text}"
                      </p>
                    </div>

                    <div className="pt-6 mt-6 border-t border-slate-100 dark:border-slate-700 flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={testimonial.image}
                          alt={testimonial.name}
                          className="w-12 h-12 rounded-full object-cover border-2 border-emerald-500/50 shadow-sm shrink-0"
                          loading="lazy"
                        />
                        <div>
                          <span className="block font-sans text-base font-extrabold text-slate-900 dark:text-white">
                            {testimonial.name}
                          </span>
                          <span className="block text-xs text-emerald-600 dark:text-emerald-400 font-bold mt-0.5">
                            {testimonial.role}
                          </span>
                        </div>
                      </div>

                      {testimonial.youtubeLink && (
                        <a
                          href={testimonial.youtubeLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-red-50 hover:bg-red-100 text-red-600 transition-all hover:scale-105 shadow-sm border border-red-200/20 cursor-pointer shrink-0"
                          title="Watch on YouTube"
                        >
                          <svg className="h-4.5 w-4.5 fill-current text-red-600" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.517 3.545 12 3.545 12 3.545s-7.516 0-9.387.507A3.003 3.003 0 0 0 .502 6.163C0 8.07 0 12 0 12s0 3.93.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.871.507 9.387.507 9.387.507s7.517 0 9.387-.507a3.003 3.003 0 0 0 2.11-2.11C24 15.93 24 12 24 12s0-3.93-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                          </svg>
                          <span className="text-xs font-black tracking-wide text-red-600">Video</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination Indicator Dots */}
            <div className="flex justify-center gap-2 mt-4">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setMobileIndex(idx)}
                  className={`h-2.5 rounded-full transition-all cursor-pointer ${mobileIndex === idx ? 'w-8 bg-emerald-600' : 'w-2.5 bg-slate-300 dark:bg-slate-700'
                    }`}
                  aria-label={`Slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 12. PHOTO EXPERIENCE (Pinterest style masonry layout) */}
      <section className="py-24 bg-[#FAF8F5] border-t border-slate-200/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <span className="text-sm font-semibold tracking-widest text-primary uppercase">Gallery</span>
            <h2 className="font-serif text-3xl font-bold text-slate-800 mt-1">Stewardship Gallery</h2>
            <p className="mt-2 text-xs text-slate-500">Click any image to view details and zoom.</p>
            <div className="mx-auto mt-4 h-1 w-20 bg-primary rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {galleryImages.map((img, index) => (
              <div
                key={index}
                onClick={() => setLightboxImg(img)}
                className="group relative cursor-pointer overflow-hidden rounded-2xl border border-slate-200 bg-white p-2.5 shadow-sm hover:border-primary/40 transition-all duration-300 animate-image-reveal"
              >
                <div className="relative overflow-hidden rounded-xl aspect-[3/4]">
                  <img
                    src={img.src}
                    alt={img.caption}
                    className={`w-full h-full object-cover ${img.pos || 'object-center'} transition-transform duration-500 group-hover:scale-105`}
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300">
                    <Maximize2 className="h-8 w-8 text-white" />
                  </div>
                </div>
                <div className="p-3 text-center">
                  <span className="text-[10px] text-primary uppercase tracking-widest font-bold block mb-1">{img.type}</span>
                  <span className="text-xs font-semibold text-slate-600">{img.caption}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Overlay */}
      <AnimatePresence>
        {lightboxImg && (
          <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxImg(null)}
              className="absolute inset-0 bg-[#0F172A]/90 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative z-10 max-w-4xl w-full flex flex-col items-center"
            >
              <button
                onClick={() => setLightboxImg(null)}
                className="absolute -top-12 right-0 text-white hover:text-primary p-2 cursor-pointer"
                aria-label="Close Lightbox"
              >
                <X className="h-8 w-8" />
              </button>
              <img
                src={lightboxImg.src}
                alt={lightboxImg.caption}
                className="max-h-[75vh] object-contain rounded-lg border border-slate-200/20"
              />
              <p className="mt-4 font-serif text-lg font-semibold text-white">{lightboxImg.caption}</p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 13. FINANCIAL HEALTH CHECKUP FORM */}
      <section id="checkup-section" className="py-24 bg-white border-t border-slate-100">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="bg-[#FAF8F5] rounded-3xl p-8 md:p-12 border border-slate-100 shadow-xl relative overflow-hidden">

            <div className="text-center mb-10">
              <span className="text-xs font-semibold tracking-widest text-primary uppercase">Diagnostic Tool</span>
              <h2 className="font-serif text-3xl font-bold text-slate-800 mt-2">
                Financial Health Checkup
              </h2>
              <p className="mt-3 text-sm md:text-base text-slate-500">
                Identify portfolio gaps, calculate insurance goals, and map retirement parameters.
              </p>
              <div className="mx-auto mt-4 h-1 w-16 bg-primary rounded-full" />
            </div>

            <AnimatePresence mode="wait">
              {/* Quiz Questions */}
              {!checkupShowDetails && !checkupShowResults && (
                <motion.div
                  key={`home-q-${checkupQIndex}`}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6 text-center"
                >
                  {/* Progress bar */}
                  <div className="mb-4">
                    <div className="flex justify-between items-center text-xs font-mono text-slate-500 mb-2">
                      <span className="text-primary uppercase font-semibold">Question {checkupQIndex + 1} of 10</span>
                      <span>{Math.round(((checkupQIndex + 1) / 10) * 100)}% Complete</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-200 overflow-hidden border border-slate-200/50">
                      <div
                        className="h-full bg-gradient-to-r from-orange-500 to-indigo-650 transition-all duration-300"
                        style={{ width: `${((checkupQIndex + 1) / 10) * 100}%` }}
                      />
                    </div>
                  </div>

                  {/* Question Icon Card */}
                  <div className="flex justify-center my-6">
                    <div className="p-4 rounded-full bg-white text-blue-500 shadow-sm border border-slate-200/60">
                      {(() => {
                        const Icon = CHECKUP_QUESTIONS[checkupQIndex].icon;
                        return <Icon className="h-12 w-12 text-[#3B82F6]" />;
                      })()}
                    </div>
                  </div>

                  {/* Question Text */}
                  <h2 className="text-base md:text-lg font-semibold text-[#1E3A8A] font-sans max-w-xl mx-auto leading-relaxed">
                    {CHECKUP_QUESTIONS[checkupQIndex].text}
                  </h2>

                  {/* YES/NO buttons */}
                  <div className="flex justify-center gap-6 pt-6">
                    <button
                      type="button"
                      onClick={() => handleCheckupAnswer(true)}
                      className="w-24 py-2 rounded-lg bg-[#10B981] hover:bg-[#059669] text-white font-bold text-sm transition-colors shadow-sm hover:shadow-md cursor-pointer"
                    >
                      YES
                    </button>
                    <button
                      type="button"
                      onClick={() => handleCheckupAnswer(false)}
                      className="w-24 py-2 rounded-lg bg-[#EF4444] hover:bg-[#DC2626] text-white font-bold text-sm transition-colors shadow-sm hover:shadow-md cursor-pointer"
                    >
                      NO
                    </button>
                  </div>

                  {/* Navigation Back Button inside card */}
                  {checkupQIndex > 0 && (
                    <div className="flex justify-start pt-6 border-t border-slate-250">
                      <button
                        type="button"
                        onClick={handleCheckupBack}
                        className="flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-300 bg-white text-slate-600 hover:text-slate-900 transition-colors text-xs font-semibold cursor-pointer"
                      >
                        <ChevronLeft className="h-4 w-4" />
                        Back
                      </button>
                    </div>
                  )}
                </motion.div>
              )}

              {/* Details Form (Before We Show Your Score...) */}
              {checkupShowDetails && (
                <motion.div
                  key="home-details-form"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6"
                >
                  <div className="text-center">
                    <h2 className="text-lg md:text-xl font-bold text-[#1E3A8A] leading-tight">
                      Before We Show Your Score...
                    </h2>
                    <p className="mt-2 text-sm text-slate-600">
                      Please share your details to get personalized recommendations.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit(onCheckupDetailsSubmit)} className="space-y-5 max-w-md mx-auto pt-4">
                    {/* Name field */}
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-1">Name</label>
                      <input
                        type="text"
                        placeholder="Enter your full name"
                        {...register('name', { required: 'Name is required' })}
                        className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-800 text-sm transition-colors focus:border-primary focus:outline-none"
                      />
                      {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>}
                    </div>

                    {/* Age Category */}
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-1">Age Category</label>
                      <select
                        {...register('ageCategory', { required: 'Age category is required' })}
                        className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-850 text-sm transition-colors focus:border-primary focus:outline-none"
                      >
                        <option value="">Select your age range</option>
                        <option value="18-25 years">18-25 years</option>
                        <option value="26-35 years">26-35 years</option>
                        <option value="36-45 years">36-45 years</option>
                        <option value="46-55 years">46-55 years</option>
                        <option value="56-65 years">56-65 years</option>
                        <option value="65+ years">65+ years</option>
                      </select>
                      {errors.ageCategory && <p className="mt-1 text-xs text-red-500">{errors.ageCategory.message}</p>}
                    </div>

                    {/* Monthly Income Range */}
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-1">Monthly Income Range</label>
                      <select
                        {...register('incomeRange', { required: 'Income range is required' })}
                        className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-850 text-sm transition-colors focus:border-primary focus:outline-none"
                      >
                        <option value="">Select your income range</option>
                        <option value="Below ₹25,000">Below ₹25,000</option>
                        <option value="₹25,000 - ₹50,000">₹25,000 - ₹50,000</option>
                        <option value="₹50,000 - ₹1,00,000">₹50,000 - ₹1,00,000</option>
                        <option value="₹1,00,000 - ₹2,00,000">₹1,00,000 - ₹2,00,000</option>
                        <option value="₹2,00,000 - ₹5,00,000">₹2,00,000 - ₹5,00,000</option>
                        <option value="Above ₹5,00,000">Above ₹5,00,000</option>
                      </select>
                      {errors.incomeRange && <p className="mt-1 text-xs text-red-500">{errors.incomeRange.message}</p>}
                    </div>

                    {/* Action buttons */}
                    <div className="flex items-center justify-between pt-4 border-t border-slate-200 gap-4">
                      <button
                        type="button"
                        onClick={handleCheckupBack}
                        className="flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-600 hover:text-slate-900 transition-colors text-xs font-semibold cursor-pointer"
                      >
                        <ChevronLeft className="h-4 w-4" />
                        Back
                      </button>
                      <button
                        type="submit"
                        className="flex-grow inline-flex items-center justify-center rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold py-3.5 text-sm transition-colors shadow-md cursor-pointer"
                      >
                        Show My Financial Health Score
                      </button>
                    </div>
                  </form>
                </motion.div>
              )}

              {/* Diagnostic Report (Score screen) */}
              {checkupShowResults && (
                <motion.div
                  key="home-results-screen"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-6 text-center"
                >
                  <div>
                    <h2 className="font-serif text-3xl font-bold text-[#1E3A8A]">Your Financial Health Score</h2>
                  </div>

                  {/* Score Circle */}
                  <div className="flex justify-center">
                    <div className={`flex h-36 w-36 items-center justify-center rounded-full ${checkupCircleColor} text-white shadow-xl flex-col border-4 border-white transition-all`}>
                      <span className="font-sans text-5xl font-extrabold">{calculatedCheckupScore}</span>
                      <span className="text-[11px] font-medium tracking-wide mt-1">Health Score</span>
                    </div>
                  </div>

                  {/* Status Badge */}
                  <div className="flex justify-center">
                    <div className={`rounded-full px-6 py-2 text-sm font-bold shadow-sm uppercase ${checkupStatusColor}`}>
                      {checkupStatus}
                    </div>
                  </div>

                  {/* Risk Description */}
                  <p className="text-slate-600 font-medium max-w-md mx-auto text-sm md:text-base leading-relaxed">
                    {checkupRiskText}
                  </p>

                  {/* Custom Observations (Recommendations) */}
                  <div className="text-left bg-white rounded-2xl p-6 border border-slate-200/80 space-y-4 shadow-sm max-w-xl mx-auto mt-6">
                    <h4 className="font-serif text-base font-bold text-[#1E3A8A] flex items-center gap-2">
                      <AlertCircle className="h-5 w-5 shrink-0 text-amber-500" />
                      Advisor's Custom Observations:
                    </h4>
                    {checkupRecommendations.length > 0 ? (
                      <ul className="space-y-3 text-xs md:text-sm text-slate-700 font-medium">
                        {checkupRecommendations.map((rec, i) => (
                          <li key={i} className="flex gap-2 items-start leading-relaxed">
                            <span className="h-1.5 w-1.5 rounded-full bg-blue-600 mt-2 shrink-0" />
                            <span>{rec}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-sm text-emerald-600 font-bold leading-relaxed">
                        Outstanding! You have answered "YES" to all questions. Your term plans, health covers, emergency fund, and professional planning are completely aligned.
                      </p>
                    )}
                  </div>

                  {/* Call to Action */}
                  <div className="pt-6 border-t border-slate-200 space-y-4 max-w-md mx-auto">
                    <p className="text-xs text-slate-500">
                      Discuss your diagnostic report with Certified Financial Planner Rahul Kulkarni to optimize tax elements and corporate benefits.
                    </p>
                    <a
                      href={`https://wa.me/919876543210?text=Hello%20Rahul%2C%2520I%2520completed%2520the%2520financial%2520health%2520checkup%2520and%2520got%2520a%2520score%2520of%2520${calculatedCheckupScore}%252F100.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] py-3.5 text-sm font-bold tracking-wider text-white uppercase transition-all shadow-md"
                    >
                      Discuss Report on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={resetCheckupQuiz}
                      className="text-xs text-slate-500 hover:text-slate-900 transition-colors underline cursor-pointer"
                    >
                      Re-take Assessment
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </div>
      </section>

      {/* 14. FAQ ACCORDION */}
      <section className="py-24 bg-[#FAF8F5] border-t border-slate-200/40">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="text-center mb-16">
            <span className="text-sm font-semibold tracking-widest text-primary uppercase">Support Desk</span>
            <h2 className="font-serif text-3xl font-bold text-slate-800 mt-1">Frequently Asked Questions</h2>
            <div className="mx-auto mt-4 h-1 w-20 bg-primary rounded-full" />
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-xl border border-slate-200/40 overflow-hidden shadow-sm"
              >
                <button
                  onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                  className="w-full flex items-center justify-between p-5 text-left font-serif text-base font-bold text-slate-800 hover:text-primary transition-colors focus:outline-none"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`h-5 w-5 text-primary shrink-0 transition-transform duration-300 ${activeFaq === index ? 'rotate-180' : ''
                      }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {activeFaq === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="border-t border-slate-100 bg-[#FAF8F5]"
                    >
                      <p className="p-5 text-xs text-slate-500 leading-relaxed">{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-slate-900 text-white px-5 py-3 rounded-xl shadow-lg border border-slate-800 text-xs font-semibold flex items-center gap-2"
          >
            <CheckCircle className="h-4 w-4 text-emerald-500" />
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>

    </motion.div>
  );
}
