import { useState, useRef, type ChangeEvent, type FormEvent } from 'react';
import { CheckCircle2, Clock, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import emailjs from '@emailjs/browser';
import { toast } from '@/components/ui/sonner';
import image from '@/assets/economic-hero.jpg';
import { PageIntro } from '@/components/SiteShell';
import { usePageMeta } from '@/hooks/use-page-meta';

interface ContactFormData {
  name: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  website: string; // Honeypot field
}

const SUBMIT_COOLDOWN_MS = 30_000;

const Contact = () => {
  usePageMeta({
    title: 'Contact Economic Group | Navi Mumbai',
    description:
      'Contact Economic Group in Kalamboli, Navi Mumbai for logistics, enterprise and environmental service enquiries.',
  });

  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    company: '',
    email: '',
    phone: '',
    service: '',
    message: '',
    website: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [mapError, setMapError] = useState(false);
  const lastSubmittedAtRef = useRef<number>(0);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (formData.website.trim() !== '') {
      return;
    }

    const now = Date.now();
    if (now - lastSubmittedAtRef.current < SUBMIT_COOLDOWN_MS) {
      toast.error('Please wait a few seconds before sending another enquiry.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      toast.error('Please enter a valid email address.');
      return;
    }

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      toast.error('Enquiry form is temporarily unavailable. Please call or email us directly.');
      return;
    }

    setIsSubmitting(true);

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: formData.name.trim(),
          from_email: formData.email.trim(),
          company: formData.company.trim(),
          phone: formData.phone.trim(),
          service: formData.service,
          message: `Service: ${formData.service}\nPhone: ${formData.phone.trim()}\n\n${formData.message.trim()}`,
          to_email: 'rahul.t@economic-logistics.in',
        },
        publicKey
      );

      lastSubmittedAtRef.current = Date.now();
      setSent(true);
      toast.success("Thank you for your enquiry! We'll get back to you soon.");
    } catch {
      toast.error('Failed to send enquiry. Please try again or reach us by phone.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PageIntro
      eyebrow="Contact"
      title="Let’s build a better solution together."
      description="Tell us what your operation needs. Our team is ready to discuss logistics, enterprise and waste management solution."
      image={image}
    >
      <section className="section">
        <div className="site-container grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <aside>
            <p className="eyebrow text-gold">Get in touch</p>
            <h2 className="mt-5 text-3xl font-semibold">Economic Group</h2>
            <div className="mt-8 space-y-6 text-sm leading-6 text-muted-foreground">
              <p className="flex gap-4">
                <MapPin className="mt-0.5 shrink-0 text-gold" size={20} />
                <span>
                  Office No: A-104, 1st floor, Steel Chamber,
                  <br />
                  Plot No.514, KWC Road Kalamboli,
                  <br />
                  Navi Mumbai - 410218.
                </span>
              </p>
              <p className="flex gap-4">
                <Phone className="mt-0.5 shrink-0 text-gold" size={20} />
                <span>
                  <a href="tel:+919594319955" className="hover:text-primary">
                    +91 9594319955
                  </a>
                  <br />
                  <a href="tel:+917666931808" className="hover:text-primary">
                    +91 7666931808
                  </a>
                </span>
              </p>
              <p className="flex gap-4">
                <Mail className="mt-0.5 shrink-0 text-gold" size={20} />
                <span>
                  <a href="mailto:rahul.t@economic-logistics.in" className="hover:text-primary">
                    rahul.t@economic-logistics.in
                  </a>
                </span>
              </p>
              <p className="flex gap-4">
                <Clock className="mt-0.5 shrink-0 text-gold" size={20} />
                <span>
                  Monday–Saturday: 10:00 AM–6:00 PM
                  <br />
                  Sunday: Closed
                </span>
              </p>
            </div>
          </aside>

          <div className="border border-border bg-muted p-6 md:p-10">
            {sent ? (
              <div className="grid min-h-96 place-items-center text-center">
                <div>
                  <CheckCircle2 className="mx-auto text-primary" size={42} />
                  <h2 className="mt-5 text-2xl font-semibold">Thank you for your enquiry.</h2>
                  <p className="mt-3 text-sm text-muted-foreground">
                    Your details have been sent to the Economic Group team.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false);
                      setFormData({
                        name: '',
                        company: '',
                        email: '',
                        phone: '',
                        service: '',
                        message: '',
                        website: '',
                      });
                    }}
                    className="button-primary mt-6"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
                {/* Hidden anti-spam honeypot */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={formData.website}
                    onChange={handleChange}
                  />
                </div>

                <Field
                  label="Name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  disabled={isSubmitting}
                />
                <Field
                  label="Company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  disabled={isSubmitting}
                />
                <Field
                  label="Email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  disabled={isSubmitting}
                />
                <Field
                  label="Phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  disabled={isSubmitting}
                />

                <label className="text-sm font-semibold sm:col-span-2">
                  Service Required
                  <select
                    name="service"
                    className="form-field mt-2"
                    required
                    value={formData.service}
                    onChange={handleChange}
                    disabled={isSubmitting}
                  >
                    <option value="" disabled>
                      Select a service
                    </option>
                    <option value="Logistics">Logistics</option>
                    <option value="Enterprise Solutions">Enterprise Solutions</option>
                    <option value="Waste Management Solution">Waste Management Solution</option>
                  </select>
                </label>

                <label className="text-sm font-semibold sm:col-span-2">
                  Message
                  <textarea
                    name="message"
                    className="form-field mt-2 min-h-32 resize-y"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    disabled={isSubmitting}
                  />
                </label>

                <button
                  className="button-primary sm:col-span-2 sm:justify-self-start disabled:opacity-60"
                  type="submit"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Sending Enquiry...' : 'Send Enquiry'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Visit Our Office Map Section */}
      <section className="section bg-muted">
        <div className="site-container">
          <div className="max-w-2xl">
            <p className="eyebrow text-gold">Navi Mumbai Headquarters</p>
            <h2 className="mt-5 text-3xl font-semibold text-foreground md:text-4xl">
              Visit Our Office
            </h2>
            <p className="mt-4 leading-7 text-muted-foreground">
              Located in the heart of the business district for easy access.
            </p>
          </div>

          <div className="mt-10 overflow-hidden border border-border bg-background">
            {mapError ? (
              <div className="flex h-[420px] items-center justify-center p-8 text-center">
                <div>
                  <MapPin className="mx-auto text-gold" size={40} />
                  <h3 className="mt-4 text-xl font-semibold text-foreground">Map Unavailable</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Unable to load the interactive map.
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      window.open(
                        'https://maps.google.com/?q=Steel+Chamber+K+B+And+O+P+Co-Op',
                        '_blank',
                        'noopener,noreferrer'
                      )
                    }
                    className="button-primary mt-5"
                  >
                    View on Google Maps <ExternalLink size={16} />
                  </button>
                </div>
              </div>
            ) : (
              <iframe
                title="Economic Group Office Location on Google Maps"
                className="h-[420px] w-full"
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d965367.2131954873!2d72.61576065381905!3d19.06524665844417!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7e9d0072fd3db%3A0x83596087895e2849!2sSteel%20Chamber%20K%20B%20And%20O%20P%20Co-Op!5e0!3m2!1sen!2sin!4v1749924923236!5m2!1sen!2sin"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                onError={() => setMapError(true)}
              />
            )}
          </div>
        </div>
      </section>
    </PageIntro>
  );
};

function Field({
  label,
  name,
  type = 'text',
  value,
  onChange,
  required = false,
  disabled = false,
}: {
  label: string;
  name: string;
  type?: string;
  value: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
  disabled?: boolean;
}) {
  return (
    <label className="text-sm font-semibold">
      {label}
      <input
        className="form-field mt-2"
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        required={required}
        disabled={disabled}
      />
    </label>
  );
}

export default Contact;
