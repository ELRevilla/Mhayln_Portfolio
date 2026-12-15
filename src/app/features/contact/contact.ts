import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import emailjs from '@emailjs/browser';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  private readonly emailConfig = {
    serviceId: 'service_9d7blmc',
    templateId: 'template_57emptx',
    publicKey: 'ybmRbM0Vo1zCnSiJY',
  };

  isSending = false;
  statusMessage = '';
  statusType: 'success' | 'error' | '' = '';

  async sendMessage(form: NgForm): Promise<void> {
    if (form.invalid || this.isSending) {
      form.control.markAllAsTouched();
      return;
    }

    this.isSending = true;
    this.statusMessage = '';
    this.statusType = '';

    const { email, message } = form.value;

    try {
      await emailjs.send(
        this.emailConfig.serviceId,
        this.emailConfig.templateId,
        {
          from_name: 'Portfolio Contact Form',
          from_email: email.trim(),
          reply_to: email.trim(),
          message: message.trim(),
        },
        this.emailConfig.publicKey,
      );

      this.statusType = 'success';
      this.statusMessage = 'Thank you for reaching out!';
      form.resetForm();
    } catch (error) {
      console.error('Email submission failed:', error);
      this.statusMessage =
        'Unable to send your message right now. Please try again later.';
      this.statusType = 'error';
    } finally {
      this.isSending = false;
    }
  }
}
