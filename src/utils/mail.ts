import { MailerService } from '@nestjs-modules/mailer';
import { Injectable } from '@nestjs/common';

@Injectable()
export class Mail {
  constructor(private mailerService: MailerService) {}

  async sendEmailToAdmin(subject: string, body: string) {
    const mailOptions = {
      from: 'sanjeetkazithapa@gmail.com',
      to: 'sanjeetkazithapa@gmail.com',
      subject,
      text: body,
    };

    try {
      await this.mailerService.sendMail({
        ...mailOptions,
        html: `
          <h1>Hey, ${mailOptions.to} </h1>
          <p>You got message from the user</p>
          <p>${body}</p>
        `,
      });
      console.log('Email sent successfully');
    } catch (error) {
      console.error('Error sending email:', error);
    }
  }

  async sendEmailToUser(to: string, subject: string, body: string) {
    const mailOptions = {
      from: 'sanjeetkazithapa@gmail.com',
      to,
      subject,
      text: body,
    };

    try {
      await this.mailerService.sendMail({
        ...mailOptions,
        html: `
          <h1>Hey, ${to} </h1>
          <p>Thanks for contacting me,<br/>I will get in touch with you as soon as possible.</p>
        `,
      });
      console.log('Email sent successfully');
    } catch (error) {
      console.error('Error sending email:', error);
    }
  }
}
