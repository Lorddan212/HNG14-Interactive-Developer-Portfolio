<script lang="ts">
  import { Mail, MessageCircle, Send, ShieldCheck } from 'lucide-svelte';
  import Button from '$components/ui/Button.svelte';
  import SectionHeading from '$components/ui/SectionHeading.svelte';
  import { CONTACT_EMAIL, socials } from '$data/socials';
  import type { ContactErrors, ContactFormData } from '$utils/validation';
  import { sanitizeContactForm, validateContactForm } from '$utils/validation';
  import { reveal, revealChildren } from '$utils/animations';

  let form: ContactFormData = {
    name: '',
    email: '',
    subject: '',
    message: ''
  };

  let errors: ContactErrors = {};
  let status: 'idle' | 'success' | 'error' = 'idle';
  let feedback = '';
  let isSubmitting = false;

  $: mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    sanitizeContactForm(form).subject || 'Portfolio inquiry'
  )}&body=${encodeURIComponent(sanitizeContactForm(form).message || 'Hello Daniel,')}`;

  async function submitForm() {
    const result = validateContactForm(form);
    errors = result.errors;

    if (!result.valid) {
      status = 'error';
      feedback = 'Please fix the highlighted fields.';
      return;
    }

    isSubmitting = true;
    status = 'idle';
    feedback = 'Checking message details...';

    await new Promise((resolve) => setTimeout(resolve, 650));

    isSubmitting = false;
    status = 'success';
    feedback = 'Message looks good. Open your email client to send it to Daniel.';
    form = result.data;
  }
</script>

<section id="contact" class="section-pad scroll-mt-24" aria-labelledby="contact-title">
  <div class="section-shell grid gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:items-start">
    <div use:reveal>
      <SectionHeading
        eyebrow="Contact"
        title="Have a website, UI, or brand-support request?"
        description="Send a clear project note for frontend development, UI implementation, website improvement, technical support, or printing-service inquiries."
      />

      <div class="mt-8 grid gap-3" use:revealChildren>
        {#each socials as social}
          <a
            class="glass flex items-center justify-between gap-4 rounded-lg p-4 text-soft transition hover:-translate-y-1 hover:border-electric/35 hover:text-ink"
            href={social.href}
            target={social.href.startsWith('http') ? '_blank' : undefined}
            rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
          >
            <span>
              <span class="block font-bold text-ink">{social.label}</span>
              <span class="text-sm">{social.handle}</span>
            </span>
            {#if social.label === 'WhatsApp'}
              <MessageCircle class="size-5 text-neon" aria-hidden="true" />
            {:else}
              <Mail class="size-5 text-electric" aria-hidden="true" />
            {/if}
          </a>
        {/each}
      </div>
    </div>

    <form
      class="glass rounded-lg p-5 sm:p-6"
      aria-describedby="contact-feedback"
      onsubmit={(event) => {
        event.preventDefault();
        submitForm();
      }}
      use:reveal={{ delay: 0.12 }}
    >
      <div class="mb-6 flex items-center gap-3">
        <span class="grid size-10 place-items-center rounded-lg border border-neon/30 bg-neon/10 text-neon">
          <ShieldCheck class="size-5" aria-hidden="true" />
        </span>
        <div>
          <h3 id="contact-title" class="text-xl font-black text-ink">Project inquiry</h3>
          <p class="text-sm text-soft">Your message is checked locally before opening your email client.</p>
        </div>
      </div>

      <div class="grid gap-4 sm:grid-cols-2">
        <label class="grid gap-2 text-sm font-semibold text-ink">
          Name
          <input
            class="min-h-12 rounded-lg border border-line/15 bg-surface/60 px-4 text-ink outline-none transition placeholder:text-soft/65 focus:border-electric/55"
            name="name"
            autocomplete="name"
            bind:value={form.name}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'name-error' : undefined}
            placeholder="Your name"
          />
          {#if errors.name}
            <span id="name-error" class="text-xs text-gold">{errors.name}</span>
          {/if}
        </label>

        <label class="grid gap-2 text-sm font-semibold text-ink">
          Email
          <input
            class="min-h-12 rounded-lg border border-line/15 bg-surface/60 px-4 text-ink outline-none transition placeholder:text-soft/65 focus:border-electric/55"
            name="email"
            type="email"
            autocomplete="email"
            bind:value={form.email}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
            placeholder="you@example.com"
          />
          {#if errors.email}
            <span id="email-error" class="text-xs text-gold">{errors.email}</span>
          {/if}
        </label>
      </div>

      <label class="mt-4 grid gap-2 text-sm font-semibold text-ink">
        Subject
        <input
          class="min-h-12 rounded-lg border border-line/15 bg-surface/60 px-4 text-ink outline-none transition placeholder:text-soft/65 focus:border-electric/55"
          name="subject"
          bind:value={form.subject}
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={errors.subject ? 'subject-error' : undefined}
          placeholder="Website build, dashboard UI, printing request..."
        />
        {#if errors.subject}
          <span id="subject-error" class="text-xs text-gold">{errors.subject}</span>
        {/if}
      </label>

      <label class="mt-4 grid gap-2 text-sm font-semibold text-ink">
        Message
        <textarea
          class="min-h-40 resize-y rounded-lg border border-line/15 bg-surface/60 px-4 py-3 text-ink outline-none transition placeholder:text-soft/65 focus:border-electric/55"
          name="message"
          bind:value={form.message}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'message-error' : undefined}
          placeholder="Share the goal, timeline, pages/features needed, and how Daniel can help."
        ></textarea>
        {#if errors.message}
          <span id="message-error" class="text-xs text-gold">{errors.message}</span>
        {/if}
      </label>

      <div class="mt-5 flex flex-wrap items-center gap-3">
        <Button type="submit" variant="primary" disabled={isSubmitting}>
          <Send class="size-4" aria-hidden="true" />
          {isSubmitting ? 'Checking...' : 'Prepare Message'}
        </Button>
        <Button href={mailtoHref} variant="ghost">
          <Mail class="size-4" aria-hidden="true" />
          Open Email
        </Button>
      </div>

      <p
        id="contact-feedback"
        class={`mt-4 rounded-lg border px-4 py-3 text-sm ${
          status === 'success'
            ? 'border-neon/35 bg-neon/10 text-neon'
            : status === 'error'
              ? 'border-gold/35 bg-gold/10 text-gold'
              : 'border-line/15 bg-surface/35 text-soft'
        }`}
        aria-live="polite"
      >
        {feedback || 'The form uses browser-side validation only. No secrets or API keys are exposed.'}
      </p>
    </form>
  </div>
</section>
