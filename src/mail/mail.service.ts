import { Injectable } from '@nestjs/common';
import Mail = require('nodemailer/lib/mailer');
import * as nodemailer from 'nodemailer';

interface EmailOptions {
  to: string;
  subject: string;
  html: string;
}

@Injectable()
export class MailService {
  private transporter: Mail;

  constructor() {
    this.transporter = nodemailer.createTransport({
      service: 'Gmail',
      auth: {
        user: 'smtp.herings@gmail.com',
        pass: 'yjssmpgkywkfywfa',
      },
    });
  }

  async sendPass(email: string, pass: string) {
    const baseUrl = 'http://localhost:3800';

    const mailOptions: EmailOptions = {
      to: email,
      subject: '새로 지급된 패스워드입니다.',
      html: `<div>
        <h1>새로 지급된 비밀번호입니다.</h1>
        <h2>비밀번호: ${pass}</h2>
        <strong>로그인 하시어 새로 비밀번호를 변경해주세요.</strong>
        </div>`,
    };

    return await this.send(mailOptions);
  }

  private async send(mailOptions: EmailOptions) {
    return await this.transporter.sendMail(mailOptions);
  }
}
