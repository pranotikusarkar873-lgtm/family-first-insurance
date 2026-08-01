import { db } from "../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, Calendar, ShieldCheck } from 'lucide-react';
import { syncLeadToCRM } from '../utils/syncLeads';

// <--- onAddLead prop जोडला आहे --->
export default function ConsultationModal({ isOpen, onClose, onAddLead }) {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

const onSubmit = async (data) => {
      setIsSubmitting(true);

    const timestampId = Date.now();
    const fullName = (data.name || data.fullName || '').trim();
    const service = data.service || data.serviceRequired || 'Health Insurance Planning';
    const phone = data.phone || data.mobile || '';
    const email = data.email || '';

    const payload = {
      id: timestampId,
      fullName: fullName,
      name: fullName,
      phone: phone,
      mobile: phone,
      email: email,
      serviceRequired: service,
      service: service,
      timestamp: timestampId,
      type: 'Consultation',
      notes: `Book Free Consultation: ${service}`
    };
console.log("Saving...");

try {
  await addDoc(collection(db, "leads"), {
    ...payload,
    createdAt: serverTimestamp()
  });

  console.log("Firebase Saved");
} catch (e) {
  console.log("Firebase Error", e);
}

console.log("After Firebase");
    // 1. CRM sync कॉल
    // try {
    //   syncLeadToCRM(payload);
    // } catch (err) {
    //   console.log('CRM sync skipped or failed');
    // }

    // 2. Local State/Leads Page update कॉल <---
    if (onAddLead) {
      onAddLead(payload);
    }

    setIsSubmitting(false);
    setSubmitSuccess(true);
    reset();
  };

  const handleModalClose = () => {
    setSubmitSuccess(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleModalClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl bg-white p-6 shadow-2xl md:p-8"
          >
            <button
              onClick={handleModalClose}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 transition-colors"
              aria-label="Close modal"
            >
              <X className="h-6 w-6" />
            </button>

            {!submitSuccess ? (
              <>
                <div className="mb-6 text-center">
                  <div className="mx-auto mb-3 flex h-13 w-13 items-center justify-center rounded-2xl bg-blue-100 dark:bg-blue-950/40 text-blue-700 dark:text-blue-400 shadow-sm">
                    <Calendar className="h-6.5 w-6.5" />
                  </div>
                  <h3 className="font-sans text-2xl md:text-3xl font-extrabold text-blue-900 dark:text-white">Book Free Consultation</h3>
                  <p className="mt-1.5 text-sm sm:text-base text-slate-600 dark:text-slate-300 font-medium">
                    Take the first step towards securing your family's financial future.
                  </p>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                      Full Name
                    </label>
                    <input
                      type="text"
                      placeholder="Enter your full name"
                      {...register('name', { required: 'Name is required' })}
                      className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-4 py-3 text-sm text-slate-800 dark:text-white placeholder-slate-400 focus:border-blue-700 focus:bg-white dark:focus:bg-slate-900 focus:outline-none transition-all shadow-xs"
                    />
                    {errors.name && <p className="mt-1 text-xs text-red-500 font-medium">{errors.name.message}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                      Mobile Number
                    </label>
                    <input
                      type="tel"
                      placeholder="Enter 10-digit mobile number"
                      {...register('phone', {
                        required: 'Mobile is required',
                        pattern: { value: /^[0-9]{10}$/, message: 'Please enter a valid 10-digit number' }
                      })}
                      className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-4 py-3 text-sm text-slate-800 dark:text-white placeholder-slate-400 focus:border-blue-700 focus:bg-white dark:focus:bg-slate-900 focus:outline-none transition-all shadow-xs"
                    />
                    {errors.phone && <p className="mt-1 text-xs text-red-500 font-medium">{errors.phone.message}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      placeholder="Enter your email address"
                      {...register('email', {
                        required: 'Email is required',
                        pattern: { value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, message: 'Invalid email address' }
                      })}
                      className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-4 py-3 text-sm text-slate-800 dark:text-white placeholder-slate-400 focus:border-blue-700 focus:bg-white dark:focus:bg-slate-900 focus:outline-none transition-all shadow-xs"
                    />
                    {errors.email && <p className="mt-1 text-xs text-red-500 font-medium">{errors.email.message}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                      Service Required
                    </label>
                    <select
                      {...register('service', { required: 'Please select a service' })}
                      className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-4 py-3 text-sm text-slate-800 dark:text-white focus:border-blue-700 focus:bg-white dark:focus:bg-slate-900 focus:outline-none transition-all shadow-xs cursor-pointer"
                    >
                      <option value="">Select a service...</option>
                      <option value="Life Insurance">Life Insurance Planning</option>
                      <option value="Health Insurance">Health Insurance Planning</option>
                      <option value="Retirement Security">Retirement Planning</option>
                      <option value="Child Education">Child Education Planning</option>
                      <option value="Wealth Creation">Wealth Creation</option>
                      <option value="Tax Saving">Tax Saving Solutions</option>
                      <option value="Goal Planning">Financial Goal Planning</option>
                      <option value="Investment Advisory">Investment Advisory</option>
                    </select>
                    {errors.service && <p className="mt-1 text-xs text-red-500 font-medium">{errors.service.message}</p>}
                  </div>

                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={{ scale: 1.02, boxShadow: "0 12px 25px -5px rgba(30, 64, 175, 0.4)" }}
                    whileTap={{ scale: 0.98 }}
                    className="flex w-full cursor-pointer items-center justify-center rounded-xl bg-gradient-to-r from-blue-700 to-blue-900 py-4 text-sm font-extrabold tracking-wider text-white uppercase shadow-lg shadow-blue-700/25 transition-all mt-2"
                  >
                    {isSubmitting ? (
                      <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    ) : (
                      "Confirm Consultation Booking"
                    )}
                  </motion.button>
                </form>

                <div className="mt-5 flex items-center justify-center gap-2 text-xs tracking-wider text-slate-500 dark:text-slate-400 font-semibold uppercase">
                  <ShieldCheck className="h-4.5 w-4.5 text-emerald-600 dark:text-emerald-400" />
                  Your details are 100% secure & confidential.
                </div>
              </>
            ) : (
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="py-8 text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400">
                  <CheckCircle className="h-10 w-10" />
                </div>
                <h3 className="font-sans text-2xl md:text-3xl font-extrabold text-emerald-700 dark:text-emerald-400">Booking Confirmed!</h3>
                <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300 font-medium">
                  Thank you for taking a step towards financial security. We will call you back shortly.
                </p>
                <button
                  onClick={handleModalClose}
                  className="mt-8 rounded-xl bg-blue-700 hover:bg-blue-800 px-8 py-3 text-sm font-extrabold text-white shadow-md transition-all cursor-pointer uppercase tracking-wider"
                >
                  Close Window
                </button>
              </motion.div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}