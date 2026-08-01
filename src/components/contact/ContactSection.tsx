import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle2, ArrowRight, Mail, Linkedin, Github, AlertCircle } from 'lucide-react';
import { Button } from '../common/Button';
import { PERSONAL_INFO } from '../../data/portfolioData';

export const ContactSection: React.FC = React.memo(() => {
  const [step, setStep] = useState<number>(0);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [showAllFields, setShowAllFields] = useState(false);

  const handleNext = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (step === 0 && !formData.name.trim()) return;
    if (step === 1 && (!formData.email.trim() || !formData.email.includes('@'))) return;

    if (step < 2) {
      setStep(step + 1);
    } else {
      handleSubmit();
    }
  };

  const saveMessageToAdminInbox = (newMessage: { name: string; email: string; message: string }) => {
    try {
      const existing = localStorage.getItem('portfolio_admin_messages');
      const messages = existing ? JSON.parse(existing) : [];
      const messageObj = {
        id: 'msg-' + Date.now(),
        name: newMessage.name,
        email: newMessage.email,
        message: newMessage.message,
        date: new Date().toLocaleString(),
        timestamp: Date.now(),
        read: false,
        starred: false,
      };
      messages.unshift(messageObj);
      localStorage.setItem('portfolio_admin_messages', JSON.stringify(messages));
    } catch (e) {
      console.warn('Could not save to admin local storage', e);
    }
  };

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!formData.message.trim()) return;

    setIsSubmitting(true);
    setErrorMessage(null);

    // Save message locally into Admin Inbox instantly
    saveMessageToAdminInbox(formData);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: 'b337c7ed-49a8-4228-89c0-e0708f515db8',
          name: formData.name,
          email: formData.email,
          message: formData.message,
          subject: `New Portfolio Message from ${formData.name}`,
          from_name: 'Ahmed Mabrouk Portfolio Contact Form',
          to_email: PERSONAL_INFO.email,
        }),
      });

      const result = await response.json();

      if (result.success || response.ok) {
        setIsSubmitting(false);
        setIsSuccess(true);
      } else {
        throw new Error(result.message || 'Submission failed');
      }
    } catch (err) {
      console.warn('Primary API submission notice, executing mailto fallback...', err);
      window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
        `Portfolio Inquiry from ${formData.name}`
      )}&body=${encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
      )}`;
      setIsSubmitting(false);
      setIsSuccess(true);
    }
  };

  return (
    <section id="contact" className="py-24 px-6 lg:px-12 border-t border-border-custom bg-bg-base relative">
      <div className="max-w-4xl mx-auto space-y-12 text-center">
        {/* Header */}
        <div>
          <span className="text-xs font-mono text-sky-400 tracking-wide uppercase px-3.5 py-1 rounded-full bg-sky-500/10 border border-sky-400/30">
            // 07 — INITIATE CONTACT & CONNECT
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary mt-3">
            Have a project? Tell me what you're building.
          </h2>
          <p className="text-sm font-mono text-text-muted mt-2">
            Direct email integration • Messages sent straight to <strong className="text-sky-400">{PERSONAL_INFO.email}</strong>
          </p>
        </div>

        {/* Quick Social & Contact Badges */}
        <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-mono">
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-full glass-soothing text-sky-400 hover:border-sky-400/50 transition-all shadow-sm"
          >
            <Linkedin className="w-4 h-4 text-sky-400" />
            <span>LinkedIn Profile</span>
          </a>

          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-full glass-soothing text-sky-400 hover:border-sky-400/50 transition-all shadow-sm"
          >
            <Github className="w-4 h-4 text-sky-400" />
            <span>GitHub Profile</span>
          </a>

          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="flex items-center gap-2 px-4 py-2 rounded-full glass-soothing text-sky-400 hover:border-sky-400/50 transition-all shadow-sm"
          >
            <Mail className="w-4 h-4 text-sky-400" />
            <span>{PERSONAL_INFO.email}</span>
          </a>
        </div>

        {/* Form Container Glass Panel */}
        <div className="glass-soothing p-8 rounded-3xl shadow-2xl text-left border border-sky-400/30 relative overflow-hidden">
          {!isSuccess ? (
            <form onSubmit={showAllFields ? handleSubmit : handleNext} className="space-y-6">
              {errorMessage && (
                <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-mono flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-red-400" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {!showAllFields ? (
                /* Progressive Single Field Mode */
                <AnimatePresence mode="wait">
                  {step === 0 && (
                    <motion.div
                      key="step-name"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-2"
                    >
                      <label className="text-xs font-mono text-sky-400 uppercase tracking-wider block font-bold">
                        STEP 1/3 — YOUR NAME:
                      </label>
                      <input
                        type="text"
                        required
                        autoFocus
                        placeholder="e.g. Sarah Jenkins"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        onKeyDown={(e) => e.key === 'Enter' && handleNext(e)}
                        className="w-full px-4 py-3.5 rounded-xl bg-white text-black font-semibold placeholder:text-gray-500 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-sky-400 transition-all shadow-inner"
                      />
                    </motion.div>
                  )}

                  {step === 1 && (
                    <motion.div
                      key="step-email"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-2"
                    >
                      <label className="text-xs font-mono text-sky-400 uppercase tracking-wider block font-bold">
                        STEP 2/3 — YOUR EMAIL ADDRESS:
                      </label>
                      <input
                        type="email"
                        required
                        autoFocus
                        placeholder="e.g. sarah@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        onKeyDown={(e) => e.key === 'Enter' && handleNext(e)}
                        className="w-full px-4 py-3.5 rounded-xl bg-white text-black font-semibold placeholder:text-gray-500 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-sky-400 transition-all shadow-inner"
                      />
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div
                      key="step-message"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-2"
                    >
                      <label className="text-xs font-mono text-sky-400 uppercase tracking-wider block font-bold">
                        STEP 3/3 — PROJECT SPEC / MESSAGE:
                      </label>
                      <textarea
                        required
                        autoFocus
                        rows={4}
                        placeholder="Tell me about your product goals, timeline, or front-end requirements..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full px-4 py-3.5 rounded-xl bg-white text-black font-semibold placeholder:text-gray-500 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-sky-400 transition-all shadow-inner resize-none"
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              ) : (
                /* All Fields Mode */
                <div className="space-y-4 font-mono text-xs">
                  <div>
                    <label className="text-text-muted block mb-1 font-bold">YOUR NAME</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white text-black font-semibold placeholder:text-gray-500 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-sky-400 transition-all shadow-inner"
                    />
                  </div>
                  <div>
                    <label className="text-text-muted block mb-1 font-bold">YOUR EMAIL</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white text-black font-semibold placeholder:text-gray-500 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-sky-400 transition-all shadow-inner"
                    />
                  </div>
                  <div>
                    <label className="text-text-muted block mb-1 font-bold">MESSAGE</label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white text-black font-semibold placeholder:text-gray-500 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-sky-400 transition-all shadow-inner resize-none"
                    />
                  </div>
                </div>
              )}

              {/* Form Controls Footer */}
              <div className="flex items-center justify-between pt-4 border-t border-border-custom">
                <button
                  type="button"
                  onClick={() => setShowAllFields(!showAllFields)}
                  className="text-xs font-mono text-text-muted hover:text-sky-400 underline font-semibold"
                >
                  {showAllFields ? 'Switch to Step-by-Step' : 'Show All Fields'}
                </button>

                {!showAllFields ? (
                  <Button
                    type="submit"
                    variant="primary"
                    disabled={isSubmitting}
                    icon={step < 2 ? <ArrowRight className="w-4 h-4" /> : <Send className="w-4 h-4" />}
                  >
                    {isSubmitting ? 'TRANSMITTING...' : step < 2 ? 'NEXT STEP' : 'SEND EMAIL TO AHMED'}
                  </Button>
                ) : (
                  <Button type="submit" variant="primary" disabled={isSubmitting} icon={<Send className="w-4 h-4" />}>
                    {isSubmitting ? 'TRANSMITTING...' : 'SEND EMAIL TO AHMED'}
                  </Button>
                )}
              </div>
            </form>
          ) : (
            /* Victory Success State */
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-8 space-y-4"
            >
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 border-2 border-emerald-400 flex items-center justify-center mx-auto text-emerald-400 shadow-lg">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="font-display font-bold text-xl text-text-primary">
                Email Delivered Successfully!
              </h3>
              <p className="font-mono text-xs text-sky-400">
                Your message was sent directly to {PERSONAL_INFO.email}
              </p>
              <p className="text-xs text-text-muted">
                Thank you for reaching out, {formData.name || 'there'}. Ahmed will reply to your email shortly.
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
});

