import { useState } from 'react';
import { useData } from '../../context/DataContext';
import { Plus, Pencil, Trash2, Star, StarOff, X, Check, AlertTriangle } from 'lucide-react';

const CATEGORIES = ['Диагностика', 'Обслуживание', 'Ходовая', 'Шины', 'Тормоза', 'Двигатель', 'Электрика', 'Кузов', 'Другое'];
const ICONS = ['monitor', 'droplets', 'settings-2', 'circle-dot', 'git-merge', 'disc-3', 'zap', 'plug', 'repeat-2', 'paintbrush', 'shield', 'thermometer'];

const EMPTY = { name: '', price: '', description: '', icon: 'wrench', category: 'Обслуживание', featured: false };

function Modal({ title, onClose, children }) {
  return (
    <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center px-4" onClick={onClose}>
      <div className="bg-zinc-900 border border-zinc-700 rounded-2xl p-6 w-full max-w-lg shadow-2xl" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-lg font-bold text-white">{title}</h3>
          <button onClick={onClose} className="p-1.5 rounded-lg text-zinc-500 hover:text-white hover:bg-zinc-800 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

function ServiceForm({ data, onChange, onSubmit, onCancel, submitLabel }) {
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <label className="block text-sm text-zinc-400 mb-1.5">Название услуги *</label>
        <input
          required
          value={data.name}
          onChange={e => onChange({ ...data, name: e.target.value })}
          className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-2.5 text-white placeholder-zinc-600 focus:outline-none focus:border-amber-500/60 transition-all"
          placeholder="Например: Компьютерная диагностика"
        />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-sm text-zinc-400 mb-1.5">Цена *</label>
          <input
            required
            value={data.price}
            onChange={e => onChange({ ...data, price: e.target.value })}
            className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-2.5 text-white placeholder-zinc-600 focus:outline-none focus:border-amber-500/60 transition-all"
            placeholder="от 500 ₽"
          />
        </div>
        <div>
          <label className="block text-sm text-zinc-400 mb-1.5">Категория</label>
          <select
            value={data.category}
            onChange={e => onChange({ ...data, category: e.target.value })}
            className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-amber-500/60 transition-all"
          >
            {CATEGORIES.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>
      </div>
      <div>
        <label className="block text-sm text-zinc-400 mb-1.5">Описание</label>
        <textarea
          rows={3}
          value={data.description}
          onChange={e => onChange({ ...data, description: e.target.value })}
          className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-2.5 text-white placeholder-zinc-600 focus:outline-none focus:border-amber-500/60 transition-all resize-none"
          placeholder="Краткое описание услуги..."
        />
      </div>
      <div>
        <label className="block text-sm text-zinc-400 mb-1.5">Иконка</label>
        <div className="flex flex-wrap gap-2">
          {ICONS.map(icon => (
            <button
              key={icon}
              type="button"
              onClick={() => onChange({ ...data, icon })}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${data.icon === icon ? 'bg-amber-500 text-zinc-950' : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700'}`}
            >
              {icon}
            </button>
          ))}
        </div>
      </div>
      <label className="flex items-center gap-3 cursor-pointer group">
        <div
          onClick={() => onChange({ ...data, featured: !data.featured })}
          className={`w-10 h-6 rounded-full transition-all relative ${data.featured ? 'bg-amber-500' : 'bg-zinc-700'}`}
        >
          <span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-all ${data.featured ? 'left-[18px]' : 'left-0.5'}`} />
        </div>
        <span className="text-sm text-zinc-300 group-hover:text-white transition-colors">Показывать на главной странице</span>
      </label>
      <div className="flex gap-3 pt-2">
        <button type="submit" className="flex-1 py-2.5 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold rounded-xl transition-all">
          {submitLabel}
        </button>
        <button type="button" onClick={onCancel} className="px-6 py-2.5 border border-zinc-700 text-zinc-400 hover:text-white rounded-xl transition-all">
          Отмена
        </button>
      </div>
    </form>
  );
}

export default function AdminServices() {
  const { services, addService, updateService, deleteService } = useData();
  const [showAdd, setShowAdd] = useState(false);
  const [editId, setEditId] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [search, setSearch] = useState('');

  const filtered = services.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.category?.toLowerCase().includes(search.toLowerCase())
  );

  const openAdd = () => { setForm(EMPTY); setShowAdd(true); };
  const openEdit = (s) => { setForm({ ...s }); setEditId(s.id); };

  const handleAdd = (e) => {
    e.preventDefault();
    addService(form);
    setShowAdd(false);
    setForm(EMPTY);
  };

  const handleEdit = (e) => {
    e.preventDefault();
    updateService(editId, form);
    setEditId(null);
  };

  const handleDelete = () => {
    deleteService(deleteId);
    setDeleteId(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-black text-white">Услуги</h1>
          <p className="text-zinc-500 text-sm">{services.length} услуг в базе</p>
        </div>
        <button
          onClick={openAdd}
          className="sm:ml-auto flex items-center gap-2 px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold rounded-xl transition-all shadow-lg shadow-amber-500/20"
        >
          <Plus className="w-4 h-4" />
          Добавить услугу
        </button>
      </div>

      {/* Search */}
      <input
        value={search}
        onChange={e => setSearch(e.target.value)}
        placeholder="Поиск по названию или категории..."
        className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-2.5 text-white placeholder-zinc-600 focus:outline-none focus:border-amber-500/40 transition-all max-w-md"
      />

      {/* Table */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-zinc-800 bg-zinc-900/80">
                <th className="text-left px-4 py-3 text-zinc-500 font-medium">Название</th>
                <th className="text-left px-4 py-3 text-zinc-500 font-medium hidden sm:table-cell">Категория</th>
                <th className="text-left px-4 py-3 text-zinc-500 font-medium">Цена</th>
                <th className="text-center px-4 py-3 text-zinc-500 font-medium hidden md:table-cell">Главная</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody>
              {filtered.map(s => (
                <tr key={s.id} className="border-b border-zinc-800/50 hover:bg-zinc-800/30 transition-colors">
                  <td className="px-4 py-3">
                    <div className="font-medium text-white">{s.name}</div>
                    <div className="text-zinc-600 text-xs mt-0.5 sm:hidden">{s.category}</div>
                  </td>
                  <td className="px-4 py-3 text-zinc-400 hidden sm:table-cell">{s.category}</td>
                  <td className="px-4 py-3 text-amber-400 font-semibold">{s.price}</td>
                  <td className="px-4 py-3 text-center hidden md:table-cell">
                    <button
                      onClick={() => updateService(s.id, { featured: !s.featured })}
                      className={s.featured ? 'text-amber-400' : 'text-zinc-700 hover:text-zinc-500'}
                      title={s.featured ? 'Убрать с главной' : 'Показать на главной'}
                    >
                      {s.featured ? <Star className="w-4 h-4 fill-current mx-auto" /> : <StarOff className="w-4 h-4 mx-auto" />}
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1 justify-end">
                      <button
                        onClick={() => openEdit(s)}
                        className="p-1.5 rounded-lg text-zinc-500 hover:text-amber-400 hover:bg-amber-500/10 transition-all"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setDeleteId(s.id)}
                        className="p-1.5 rounded-lg text-zinc-500 hover:text-red-400 hover:bg-red-500/10 transition-all"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={5} className="text-center py-10 text-zinc-600">Услуги не найдены</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Modal */}
      {showAdd && (
        <Modal title="Новая услуга" onClose={() => setShowAdd(false)}>
          <ServiceForm data={form} onChange={setForm} onSubmit={handleAdd} onCancel={() => setShowAdd(false)} submitLabel="Добавить" />
        </Modal>
      )}

      {/* Edit Modal */}
      {editId && (
        <Modal title="Редактировать услугу" onClose={() => setEditId(null)}>
          <ServiceForm data={form} onChange={setForm} onSubmit={handleEdit} onCancel={() => setEditId(null)} submitLabel="Сохранить" />
        </Modal>
      )}

      {/* Delete confirm */}
      {deleteId && (
        <Modal title="Удалить услугу?" onClose={() => setDeleteId(null)}>
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-4 bg-red-500/10 border border-red-500/20 rounded-xl">
              <AlertTriangle className="w-5 h-5 text-red-400 shrink-0" />
              <p className="text-zinc-300 text-sm">Это действие нельзя отменить. Услуга будет удалена из базы.</p>
            </div>
            <div className="flex gap-3">
              <button onClick={handleDelete} className="flex-1 py-2.5 bg-red-500 hover:bg-red-400 text-white font-bold rounded-xl transition-all">
                Удалить
              </button>
              <button onClick={() => setDeleteId(null)} className="px-6 py-2.5 border border-zinc-700 text-zinc-400 hover:text-white rounded-xl transition-all">
                Отмена
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
