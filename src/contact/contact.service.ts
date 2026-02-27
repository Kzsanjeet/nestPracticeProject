import { Injectable } from '@nestjs/common';
import { CreateContactDto } from './dto/create-contact.dto';
import { UpdateContactDto } from './dto/update-contact.dto';
import { Contact } from './schemas/contact.schema';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { MailerService } from '@nestjs-modules/mailer';

@Injectable()
export class ContactService {
  constructor(
    @InjectModel(Contact.name) private contactModel: Model<Contact>,
    private mailerService: MailerService,
  ) {}

  private async sendMail(to: string, subject: string, html: string) {
    await this.mailerService.sendMail({
      from: process.env.MAIL_USER,
      to,
      subject,
      html,
    });
  }

  async create(createContactDto: CreateContactDto) {
    const createdContact = new this.contactModel(createContactDto);
    const savedContact = await createdContact.save();

    await this.sendMail(
      process.env.MAIL_USER as string,
      'New Contact Message',
      `<p>${createContactDto.message}</p>
      <p>From: ${createContactDto.name} (${createContactDto.email})</p>`,
    );

    await this.sendMail(
      createContactDto.email,
      'Thanks for contacting us',
      `<p>We will contact you soon.</p>`,
    );

    return savedContact;
  }

  findAll() {
    return this.contactModel.find().exec();
  }

  findOne(id: number) {
    return this.contactModel.findById(id).exec();
  }

  update(id: number, updateContactDto: UpdateContactDto) {
    return this.contactModel.findByIdAndUpdate(id, updateContactDto).exec();
  }

  remove(id: number) {
    return this.contactModel.findByIdAndDelete(id).exec();
  }
}
