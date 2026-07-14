import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CheckCircle2, 
  AlertCircle, 
  ChevronRight, 
  ChevronLeft, 
  ShieldCheck, 
  Heart, 
  Award, 
  Trophy, 
  ArrowLeft 
} from 'lucide-react';

const QUESTIONS = [
  {
    text: "Do you have life insurance coverage of at least 10 times your annual income?",
    icon: ShieldCheck,
    recommendation: "Term life cover of 10x income is crucial to protect your family's future."
  },
  {
    text: "Do you know how much monthly income you will need after retirement?",
    icon: Trophy,
    recommendation: "You should estimate your post-retirement monthly expenses adjusting for inflation."
  },
  {
    text: "Have you estimated the total cost of your children's education & marriage?",
    icon: Award,
    recommendation: "Calculate and start investing specifically for children's future education and marriage."
  },
  {
    text: "Does your family have at least ₹5 lakh health insurance cover?",
    icon: Heart,
    recommendation: "Ensure your family is protected with a health insurance policy of at least ₹5 lakhs."
  },
  {
    text: "Will all your loans be paid off if something happens to you?",
    icon: ShieldCheck,
    recommendation: "Safeguard your family against outstanding debt using liability/loan protection insurance."
  },
  {
    text: "Can your family manage monthly expenses for 6 months without any income?",
    icon: AlertCircle,
    recommendation: "Create an emergency fund or cash reserve to handle sudden income stops."
  },
  {
    text: "Do you regularly invest for your long-term financial goals?",
    icon: Trophy,
    recommendation: "Start systematic long-term investing (SIPs) to capture compounding."
  },
  {
    text: "Are you confident that your current investments will meet your future needs?",
    icon: Award,
    recommendation: "Review your existing asset mix to ensure it aligns with future financial targets."
  },
  {
    text: "Do you have an emergency fund equal to 6 months of expenses?",
    icon: AlertCircle,
    recommendation: "Maintain a separate liquid emergency fund of at least 6 months of expenses."
  },
  {
    text: "Do you have a written financial plan guided by a professional advisor?",
    icon: CheckCircle2,
    recommendation: "Get a written financial plan drafted by a certified professional advisor."
  }
];

export default function FinancialCheckup() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState(Array(10).fill(null));
  const [showDetailsForm, setShowDetailsForm] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [userData, setUserData] = useState({ name: '', ageCategory: '', incomeRange: '' });

  const { register, handleSubmit, formState: { errors } } = useForm();

  const handleAnswer = (val) => {
    const nextAnswers = [...answers];
    nextAnswers[currentQuestionIndex] = val;
    setAnswers(nextAnswers);

    if (currentQuestionIndex < 9) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setShowDetailsForm(true);
    }
  };

  const handleBack = () => {
    if (showDetailsForm) {
      setShowDetailsForm(false);
    } else if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const onDetailsSubmit = (data) => {
    setUserData(data);
    setShowDetailsForm(false);
    setShowResults(true);

    // Save submission locally
    const score = answers.filter(a => a === true).length * 10;
    const submissions = JSON.parse(localStorage.getItem('rahul_kulkarni_checkups') || '[]');
    submissions.push({
      ...data,
      answers,
      score,
      id: Date.now(),
      timestamp: new Date().toISOString()
    });
    localStorage.setItem('rahul_kulkarni_checkups', JSON.stringify(submissions));
  };

  const resetQuiz = () => {
    setCurrentQuestionIndex(0);
    setAnswers(Array(10).fill(null));
    setShowDetailsForm(false);
    setShowResults(false);
    setUserData({ name: '', ageCategory: '', incomeRange: '' });
  };

  const calculatedScore = answers.filter(a => a === true).length * 10;

  // Recommendations for questions where user answered "No"
  const recommendations = QUESTIONS.map((q, idx) => {
    if (answers[idx] === false) {
      return q.recommendation;
    }
    return null;
  }).filter(Boolean);

  // Status mapping
  let status = "Warning";
  let statusColor = "bg-red-600 text-white";
  let circleColor = "bg-red-600";
  let riskText = "High financial risk detected. Immediate financial planning is strongly recommended.";

  if (calculatedScore >= 80) {
    status = "Excellent";
    statusColor = "bg-emerald-600 text-white";
    circleColor = "bg-emerald-600";
    riskText = "Low financial risk. Your financial foundations are exceptionally strong.";
  } else if (calculatedScore >= 50) {
    status = "Needs Improvement";
    statusColor = "bg-amber-500 text-white";
    circleColor = "bg-amber-500";
    riskText = "Moderate financial risk detected. Review recommendations to improve your score.";
  }

  // Get current icon for the question
  const CurrentIcon = QUESTIONS[currentQuestionIndex].icon;

  return (
    <div className="relative min-h-screen pt-28 pb-16 overflow-hidden bg-transparent text-slate-800">
      {/* Background blobs */}
      <div className="absolute top-20 left-10 -z-10 h-72 w-72 rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute bottom-20 right-10 -z-10 h-96 w-96 rounded-full bg-gold-500/5 blur-3xl" />

      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        
        {/* Back Button — Mobile Only */}
        <div className="md:hidden mb-6">
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
        </div>

        {/* Title Block */}
        {!showResults && !showDetailsForm && (
          <div className="text-center mb-10">
            <span className="text-xs font-semibold tracking-widest text-primary uppercase">Diagnostic Tool</span>
            <h1 className="font-serif text-3xl font-bold text-slate-800 mt-1 md:text-4xl">
              Financial Health Checkup
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Identify gaps in your savings, cover, and investment portfolio in less than 5 minutes.
            </p>
          </div>
        )}

        {/* Form Container */}
        <div className="glass-card rounded-2xl p-6 md:p-10 border border-slate-100 shadow-xl bg-[#FAF8F5]">
          <AnimatePresence mode="wait">
            
            {/* Quiz Questions */}
            {!showDetailsForm && !showResults && (
              <motion.div
                key={`q-${currentQuestionIndex}`}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6 text-center"
              >
                {/* Progress bar */}
                <div className="mb-4">
                  <div className="flex justify-between items-center text-xs font-mono text-slate-500 mb-2">
                    <span className="text-primary uppercase font-semibold">Question {currentQuestionIndex + 1} of 10</span>
                    <span>{Math.round(((currentQuestionIndex + 1) / 10) * 100)}% Complete</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-slate-200 overflow-hidden border border-slate-200/50">
                    <div
                      className="h-full bg-gradient-to-r from-orange-500 to-indigo-600 transition-all duration-300"
                      style={{ width: `${((currentQuestionIndex + 1) / 10) * 100}%` }}
                    />
                  </div>
                </div>

                {/* Question Icon Card */}
                <div className="flex justify-center my-6">
                  <div className="p-4 rounded-full bg-white text-blue-500 shadow-sm border border-slate-200/60">
                    <CurrentIcon className="h-12 w-12 text-[#3B82F6]" />
                  </div>
                </div>

                {/* Question Text */}
                <h2 className="text-base md:text-lg font-semibold text-[#1E3A8A] font-sans max-w-xl mx-auto leading-relaxed">
                  {QUESTIONS[currentQuestionIndex].text}
                </h2>

                {/* YES/NO buttons */}
                <div className="flex justify-center gap-6 pt-6">
                  <button
                    type="button"
                    onClick={() => handleAnswer(true)}
                    className="w-24 py-2 rounded-lg bg-[#10B981] hover:bg-[#059669] text-white font-bold text-sm transition-colors shadow-sm hover:shadow-md cursor-pointer"
                  >
                    YES
                  </button>
                  <button
                    type="button"
                    onClick={() => handleAnswer(false)}
                    className="w-24 py-2 rounded-lg bg-[#EF4444] hover:bg-[#DC2626] text-white font-bold text-sm transition-colors shadow-sm hover:shadow-md cursor-pointer"
                  >
                    NO
                  </button>
                </div>

                {/* Navigation Back Button inside card */}
                {currentQuestionIndex > 0 && (
                  <div className="flex justify-start pt-6 border-t border-slate-250">
                    <button
                      type="button"
                      onClick={handleBack}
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
            {showDetailsForm && (
              <motion.div
                key="details-form"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <div className="text-center">
                  <h2 className="text-2xl md:text-3xl font-extrabold text-[#1E3A8A] leading-tight">
                    Before We Show Your Score...
                  </h2>
                  <p className="mt-2 text-sm text-slate-600">
                    Please share your details to get personalized recommendations.
                  </p>
                </div>

                <form onSubmit={handleSubmit(onDetailsSubmit)} className="space-y-5 max-w-md mx-auto pt-4">
                  {/* Name field */}
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">Name</label>
                    <input
                      type="text"
                      placeholder="Enter your full name"
                      {...register('name', { required: 'Name is required' })}
                      className="w-full rounded-lg border border-slate-350 bg-white px-4 py-3 text-slate-805 text-sm transition-colors focus:border-primary focus:outline-none"
                    />
                    {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>}
                  </div>

                  {/* Age Category */}
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">Age Category</label>
                    <select
                      {...register('ageCategory', { required: 'Age category is required' })}
                      className="w-full rounded-lg border border-slate-350 bg-white px-4 py-3 text-slate-805 text-sm transition-colors focus:border-primary focus:outline-none"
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
                      className="w-full rounded-lg border border-slate-350 bg-white px-4 py-3 text-slate-805 text-sm transition-colors focus:border-primary focus:outline-none"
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
                      onClick={handleBack}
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
            {showResults && (
              <motion.div
                key="results-screen"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-6 text-center"
              >
                <div>
                  <h2 className="font-serif text-3xl font-bold text-[#1E3A8A]">Your Financial Health Score</h2>
                </div>

                {/* Score Circle */}
                <div className="flex justify-center">
                  <div className={`flex h-36 w-36 items-center justify-center rounded-full ${circleColor} text-white shadow-xl flex-col border-4 border-white transition-all`}>
                    <span className="font-sans text-5xl font-extrabold">{calculatedScore}</span>
                    <span className="text-[11px] font-medium tracking-wide mt-1">Health Score</span>
                  </div>
                </div>

                {/* Status Badge */}
                <div className="flex justify-center">
                  <div className={`rounded-full px-6 py-2 text-sm font-bold shadow-sm uppercase ${statusColor}`}>
                    {status}
                  </div>
                </div>

                {/* Risk Description */}
                <p className="text-slate-600 font-medium max-w-md mx-auto text-sm md:text-base leading-relaxed">
                  {riskText}
                </p>

                {/* Custom Observations (Recommendations) */}
                <div className="text-left bg-white rounded-2xl p-6 border border-slate-200/80 space-y-4 shadow-sm max-w-xl mx-auto mt-6">
                  <h4 className="font-serif text-base font-bold text-[#1E3A8A] flex items-center gap-2">
                    <AlertCircle className="h-5 w-5 shrink-0 text-amber-500" />
                    Advisor's Custom Observations:
                  </h4>
                  {recommendations.length > 0 ? (
                    <ul className="space-y-3 text-xs md:text-sm text-slate-700 font-medium">
                      {recommendations.map((rec, i) => (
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
                    href={`https://wa.me/919876543210?text=Hello%20Rahul%2C%2520I%2520completed%2520the%2520financial%2520health%2520checkup%2520and%2520got%2520a%2520score%2520of%2520${calculatedScore}%252F100.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] py-3.5 text-sm font-bold tracking-wider text-white uppercase transition-all shadow-md"
                  >
                    Discuss Report on WhatsApp
                  </a>
                  <div className="flex justify-center gap-4 items-center pt-2">
                    <button
                      type="button"
                      onClick={resetQuiz}
                      className="text-xs text-slate-500 hover:text-slate-950 transition-colors underline cursor-pointer"
                    >
                      Re-take Assessment
                    </button>
                    <span className="text-slate-300 text-xs">|</span>
                    <Link
                      to="/"
                      className="text-xs text-slate-500 hover:text-slate-950 transition-colors underline cursor-pointer font-semibold"
                    >
                      Back to Homepage
                    </Link>
                  </div>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
