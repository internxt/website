import axios from 'axios';
import { randomBytes } from 'node:crypto';

import { MessageObjProps } from '@/components/temp-email/types/types';

const DOMAIN = 'sharklasers.com';
const AGENT = 'internxt.com temporary-email';
const WELCOME_SENDER = 'no-reply@guerrillamail.com';
const HTML_ENTITIES = { '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#039;': "'" };

const guerrilla = axios.create({ baseURL: 'https://api.guerrillamail.com/ajax.php', timeout: 15000 });

interface GuerrillaMessage {
  mail_id: string;
  mail_from: string;
  mail_subject: string;
  mail_excerpt: string;
  mail_body?: string;
  mail_timestamp: string;
  mail_read: string;
}

const request = async <T>(f: string, params: Record<string, string | undefined>, clientIp?: string): Promise<T> => {
  const { data } = await guerrilla.get<T>('', { params: { f, ip: clientIp, agent: AGENT, ...params } });

  return data;
};

const openSession = (address: string, sid: string | undefined, clientIp?: string) =>
  request<{ sid_token: string }>('set_email_user', { email_user: address.split('@')[0], sid_token: sid }, clientIp);

const decodeEntities = (text: string) => text.replace(/&(amp|lt|gt|quot|#039);/g, (entity) => HTML_ENTITIES[entity]);

const toMessageObj = (message: GuerrillaMessage, address: string): MessageObjProps => ({
  body: decodeEntities(message.mail_excerpt),
  date: Number(message.mail_timestamp) * 1000,
  from: message.mail_from,
  to: address,
  html: message.mail_body ?? decodeEntities(message.mail_excerpt),
  subject: decodeEntities(message.mail_subject),
  id: String(message.mail_id),
  seen: Boolean(Number(message.mail_read)),
});

export const createAccount = async (clientIp?: string): Promise<{ address: string; token: string }> => {
  const address = `${randomBytes(8).toString('hex')}@${DOMAIN}`;
  const { sid_token } = await openSession(address, undefined, clientIp);

  return { address, token: sid_token };
};

export const getInbox = async (address: string, token: string, clientIp?: string): Promise<MessageObjProps[]> => {
  const { sid_token } = await openSession(address, token, clientIp);
  const { list } = await request<{ list: GuerrillaMessage[] }>('get_email_list', { offset: '0', sid_token }, clientIp);

  return list.filter((message) => message.mail_from !== WELCOME_SENDER).map((message) => toMessageObj(message, address));
};

export const getMessage = async (
  address: string,
  token: string,
  messageId: string,
  clientIp?: string,
): Promise<MessageObjProps> => {
  const { sid_token } = await openSession(address, token, clientIp);
  const message = await request<GuerrillaMessage | false>('fetch_email', { email_id: messageId, sid_token }, clientIp);

  if (!message) throw Object.assign(new Error(`Message ${messageId} not found`), { response: { status: 404 } });

  return toMessageObj(message, address);
};
