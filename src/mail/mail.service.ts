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

    const mailOptions = {
      from: 'Drug Diary <smtp.herings@gmail.com>',
      to: email,
      subject: '<Drug Diary> 새로운 비밀번호',
      html: `<div width="100%">
      <div style="max-width: 600px; background-color: #fff; padding: 65px 0">
        <p
          style="
            color: #000;
            font-family: Pretendard;
            font-size: 32px;
            font-style: normal;
            font-weight: 500;
            line-height: 28px; /* 87.5% */
            letter-spacing: 0.48px;
            margin-bottom: 25px;
          "
        >
          비밀번호 재발급
        </p>
        <div
          style="
            color: #000;
            font-family: Pretendard;
            font-size: 15px;
            font-style: normal;
            font-weight: 500;
            line-height: 28px; /* 186.667% */
            letter-spacing: 0.225px;
          "
        >
          <p>새로운 비밀번호가 재발급 되었습니다.</p>
          <p>아래의 비밀번호로 로그인 후 비밀번호를 재설정 해주세요.</p>
        </div>
        <div
          style="
            max-width: 488px;
            height: 83px;
            color: #51a1ff;
            font-family: Pretendard;
            font-size: 40px;
            font-style: normal;
            font-weight: 500;
            border-radius: 11px;
            background: #f2f2f2;
            margin: 40px 0;
            display: flex;
            padding: 0 27px;
          "
        >
          <p style="margin: auto;">`+`${pass}`+`</p>
        </div>
        <div
          style="
            color: #929292;
            font-family: Pretendard;
            font-size: 16px;
            font-style: normal;
            font-weight: 500;
            line-height: 28px; /* 175% */
            letter-spacing: 0.24px;
          "
        >
          <p>Drug Diary에 대한 문의 사항은 아래 주소로 연락 주시기 바랍니다.</p>
          <p>
            - 메일 상담 :
            <span
              style="
                color: #51a0ff;
                font-family: Pretendard;
                font-size: 16px;
                font-style: normal;
                font-weight: 500;
                line-height: 28px;
                letter-spacing: 0.24px;
                text-decoration-line: underline;
              "
              >help@heringsglobal.com</span
            >
          </p>
        </div>
      </div>
    </div>`,
    };

    return await this.send(mailOptions);
  }

  private async send(mailOptions: EmailOptions) {
    return await this.transporter.sendMail(mailOptions);
  }
}
