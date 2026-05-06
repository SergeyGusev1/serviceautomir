import { useState, useRef } from 'react';
import { useData } from '../../context/DataContext';
import { Plus, Trash2, Pencil, Upload, X, AlertTriangle, Image } from 'lucide-react';

const CATEGORIES = ['Общее', 'Ремонт', 'Диагностика', 'Шины', 'Двигатель', 'Кузов', 'Интерьер'];

function Modal({ title, onClose, children }) {
  return (
    <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center px-4" onClick={onClose}>
      <div className="bg-zinc-900 border border-zinc-700 rounded-2xl p-6 w-full max-w-md shadow-2xl" onClick={e => e.stopPropagation()}>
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

export default function AdminGallery() {
  const { gallery, addPhoto, updatePhoto, deletePhoto } = useData();
  const [showAdd, setShowAdd] = useState(false);
  const [editId, setEditId] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [form, setForm] = useState({ url: '', alt: '', category: 'Общее' });
  const [editForm, setEditForm] = useState({ alt: '', category: 'Общее' });
  const [preview, setPreview] = useState('');
  const [uploading, setUploading] = useState(false);
  const [urlInput, setUrlInput] = useState('');
  const [addMode, setAddMode] = useState('url');
  const fileRef = useRef();

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      alert('Файл слишком большой. Максимум 5 МБ.');
      return;
    }
    setUploading(true);
    const reader = new FileReader();
    reader.onload = (ev) => {
      setPreview(ev.target.result);
      setForm(f => ({ ...f, url: ev.target.result }));
      setUploading(false);
    };
    reader.readAsDataURL(file);
  };

  const handleAddSubmit = (e) => {
    e.preventDefault();
    const url = addMode === 'url' ? urlInput.trim() : form.url;
    if (!url) return;
    addPhoto({ url, alt: form.alt, category: form.category });
    setShowAdd(false);
    setForm({ url: '', alt: '', category: 'Общее' });
    setPreview('');
    setUrlInput('');
  };

  const openEdit = (photo) => {
    setEditId(photo.id);
    setEditForm({ alt: photo.alt, category: photo.category || 'Общее' });
  };

  const handleEdit = (e) => {
    e.preventDefault();
    updatePhoto(editId, editForm);
    setEditId(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-black text-white">Галерея</h1>
          <p className="text-zinc-500 text-sm">{gallery.length} фотографий</p>
        </div>
        <button
          onClick={() => { setShowAdd(true); setPreview(''); setForm({ url: '', alt: '', category: 'Общее' }); setUrlInput(''); }}
          className="sm:ml-auto flex items-center gap-2 px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold rounded-xl transition-all shadow-lg shadow-amber-500/20"
        >
          <Plus className="w-4 h-4" />
          Добавить фото
        </button>
      </div>

      {/* Grid */}
      {gallery.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {gallery.map(photo => (
            <div key={photo.id} className="group relative bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden aspect-[4/3]">
              <img
                src={photo.url}
                alt={photo.alt}
                className="w-full h-full object-cover"
                loading="lazy"
                onError={e => { e.target.style.display = 'none'; }}
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/60 transition-all flex flex-col items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
                <button
                  onClick={() => openEdit(photo)}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-500 text-zinc-950 text-xs font-bold rounded-lg hover:bg-amber-400 transition-colors"
                >
                  <Pencil className="w-3 h-3" />
                  Изменить
                </button>
                <button
                  onClick={() => setDeleteId(photo.id)}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-red-500/80 text-white text-xs font-bold rounded-lg hover:bg-red-500 transition-colors"
                >
                  <Trash2 className="w-3 h-3" />
                  Удалить
                </button>
              </div>
              {/* Label */}
              {photo.alt && (
                <div className="absolute bottom-0 left-0 right-0 bg-black/60 px-2 py-1.5">
                  <div className="text-white text-xs truncate">{photo.alt}</div>
                  {photo.category && <div className="text-amber-400 text-[10px]">{photo.category}</div>}
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-zinc-900 border border-zinc-800 rounded-2xl">
          <Image className="w-12 h-12 text-zinc-700 mx-auto mb-3" />
          <p className="text-zinc-600">Фотографий пока нет</p>
          <button onClick={() => setShowAdd(true)} className="mt-4 text-sm text-amber-400 hover:underline">
            Добавить первую
          </button>
        </div>
      )}

      {/* Add Modal */}
      {showAdd && (
        <Modal title="Добавить фотографию" onClose={() => setShowAdd(false)}>
          <form onSubmit={handleAddSubmit} className="space-y-4">
            {/* Mode switch */}
            <div className="flex rounded-xl overflow-hidden border border-zinc-700">
              <button type="button" onClick={() => setAddMode('url')} className={`flex-1 py-2 text-sm font-medium transition-colors ${addMode === 'url' ? 'bg-amber-500 text-zinc-950' : 'text-zinc-400 hover:text-white'}`}>
                По ссылке (URL)
              </button>
              <button type="button" onClick={() => setAddMode('file')} className={`flex-1 py-2 text-sm font-medium transition-colors ${addMode === 'file' ? 'bg-amber-500 text-zinc-950' : 'text-zinc-400 hover:text-white'}`}>
                Загрузить файл
              </button>
            </div>

            {addMode === 'url' ? (
              <input
                required
                type="url"
                value={urlInput}
                onChange={e => { setUrlInput(e.target.value); setPreview(e.target.value); }}
                placeholder="https://example.com/photo.jpg"
                className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-2.5 text-white placeholder-zinc-600 focus:outline-none focus:border-amber-500/60 transition-all text-sm"
              />
            ) : (
              <div
                onClick={() => fileRef.current?.click()}
                className="border-2 border-dashed border-zinc-700 hover:border-amber-500/50 rounded-xl p-6 text-center cursor-pointer transition-colors"
              >
                <input ref={fileRef} type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
                <Upload className="w-8 h-8 text-zinc-600 mx-auto mb-2" />
                <p className="text-zinc-400 text-sm">Нажмите для выбора файла</p>
                <p className="text-zinc-600 text-xs mt-1">JPG, PNG, WebP — до 5 МБ</p>
              </div>
            )}

            {/* Preview */}
            {(preview || (addMode === 'url' && urlInput)) && (
              <div className="rounded-xl overflow-hidden aspect-video bg-zinc-800">
                <img
                  src={preview || urlInput}
                  alt="Предпросмотр"
                  className="w-full h-full object-cover"
                  onError={e => e.target.style.opacity = '0.3'}
                />
              </div>
            )}

            <input
              value={form.alt}
              onChange={e => setForm(f => ({ ...f, alt: e.target.value }))}
              placeholder="Описание фото (необязательно)"
              className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-2.5 text-white placeholder-zinc-600 focus:outline-none focus:border-amber-500/60 transition-all text-sm"
            />
            <select
              value={form.category}
              onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
              className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-amber-500/60 transition-all text-sm"
            >
              {CATEGORIES.map(c => <option key={c}>{c}</option>)}
            </select>

            <div className="flex gap-3">
              <button
                type="submit"
                disabled={uploading || (!urlInput && !form.url)}
                className="flex-1 py-2.5 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold rounded-xl transition-all disabled:opacity-50"
              >
                {uploading ? 'Загрузка...' : 'Добавить'}
              </button>
              <button type="button" onClick={() => setShowAdd(false)} className="px-6 py-2.5 border border-zinc-700 text-zinc-400 hover:text-white rounded-xl transition-all">
                Отмена
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* Edit Modal */}
      {editId && (
        <Modal title="Изменить подпись" onClose={() => setEditId(null)}>
          <form onSubmit={handleEdit} className="space-y-4">
            <input
              value={editForm.alt}
              onChange={e => setEditForm(f => ({ ...f, alt: e.target.value }))}
              placeholder="Описание фото"
              className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-2.5 text-white placeholder-zinc-600 focus:outline-none focus:border-amber-500/60 transition-all"
            />
            <select
              value={editForm.category}
              onChange={e => setEditForm(f => ({ ...f, category: e.target.value }))}
              className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-amber-500/60 transition-all"
            >
              {CATEGORIES.map(c => <option key={c}>{c}</option>)}
            </select>
            <div className="flex gap-3">
              <button type="submit" className="flex-1 py-2.5 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold rounded-xl transition-all">
                Сохранить
              </button>
              <button type="button" onClick={() => setEditId(null)} className="px-6 py-2.5 border border-zinc-700 text-zinc-400 hover:text-white rounded-xl transition-all">
                Отмена
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* Delete confirm */}
      {deleteId && (
        <Modal title="Удалить фото?" onClose={() => setDeleteId(null)}>
          <div className="space-y-4">
            <div className="rounded-xl overflow-hidden aspect-video">
              <img src={gallery.find(p => p.id === deleteId)?.url} className="w-full h-full object-cover" alt="" />
            </div>
            <div className="flex items-center gap-3 p-3 bg-red-500/10 border border-red-500/20 rounded-xl">
              <AlertTriangle className="w-4 h-4 text-red-400 shrink-0" />
              <p className="text-zinc-300 text-sm">Фото будет удалено безвозвратно.</p>
            </div>
            <div className="flex gap-3">
              <button onClick={() => { deletePhoto(deleteId); setDeleteId(null); }} className="flex-1 py-2.5 bg-red-500 hover:bg-red-400 text-white font-bold rounded-xl transition-all">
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
