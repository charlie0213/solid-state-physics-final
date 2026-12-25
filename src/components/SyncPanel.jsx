import React, { useState } from 'react';
import { Cloud, CloudOff } from 'lucide-react';
import { accountCode, accountExists, canSync } from '../lib/sync.js';

const STATUS = { connecting: '連線中', ok: '已同步', offline: '目前連不上，恢復連線後會自動同步' };

export default function SyncPanel({ store }) {
  const [form, setForm] = useState(null); // null | { name, password, busy, error, confirm }
  const { account, status } = store;

  if (!canSync) return null;

  if (account.code) {
    return (
      <div className="sync">
        <p role="status">
          {status === 'offline' ? <CloudOff size={20} aria-hidden="true" /> : <Cloud size={20} aria-hidden="true" />}
          <strong>{account.name}</strong>
          {STATUS[status]}
        </p>
        <button type="button" className="btn" onClick={store.signOut}>
          登出
        </button>
      </div>
    );
  }

  if (!form) {
    return (
      <div className="sync">
        <p>
          <Cloud size={20} aria-hidden="true" />
          登入後，手機、平板和電腦會看到同一份重點、已讀和作答紀錄。
        </p>
        <button type="button" className="btn btn-main" onClick={() => setForm({ name: '', password: '' })}>
          登入同步
        </button>
      </div>
    );
  }

  const edit = (key) => (e) => setForm({ ...form, [key]: e.target.value, error: '', confirm: null });

  const submit = async (e) => {
    e.preventDefault();
    if (form.confirm) {
      store.signIn({ name: form.name.trim(), code: form.confirm });
      setForm(null);
      return;
    }
    if (!form.name.trim()) return setForm({ ...form, error: '請輸入帳號。' });
    if (form.password.length < 8) return setForm({ ...form, error: '密碼至少要 8 個字。' });
    setForm({ ...form, busy: true, error: '' });
    try {
      const code = await accountCode(form.name, form.password);
      if (await accountExists(code)) {
        store.signIn({ name: form.name.trim(), code });
        setForm(null);
      } else {
        setForm({ ...form, busy: false, confirm: code });
      }
    } catch {
      setForm({ ...form, busy: false, error: '連不上同步服務，請檢查網路後再試一次。' });
    }
    return undefined;
  };

  return (
    <form className="sync sync-form" onSubmit={submit}>
      <label>
        帳號
        <input
          id="sync-name"
          autoComplete="username"
          autoCapitalize="none"
          value={form.name}
          onChange={edit('name')}
        />
      </label>
      <label>
        密碼
        <input
          id="sync-password"
          type="password"
          autoComplete="current-password"
          value={form.password}
          onChange={edit('password')}
        />
      </label>
      <button type="submit" className="btn btn-main" disabled={form.busy}>
        {form.busy ? '登入中' : form.confirm ? '建立新帳號' : '登入'}
      </button>
      <button type="button" className="btn" onClick={() => setForm(null)}>
        取消
      </button>
      <p role="status">
        {form.error ||
          (form.confirm
            ? '這組帳號密碼還沒有用過。第一次使用請按「建立新帳號」；如果之前登入過，請檢查有沒有打錯。'
            : '第一次使用就自己取一組，每台裝置輸入相同的帳號密碼。密碼忘了無法找回，請記下來。')}
      </p>
    </form>
  );
}
