import React from 'react';
import { useMemo, useState } from 'react';
import {
  Home, Search, Bell, Mail, UserRound, MoreHorizontal, Image,
  Smile, CalendarDays, MapPin, Heart, MessageCircle, Repeat2,
  Share, BadgeCheck, Feather, Hash, Users, Bookmark, Settings,
  Sparkles, X
} from 'lucide-react';

const starterPosts = [
  {
    id: 1,
    name: 'Mira YÄ±lmaz',
    handle: '@mirayilmaz',
    avatar: 'M',
    color: 'coral',
    verified: true,
    time: '12 dk',
    text: 'Yeni bir ÅŸeyler Ã¼retmenin en gÃ¼zel yanÄ±, daha Ã¶nce aklÄ±na bile gelmeyen fikirlerle karÅŸÄ±laÅŸmak. âœ¨',
    likes: 28,
    replies: 4,
    reposts: 7,
    liked: false
  },
  {
    id: 2,
    name: 'Deniz Kaya',
    handle: '@denizk',
    avatar: 'D',
    color: 'blue',
    verified: false,
    time: '38 dk',
    text: 'BugÃ¼n kendime kÃ¼Ã§Ã¼k bir hedef koydum: dÃ¼nden biraz daha iyi olmak. Gerisi zaten yolunu bulur.',
    likes: 16,
    replies: 2,
    reposts: 3,
    liked: false
  },
  {
    id: 3,
    name: 'Arda Demir',
    handle: '@ardademir',
    avatar: 'A',
    color: 'purple',
    verified: true,
    time: '1 sa',
    text: 'MÃ¼zik dinlerken zamanÄ±n nasÄ±l geÃ§tiÄŸini anlamamak diye bir ÅŸey var. Åu an tam olarak o moddayÄ±m. ğŸ§',
    likes: 42,
    replies: 8,
    reposts: 11,
    liked: false
  }
];

const navItems = [
  { label: 'Ana Sayfa', icon: Home, active: true },
  { label: 'KeÅŸfet', icon: Hash },
  { label: 'Bildirimler', icon: Bell, count: '3' },
  { label: 'Mesajlar', icon: Mail },
  { label: 'Yer Ä°ÅŸaretleri', icon: Bookmark },
  { label: 'Topluluklar', icon: Users },
  { label: 'Profil', icon: UserRound },
  { label: 'Daha fazla', icon: MoreHorizontal }
];

function Avatar({ letter, color = 'blue', small = false }) {
  return <div className={`avatar avatar-${color} ${small ? 'avatar-small' : ''}`}>{letter}</div>;
}

function App() {
  const [posts, setPosts] = useState(() => {
    try {
      const saved = localStorage.getItem('tw-clone-posts');
      return saved ? JSON.parse(saved) : starterPosts;
    } catch {
      return starterPosts;
    }
  });
  const [draft, setDraft] = useState('');
  const [query, setQuery] = useState('');
  const [activeTab, setActiveTab] = useState('Sana Ã¶zel');
  const [notice, setNotice] = useState('');

  const savePosts = (next) => {
    setPosts(next);
    localStorage.setItem('tw-clone-posts', JSON.stringify(next));
  };

  const publish = () => {
    const text = draft.trim();
    if (!text) return;
    const post = {
      id: Date.now(),
      name: 'Damla',
      handle: '@damla',
      avatar: 'D',
      color: 'pink',
      verified: false,
      time: 'ÅŸimdi',
      text,
      likes: 0,
      replies: 0,
      reposts: 0,
      liked: false
    };
    savePosts([post, ...posts]);
    setDraft('');
    setNotice('GÃ¶nderin paylaÅŸÄ±ldÄ±!');
    window.setTimeout(() => setNotice(''), 2500);
  };

  const toggleLike = (id) => {
    savePosts(posts.map(post => post.id === id
      ? { ...post, liked: !post.liked, likes: post.likes + (post.liked ? -1 : 1) }
      : post
    ));
  };

  const visiblePosts = useMemo(() => posts.filter(post =>
    `${post.name} ${post.handle} ${post.text}`.toLowerCase().includes(query.toLowerCase())
  ), [posts, query]);

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#" aria-label="tw-clone ana sayfa"><span className="brand-mark">t</span><span>tw-clone</span></a>
        <nav className="main-nav">
          {navItems.map(({ label, icon: Icon, active, count }) => (
            <button className={`nav-link ${active ? 'nav-active' : ''}`} key={label} onClick={() => label !== 'Ana Sayfa' && setNotice(`${label} bÃ¶lÃ¼mÃ¼ yakÄ±nda!`)}>
              <span className="nav-icon"><Icon size={22} strokeWidth={active ? 2.5 : 1.8} /></span>
              <span>{label}</span>
              {count && <i className="nav-count">{count}</i>}
            </button>
          ))}
        </nav>
        <button className="post-button sidebar-post" onClick={() => document.getElementById('composer')?.focus()}>GÃ¶nderi oluÅŸtur <Feather size={18} /></button>
        <button className="account-chip" onClick={() => setNotice('Profil ayarlarÄ± yakÄ±nda!')}>
          <Avatar letter="D" color="pink" small />
          <span className="account-copy"><strong>Damla</strong><small>@damla</small></span>
          <MoreHorizontal size={19} />
        </button>
      </aside>

      <main className="feed-column">
        <header className="mobile-header"><span className="brand-mark">t</span><strong>tw-clone</strong><Avatar letter="D" color="pink" small /></header>
        <div className="feed-heading"><h1>Ana Sayfa</h1><button className="icon-button" aria-label="Ã–ne Ã§Ä±kanlar"><Sparkles size={19} /></button></div>
        <div className="tabs">
          {['Sana Ã¶zel', 'Takip edilenler'].map(tab => <button key={tab} className={activeTab === tab ? 'tab-active' : ''} onClick={() => setActiveTab(tab)}>{tab}</button>)}
        </div>

        <section className="composer">
          <Avatar letter="D" color="pink" />
          <div className="composer-main">
            <textarea id="composer" value={draft} onChange={e => setDraft(e.target.value)} maxLength={280} placeholder="Neler oluyor?" rows={3} />
            <div className="composer-footer">
              <div className="composer-tools">
                <button title="GÃ¶rsel ekle" onClick={() => setNotice('GÃ¶rsel yÃ¼kleme yakÄ±nda!')}><Image size={18} /></button>
                <button title="Emoji" onClick={() => setDraft(draft + ' âœ¨')}><Smile size={18} /></button>
                <button title="Konum" onClick={() => setNotice('Konum Ã¶zelliÄŸi yakÄ±nda!')}><MapPin size={18} /></button>
                <span className="char-count">{draft.length}/280</span>
              </div>
              <button className="post-button" disabled={!draft.trim()} onClick={publish}>PaylaÅŸ</button>
            </div>
          </div>
        </section>

        {notice && <div className="notice"><span>{notice}</span><button onClick={() => setNotice('')} aria-label="Kapat"><X size={15} /></button></div>}

        <div className="feed-list">
          {visiblePosts.length ? visiblePosts.map(post => (
            <article className="post" key={post.id}>
              <Avatar letter={post.avatar} color={post.color} />
              <div className="post-content">
                <div className="post-top">
                  <div className="post-identity"><strong>{post.name}</strong>{post.verified && <BadgeCheck className="verified" size={15} fill="currentColor" />}<span>{post.handle}</span><i>Â·</i><span>{post.time}</span></div>
                  <button className="icon-button post-more" aria-label="Daha fazla"><MoreHorizontal size={19} /></button>
                </div>
                <p className="post-text">{post.text}</p>
                <div className="post-actions">
                  <button onClick={() => setNotice('YanÄ±t Ã¶zelliÄŸi yakÄ±nda!')}><MessageCircle size={17} /><span>{post.replies}</span></button>
                  <button onClick={() => setNotice('Yeniden paylaÅŸma yakÄ±nda!')}><Repeat2 size={17} /><span>{post.reposts}</span></button>
                  <button className={post.liked ? 'liked' : ''} onClick={() => toggleLike(post.id)}><Heart size={17} fill={post.liked ? 'currentColor' : 'none'} /><span>{post.likes}</span></button>
                  <button onClick={() => { navigator.clipboard?.writeText(post.text); setNotice('GÃ¶nderi metni kopyalandÄ±!'); }}><Share size={17} /></button>
                </div>
              </div>
            </article>
          )) : <div className="empty-state"><Search size={28} /><strong>Bir ÅŸey bulamadÄ±k</strong><span>AramanÄ± deÄŸiÅŸtirmeyi deneyebilirsin.</span></div>}
        </div>
        <footer className="feed-footer">tw-clone Â· dÃ¼ÅŸÃ¼ncelerini Ã¶zgÃ¼rce paylaÅŸ.</footer>
      </main>

      <aside className="right-column">
        <label className="search-box"><Search size={18} /><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Ara" /><kbd>âŒ˜ K</kbd></label>
        <section className="side-card premium-card"><div className="eyebrow"><Sparkles size={15} /> TW PLUS</div><h2>Daha fazlasÄ±nÄ± keÅŸfet.</h2><p>Yeni Ã¶zellikler ve kiÅŸiselleÅŸtirilmiÅŸ deneyim Ã§ok yakÄ±nda.</p><button onClick={() => setNotice('Tw Plus yakÄ±nda!')}>YakÄ±nda</button></section>
        <section className="side-card trends-card"><h2>GÃ¼ndemdekiler</h2>
          {['#YeniBaÅŸlangÄ±Ã§lar', 'Teknoloji', 'Hafta Sonu', '#MÃ¼zik'].map((trend, i) => <button className="trend" key={trend} onClick={() => setQuery(trend.replace('#', ''))}><span><small>{i === 1 ? 'Teknoloji Â· GÃ¼ndem' : 'TÃ¼rkiye Â· GÃ¼ndem'}</small><strong>{trend}</strong><small>{(128 - i * 19).toString()} gÃ¶nderi</small></span><MoreHorizontal size={18} /></button>)}
          <button className="show-more" onClick={() => setNotice('Daha fazla gÃ¼ndem yakÄ±nda!')}>Daha fazlasÄ±nÄ± gÃ¶ster</button>
        </section>
        <section className="side-card follow-card"><h2>Takip edebileceÄŸin kiÅŸiler</h2>
          {[['Ece AydÄ±n', '@eceaydin', 'E', 'coral'], ['Mert Can', '@mertcan', 'M', 'blue']].map(person => <div className="follow-person" key={person[1]}><Avatar letter={person[2]} color={person[3]} small /><span><strong>{person[0]}</strong><small>{person[1]}</small></span><button onClick={() => setNotice('Takip Ã¶zelliÄŸi yakÄ±nda!')}>Takip et</button></div>)}
        </section>
        <p className="legal">HakkÄ±nda Â· Gizlilik Â· KoÅŸullar Â· Â© 2026 tw-clone</p>
      </aside>
    </div>
  );
}

export default App;

