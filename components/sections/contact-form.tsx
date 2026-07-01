"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Check } from "lucide-react";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-2xl border border-hockkee-jade/30 bg-hockkee-jade/5 p-10 text-center">
        <Check className="size-8 text-hockkee-jade" />
        <p className="font-heading text-lg text-hockkee-charcoal">
          Thank you for reaching out
        </p>
        <p className="max-w-sm text-sm text-hockkee-charcoal/70">
          We&apos;ve received your message and will get back to you soon.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
      className="space-y-5"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="name">Name</Label>
          <Input id="name" required placeholder="Your name" />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" required placeholder="you@example.com" />
        </div>
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="subject">Subject</Label>
        <Input id="subject" required placeholder="How can we help?" />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="message">Message</Label>
        <Textarea id="message" required rows={5} placeholder="Tell us more..." />
      </div>
      <Button type="submit" size="lg" className="w-full bg-hockkee-sepia hover:bg-hockkee-sepia/90 sm:w-auto">
        Send Message
      </Button>
    </form>
  );
}
