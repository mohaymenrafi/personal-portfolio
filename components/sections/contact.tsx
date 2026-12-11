"use client";

import { useState, useRef } from "react";
import { useForm } from "react-hook-form";
import { useGSAP } from "@gsap/react";
import { surfaceIn } from "@/components/ocean/reveal";
import { EMAIL, RESUME_URL } from "@/lib/site";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import emailjs from "@emailjs/browser";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email"),
  subject: z.string().min(2, "Subject is required"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type FormValues = z.infer<typeof formSchema>;

type Status = "idle" | "sending" | "success" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => void surfaceIn(".contact-content"), { scope: sectionRef });

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "", email: "", subject: "", message: "" },
  });

  async function onSubmit(values: FormValues) {
    setStatus("sending");
    try {
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        {
          from_name: values.name,
          from_email: values.email,
          subject: values.subject,
          message: values.message,
        },
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
      );
      setStatus("success");
      form.reset();
      setTimeout(() => setStatus("idle"), 4000);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    }
  }

  const field =
    "h-12 rounded-xl border-0 bg-foam/[0.06] px-4 text-base text-foam ring-1 ring-inset ring-foam/15 placeholder:text-drift/80 transition-shadow focus-visible:ring-2 focus-visible:ring-biolume focus-visible:border-0";
  const label = "text-sm font-medium text-tide";

  return (
    <section
      ref={sectionRef}
      id="contact"
      data-zone="Abyss"
      className="mx-auto max-w-5xl scroll-mt-24 py-28 md:py-40"
    >
      <div className="grid gap-12 md:grid-cols-[1fr_1.15fr] md:gap-16">
        <div className="contact-content">
          <h2 className="font-display text-4xl font-semibold tracking-[-0.03em] text-foam md:text-5xl [text-wrap:balance]">
            Let&apos;s build something.
          </h2>
          <p className="mt-6 max-w-[42ch] text-lg leading-relaxed text-tide">
            I&apos;m open to freelance projects and full-time roles. Tell me what you&apos;re
            building and I&apos;ll get back to you.
          </p>
          <div className="mt-8 flex flex-col items-start gap-3">
            <a
              href={`mailto:${EMAIL}`}
              className="text-lg text-foam underline decoration-biolume/50 underline-offset-[0.25em] transition-colors hover:decoration-biolume"
            >
              {EMAIL}
            </a>
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="pill pill-glass mt-2"
            >
              Open my resume
            </a>
          </div>
        </div>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            noValidate
            className="contact-content glass space-y-5 p-6 md:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="name"
                render={({ field: f }) => (
                  <FormItem>
                    <FormLabel className={label}>Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Your name" autoComplete="name" {...f} className={field} />
                    </FormControl>
                    <FormMessage className="text-sm text-destructive" />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field: f }) => (
                  <FormItem>
                    <FormLabel className={label}>Email</FormLabel>
                    <FormControl>
                      <Input placeholder="you@company.com" type="email" autoComplete="email" {...f} className={field} />
                    </FormControl>
                    <FormMessage className="text-sm text-destructive" />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="subject"
              render={({ field: f }) => (
                <FormItem>
                  <FormLabel className={label}>Subject</FormLabel>
                  <FormControl>
                    <Input placeholder="What is it about?" {...f} className={field} />
                  </FormControl>
                  <FormMessage className="text-sm text-destructive" />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="message"
              render={({ field: f }) => (
                <FormItem>
                  <FormLabel className={label}>Message</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="A few lines about the project, the timeline and your stack."
                      rows={6}
                      {...f}
                      className={`${field} h-auto min-h-36 resize-none py-3`}
                    />
                  </FormControl>
                  <FormMessage className="text-sm text-destructive" />
                </FormItem>
              )}
            />

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="submit"
                disabled={status === "sending"}
                className="pill pill-primary disabled:cursor-wait disabled:opacity-60"
              >
                {status === "sending" ? "Sending…" : "Send message"}
              </button>
              <p role="status" aria-live="polite" className="text-sm">
                {status === "success" && (
                  <span className="text-biolume">Message sent. I&apos;ll get back to you soon.</span>
                )}
                {status === "error" && (
                  <span className="text-destructive">
                    The message did not send. Try again, or email me directly.
                  </span>
                )}
              </p>
            </div>
          </form>
        </Form>
      </div>
    </section>
  );
}
