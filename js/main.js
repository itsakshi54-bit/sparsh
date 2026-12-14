/* Sakshi textile portfolio — no dependencies or external APIs. */
const image = file => `assets/img/${file}.webp`;
const projects = [
  {
    id:'mridula', number:'01 / 05', title:'Mridula', kind:'Botanical eco-printing · Material exploration',
    description:'A study of gentle botanical impressions using castor leaves and marigold flowers. Steam transfers natural pigments, shapes and texture to fabric, resulting in earthy, one-of-a-kind surface details.',
    images:[
      ['hero-sari','Sparsh — botanical textile project cover','wide'],
      ['mridula-portrait','Finished eco-printed sari, styled full length'],
      ['mridula-drape','Close-up of naturally printed fabric folds'],
      ['mridula-leaf','Castor leaf arrangement on the fabric','wide'],
      ['mridula-process','Fabric preparation'],
      ['mridula-steam','Steaming the botanical bundle'],
      ['hero-detail','Close-up of printed sari and green bangles'],
      ['mridula-flower','Marigold, a natural printing ingredient']
    ],
    note:'Materials and process shown in the source portfolio: castor leaves, red and orange marigolds, fabric preparation and steaming.'
  },
  {
    id:'doodle', number:'02 / 05', title:'Doodle Nest', kind:'Print collection · Playful stationery',
    description:'Inspired by children’s spontaneous drawings and unrestrained imagination, Doodle Nest celebrates free-form marks, colour and constructive chaos. Hand-drawn motifs become digital artwork, master prints, coordinated repeats and stationery concepts.',
    images:[
      ['doodle-master','Master print of flowers, butterflies, a boat and playful doodles','wide'],
      ['doodle-moodboard','Concept moodboard and six-colour palette','wide'],
      ['doodle-exploration','Hand-drawn motif exploration'],
      ['doodle-sketches','Exploratory hand-drawn floral motifs'],
      ['doodle-floral-pattern','Floral coordinate repeat'],
      ['doodle-pencilcase','Pencil case concept mockup'],
      ['doodle-boat-pattern','Boat and doodle coordinate'],
      ['doodle-wrapper','Wrapping paper concept mockup'],
      ['doodle-mixed-pattern','Mixed doodle coordinate'],
      ['doodle-eraser','Eraser cover concept mockup'],
      ['doodle-notebook','Notebook concept mockup','wide']
    ],
    note:'The original portfolio explicitly labels the stationery product visuals as AI-generated mockups. They are shown as design concepts, not manufactured items.'
  },
  {
    id:'eden', number:'03 / 05', title:'Eden Contour', kind:'Experimental block-printing · Garment application',
    description:'An ordinary bitter gourd (karela) becomes an unconventional printing block. Its cut, textured surface is coated in pigment and rolled against acrylic fabric, creating abstract, floral-like purple impressions later presented on a garment.',
    images:[
      ['eden-top','Purple block-printed garment, front view','wide'],
      ['eden-making','Colour application to a cut bitter gourd'],
      ['eden-stamp','Rolling and applying the bitter gourd stamp'],
      ['eden-print','Close-up of the repeated purple pattern','wide'],
      ['eden-top-detail','Detail of the final printed top']
    ],
    note:'The portfolio documents this as an experimental print process using acrylic fabric and the textured surface of a cut bitter gourd.'
  },
  {
    id:'nature', number:'04 / 05', title:'Nature’s Promise', kind:'Kidswear concept · Pattern collection',
    description:'A nature-inspired design direction focused on care, warmth and the environment. The portfolio combines sustainable-design research, a spring–summer palette, hand-drawn motifs, repeat systems and playful kidswear concepts, alongside brand research.',
    images:[
      ['nature-moodboard','Nature’s Promise moodboard, concept and keyword mapping','wide'],
      ['nature-colour-brand','Colour palette and Hopscotch brand research board','wide'],
      ['nature-exploration','Hand-drawn explorations of flowers, insects and animals','wide'],
      ['nature-dress-board','Smiling cloud motifs and a child’s dress concept'],
      ['nature-scarf-board','Two contrasting circular motifs used in an accessory concept'],
      ['nature-tee-board','Playful insect motif and T-shirt concept'],
      ['nature-jumpsuit-board','Repeat motif and jumpsuit concept'],
      ['nature-floral-repeat','Floral surface repeat'],
      ['nature-turtle-repeat','Small creature repeat'],
      ['nature-garland-repeat','Green recurring motif'],
      ['nature-yellow-repeat','Yellow and aqua line motif']
    ],
    note:'Hopscotch appears in this work as a brand research reference, not a client endorsement or collaboration. The apparel visuals labelled “Mockup by AI” in the portfolio are concepts, not confirmed produced garments.'
  },
  {
    id:'autumn', number:'05 / 05', title:'Autumn Mist', kind:'Tie-dye · Colour exploration',
    description:'A tie-dye direction inspired by the changing colours and textured leaves of autumn. Mustard yellow, burnt orange, brown and olive are brought together in an expressive apron concept.',
    images:[
      ['autumn-mockups','Apron concept in autumn tie-dye tones — AI-generated mockup','wide'],
      ['autumn-inspiration','Autumn leaves used as the inspiration for the palette']
    ],
    note:'The finished apron visuals are explicitly identified as AI-generated mockups in the source portfolio, and are presented here as a concept rather than a physical finished product.'
  }
];
const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
let activeProject=0, lastOpener=null, activeGallery=[], activeImage=0;
const dialog=$('#project-dialog'), lightbox=$('#lightbox'), mobileNav=$('#mobile-nav'), menuToggle=$('.menu-toggle');
function lockScroll(){document.body.classList.toggle('modal-open', !dialog.hidden || !lightbox.hidden)}
function displayProject(id, opener){
  const index=projects.findIndex(p=>p.id===id); if(index<0)return;
  if(opener)lastOpener=opener;
  activeProject=index;
  const p=projects[index]; activeGallery=p.images;
  $('#dialog-index').textContent=`PROJECT ${p.number}`;
  $('#dialog-kind').textContent=p.kind;
  $('#dialog-title').textContent=p.title;
  $('#dialog-description').textContent=p.description;
  $('#dialog-note').textContent=p.note;
  $('#dialog-gallery').replaceChildren(...p.images.map(([filename,caption,layout],i)=>{
    const figure=document.createElement('figure'); figure.className='gallery-item'+(layout==='wide'?' gallery-wide':'');
    const button=document.createElement('button');button.type='button';button.className='gallery-image-button';button.setAttribute('aria-label',`Enlarge image: ${caption}`);
    const img=document.createElement('img');img.src=image(filename);img.alt=caption;img.loading=i<2?'eager':'lazy';
    const zoom=document.createElement('span');zoom.className='zoom-corner';zoom.textContent='Expand ↗';zoom.setAttribute('aria-hidden','true');
    button.append(img,zoom);button.addEventListener('click',()=>openLightbox(i));
    const figcaption=document.createElement('figcaption');figcaption.textContent=`${String(i+1).padStart(2,'0')} — ${caption}`;
    figure.append(button,figcaption);return figure;
  }));
  dialog.hidden=false; $('.dialog-scroll').scrollTop=0;lockScroll();
  $('[data-close].dialog-close').focus();
}
function closeProject(){if(!lightbox.hidden)closeLightbox(); dialog.hidden=true;lockScroll();lastOpener?.focus()}
function openLightbox(i){activeImage=i;lightbox.hidden=false;renderLightbox();lockScroll();$('.lightbox-close').focus()}
function renderLightbox(){const [filename,caption]=activeGallery[activeImage];$('#lightbox-image').src=image(filename);$('#lightbox-image').alt=caption;$('#lightbox-caption').textContent=`${activeImage+1} / ${activeGallery.length} — ${caption}`}
function stepLightbox(delta){activeImage=(activeImage+delta+activeGallery.length)%activeGallery.length;renderLightbox()}
function closeLightbox(){lightbox.hidden=true;lockScroll();$$('.gallery-image-button',dialog)[activeImage]?.focus()}
$$('.project-card').forEach(card=>$('.project-open',card).addEventListener('click',e=>displayProject(card.dataset.project,e.currentTarget)));
$$('[data-close]').forEach(x=>x.addEventListener('click',closeProject));
$('#dialog-next').addEventListener('click',()=>displayProject(projects[(activeProject+1)%projects.length].id));
$('.lightbox-close').addEventListener('click',closeLightbox);
$('.lightbox-prev').addEventListener('click',()=>stepLightbox(-1));
$('.lightbox-next').addEventListener('click',()=>stepLightbox(1));
lightbox.addEventListener('click',e=>{if(e.target===lightbox)closeLightbox()});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){if(!lightbox.hidden)closeLightbox();else if(!dialog.hidden)closeProject();else if(!mobileNav.hidden)setMenu(false)}
  if(!lightbox.hidden && e.key==='ArrowLeft')stepLightbox(-1);
  if(!lightbox.hidden && e.key==='ArrowRight')stepLightbox(1);
  if(e.key==='Tab'){
    const box=!lightbox.hidden?lightbox:(!dialog.hidden?dialog:null);if(!box)return;
    const focusable=$$('a[href],button:not([disabled]),[tabindex]:not([tabindex="-1"])',box).filter(el=>el.getClientRects().length);
    if(!focusable.length)return;
    const first=focusable[0],last=focusable.at(-1);
    if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
    else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
  }
});
function setMenu(open){mobileNav.hidden=!open;menuToggle.setAttribute('aria-expanded',String(open));menuToggle.setAttribute('aria-label',open?'Close menu':'Open menu')}
menuToggle.addEventListener('click',()=>setMenu(mobileNav.hidden));
$$('a',mobileNav).forEach(a=>a.addEventListener('click',()=>setMenu(false)));
$$('.filter').forEach(btn=>btn.addEventListener('click',()=>{
  const filter=btn.dataset.filter;
  $$('.filter').forEach(x=>{x.classList.toggle('is-active',x===btn);x.setAttribute('aria-pressed',String(x===btn))});
  $$('.project-card').forEach(card=>card.hidden=filter!=='all'&&!card.dataset.tags.split(' ').includes(filter));
}));
let touchStartX=0;
lightbox.addEventListener('touchstart',e=>{touchStartX=e.touches[0].clientX},{passive:true});
lightbox.addEventListener('touchend',e=>{const diff=e.changedTouches[0].clientX-touchStartX;if(Math.abs(diff)>55)stepLightbox(diff>0?-1:1)},{passive:true});
