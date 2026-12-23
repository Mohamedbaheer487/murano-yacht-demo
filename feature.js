/* Your evening: slide the hour and real photos of Murano move from day to sunset to night. Then choose the decoration from real set-ups. */
window.FEATURE = (() => {
 const H = [[15, 'img', 'g1.jpg', ['White ribbons in the sun', 'أشرطة بيضاء تحت الشمس']], [16.5, 'img', 'g8.jpg', ['Flowers on the bow', 'زهور على المقدمة']], [18, 'v', 'evening', ['The sun touches the river', 'الشمس تلامس النهر']], [19.5, 'img', 'g3.jpg', ['Lights come on', 'تضاء الأنوار']], [21, 'img', 'g2.jpg', ['Cairo glows around you', 'القاهرة تتلألأ حولكم']]];
 const O = { propose: ['Proposal', 'طلب زواج'], birthday: ['Birthday', 'عيد ميلاد'], wedding: ['Wedding', 'زفاف'], sunset: ['Just the sunset', 'الغروب فقط'], dinner: ['Dinner', 'عشاء'] };
 const D = { ring: ['Flower ring', 'إطار زهور', 'g9.jpg'], bal: ['Balloons', 'بالونات', 'g4.jpg'], white: ['White ribbons', 'أشرطة بيضاء', 'g1.jpg'], lights: ['Fairy lights', 'أضواء خيطية', 'g3.jpg'], flor: ['Full flowers', 'زهور كاملة', 'g8.jpg'], red: ['Red balloons', 'بالونات حمراء', 'g5.jpg'] };
 const hm = v => { const h = Math.floor(v), m = Math.round((v - h) * 60); return `${h}:${String(m).padStart(2, '0')}`; };
 return KIT.feat({
  st: { occ: 'propose', dec: 'ring', guests: 2, t: 18 },
  head: [['Your evening', 'أمسيتكم'], ['Move the sun. <em>Choose your hour.</em>', 'حرّك الشمس <em>واختر ساعتك.</em>'], ['Slide through a day on Murano, then pick how the deck should look when you step on.', 'تنقل بين ساعات اليوم على مورانو، ثم اختر شكل السطح عند صعودكم.']],
  html: k => `<div class="mu-s k-st" id="muS">${H.map((h, i) => `<div class="mu-f" data-f="${i}">${h[1] === 'v' ? `<video muted loop playsinline preload="none" poster="media/v/${h[2]}.jpg" data-src="media/v/${h[2]}.mp4"></video>` : `<img src="media/${h[2]}" alt="">`}</div>`).join('')}<p class="k-cap"><b id="muC"></b><span id="muT" dir="ltr"></span></p></div>
   <div class="mu-r"><span>☀</span><input type="range" id="muR" min="15" max="21" step="0.25" value="${k.st.t}" aria-label="${k.tx(['Boarding hour', 'ساعة الصعود'])}"><span>☾</span></div>
   <div class="k-g mu-g"><div class="k-card">${k.lab(['Occasion', 'المناسبة'])}${k.seg('occ', Object.entries(O))}${k.lab(['How the deck looks', 'شكل السطح'])}${k.thumbs('dec', Object.entries(D).map(([a, b]) => [a, b, b[2]]), 'mu-t')}</div>
   <div class="k-card"><div class="k-row"><span>${k.tx(['Guests', 'الضيوف'])}</span>${k.num('guests', 2, 60)}</div><ul class="k-sum" id="muU"></ul>${k.form({ day: ['Date', 'التاريخ'], def: 7, btn: ['Check this evening', 'استعلم عن هذه الأمسية'] })}</div></div>`,
  draw: k => {
   const v = k.st.t; let bi = 0, bd = 9; H.forEach((h, i) => { const d = Math.abs(h[0] - v), el = k.$(`[data-f="${i}"]`); el.style.opacity = Math.max(0, Math.min(1, 1.5 - d / .75)); el.style.zIndex = d < .8 ? 2 : 1; if (d < bd) { bd = d; bi = i; } });
   k.$$('#muS .mu-f').forEach((e, i) => { if (i === bi) { e.style.opacity = 1; } }); k.$('#muC').textContent = k.tx(H[bi][3]); k.$('#muT').textContent = hm(v);
   k.$('#muU').innerHTML = [[['Boarding', 'الصعود'], hm(v)], [['Occasion', 'المناسبة'], k.tx(O[k.st.occ])], [['Decoration', 'التزيين'], k.tx(D[k.st.dec])]].map(r => `<li><span>${k.tx(r[0])}</span><b>${r[1]}</b></li>`).join('');
  },
  bind: k => { k.$('#muR').oninput = e => { k.st.t = +e.target.value; k.draw(); }; },
  rec: k => ({ services: [k.st.occ], guests: k.st.guests, decor: k.st.dec === 'red' ? 'bal' : k.st.dec, time: hm(k.st.t), secret: k.st.occ === 'propose' ? 'y' : '', food: k.st.occ === 'dinner' ? 'din' : 'none' }),
  msg: k => k.tx([`${O[k.st.occ][0]} on Murano, ${k.st.guests} guests, boarding ${hm(k.st.t)}, decoration: ${D[k.st.dec][0]}`, `${O[k.st.occ][1]} على مورانو، ${k.st.guests} ضيف، الصعود ${hm(k.st.t)}، التزيين: ${D[k.st.dec][1]}`])
 });
})();
