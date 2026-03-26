"use client";

import { useState } from "react";
import Image from "next/image";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { Footer } from "@/sections/Footer";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";

const contactInfo = [
  {
    icon: MapPin,
    title: "Visit Us",
    details: ["123 Fashion Street", "Mumbai, Maharashtra 400001"],
  },
  {
    icon: Phone,
    title: "Call Us",
    details: ["+91 98765 43210", "Mon-Sat, 10am-7pm IST"],
  },
  {
    icon: Mail,
    title: "Email Us",
    details: ["hello@manishajewels.com", "We reply within 24 hours"],
  },
  {
    icon: Clock,
    title: "Working Hours",
    details: ["Monday - Saturday", "10:00 AM - 7:00 PM IST"],
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">(
    "idle"
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setSubmitStatus("success");
    setFormData({ name: "", email: "", phone: "", subject: "", message: "" });

    setTimeout(() => setSubmitStatus("idle"), 5000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <>
      {/* Hero */}
      <section className="pt-24 pb-12 md:pt-32 md:pb-20 bg-blush">
        <div className="container-luxury">
          <ScrollReveal animation="fadeUp" className="text-center max-w-2xl mx-auto">
            <p className="section-label mb-4">GET IN TOUCH</p>
            <h1 className="font-serif italic text-display-1 text-text-dark mb-6">
              Let&apos;s Connect
            </h1>
            <p className="text-body text-text-mid">
              Whether you have a question about our collections, need styling
              advice, or want to book a personal consultation, we&apos;re here to
              help.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-12 md:py-20 bg-blush">
        <div className="container-luxury">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, index) => (
              <ScrollReveal
                key={info.title}
                animation="fadeUp"
                delay={index * 0.1}
              >
                <div className="p-6 bg-petal/30 rounded-luxury text-center">
                  <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center rounded-full bg-rose/10">
                    <info.icon className="w-5 h-5 text-rose" />
                  </div>
                  <h3 className="font-serif text-lg text-text-dark mb-2">
                    {info.title}
                  </h3>
                  {info.details.map((detail, i) => (
                    <p key={i} className="text-sm text-text-mid">
                      {detail}
                    </p>
                  ))}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Image */}
      <section id="contact-form" className="py-20 md:py-32 bg-blush">
        <div className="container-luxury">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Form */}
            <ScrollReveal animation="fadeUp">
              <div>
                <h2 className="font-serif text-3xl text-text-dark mb-2">
                  Send Us a Message
                </h2>
                <p className="text-body text-text-mid mb-8">
                  Fill out the form below and we&apos;ll get back to you within 24
                  hours.
                </p>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <Input
                      label="Your Name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      required
                    />
                    <Input
                      label="Email Address"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      required
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <Input
                      label="Phone Number"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                    />
                    <div>
                      <label htmlFor="subject" className="block mb-2 text-label text-text-light">
                        Subject
                      </label>
                      <select
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-transparent border-[0.5px] border-petal-mid rounded-luxury font-sans text-sm font-light text-text-dark focus:outline-none focus:border-gold transition-colors"
                        required
                      >
                        <option value="">Select a subject</option>
                        <option value="general">General Inquiry</option>
                        <option value="product">Product Question</option>
                        <option value="consultation">Book Consultation</option>
                        <option value="order">Order Status</option>
                        <option value="feedback">Feedback</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block mb-2 text-label text-text-light">
                      Your Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={5}
                      placeholder="Tell us how we can help you..."
                      className="w-full px-4 py-3 bg-transparent border-[0.5px] border-petal-mid rounded-luxury font-sans text-sm font-light text-text-dark placeholder:text-text-light focus:outline-none focus:border-gold transition-colors resize-none"
                      required
                    />
                  </div>

                  <Button
                    type="submit"
                    variant="primary"
                    className="w-full sm:w-auto"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </Button>

                  {submitStatus === "success" && (
                    <p className="text-green-600 text-sm">
                      Thank you! Your message has been sent successfully.
                    </p>
                  )}
                  {submitStatus === "error" && (
                    <p className="text-error text-sm">
                      Something went wrong. Please try again.
                    </p>
                  )}
                </form>
              </div>
            </ScrollReveal>

            {/* Image */}
            <ScrollReveal animation="clipReveal" delay={0.2}>
              <div className="relative h-full min-h-[400px] rounded-luxury overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=800&h=1000&fit=crop"
                  alt="Manisha Jewels Studio"
                  fill
                  className="object-cover"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Book Consultation CTA */}
      <section className="py-20 md:py-32 bg-rose">
        <div className="container-luxury">
          <ScrollReveal animation="fadeUp" className="max-w-3xl mx-auto text-center">
            <p className="section-label mb-4 text-gold">PRIVATE VIEWING</p>
            <h2 className="font-serif text-3xl md:text-4xl text-blush mb-4">
              Book a Private Consultation
            </h2>
            <p className="text-body text-gold-light mb-8">
              Experience our collection in person. Schedule a private viewing at our atelier 
              and let our experts guide you through our exquisite pieces.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://wa.me/919999999999?text=Hi!%20I'd%20like%20to%20book%20a%20private%20consultation."
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  variant="ghost"
                  size="lg"
                  className="border-gold text-gold hover:bg-gold hover:text-rose-dark"
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Book via WhatsApp
                </Button>
              </a>
              <a href="#contact-form" onClick={(e) => {
                e.preventDefault();
                document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' });
                setFormData((prev) => ({ ...prev, subject: "consultation" }));
              }}>
                <Button
                  variant="ghost"
                  size="lg"
                  className="border-blush text-blush hover:bg-blush hover:text-rose-dark"
                >
                  Book via Form
                </Button>
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* WhatsApp CTA */}
      <section className="py-20 md:py-32 bg-blush">
        <div className="container-luxury">
          <ScrollReveal animation="fadeUp" className="max-w-3xl mx-auto text-center">
            <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center rounded-full bg-rose/10">
              <MessageCircle className="w-8 h-8 text-rose" />
            </div>
            <h2 className="font-serif text-3xl md:text-4xl text-text-dark mb-4">
              Prefer WhatsApp?
            </h2>
            <p className="text-body text-text-mid mb-8">
              Get instant responses to your queries. Our team is available on
              WhatsApp for quick assistance.
            </p>
            <a
              href="https://wa.me/919999999999"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                variant="ghost"
                size="lg"
                className="border-rose text-rose hover:bg-rose hover:text-blush"
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                Chat on WhatsApp
              </Button>
            </a>
          </ScrollReveal>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 md:py-32 bg-petal/30">
        <div className="container-luxury">
          <ScrollReveal animation="fadeUp" className="text-center mb-12">
            <p className="section-label mb-4">VISIT US</p>
            <h2 className="font-serif text-3xl md:text-4xl text-text-dark mb-4">
              Our Atelier
            </h2>
            <p className="text-body text-text-mid max-w-xl mx-auto">
              Visit our studio to experience the craftsmanship and elegance of our collections in person.
            </p>
          </ScrollReveal>
          
          <ScrollReveal animation="fadeUp" delay={0.2}>
            <div className="relative w-full h-[400px] md:h-[500px] rounded-luxury overflow-hidden border border-petal-mid shadow-luxury">
              {/* Google Maps Embed */}
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d241317.1160984904!2d72.74109947818294!3d19.08219783942706!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6306644edc1%3A0x5da4ed8f8d648c69!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Manisha Jewels Location"
                className="absolute inset-0"
              />
              
              {/* Address Overlay Card */}
              <div className="absolute bottom-4 left-4 right-4 md:left-auto md:right-4 md:w-80 bg-blush/95 backdrop-blur-sm rounded-luxury p-6 border border-petal-mid shadow-lg">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-rose/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-rose" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg text-text-dark mb-1">Manisha Jewels</h3>
                    <p className="text-sm text-text-mid leading-relaxed">
                      123 Fashion Street<br />
                      Bandra West, Mumbai<br />
                      Maharashtra 400050<br />
                      India
                    </p>
                    <div className="mt-3 pt-3 border-t border-petal-mid/50">
                      <p className="text-micro text-text-light">
                        Mon - Sat: 10:00 AM - 7:00 PM
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </>
  );
}
