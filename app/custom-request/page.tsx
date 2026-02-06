'use client';

import React from "react"

import { useState } from 'react';
import { FileText, Send, CheckCircle2 } from 'lucide-react';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useLanguage } from '@/lib/language-context';

export default function CustomRequestPage() {
  const { t } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const [ticketNumber] = useState(`NH${Math.floor(Math.random() * 100000)}`);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-2xl mx-auto text-center space-y-6">
            <div className="w-24 h-24 rounded-full bg-green-500/20 border-2 border-green-500 mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-12 h-12 text-green-500" />
            </div>
            <h2 className="text-4xl font-bold text-gold">Request Submitted!</h2>
            <p className="text-lg text-muted-foreground">
              Your custom project request has been received. Our team will review it and contact you within 24-48 hours.
            </p>
            <div className="glass rounded-xl p-6 space-y-4">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Ticket Number:</span>
                <span className="font-mono font-bold text-gold">{ticketNumber}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Status:</span>
                <span className="text-yellow-500 font-medium">Pending Review</span>
              </div>
            </div>
            <div className="flex gap-4 justify-center pt-4">
              <Button
                className="bg-primary hover:bg-primary/90"
                onClick={() => window.location.href = '/'}
              >
                Back to Home
              </Button>
              <Button
                variant="outline"
                className="border-secondary text-secondary bg-transparent"
                onClick={() => window.location.href = '/support'}
              >
                {t('contactSupport')}
              </Button>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/30 mb-4">
              <FileText className="w-4 h-4 text-primary" />
              <span className="text-sm text-muted-foreground">Professional Custom Development</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-gold">{t('customProjectRequest')}</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Tell us about your project requirements and our expert team will provide a custom solution tailored to your needs
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="glass rounded-xl p-8 space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Name */}
              <div className="space-y-2">
                <Label htmlFor="name">Full Name *</Label>
                <Input
                  id="name"
                  required
                  placeholder="John Doe"
                  className="bg-black/50 border-white/20"
                />
              </div>

              {/* Email */}
              <div className="space-y-2">
                <Label htmlFor="email">Email Address *</Label>
                <Input
                  id="email"
                  type="email"
                  required
                  placeholder="john@example.com"
                  className="bg-black/50 border-white/20"
                />
              </div>
            </div>

            {/* Project Name */}
            <div className="space-y-2">
              <Label htmlFor="projectName">{t('projectName')} *</Label>
              <Input
                id="projectName"
                required
                placeholder="E-commerce Platform for Fashion Industry"
                className="bg-black/50 border-white/20"
              />
            </div>

            {/* Project Type */}
            <div className="space-y-2">
              <Label htmlFor="projectType">Project Type *</Label>
              <Select required>
                <SelectTrigger className="bg-black/50 border-white/20">
                  <SelectValue placeholder="Select project type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="web">Web Application</SelectItem>
                  <SelectItem value="mobile">Mobile Application</SelectItem>
                  <SelectItem value="desktop">Desktop Application</SelectItem>
                  <SelectItem value="api">API Development</SelectItem>
                  <SelectItem value="integration">System Integration</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <Label htmlFor="description">{t('projectDescription')} *</Label>
              <Textarea
                id="description"
                required
                rows={6}
                placeholder="Describe your project in detail: features, functionality, target audience, etc."
                className="bg-black/50 border-white/20 resize-none"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Budget */}
              <div className="space-y-2">
                <Label htmlFor="budget">{t('estimatedBudget')}</Label>
                <Select>
                  <SelectTrigger className="bg-black/50 border-white/20">
                    <SelectValue placeholder="Select budget range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="500-1000">$500 - $1,000</SelectItem>
                    <SelectItem value="1000-5000">$1,000 - $5,000</SelectItem>
                    <SelectItem value="5000-10000">$5,000 - $10,000</SelectItem>
                    <SelectItem value="10000+">$10,000+</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Timeline */}
              <div className="space-y-2">
                <Label htmlFor="timeline">{t('expectedDuration')}</Label>
                <Select>
                  <SelectTrigger className="bg-black/50 border-white/20">
                    <SelectValue placeholder="Select timeline" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1-2weeks">1-2 weeks</SelectItem>
                    <SelectItem value="1month">1 month</SelectItem>
                    <SelectItem value="2-3months">2-3 months</SelectItem>
                    <SelectItem value="3months+">3+ months</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Technical Preferences */}
            <div className="space-y-2">
              <Label htmlFor="tech">{t('technicalPreferences')}</Label>
              <Input
                id="tech"
                placeholder="React, Node.js, PostgreSQL, AWS, etc."
                className="bg-black/50 border-white/20"
              />
            </div>

            {/* File Upload (Mock) */}
            <div className="space-y-2">
              <Label htmlFor="files">{t('attachFiles')} (Optional)</Label>
              <div className="border-2 border-dashed border-white/20 rounded-lg p-8 text-center">
                <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
                <p className="text-sm text-muted-foreground mb-2">
                  Drag and drop files here, or click to browse
                </p>
                <p className="text-xs text-muted-foreground">
                  Supported: PDF, DOC, Images (Max 10MB)
                </p>
              </div>
            </div>

            {/* Submit */}
            <div className="pt-4">
              <Button
                type="submit"
                className="w-full bg-primary hover:bg-primary/90 text-white h-12 text-lg glow-blue"
              >
                <Send className="w-5 h-5 mr-2" />
                {t('submitRequest')}
              </Button>
            </div>

            <p className="text-xs text-muted-foreground text-center">
              By submitting this form, you agree to our Terms of Service and Privacy Policy
            </p>
          </form>
        </div>
      </div>

      <Footer />
    </div>
  );
}
