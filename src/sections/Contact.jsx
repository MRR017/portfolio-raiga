import React, { useState } from 'react';
import { Mail, Send, Check, Copy, ArrowUpRight, AlertCircle, CheckCircle2 } from 'lucide-react';
import emailjs from '@emailjs/browser';
import AnimatedSection from '../components/AnimatedSection';
import SectionHeading from '../components/SectionHeading';
import Button from '../components/Button';
import { Github } from '../components/BrandIcons';

export default function Contact({ profile }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null); // 'success' | 'mailto' | 'error' | null
  const [feedback, setFeedback] = useState('');
  const [copied, setCopied] = useState(false);

  const contactEmail = profile.email || 'email@anda.com';

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(contactEmail);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const isValidEnvValue = (val) => val && !val.startsWith('your_');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);
    setFeedback('');

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus('error');
      setFeedback('Mohon lengkapi nama, email, dan pesan Anda.');
      return;
    }

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (isValidEnvValue(serviceId) && isValidEnvValue(templateId) && isValidEnvValue(publicKey)) {
      setLoading(true);
      try {
        await emailjs.send(
          serviceId,
          templateId,
          {
            from_name: formData.name,
            from_email: formData.email,
            message: formData.message,
            to_name: profile.name
          },
          publicKey
        );
        setStatus('success');
        setFeedback('Pesan berhasil dikirim. Terima kasih telah menghubungi.');
        setFormData({ name: '', email: '', message: '' });
      } catch (err) {
        console.error('EmailJS error:', err);
        setStatus('error');
        setFeedback('Pengiriman melalui form gagal. Silakan hubungi langsung melalui email.');
      } finally {
        setLoading(false);
      }
      return;
    }

    // Honest mailto fallback when EmailJS keys are not configured
    const subject = encodeURIComponent(`Inquiry Portfolio dari ${formData.name}`);
    const body = encodeURIComponent(
      `Nama: ${formData.name}\nEmail: ${formData.email}\n\nPesan:\n${formData.message}`
    );
    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
    setStatus('mailto');
    setFeedback('Membuka aplikasi email Anda dengan draf pesan yang telah disiapkan.');
  };

  return (
    <AnimatedSection id="contact">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Direct Details */}
          <div className="lg:col-span-5 space-y-6">
            <SectionHeading
              eyebrow="Kontak"
              title={profile.footer_heading}
              subtitle={profile.footer_text}
              className="!mb-0"
            />

            <div className="space-y-3 pt-2">
              <div className="p-4 rounded-xl bg-white border border-[#E5E4DF] flex items-center justify-between gap-3">
                <a
                  href={`mailto:${contactEmail}`}
                  className="flex items-center gap-3 min-w-0 group"
                >
                  <div className="w-9 h-9 rounded-lg bg-[#F3F2EE] text-[#18181B] flex items-center justify-center shrink-0">
                    <Mail size={16} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-medium uppercase tracking-wider text-[#52525B]">
                      Email
                    </div>
                    <div className="text-sm font-medium text-[#18181B] group-hover:text-[#2557D6] transition-colors truncate">
                      {contactEmail}
                    </div>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Salin alamat email"
                  className="p-2 rounded-lg text-[#52525B] hover:text-[#18181B] hover:bg-[#F3F2EE] transition-colors cursor-pointer shrink-0"
                >
                  {copied ? <Check size={16} className="text-[#2557D6]" /> : <Copy size={16} />}
                </button>
              </div>

              {profile.github_url && (
                <a
                  href={profile.github_url}
                  target="_blank"
                  rel="noreferrer"
                  className="p-4 rounded-xl bg-white border border-[#E5E4DF] hover:border-[#D4D2CC] flex items-center justify-between transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-[#F3F2EE] text-[#18181B] flex items-center justify-center shrink-0">
                      <Github size={16} />
                    </div>
                    <div>
                      <div className="text-[11px] font-medium uppercase tracking-wider text-[#52525B]">
                        GitHub
                      </div>
                      <div className="text-sm font-medium text-[#18181B] group-hover:text-[#2557D6] transition-colors">
                        Lihat Repository
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight size={16} className="text-[#52525B] group-hover:text-[#18181B]" />
                </a>
              )}
            </div>
          </div>

          {/* Right Column: Clean Inquiry Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="p-6 sm:p-8 rounded-2xl bg-white border border-[#E5E4DF] space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-[#18181B] mb-2">
                    Nama
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Nama lengkap Anda"
                    required
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF9F6] border border-[#E5E4DF] text-sm text-[#18181B] placeholder-[#71717A] focus:bg-white focus:border-[#2557D6] focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold text-[#18181B] mb-2">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="nama@domain.com"
                    required
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF9F6] border border-[#E5E4DF] text-sm text-[#18181B] placeholder-[#71717A] focus:bg-white focus:border-[#2557D6] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-semibold text-[#18181B] mb-2">
                  Pesan
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Ceritakan singkat mengenai kebutuhan proyek atau kolaborasi..."
                  required
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF9F6] border border-[#E5E4DF] text-sm text-[#18181B] placeholder-[#71717A] focus:bg-white focus:border-[#2557D6] focus:outline-none transition-colors resize-none"
                />
              </div>

              {status && (
                <div
                  className={`p-3.5 rounded-lg text-xs flex items-start gap-2.5 border ${
                    status === 'error'
                      ? 'bg-red-50 border-red-200 text-red-800'
                      : 'bg-[#EEF2FF] border-[#2557D6]/20 text-[#1E3A8A]'
                  }`}
                >
                  {status === 'error' ? (
                    <AlertCircle size={15} className="shrink-0 mt-0.5" />
                  ) : (
                    <CheckCircle2 size={15} className="shrink-0 mt-0.5 text-[#2557D6]" />
                  )}
                  <span>{feedback}</span>
                </div>
              )}

              <div className="pt-1 flex items-center justify-between gap-4">
                <Button type="submit" variant="primary" size="md" disabled={loading} icon={Send}>
                  {loading ? 'Mengirim...' : 'Kirim Pesan'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
