'use client';

import { useState } from 'react';
import { MessageCircle, Mail, Phone, HelpCircle, Wrench, Sparkles, Send } from 'lucide-react';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useLanguage } from '@/lib/language-context';

export default function SupportPage() {
  const { t } = useLanguage();
  const [chatOpen, setChatOpen] = useState(false);

  const services = [
    {
      icon: Wrench,
      title: { en: 'Installation Service', ar: 'خدمة التركيب' },
      description: { en: 'Professional installation and setup of your purchased products', ar: 'تركيب وإعداد احترافي للمنتجات المشتراة' },
      price: 'From $30',
    },
    {
      icon: Sparkles,
      title: { en: 'Customization Service', ar: 'خدمة التخصيص' },
      description: { en: 'Tailor products to match your brand and requirements', ar: 'تخصيص المنتجات لتتناسب مع علامتك التجارية ومتطلباتك' },
      price: 'From $100',
    },
    {
      icon: HelpCircle,
      title: { en: 'Priority Support', ar: 'دعم الأولوية' },
      description: { en: '24/7 dedicated support with guaranteed response time', ar: 'دعم مخصص على مدار الساعة مع وقت استجابة مضمون' },
      price: '$50/month',
    },
  ];

  const faqs = [
    {
      question: { en: 'How do I download my purchased products?', ar: 'كيف أقوم بتحميل المنتجات المشتراة؟' },
      answer: { en: 'After purchase, you will receive an email with download links. You can also access them from your account dashboard.', ar: 'بعد الشراء، ستتلقى بريدًا إلكترونيًا يحتوي على روابط التحميل. يمكنك أيضًا الوصول إليها من لوحة التحكم الخاصة بك.' },
    },
    {
      question: { en: 'What is your refund policy?', ar: 'ما هي سياسة الاسترجاع؟' },
      answer: { en: 'We offer a 14-day money-back guarantee for all digital products if they do not meet the described specifications.', ar: 'نوفر ضمان استرجاع المال لمدة 14 يومًا لجميع المنتجات الرقمية إذا لم تلبِ المواصفات الموصوفة.' },
    },
    {
      question: { en: 'Do you provide technical support?', ar: 'هل تقدمون الدعم الفني؟' },
      answer: { en: 'Yes! All products come with basic support. You can upgrade to priority support for faster response times.', ar: 'نعم! جميع المنتجات تأتي مع دعم أساسي. يمكنك الترقية إلى دعم الأولوية للحصول على أوقات استجابة أسرع.' },
    },
  ];

  const { locale } = useLanguage();

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gold">{t('support')}</span> Center
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Get help with your products, request custom services, or contact our team
          </p>
        </div>

        {/* Quick Contact Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          <div className="glass glass-hover rounded-xl p-6 text-center space-y-4 cursor-pointer" onClick={() => setChatOpen(!chatOpen)}>
            <div className="w-16 h-16 rounded-full bg-primary/20 border-2 border-primary mx-auto flex items-center justify-center">
              <MessageCircle className="w-8 h-8 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-1">Live Chat</h3>
              <p className="text-sm text-muted-foreground">Chat with our support team</p>
            </div>
            <Button className="w-full bg-primary hover:bg-primary/90">
              Start Chat
            </Button>
          </div>

          <div className="glass glass-hover rounded-xl p-6 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-secondary/20 border-2 border-secondary mx-auto flex items-center justify-center">
              <Mail className="w-8 h-8 text-secondary" />
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-1">Email Support</h3>
              <p className="text-sm text-muted-foreground">Response within 24 hours</p>
            </div>
            <Button variant="outline" className="w-full border-secondary text-secondary bg-transparent">
              info@nawarhasan.pro
            </Button>
          </div>

          <div className="glass glass-hover rounded-xl p-6 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-green-500/20 border-2 border-green-500 mx-auto flex items-center justify-center">
              <Phone className="w-8 h-8 text-green-500" />
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-1">Phone Support</h3>
              <p className="text-sm text-muted-foreground">Mon-Fri, 9AM-6PM</p>
            </div>
            <Button variant="outline" className="w-full border-green-500 text-green-500 bg-transparent">
              +1 (555) 123-4567
            </Button>
          </div>
        </div>

        {/* Services */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-center">
            <span className="text-gold">Professional Services</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <div key={i} className="glass rounded-xl p-6 space-y-4">
                <service.icon className="w-12 h-12 text-primary" />
                <div>
                  <h3 className="text-xl font-semibold mb-2">{service.title[locale]}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{service.description[locale]}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-gold">{service.price}</span>
                    <Button size="sm" variant="outline" className="border-primary text-primary bg-transparent">
                      Learn More
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FAQs */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-center">
            <span className="text-gold">Frequently Asked</span> Questions
          </h2>
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, i) => (
              <details key={i} className="glass rounded-xl p-6 group">
                <summary className="font-semibold text-lg cursor-pointer list-none flex items-center justify-between">
                  {faq.question[locale]}
                  <HelpCircle className="w-5 h-5 text-primary" />
                </summary>
                <p className="text-muted-foreground mt-4 leading-relaxed">
                  {faq.answer[locale]}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* Contact Form */}
        <section className="max-w-2xl mx-auto">
          <div className="glass rounded-xl p-8">
            <h2 className="text-2xl font-bold mb-6 text-gold">Send us a Message</h2>
            <form className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    placeholder="Your name"
                    className="bg-black/50 border-white/20"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    className="bg-black/50 border-white/20"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="subject">Subject</Label>
                <Input
                  id="subject"
                  placeholder="How can we help?"
                  className="bg-black/50 border-white/20"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  rows={5}
                  placeholder="Describe your issue or question..."
                  className="bg-black/50 border-white/20 resize-none"
                />
              </div>
              <Button className="w-full bg-primary hover:bg-primary/90 h-12">
                <Send className="w-4 h-4 mr-2" />
                Send Message
              </Button>
            </form>
          </div>
        </section>
      </div>

      {/* Mock Chat Widget */}
      {chatOpen && (
        <div className="fixed bottom-6 right-6 w-96 glass rounded-xl shadow-2xl border border-primary/30 z-50">
          <div className="bg-primary p-4 rounded-t-xl flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="font-semibold">Support Team</span>
            </div>
            <button onClick={() => setChatOpen(false)} className="text-white hover:text-white/80">
              ✕
            </button>
          </div>
          <div className="p-4 space-y-4 h-96 overflow-y-auto">
            <div className="bg-white/10 rounded-lg p-3 max-w-[80%]">
              <p className="text-sm">Hello! How can we help you today?</p>
            </div>
          </div>
          <div className="p-4 border-t border-white/10">
            <div className="flex gap-2">
              <Input
                placeholder="Type your message..."
                className="bg-black/50 border-white/20"
              />
              <Button size="icon" className="bg-primary flex-shrink-0">
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
