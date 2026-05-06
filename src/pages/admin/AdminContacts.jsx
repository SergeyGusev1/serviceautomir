import { useState } from 'react';
import { useData } from '../../context/DataContext';
import { Check, Eye, Lock } from 'lucide-react';

export default function AdminContacts() {
  const { contacts, company, setContacts, setCompany, adminPass, setAdminPass } = useData();
  const [contactForm, setContactForm] = useState({ ...contacts });
  const [companyForm, setCompanyForm] = useState({ ...company });
  const [passForm, setPassForm] = useState({ current: '', next: '', confirm: '' });
  const [saved, setSaved] = useState('');
  const [passError, setPassError] = useState('');

  const showSaved = (key) => {
    setSaved(key);
    setTimeout(() => setSaved(''), 2000);
  };

  const handleContacts = (e) => {
    e.preventDefault();
    setContacts(contactForm);
    showSaved('contacts');
  };

  const handleCompany = (e) => {
    e.preventDefault();
    setCompany(companyForm);
    showSaved('company');
  };

  const handlePassword = (e) => {
    e.preventDefault();
    setPassError('');
    if (passForm.current !== adminPass) { setPassError('Неверный текущий пароль'); return; }
    if (passForm.next.length < 4) { setPassError('Новый пароль должен быть минимум 4 символа'); return; }
    if (passForm.next !== passForm.confirm) { setPassError('Пароли не совпадают'); return; }
    setAdminPass(passForm.next);
    setPassForm({ current: '', next: '', confirm: '' });
    showSaved('pass');
  };

  const SaveBtn = ({ section, label = 'Сохранить' }) => (
    <button type="submit" className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold text-sm transition-all ${saved === section ? 'bg-green-500 text-white' : 'bg-amber-500 hover:bg-amber-400 text-zinc-950'}`}>
      {saved === section ? <><Check className="w-4 h-4" />Сохранено!</> : label}
    </button>
  );

  const Field = ({ label, value, onChange, type = 'text', placeholder }) => (
    <div>
      <label className="block text-sm text-zinc-400 mb-1.5">{label}</label>
      <input
        type={type}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-2.5 text-white placeholder-zinc-600 focus:outline-none focus:border-amber-500/60 transition-all"
      />
    </div>
  );

  return (
    <div className="space-y-8 max-w-2xl">
      <div>
        <h1 className="text-2xl font-black text-white">Контакты и настройки</h1>
        <p className="text-zinc-500 text-sm">Управляйте контактной информацией и данными компании</p>
      </div>

      {/* Contact info */}
      <form onSubmit={handleContacts} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-4">
        <h2 className="text-lg font-bold text-white mb-2">Контактная информация</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Телефон (основной)" value={contactForm.phone} onChange={v => setContactForm(f => ({ ...f, phone: v }))} placeholder="+7 (4822) 60-01-55" />
          <Field label="Телефон (доп.)" value={contactForm.phone2 || ''} onChange={v => setContactForm(f => ({ ...f, phone2: v }))} placeholder="+7 (910) 000-00-00" />
        </div>
        <Field label="Адрес" value={contactForm.address} onChange={v => setContactForm(f => ({ ...f, address: v }))} placeholder="г. Тверь, ул. ..." />
        <Field label="Email" type="email" value={contactForm.email || ''} onChange={v => setContactForm(f => ({ ...f, email: v }))} placeholder="automir@mail.ru" />
        <Field label="ВКонтакте (ссылка)" value={contactForm.vk || ''} onChange={v => setContactForm(f => ({ ...f, vk: v }))} placeholder="https://vk.com/..." />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Field label="Режим Пн–Пт" value={contactForm.weekdays} onChange={v => setContactForm(f => ({ ...f, weekdays: v }))} placeholder="Пн–Пт: 9:00–19:00" />
          <Field label="Суббота" value={contactForm.saturday} onChange={v => setContactForm(f => ({ ...f, saturday: v }))} placeholder="Сб: 9:00–17:00" />
          <Field label="Воскресенье" value={contactForm.sunday} onChange={v => setContactForm(f => ({ ...f, sunday: v }))} placeholder="Вс: Выходной" />
        </div>
        <div>
          <label className="block text-sm text-zinc-400 mb-1.5">Яндекс.Карты (iframe src)</label>
          <input
            value={contactForm.mapSrc || ''}
            onChange={e => setContactForm(f => ({ ...f, mapSrc: e.target.value }))}
            placeholder="https://yandex.ru/map-widget/..."
            className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-2.5 text-white placeholder-zinc-600 focus:outline-none focus:border-amber-500/60 transition-all text-sm"
          />
        </div>
        <div className="flex justify-end pt-2">
          <SaveBtn section="contacts" />
        </div>
      </form>

      {/* Company info */}
      <form onSubmit={handleCompany} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-4">
        <h2 className="text-lg font-bold text-white mb-2">О компании</h2>
        <Field label="Слоган" value={companyForm.slogan} onChange={v => setCompanyForm(f => ({ ...f, slogan: v }))} />
        <div>
          <label className="block text-sm text-zinc-400 mb-1.5">Описание компании</label>
          <textarea
            rows={4}
            value={companyForm.description}
            onChange={e => setCompanyForm(f => ({ ...f, description: e.target.value }))}
            className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-2.5 text-white placeholder-zinc-600 focus:outline-none focus:border-amber-500/60 transition-all resize-none"
          />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <Field label="Лет опыта" value={companyForm.experience} onChange={v => setCompanyForm(f => ({ ...f, experience: v }))} placeholder="15" />
          <Field label="Клиентов" value={companyForm.clients} onChange={v => setCompanyForm(f => ({ ...f, clients: v }))} placeholder="5 000+" />
          <Field label="Ремонтов" value={companyForm.repaired} onChange={v => setCompanyForm(f => ({ ...f, repaired: v }))} placeholder="15 000+" />
          <Field label="Марок авто" value={companyForm.brands} onChange={v => setCompanyForm(f => ({ ...f, brands: v }))} placeholder="50+" />
        </div>
        <div className="flex justify-end pt-2">
          <SaveBtn section="company" />
        </div>
      </form>

      {/* Password */}
      <form onSubmit={handlePassword} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-4">
        <h2 className="text-lg font-bold text-white flex items-center gap-2 mb-2">
          <Lock className="w-4 h-4 text-amber-400" />
          Смена пароля
        </h2>
        <Field label="Текущий пароль" type="password" value={passForm.current} onChange={v => setPassForm(f => ({ ...f, current: v }))} />
        <Field label="Новый пароль" type="password" value={passForm.next} onChange={v => setPassForm(f => ({ ...f, next: v }))} />
        <Field label="Повторите новый пароль" type="password" value={passForm.confirm} onChange={v => setPassForm(f => ({ ...f, confirm: v }))} />
        {passError && <p className="text-red-400 text-sm">{passError}</p>}
        <div className="flex justify-end pt-2">
          <SaveBtn section="pass" label="Изменить пароль" />
        </div>
      </form>
    </div>
  );
}
