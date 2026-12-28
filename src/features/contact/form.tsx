'use client';

import { useState, type SubmitEvent } from 'react';
import { contact, site } from '@/content/site';
import { button, hidden } from '@/ui/shared.css';
import { field, form as formStyle } from './form.css';

const { form: words } = contact;

export function ContactForm({ accessKey }: { accessKey: string }) {
  const [state, setState] = useState<'ready' | 'sending' | 'sent' | 'failed' | 'slow'>('ready');

  async function send(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === 'sending') return;
    const form = event.currentTarget;
    // The browser counts spaces as filled in. Without them it asks for the empty box itself.
    form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('[required]').forEach((box) => { box.value = box.value.trim(); });
    if (!form.reportValidity()) return;
    const body = new FormData(form);
    body.append('access_key', accessKey);
    setState('sending');
    try {
      const response = await fetch('https://api.web3forms.com/submit', { method: 'POST', body, signal: AbortSignal.timeout(10_000) });
      const { success } = (await response.json()) as { success?: boolean };
      if (!success) throw new Error('refused');
      form.reset();
      setState('sent');
    } catch (error) {
      // Without an answer in time, the message may still have arrived.
      setState(error instanceof DOMException && error.name === 'TimeoutError' ? 'slow' : 'failed');
    }
  }

  // What is typed after sending would be lost when the form empties itself.
  const readOnly = state === 'sending';
  return (
    // method="dialog" does nothing outside a dialog, so sending before React is ready can't put the message in the address.
    <form method="dialog" className={formStyle} onSubmit={send}>
      <label className={field}>{words.name}<input name="name" autoComplete="name" required readOnly={readOnly} /></label>
      <label className={field}>{words.email}<input name="email" type="email" autoComplete="email" required readOnly={readOnly} /></label>
      <label className={field}>{words.message}<textarea name="message" rows={5} required readOnly={readOnly} /></label>
      {/* People never see this box. A program that ticks it is sending spam, and Web3Forms drops the message. */}
      <input type="checkbox" name="botcheck" hidden tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div>
        {/* Not `disabled`, which would throw the keyboard back to the top of the page. */}
        <button className={button} aria-disabled={state === 'sending'}>{state === 'sending' ? words.sending : words.send}</button>
      </div>
      <p role="status">
        {state === 'sending' && <span className={hidden}>{words.sending}</span>}
        {state === 'sent' && words.sent}
        {(state === 'failed' || state === 'slow') && <>{words[state]} <a href={`mailto:${site.email}`}>{words.instead}</a>.</>}
      </p>
    </form>
  );
}
