// MYRADIO — lagu nonstop sahaja, tiada DJ cakap-cakap.
// Semua stream disemak hidup pada 26 Dis 2026 (ffprobe / HTTP audio check).
const RADIO_STATIONS = [
  // ===== SLOW ROCK & ROCK KAPAK =====
  { id:"slowrock90s", name:"Slow Rock 90s Malaysia", freq:"24/7", genre:"Rock Kapak & Slow Rock Tanpa DJ", category:"slowrock", lang:"Melayu", state:"Malaysia", codec:"MP3 128k", url:"https://stream.zeno.fm/hiut6cwfoneuv", type:"audio" },
  { id:"gegarmuzik", name:"GeGar Muzik FM", freq:"24/7", genre:"Nonstop Nostalgia Melayu 80–90an", category:"slowrock", lang:"Melayu", state:"Malaysia", codec:"AAC 128k", url:"https://usa3.fastcast4u.com/proxy/gegarmuzikfm?mp=/1", type:"audio" },
  { id:"mettaswaraslowrock", name:"Mettaswara Slow Rock", freq:"24/7", genre:"Slow Rock & Balada Menyentuh", category:"slowrock", lang:"Indonesia", state:"Indonesia", codec:"AAC 64k", url:"https://mettaswara.com:8700/slowrock", type:"audio" },
  { id:"homebrew", name:"Homebrew Radio", freq:"24/7", genre:"Classic Rock & Easy Listening 70–90an", category:"slowrock", lang:"Indonesia / EN", state:"Indonesia", codec:"MP3", url:"https://radio.homebrew.my.id/listen/homebrew-radio/radio.mp3", type:"audio" },

  // ===== NOSTALGIA 80–90AN =====
  { id:"musicvault", name:"Music Vault FM", freq:"24/7", genre:"Lagu 80-an, 90-an & Retro Oldies", category:"nostalgia", lang:"Melayu / EN", state:"Malaysia", codec:"MP3 128k", url:"https://stream.zeno.fm/zqxbxkviipcvv", type:"audio" },
  { id:"sbfmkenangan", name:"SB FM Tembang Kenangan", freq:"24/7", genre:"Tembang Kenangan & Classic Hits", category:"nostalgia", lang:"Indonesia", state:"Indonesia", codec:"MP3 128k", url:"https://stream.zeno.fm/d16n50mkzhhvv", type:"audio" },
  { id:"mettatrowback80", name:"Mettaswara Throwback 80", freq:"24/7", genre:"Throwback Pop 80-an Nonstop", category:"nostalgia", lang:"Indonesia", state:"Indonesia", codec:"AAC 64k", url:"https://mettaswara.com:8700/mettatrow", type:"audio" },
  { id:"mettaindogold", name:"Mettaswara Indo Gold", freq:"24/7", genre:"Lagu Emas Indonesia Sepanjang Masa", category:"nostalgia", lang:"Indonesia", state:"Indonesia", codec:"AAC 64k", url:"https://mettaswara.com:8700/disco", type:"audio" },
  { id:"radiopensiunan", name:"Radio Pensiunan Nostalgia", freq:"24/7", genre:"Nostalgia & Evergreen Nonstop", category:"nostalgia", lang:"Indonesia / EN", state:"Indonesia", codec:"AAC 128k", url:"https://pu.klikhost.com/proxy/radiopensiunan/stream", type:"audio" },
  { id:"suaralawas", name:"Suara Lawas FM", freq:"24/7", genre:"Lagu Lawas & Pop Kenangan", category:"nostalgia", lang:"Indonesia", state:"Indonesia", codec:"AAC 121k", url:"https://stream.zeno.fm/zmbfspmryyhvv", type:"audio" },
  { id:"rri5", name:"RRI Channel 5 Musik", freq:"24/7", genre:"Musik 60-an hingga 2000-an", category:"nostalgia", lang:"Indonesia", state:"Indonesia", codec:"AAC+", url:"https://stream-node1.rri.co.id/streaming/41/8941/chlima.mp3", type:"audio" },

  // ===== GALAU / JIWANG =====
  { id:"anastation", name:"ANAstation Radio", freq:"24/7", genre:"Lagu Jiwang, Balada & Kenangan", category:"galau", lang:"Melayu", state:"Malaysia", codec:"MP3 128k", url:"https://stream.zeno.fm/tf79rp6qg48uv", type:"audio" },
  { id:"mettaswararelax", name:"Mettaswara Relax", freq:"24/7", genre:"Pop Relax & Lagu Teman Malam", category:"galau", lang:"Indonesia", state:"Indonesia", codec:"AAC 64k", url:"https://mettaswara.com:8700/metta", type:"audio" },
  { id:"classynetradio", name:"Classy NetRadio", freq:"24/7", genre:"All Time Favorites, Easy Listening 24/7", category:"galau", lang:"Indonesia / EN", state:"Indonesia", codec:"AAC 80k", url:"https://streaming.classynetradio.com:8000/classySD", type:"audio" },

  // ===== 2000s ENGLISH & EUROBEAT (disemak hidup 1 Jan 2027) =====
  { id:"hitfm2000s", name:"Hit FM 2000s Hits", freq:"24/7", genre:"2000s English Hits Nonstop", category:"dance", lang:"English", state:"International", codec:"AAC 128k", url:"https://radio3.dixi.md/listen/hit_fm_2000s_hits/hitfm2000hit128.aac", type:"audio" },
  { id:"absolute00s", name:"Absolute Radio 00s", freq:"24/7", genre:"2000s Pop & Rock Anthems Nonstop", category:"dance", lang:"English", state:"UK", codec:"AAC 128k", url:"https://stream-ar.hellorayo.co.uk/absolute00shigh.aac", type:"audio" },
  { id:"eurobeatlaut", name:"Eurobeat Radio", freq:"24/7", genre:"Eurobeat Nonstop — Initial D Style", category:"dance", lang:"English / JP", state:"International", codec:"MP3 128k", url:"https://eurobeat.stream.laut.fm/eurobeat", type:"audio" },
  { id:"nightkidseurobeat", name:"Night Kids Eurobeats", freq:"24/7", genre:"Eurobeat Racing Nonstop", category:"dance", lang:"English / JP", state:"International", codec:"MP3 128k", url:"https://night-kids-eurobeats.stream.laut.fm/night-kids-eurobeats", type:"audio" }
];
