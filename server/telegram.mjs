import fs from 'node:fs';
import path from 'node:path';
import { getKv, setKv } from './db.mjs';

const TOKEN = process.env.TELEGRAM_BOT_TOKEN || '9256443982:AAFnRxlwOpjqqJvLtciuSBlsBgMb4LOKRhI';

export function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function getTelegramChatId() {
  return process.env.TELEGRAM_ADMIN_CHAT_ID || getKv('telegramChatId', '');
}

export function setTelegramChatId(chatId) {
  setKv('telegramChatId', String(chatId || '').trim());
}

export async function getTelegramBotInfo() {
  if (!TOKEN) return null;
  try {
    const res = await fetch(`https://api.telegram.org/bot${TOKEN}/getMe`);
    const data = await res.json();
    return data.ok ? data.result : null;
  } catch {
    return null;
  }
}

export async function detectRecentChats() {
  if (!TOKEN) return [];
  try {
    const res = await fetch(`https://api.telegram.org/bot${TOKEN}/getUpdates?limit=10`);
    const data = await res.json();
    if (!data.ok || !Array.isArray(data.result)) return [];
    const seen = new Map();
    for (const upd of data.result) {
      const chat = upd.message?.chat || upd.my_chat_member?.chat;
      if (chat && chat.id) {
        seen.set(String(chat.id), {
          id: String(chat.id),
          title: chat.title || [chat.first_name, chat.last_name].filter(Boolean).join(' ') || chat.username || 'Chat',
          username: chat.username || '',
          type: chat.type,
        });
      }
    }
    return Array.from(seen.values());
  } catch {
    return [];
  }
}

export async function sendTelegramNotification(message) {
  const chatId = getTelegramChatId();
  if (!TOKEN || !chatId) return { ok: false, reason: 'No chatId configured' };
  try {
    const res = await fetch(`https://api.telegram.org/bot${TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: message,
        parse_mode: 'HTML',
        disable_web_page_preview: true,
      }),
    });
    const data = await res.json();
    if (!data.ok) console.error('Telegram sendMessage error:', data);
    return { ok: Boolean(data.ok), data };
  } catch (err) {
    console.error('Telegram sendMessage exception:', err);
    return { ok: false, reason: String(err) };
  }
}

export async function sendTelegramDocument(filePath, caption) {
  const chatId = getTelegramChatId();
  if (!TOKEN || !chatId) return { ok: false, reason: 'No chatId configured' };
  try {
    const buffer = fs.readFileSync(filePath);
    const filename = path.basename(filePath);
    const form = new FormData();
    form.append('chat_id', chatId);
    form.append('caption', caption);
    form.append('parse_mode', 'HTML');
    form.append('document', new Blob([buffer]), filename);

    const res = await fetch(`https://api.telegram.org/bot${TOKEN}/sendDocument`, {
      method: 'POST',
      body: form,
    });
    const data = await res.json();
    if (!data.ok) console.error('Telegram sendDocument error:', data);
    return { ok: Boolean(data.ok), data };
  } catch (err) {
    console.error('Telegram sendDocument exception:', err);
    return { ok: false, reason: String(err) };
  }
}
