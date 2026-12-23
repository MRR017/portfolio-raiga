import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Trash2,
  Plus,
  Pencil,
  User,
  FileText,
  Lock,
  Settings,
  CheckCircle2,
  LogOut,
  Inbox,
  Upload,
  X,
  MailCheck
} from 'lucide-react';
import { compressImageFile } from '../utils/imageCompress';

const EMPTY_PROJECT_FORM = {
  title: '',
  description: '',
  tags: '',
  demo_link: '',
  github_link: '',
  image_url: ''
};

function formatTimestamp(isoString) {
  if (!isoString) return '';
  try {
    return new Date(isoString).toLocaleString('id-ID', {
      dateStyle: 'medium',
      timeStyle: 'short'
    });
  } catch {
    return isoString;
  }
}

function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authToken, setAuthToken] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [notice, setNotice] = useState('');

  const [projects, setProjects] = useState([]);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  const [profileData, setProfileData] = useState({
    logo_text: '',
    hero_greeting: '',
    name: '',
    title: '',
    description: '',
    email: '',
    github_url: '',
    linkedin_url: '',
    cv_url: '',
    availability_status: '',
    photo_url: '',
    footer_heading: '',
    footer_text: '',
    skills_json: ''
  });

  const [projectForm, setProjectForm] = useState(EMPTY_PROJECT_FORM);
  const [editingProjectId, setEditingProjectId] = useState(null);
  const [activeTab, setActiveTab] = useState('projects');

  const configuredApiUrl = import.meta.env.VITE_API_URL;
  const apiBase = configuredApiUrl || (import.meta.env.DEV ? 'http://localhost:8000' : '');

  const showNotice = (msg) => {
    setNotice(msg);
    setTimeout(() => setNotice(''), 3000);
  };

  const handleUnauthorized = () => {
    setIsAuthenticated(false);
    setAuthToken('');
    setLoginError('Sesi berakhir. Silakan masuk kembali.');
  };

  const fetchData = (tokenOverride) => {
    const activeToken = tokenOverride || authToken;
    setLoading(true);

    Promise.all([
      fetch(`${apiBase}/api/projects`).then((r) => (r.ok ? r.json() : [])),
      fetch(`${apiBase}/api/profile`).then((r) => (r.ok ? r.json() : null)),
      activeToken
        ? fetch(`${apiBase}/api/messages`, {
            headers: { Authorization: `Bearer ${activeToken}` }
          }).then((r) => (r.ok ? r.json() : []))
        : Promise.resolve([])
    ])
      .then(([projectsRes, profileRes, messagesRes]) => {
        if (Array.isArray(projectsRes)) setProjects(projectsRes);
        if (profileRes) setProfileData(profileRes);
        if (Array.isArray(messagesRes)) setMessages(messagesRes);
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    if (!apiBase) {
      setLoginError('Backend API belum terhubung (atur VITE_API_URL di environment Vercel).');
      return;
    }
    try {
      const res = await fetch(`${apiBase}/api/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password })
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.token) {
        setAuthToken(data.token);
        setIsAuthenticated(true);
        setPassword('');
        fetchData(data.token);
      } else {
        setLoginError(data.detail || 'Password salah.');
      }
    } catch {
      setLoginError('Gagal terhubung ke server API.');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setAuthToken('');
  };

  const handleProfileChange = (e) => {
    setProfileData({ ...profileData, [e.target.name]: e.target.value });
  };

  const handleProfileImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const compressed = await compressImageFile(file, 640, 0.84);
      setProfileData((prev) => ({ ...prev, photo_url: compressed }));
      showNotice('Foto siap disimpan — klik Simpan Perubahan.');
    } catch (err) {
      alert(err.message);
    } finally {
      e.target.value = '';
    }
  };

  const handleProjectImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const compressed = await compressImageFile(file, 1200, 0.82);
      setProjectForm((prev) => ({ ...prev, image_url: compressed }));
      showNotice('Gambar proyek siap disimpan.');
    } catch (err) {
      alert(err.message);
    } finally {
      e.target.value = '';
    }
  };

  const handleProfileSubmit = (e) => {
    e.preventDefault();
    fetch(`${apiBase}/api/profile`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${authToken}`
      },
      body: JSON.stringify(profileData)
    })
      .then((res) => {
        if (res.status === 401) {
          handleUnauthorized();
          return;
        }
        if (res.ok) showNotice('Pengaturan berhasil disimpan.');
      })
      .catch((err) => console.error(err));
  };

  const handleProjectChange = (e) => {
    setProjectForm({ ...projectForm, [e.target.name]: e.target.value });
  };

  const handleStartEdit = (proj) => {
    setEditingProjectId(proj.id);
    setProjectForm({
      title: proj.title || '',
      description: proj.description || '',
      tags: proj.tags || '',
      demo_link: proj.demo_link || '',
      github_link: proj.github_link || '',
      image_url: proj.image_url || ''
    });
  };

  const handleCancelEdit = () => {
    setEditingProjectId(null);
    setProjectForm(EMPTY_PROJECT_FORM);
  };

  const handleProjectSubmit = (e) => {
    e.preventDefault();
    const isEditing = Boolean(editingProjectId);
    const url = isEditing
      ? `${apiBase}/api/projects/${editingProjectId}`
      : `${apiBase}/api/projects`;

    fetch(url, {
      method: isEditing ? 'PUT' : 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${authToken}`
      },
      body: JSON.stringify(projectForm)
    })
      .then((res) => {
        if (res.status === 401) {
          handleUnauthorized();
          return;
        }
        if (res.ok) {
          setProjectForm(EMPTY_PROJECT_FORM);
          setEditingProjectId(null);
          fetchData();
          showNotice(isEditing ? 'Proyek berhasil diperbarui.' : 'Proyek baru berhasil ditambahkan.');
        }
      })
      .catch((err) => console.error(err));
  };

  const handleDelete = (id) => {
    if (window.confirm('Hapus proyek ini?')) {
      fetch(`${apiBase}/api/projects/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${authToken}` }
      })
        .then((res) => {
          if (res.status === 401) {
            handleUnauthorized();
            return;
          }
          if (res.ok) {
            if (editingProjectId === id) handleCancelEdit();
            fetchData();
            showNotice('Proyek telah dihapus.');
          }
        })
        .catch((err) => console.error(err));
    }
  };

  const handleToggleMessageRead = (msg) => {
    fetch(`${apiBase}/api/messages/${msg.id}/read`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${authToken}`
      },
      body: JSON.stringify({ is_read: !msg.is_read })
    })
      .then((res) => {
        if (res.status === 401) {
          handleUnauthorized();
          return;
        }
        if (res.ok) {
          setMessages((prev) =>
            prev.map((m) => (m.id === msg.id ? { ...m, is_read: !msg.is_read } : m))
          );
        }
      })
      .catch((err) => console.error(err));
  };

  const handleDeleteMessage = (id) => {
    if (window.confirm('Hapus pesan ini?')) {
      fetch(`${apiBase}/api/messages/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${authToken}` }
      })
        .then((res) => {
          if (res.status === 401) {
            handleUnauthorized();
            return;
          }
          if (res.ok) {
            setMessages((prev) => prev.filter((m) => m.id !== id));
            showNotice('Pesan telah dihapus.');
          }
        })
        .catch((err) => console.error(err));
    }
  };

  const unreadCount = messages.filter((m) => !m.is_read).length;

  const inputClass =
    'w-full bg-[#FAF9F6] border border-[#E5E4DF] rounded-lg text-sm text-[#18181B] px-3.5 py-2.5 focus:bg-white focus:border-[#2557D6] focus:outline-none transition-colors';
  const labelClass = 'block text-xs font-semibold text-[#52525B] mb-1.5';

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] text-[#18181B] flex items-center justify-center p-6">
        <form
          onSubmit={handleLogin}
          className="bg-white border border-[#E5E4DF] p-8 rounded-2xl w-full max-w-sm shadow-sm text-center"
        >
          <div className="w-12 h-12 rounded-full bg-[#F3F2EE] text-[#18181B] flex items-center justify-center mx-auto mb-5">
            <Lock size={20} strokeWidth={1.75} />
          </div>
          <h1 className="font-serif-heading text-2xl font-medium text-[#18181B] mb-2">
            Panel Admin
          </h1>
          <p className="text-xs text-[#52525B] mb-6">
            Masukkan kata sandi untuk mengelola konten portofolio.
          </p>

          {loginError && (
            <p className="text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2 text-xs mb-4">
              {loginError}
            </p>
          )}

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className={`${inputClass} text-center tracking-widest mb-4`}
          />

          <button
            type="submit"
            className="w-full bg-[#18181B] text-[#FAF9F6] font-medium text-sm py-2.5 rounded-full hover:bg-[#2557D6] transition-colors cursor-pointer"
          >
            Masuk
          </button>

          <Link
            to="/"
            className="inline-block mt-6 text-xs font-medium text-[#52525B] hover:text-[#18181B]"
          >
            ← Kembali ke Portofolio
          </Link>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#18181B] py-12 px-6">
      <div className="max-w-5xl mx-auto">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#52525B] hover:text-[#18181B] mb-8 transition-colors"
        >
          <ArrowLeft size={15} />
          <span>Kembali ke Portofolio</span>
        </Link>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#2557D6] mb-1">
              Content Management
            </p>
            <h1 className="font-serif-heading text-3xl sm:text-4xl font-medium text-[#18181B]">
              Panel Admin
            </h1>
          </div>

          <div className="flex items-center gap-3">
            {notice && (
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#EEF2FF] border border-[#2557D6]/20 text-xs font-medium text-[#1E3A8A]">
                <CheckCircle2 size={14} className="text-[#2557D6]" />
                <span>{notice}</span>
              </div>
            )}
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#E5E4DF] bg-white text-xs font-medium text-[#52525B] hover:text-[#18181B] transition-colors cursor-pointer"
            >
              <LogOut size={14} />
              <span>Keluar</span>
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 border-b border-[#E5E4DF] pb-3 overflow-x-auto">
          <button
            type="button"
            onClick={() => setActiveTab('projects')}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === 'projects'
                ? 'bg-[#18181B] text-[#FAF9F6]'
                : 'text-[#52525B] hover:text-[#18181B] hover:bg-[#F3F2EE]'
            }`}
          >
            <FileText size={15} /> Kelola Proyek
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('profile')}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === 'profile'
                ? 'bg-[#18181B] text-[#FAF9F6]'
                : 'text-[#52525B] hover:text-[#18181B] hover:bg-[#F3F2EE]'
            }`}
          >
            <User size={15} /> Identitas Profil
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('content')}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === 'content'
                ? 'bg-[#18181B] text-[#FAF9F6]'
                : 'text-[#52525B] hover:text-[#18181B] hover:bg-[#F3F2EE]'
            }`}
          >
            <Settings size={15} /> Konten Halaman
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('messages')}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === 'messages'
                ? 'bg-[#18181B] text-[#FAF9F6]'
                : 'text-[#52525B] hover:text-[#18181B] hover:bg-[#F3F2EE]'
            }`}
          >
            <Inbox size={15} />
            <span>Pesan Masuk</span>
            {unreadCount > 0 && (
              <span className="px-1.5 py-0.5 text-[10px] rounded-full bg-[#2557D6] text-white">
                {unreadCount}
              </span>
            )}
          </button>
        </div>

        {/* Tab: Profile */}
        {activeTab === 'profile' && (
          <div className="bg-white border border-[#E5E4DF] p-6 sm:p-8 rounded-2xl max-w-2xl">
            <h2 className="font-sans-ui text-lg font-semibold text-[#18181B] mb-6">
              Identitas Pribadi & Tautan
            </h2>
            <form onSubmit={handleProfileSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Nama / Fokus Utama</label>
                  <input required name="name" value={profileData.name} onChange={handleProfileChange} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>Status Ketersediaan</label>
                  <input
                    name="availability_status"
                    value={profileData.availability_status || ''}
                    onChange={handleProfileChange}
                    placeholder="Contoh: Tersedia untuk Kolaborasi"
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>Peran / Profesi</label>
                <input required name="title" value={profileData.title} onChange={handleProfileChange} className={inputClass} />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Email Kontak</label>
                  <input required name="email" value={profileData.email} onChange={handleProfileChange} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>Link GitHub</label>
                  <input required name="github_url" value={profileData.github_url || ''} onChange={handleProfileChange} className={inputClass} />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Link LinkedIn (Opsional)</label>
                  <input
                    name="linkedin_url"
                    value={profileData.linkedin_url || ''}
                    onChange={handleProfileChange}
                    placeholder="https://linkedin.com/in/username"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Link Unduh CV / Resume (Opsional)</label>
                  <input
                    name="cv_url"
                    value={profileData.cv_url || ''}
                    onChange={handleProfileChange}
                    placeholder="https://drive.google.com/... atau /cv.pdf"
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Photo Upload & URL */}
              <div>
                <label className={labelClass}>Foto Profil (Upload atau URL)</label>
                <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
                  <input
                    name="photo_url"
                    value={profileData.photo_url || ''}
                    onChange={handleProfileChange}
                    placeholder="/images/foto-profil.jpg atau https://..."
                    className={inputClass}
                  />
                  <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#E5E4DF] bg-[#FAF9F6] hover:bg-[#F3F2EE] text-xs font-semibold text-[#18181B] cursor-pointer shrink-0 transition-colors">
                    <Upload size={14} />
                    <span>Pilih File</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleProfileImageUpload}
                      className="hidden"
                    />
                  </label>
                </div>

                {profileData.photo_url && (
                  <div className="mt-3 flex items-center gap-3">
                    <img
                      src={profileData.photo_url}
                      alt="Preview Foto Profil"
                      className="w-16 h-16 rounded-xl object-cover border border-[#E5E4DF]"
                    />
                    <button
                      type="button"
                      onClick={() => setProfileData((prev) => ({ ...prev, photo_url: '' }))}
                      className="text-xs font-medium text-red-700 hover:underline cursor-pointer"
                    >
                      Hapus Foto
                    </button>
                  </div>
                )}
              </div>

              <div>
                <label className={labelClass}>Deskripsi Utama</label>
                <textarea required name="description" value={profileData.description || ''} onChange={handleProfileChange} rows="4" className={`${inputClass} resize-none`} />
              </div>

              <button
                type="submit"
                className="bg-[#18181B] text-[#FAF9F6] font-medium text-sm px-6 py-2.5 rounded-full hover:bg-[#2557D6] transition-colors cursor-pointer"
              >
                Simpan Perubahan
              </button>
            </form>
          </div>
        )}

        {/* Tab: Page Content */}
        {activeTab === 'content' && (
          <div className="bg-white border border-[#E5E4DF] p-6 sm:p-8 rounded-2xl max-w-4xl">
            <h2 className="font-sans-ui text-lg font-semibold text-[#18181B] mb-6">
              Konten Halaman Depan
            </h2>
            <form onSubmit={handleProfileSubmit} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Teks Logo Navbar</label>
                  <input required name="logo_text" value={profileData.logo_text} onChange={handleProfileChange} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>Kata Pembuka Hero</label>
                  <input required name="hero_greeting" value={profileData.hero_greeting} onChange={handleProfileChange} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>Judul Bagian Kontak</label>
                  <input required name="footer_heading" value={profileData.footer_heading} onChange={handleProfileChange} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>Subteks Bagian Kontak</label>
                  <input required name="footer_text" value={profileData.footer_text} onChange={handleProfileChange} className={inputClass} />
                </div>
              </div>
              <div>
                <label className={labelClass}>Daftar Teknologi (JSON Array)</label>
                <textarea required name="skills_json" value={profileData.skills_json} onChange={handleProfileChange} rows="8" className={`${inputClass} font-mono text-xs`} />
              </div>
              <button
                type="submit"
                className="bg-[#18181B] text-[#FAF9F6] font-medium text-sm px-6 py-2.5 rounded-full hover:bg-[#2557D6] transition-colors cursor-pointer"
              >
                Simpan Konten Halaman
              </button>
            </form>
          </div>
        )}

        {/* Tab: Projects (Create + Edit + Upload + Delete) */}
        {activeTab === 'projects' && (
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            <div className="md:col-span-2">
              <div className="bg-white border border-[#E5E4DF] p-6 rounded-2xl">
                <div className="flex items-center justify-between mb-5">
                  <h2 className="font-sans-ui text-base font-semibold text-[#18181B] flex items-center gap-2">
                    {editingProjectId ? (
                      <>
                        <Pencil size={15} className="text-[#2557D6]" /> Edit Proyek
                      </>
                    ) : (
                      <>
                        <Plus size={16} className="text-[#2557D6]" /> Tambah Proyek
                      </>
                    )}
                  </h2>
                  {editingProjectId && (
                    <button
                      type="button"
                      onClick={handleCancelEdit}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#52525B] hover:text-[#18181B] cursor-pointer"
                    >
                      <X size={14} /> Batal
                    </button>
                  )}
                </div>

                <form onSubmit={handleProjectSubmit} className="space-y-3.5">
                  <div>
                    <label className={labelClass}>Judul Proyek</label>
                    <input required name="title" value={projectForm.title} onChange={handleProjectChange} className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass}>Deskripsi</label>
                    <textarea required name="description" value={projectForm.description} onChange={handleProjectChange} rows="3" className={`${inputClass} resize-none`} />
                  </div>
                  <div>
                    <label className={labelClass}>Tags (pisahkan koma)</label>
                    <input required name="tags" value={projectForm.tags} onChange={handleProjectChange} placeholder="React, Python, Tailwind" className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass}>Link Demo (Opsional)</label>
                    <input name="demo_link" value={projectForm.demo_link} onChange={handleProjectChange} className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass}>Gambar Proyek (Upload atau URL)</label>
                    <div className="flex gap-2">
                      <input
                        name="image_url"
                        value={projectForm.image_url}
                        onChange={handleProjectChange}
                        placeholder="/images/warung.jpg"
                        className={inputClass}
                      />
                      <label className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-lg border border-[#E5E4DF] bg-[#FAF9F6] hover:bg-[#F3F2EE] text-xs font-semibold text-[#18181B] cursor-pointer shrink-0 transition-colors">
                        <Upload size={14} />
                        <span>Upload</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleProjectImageUpload}
                          className="hidden"
                        />
                      </label>
                    </div>
                    {projectForm.image_url && (
                      <div className="mt-2 flex items-center gap-3">
                        <img
                          src={projectForm.image_url}
                          alt="Preview Proyek"
                          className="w-20 h-12 rounded-lg object-cover border border-[#E5E4DF]"
                        />
                        <button
                          type="button"
                          onClick={() => setProjectForm((prev) => ({ ...prev, image_url: '' }))}
                          className="text-xs font-medium text-red-700 hover:underline cursor-pointer"
                        >
                          Hapus
                        </button>
                      </div>
                    )}
                  </div>
                  <div>
                    <label className={labelClass}>Link GitHub (Opsional)</label>
                    <input name="github_link" value={projectForm.github_link} onChange={handleProjectChange} className={inputClass} />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#18181B] text-[#FAF9F6] font-medium text-sm py-2.5 rounded-full hover:bg-[#2557D6] transition-colors cursor-pointer"
                  >
                    {editingProjectId ? 'Simpan Perubahan' : 'Simpan Proyek'}
                  </button>
                </form>
              </div>
            </div>

            <div className="md:col-span-3">
              <h2 className="font-sans-ui text-base font-semibold text-[#18181B] mb-4">
                Daftar Proyek ({projects.length})
              </h2>
              {loading ? (
                <div className="text-sm text-[#52525B]">Memuat data...</div>
              ) : projects.length === 0 ? (
                <div className="text-sm text-[#52525B] border border-[#E5E4DF] p-8 rounded-2xl text-center bg-white">
                  Belum ada proyek.
                </div>
              ) : (
                <div className="space-y-3">
                  {projects.map((proj) => (
                    <div
                      key={proj.id}
                      className={`bg-white border p-5 rounded-xl flex justify-between items-start gap-4 transition-colors ${
                        editingProjectId === proj.id
                          ? 'border-[#2557D6]'
                          : 'border-[#E5E4DF]'
                      }`}
                    >
                      <div className="flex items-start gap-3.5 min-w-0">
                        {proj.image_url && (
                          <img
                            src={proj.image_url}
                            alt={proj.title}
                            className="w-14 h-10 rounded-lg object-cover border border-[#E5E4DF] shrink-0"
                          />
                        )}
                        <div className="min-w-0">
                          <h3 className="text-base font-semibold text-[#18181B] truncate">
                            {proj.title}
                          </h3>
                          <p className="text-xs text-[#52525B] mt-1">{proj.tags}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleStartEdit(proj)}
                          aria-label={`Edit ${proj.title}`}
                          className="p-2 rounded-lg text-[#52525B] hover:text-[#2557D6] hover:bg-[#EEF2FF] transition-colors cursor-pointer"
                        >
                          <Pencil size={15} />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(proj.id)}
                          aria-label={`Hapus ${proj.title}`}
                          className="p-2 rounded-lg text-[#52525B] hover:text-red-700 hover:bg-red-50 transition-colors cursor-pointer"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Tab: Inbox Messages */}
        {activeTab === 'messages' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-sans-ui text-base font-semibold text-[#18181B]">
                Kotak Masuk Pengunjung ({messages.length})
              </h2>
              <button
                type="button"
                onClick={() => fetchData()}
                className="text-xs font-medium text-[#2557D6] hover:underline cursor-pointer"
              >
                Muat Ulang
              </button>
            </div>

            {loading ? (
              <div className="text-sm text-[#52525B]">Memuat pesan...</div>
            ) : messages.length === 0 ? (
              <div className="bg-white border border-[#E5E4DF] rounded-2xl p-10 text-center text-sm text-[#52525B]">
                Belum ada pesan masuk dari formulir kontak.
              </div>
            ) : (
              <div className="space-y-3">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`bg-white border rounded-2xl p-6 transition-colors ${
                      msg.is_read ? 'border-[#E5E4DF]' : 'border-[#2557D6]/50'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                      <div className="flex flex-wrap items-center gap-2.5">
                        {!msg.is_read && (
                          <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#2557D6] text-white">
                            Baru
                          </span>
                        )}
                        <h3 className="text-base font-semibold text-[#18181B]">{msg.name}</h3>
                        <a
                          href={`mailto:${msg.email}`}
                          className="text-xs font-medium text-[#2557D6] hover:underline"
                        >
                          {msg.email}
                        </a>
                      </div>

                      <span className="text-xs text-[#6E6D68]">
                        {formatTimestamp(msg.created_at)}
                      </span>
                    </div>

                    <p className="text-sm text-[#52525B] leading-relaxed whitespace-pre-line mb-4">
                      {msg.message}
                    </p>

                    <div className="pt-3 border-t border-[#E5E4DF] flex items-center justify-end gap-3">
                      <button
                        type="button"
                        onClick={() => handleToggleMessageRead(msg)}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#52525B] hover:text-[#18181B] cursor-pointer"
                      >
                        <MailCheck size={14} />
                        <span>{msg.is_read ? 'Tandai Belum Dibaca' : 'Tandai Sudah Dibaca'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteMessage(msg.id)}
                        className="inline-flex items-center gap-1 text-xs font-medium text-red-700 hover:underline cursor-pointer"
                      >
                        <Trash2 size={14} />
                        <span>Hapus</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Admin;
