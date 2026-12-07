import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Trash2, Plus, User, FileText, Lock, Settings, CheckCircle2, LogOut } from 'lucide-react';

function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authToken, setAuthToken] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [notice, setNotice] = useState('');

  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  const [profileData, setProfileData] = useState({
    logo_text: '',
    hero_greeting: '',
    name: '',
    title: '',
    description: '',
    email: '',
    github_url: '',
    photo_url: '',
    footer_heading: '',
    footer_text: '',
    skills_json: ''
  });

  const [projectForm, setProjectForm] = useState({
    title: '',
    description: '',
    tags: '',
    demo_link: '',
    github_link: '',
    image_url: ''
  });

  const [activeTab, setActiveTab] = useState('projects');

  const configuredApiUrl = import.meta.env.VITE_API_URL;
  const apiBase = configuredApiUrl || (import.meta.env.DEV ? 'http://localhost:8000' : '');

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
        fetchData();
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

  const handleUnauthorized = () => {
    setIsAuthenticated(false);
    setAuthToken('');
    setLoginError('Sesi berakhir. Silakan masuk kembali.');
  };

  const fetchData = () => {
    setLoading(true);
    fetch(`${apiBase}/api/projects`)
      .then((res) => res.json())
      .then((data) => setProjects(data))
      .catch((err) => console.error(err));

    fetch(`${apiBase}/api/profile`)
      .then((res) => res.json())
      .then((data) => {
        setProfileData(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  };

  const showNotice = (msg) => {
    setNotice(msg);
    setTimeout(() => setNotice(''), 3000);
  };

  const handleProfileChange = (e) => {
    setProfileData({ ...profileData, [e.target.name]: e.target.value });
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

  const handleProjectSubmit = (e) => {
    e.preventDefault();
    fetch(`${apiBase}/api/projects`, {
      method: 'POST',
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
          setProjectForm({
            title: '',
            description: '',
            tags: '',
            demo_link: '',
            github_link: '',
            image_url: ''
          });
          fetchData();
          showNotice('Proyek baru berhasil ditambahkan.');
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
            fetchData();
            showNotice('Proyek telah dihapus.');
          }
        })
        .catch((err) => console.error(err));
    }
  };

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
        </div>

        {activeTab === 'profile' && (
          <div className="bg-white border border-[#E5E4DF] p-6 sm:p-8 rounded-2xl max-w-2xl">
            <h2 className="font-sans-ui text-lg font-semibold text-[#18181B] mb-6">
              Identitas Pribadi
            </h2>
            <form onSubmit={handleProfileSubmit} className="space-y-4">
              <div>
                <label className={labelClass}>Nama / Fokus Utama</label>
                <input required name="name" value={profileData.name} onChange={handleProfileChange} className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>Peran / Profesi</label>
                <input required name="title" value={profileData.title} onChange={handleProfileChange} className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>Email Kontak</label>
                <input required name="email" value={profileData.email} onChange={handleProfileChange} className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>Link GitHub</label>
                <input required name="github_url" value={profileData.github_url || ''} onChange={handleProfileChange} className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>Foto Profil (URL atau path /images/...)</label>
                <input
                  name="photo_url"
                  value={profileData.photo_url || ''}
                  onChange={handleProfileChange}
                  placeholder="/images/foto-profil.jpg atau https://..."
                  className={inputClass}
                />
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

        {activeTab === 'projects' && (
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            <div className="md:col-span-2">
              <div className="bg-white border border-[#E5E4DF] p-6 rounded-2xl">
                <h2 className="font-sans-ui text-base font-semibold text-[#18181B] mb-5 flex items-center gap-2">
                  <Plus size={16} className="text-[#2557D6]" /> Tambah Proyek
                </h2>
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
                    <label className={labelClass}>Link Gambar (Opsional)</label>
                    <input name="image_url" value={projectForm.image_url} onChange={handleProjectChange} placeholder="/images/warung.jpg" className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass}>Link GitHub (Opsional)</label>
                    <input name="github_link" value={projectForm.github_link} onChange={handleProjectChange} className={inputClass} />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-[#18181B] text-[#FAF9F6] font-medium text-sm py-2.5 rounded-full hover:bg-[#2557D6] transition-colors cursor-pointer"
                  >
                    Simpan Proyek
                  </button>
                </form>
              </div>
            </div>

            <div className="md:col-span-3">
              <h2 className="font-sans-ui text-base font-semibold text-[#18181B] mb-4">
                Daftar Proyek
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
                      className="bg-white border border-[#E5E4DF] p-5 rounded-xl flex justify-between items-start gap-4"
                    >
                      <div>
                        <h3 className="text-base font-semibold text-[#18181B]">{proj.title}</h3>
                        <p className="text-xs text-[#52525B] mt-1">{proj.tags}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDelete(proj.id)}
                        aria-label={`Hapus ${proj.title}`}
                        className="p-2 rounded-lg text-[#52525B] hover:text-red-700 hover:bg-red-50 transition-colors cursor-pointer"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Admin;
