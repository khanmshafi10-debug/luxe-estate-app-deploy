'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import SimpleNavbar from '../../components/SimpleNavbar';
import PageScripts from '../../components/PageScripts';

/* ── arc helper ── */
function polar(cx, cy, r, deg) {
  const rad = ((deg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}
function arcPath(cx, cy, r, a1, a2) {
  const s = polar(cx, cy, r, a1);
  const e = polar(cx, cy, r, a2);
  return `M${cx},${cy} L${s.x.toFixed(1)},${s.y.toFixed(1)} A${r},${r} 0 0,1 ${e.x.toFixed(1)},${e.y.toFixed(1)} Z`;
}

/* ══════════════════════════════════════════════════════════════
   ALL FLOOR PLANS — keyed by property id (p1–p12)
══════════════════════════════════════════════════════════════ */
const ALL_PLANS = {

  /* ─── p1: The Glass Edge — Amalfi Coast Villa ─────────────── */
  p1: {
    meta: {
      title: 'The Glass Edge', loc: 'Amalfi Coast, Italy',
      tag: 'Sea View Villa', ref: 'LX/IT/014',
      price: '$4,500', beds: 5, baths: 6, sqft: '6,200',
      desc: 'A Mediterranean masterpiece suspended above the Tyrrhenian Sea, conceived to dissolve the boundary between living space and ocean horizon.',
      chips: ['Private Beach', 'Infinity Pool', 'Helipad', 'Wine Cellar', 'Chef Service', 'Sea Views'],
    },
    floors: [
      {
        name: 'Main Level', totalSqFt: 4200,
        rooms: [
          { id:'foyer',    label:'ENTRANCE HALL',    dim:'18×18 ft', sqft:324,  x:60, y:60, w:140,h:140, icon:'🚪', features:['Hand-laid Carrara marble','Private lift access','Bespoke iron gates'] },
          { id:'living',   label:'LIVING TERRACE',   dim:'40×22 ft', sqft:880,  x:200,y:60, w:340,h:200, icon:'🛋', features:['Sea-facing floor-to-ceiling glass','Antique limestone fireplace','Curated art collection'] },
          { id:'kitchen',  label:"CHEF'S KITCHEN",   dim:'22×18 ft', sqft:396,  x:540,y:60, w:170,h:100, icon:'👨‍🍳', features:['La Cornue range','Marble island 12 ft','Catering prep station'] },
          { id:'dining',   label:'DINING LOGGIA',    dim:'22×16 ft', sqft:352,  x:540,y:160,w:170,h:100, icon:'🍽', features:['Retractable glazed walls','Direct sea views','12-seat formal dining'] },
          { id:'suite',    label:'MASTER SUITE',     dim:'28×22 ft', sqft:616,  x:60, y:200,w:260,h:180, icon:'🛏', features:['Private terrace access','Panoramic sea view','Dusk lounging chairs'] },
          { id:'bath',     label:'SPA BATHROOM',     dim:'18×14 ft', sqft:252,  x:320,y:280,w:150,h:100, icon:'🚿', features:['Onyx soaking tub','Chromotherapy shower','Heated floors'] },
          { id:'dressing', label:'DRESSING SALON',   dim:'14×10 ft', sqft:140,  x:320,y:200,w:150,h:80,  icon:'👔', features:['Bespoke fitted wardrobes','Jewellery display cabinet','Island dresser'] },
          { id:'wine',     label:'WINE CELLAR',      dim:'12×10 ft', sqft:120,  x:470,y:200,w:100,h:80,  icon:'🍷', features:['Climate-controlled 500 bottles','Tasting nook','Rare vintage archive'] },
          { id:'pool',     label:'POOL TERRACE',     dim:'65×18 ft', sqft:1170, x:60, y:380,w:650,h:60,  icon:'🏊', features:['Infinity edge 20 m pool','Sea horizon merge','Mosaic tile floor'] },
        ],
        walls: [
          'M60,60 H710 V440 H60 Z',
          'M200,60 V200','M540,60 V280','M540,160 H710',
          'M60,200 H320','M320,200 V380','M320,280 H540',
          'M470,200 V280','M60,380 H710',
        ],
        doors: [{ x:200,y:200,r:28,a1:-90,a2:0 },{ x:320,y:380,r:25,a1:90,a2:180 }],
        windows: [{ x:200,y:60,w:340,h:4 },{ x:60,y:60,w:4,h:200 },{ x:706,y:60,w:4,h:320 }],
      },
      {
        name: 'Upper Terrace', totalSqFt: 2000,
        rooms: [
          { id:'sky',    label:'SKY LOUNGE',     dim:'34×22 ft', sqft:748,  x:60, y:60, w:300,h:200, icon:'🌅', features:['360° sea panorama','Retractable skylight','Premium Bose AV'] },
          { id:'bed2',   label:'GUEST SUITE II', dim:'20×18 ft', sqft:360,  x:360,y:60, w:180,h:200, icon:'🛏', features:['Private sea balcony','King bed','En-suite shower'] },
          { id:'bed3',   label:'GUEST SUITE III',dim:'18×18 ft', sqft:324,  x:540,y:60, w:170,h:200, icon:'🛏', features:['Sea view windows','Twin configuration','Private bath'] },
          { id:'garden', label:'HANGING GARDEN', dim:'65×22 ft', sqft:1430, x:60, y:260,w:650,h:180, icon:'🌸', features:['Bougainvillea pergola','Meditation alcove','Outdoor shower'] },
        ],
        walls: ['M60,60 H710 V440 H60 Z','M360,60 V260','M540,60 V260','M60,260 H710'],
        doors: [{ x:360,y:260,r:25,a1:90,a2:0 }],
        windows: [{ x:60,y:60,w:300,h:4 },{ x:360,y:60,w:350,h:4 },{ x:706,y:60,w:4,h:200 }],
      },
    ],
  },

  /* ─── p2: Nocturne Estate — Joshua Tree, California ──────── */
  p2: {
    meta: {
      title: 'Nocturne Estate', loc: 'Joshua Tree, California',
      tag: 'Desert Modernist Estate', ref: 'LX/CA/027',
      price: '$3,200', beds: 4, baths: 4, sqft: '4,800',
      desc: 'Minimalist concrete forms floating in the vast Mojave sky. The interior dissolves time — brutalist materiality meeting serene emptiness.',
      chips: ['Desert Views', 'Observatory', 'Plunge Pool', 'Fire Pit', 'Star Gazing', 'Art Bunker'],
    },
    floors: [
      {
        name: 'Ground Level', totalSqFt: 3400,
        rooms: [
          { id:'vestibule', label:'DESERT FOYER',    dim:'16×12 ft', sqft:192, x:60, y:60, w:130,h:120, icon:'🚪', features:['Raw concrete + sand stone','Custom Joshua Tree artwork','Hidden storage walls'] },
          { id:'salon',     label:'GRAND HALL',      dim:'38×22 ft', sqft:836, x:190,y:60, w:280,h:200, icon:'🛋', features:['Double-height void','Desert panorama glass','Sunken conversation pit'] },
          { id:'ballroom',  label:'GALLERY WING',    dim:'28×22 ft', sqft:616, x:470,y:60, w:240,h:200, icon:'🖼', features:['Climate-controlled','12 museum-lit niches','Private collection display'] },
          { id:'library',   label:'BUNKER LIBRARY',  dim:'16×12 ft', sqft:192, x:60, y:180,w:130,h:120, icon:'📚', features:['Subterranean feel','Original Eames chairs','3,000-book collection'] },
          { id:'kitchen',   label:'DESERT KITCHEN',  dim:'24×14 ft', sqft:336, x:60, y:300,w:190,h:140, icon:'👨‍🍳', features:['Polished concrete counters','Integrated refrigeration','Outdoor pass-through'] },
          { id:'corridor',  label:'SERVICE HALL',    dim:'28×6 ft',  sqft:168, x:190,y:260,w:280,h:50,  icon:'🔑', features:['Utilities access','Hidden service entrance','Climate zone controls'] },
          { id:'east',      label:'SCREENING ROOM',  dim:'28×18 ft', sqft:504, x:470,y:260,w:240,h:180, icon:'🎬', features:['4K laser projector','Dolby Atmos 9.1','12 bespoke recliner seats'] },
        ],
        walls: [
          'M60,60 H710 V440 H60 Z',
          'M190,60 V310','M470,60 V440',
          'M60,180 H190','M60,300 H190',
          'M190,260 H470','M190,310 H470',
        ],
        doors: [{ x:190,y:180,r:25,a1:-90,a2:0 },{ x:470,y:260,r:25,a1:-90,a2:0 }],
        windows: [{ x:190,y:60,w:520,h:4 },{ x:706,y:60,w:4,h:200 },{ x:60,y:60,w:4,h:120 }],
      },
      {
        name: 'Roof Platform', totalSqFt: 1400,
        rooms: [
          { id:'master',   label:'MASTER SUITE',     dim:'26×20 ft', sqft:520, x:60, y:60, w:200,h:200, icon:'🛏', features:['Desert panorama','Private roof garden','Sunrise alignment'] },
          { id:'bath',     label:'MONOLITH BATH',    dim:'18×20 ft', sqft:360, x:260,y:60, w:200,h:200, icon:'🚿', features:['Cast stone soaking tub','Desert rock shower','Dual vanity'] },
          { id:'observe',  label:'OBSERVATORY DECK', dim:'28×20 ft', sqft:560, x:460,y:60, w:250,h:200, icon:'🔭', features:['10" refractor telescope','Night-sky programme','Zero light pollution'] },
          { id:'platform', label:'MEDITATION VOID',  dim:'65×18 ft', sqft:1170,x:60, y:260,w:650,h:180, icon:'🧘', features:['Floating concrete slab','Morning yoga','Fire basin at dusk'] },
        ],
        walls: ['M60,60 H710 V440 H60 Z','M260,60 V260','M460,60 V260','M60,260 H710'],
        doors: [{ x:260,y:260,r:25,a1:90,a2:0 }],
        windows: [{ x:60,y:60,w:650,h:4 },{ x:706,y:60,w:4,h:200 }],
      },
    ],
  },

  /* ─── p3: Shadow Palm Mansion — Bali, Indonesia ──────────── */
  p3: {
    meta: {
      title: 'Shadow Palm Mansion', loc: 'Bali, Indonesia',
      tag: 'Jungle Compound', ref: 'LX/ID/009',
      price: '$2,800', beds: 6, baths: 7, sqft: '8,400',
      desc: 'An ancient jungle compound above a private black-sand beach. Six open-air pavilions breathe with the island — teak, volcanic stone and nothing between you and paradise.',
      chips: ['Private Beach', 'Jungle Setting', 'Infinity Pool', 'Bali Chef', 'Spa Pavilion', 'Yoga Deck'],
    },
    floors: [
      {
        name: 'Ground Compound', totalSqFt: 5600,
        rooms: [
          { id:'living',   label:'MAIN PAVILION',   dim:'32×20 ft', sqft:640, x:70, y:70, w:230,h:80,  icon:'🛋', features:['Open-air teak structure','Alang-alang thatch roof','Temple-carved day beds'] },
          { id:'lounge',   label:'LIVING LOUNGE',   dim:'32×18 ft', sqft:576, x:70, y:160,w:230,h:70,  icon:'🌴', features:['Floor cushions on volcanic stone','Jungle canopy view','Integrated koi pond'] },
          { id:'dining',   label:'DINING PAVILION', dim:'30×20 ft', sqft:600, x:360,y:70, w:240,h:80,  icon:'🍽', features:['Ceremonial dining table for 16','Open sides to garden','Traditional balé styling'] },
          { id:'kitchen',  label:'BALINESE KITCHEN',dim:'30×18 ft', sqft:540, x:360,y:160,w:240,h:70,  icon:'👨‍🍳', features:['Private chef + commis','Wood fire grill','Spice garden adjacent'] },
          { id:'pool',     label:'OVERFLOW POOL',   dim:'14×20 ft', sqft:280, x:70, y:305,h:4, w:100,  icon:'🏊', features:['Infinity into jungle','Volcanic stone edge','Night lighting mosaic'] },
          { id:'spa',      label:'SPA PAVILION',    dim:'14×20 ft', sqft:280, x:185,y:300,w:110,h:130, icon:'🧖', features:['Traditional Balinese massage','Flower bath','Aroma steam room'] },
          { id:'guest1',   label:'GUEST SUITE 1',   dim:'16×20 ft', sqft:320, x:360,y:300,w:110,h:130, icon:'🛏', features:['Four-poster Javanese bed','Private plunge pool','Garden shower'] },
          { id:'guest2',   label:'GUEST SUITE 2',   dim:'16×20 ft', sqft:320, x:480,y:300,w:130,h:130, icon:'🛏', features:['Jungle panorama','En-suite bath','Private garden terrace'] },
          { id:'deck',     label:'EAST DECK',       dim:'10×60 ft', sqft:600, x:650,y:70, w:50, h:360, icon:'☀️', features:['Sunrise terrace','Hammock lounge','Direct pool access'] },
        ],
        walls: [
          'M60,60 H310 V240 H60 Z',
          'M355,60 H625 V240 H355 Z',
          'M310,130 H355 V170 H310 Z',
          'M60,290 H310 V440 H60 Z',
          'M355,290 H625 V440 H355 Z',
          'M640,60 H710 V440 H640 Z',
          'M60,160 H310','M355,160 H625',
          'M185,290 V440','M470,290 V440',
        ],
        doors: [],
        windows: [{ x:60,y:60,w:250,h:4 },{ x:355,y:60,w:270,h:4 }],
      },
      {
        name: 'Master Pavilion', totalSqFt: 2800,
        rooms: [
          { id:'master',  label:'MASTER BALE',     dim:'36×24 ft', sqft:864, x:60, y:60, w:310,h:200, icon:'🛏', features:['Open-air sleeping platform','Teak four-poster with mosquito drape','Dawn jungle chorus'] },
          { id:'mbath',   label:'MASTER BATH',     dim:'18×16 ft', sqft:288, x:370,y:60, w:160,h:200, icon:'🚿', features:['Stone soaking tub in garden','Rain shower under sky','Dual teak vanity'] },
          { id:'yoga',    label:'YOGA DECK',       dim:'30×16 ft', sqft:480, x:530,y:60, w:180,h:200, icon:'🧘', features:['Bamboo floating deck','Morning class included','Temple views'] },
          { id:'riceview',label:'RICE TERRACE',    dim:'65×18 ft', sqft:1170,x:60, y:260,w:650,h:180, icon:'🌾', features:['Panoramic terrace','Traditional rice paddy view','Sunset pavilion'] },
        ],
        walls: ['M60,60 H710 V440 H60 Z','M370,60 V260','M530,60 V260','M60,260 H710'],
        doors: [{ x:370,y:260,r:25,a1:90,a2:0 }],
        windows: [{ x:60,y:60,w:650,h:4 },{ x:706,y:60,w:4,h:200 }],
      },
    ],
  },

  /* ─── p4: The Obsidian Penthouse — Manhattan, New York ────── */
  p4: {
    meta: {
      title: 'The Obsidian Penthouse', loc: 'Manhattan, New York',
      tag: 'Full-Floor Penthouse', ref: 'LX/NYC/036',
      price: '$5,500', beds: 3, baths: 4, sqft: '4,900',
      desc: 'Occupying the entire 80th floor, this singular residence redefines the summit of urban luxury. Each room conceived by a Pritzker laureate over four years of meticulous construction.',
      chips: ['Private Elevator', 'Heated Terrace', 'Concierge 24/7', 'Wine Cellar', 'Home Cinema', 'Panoramic Views'],
    },
    floors: [
      {
        name: 'Main Floor', totalSqFt: 3200,
        rooms: [
          { id:'foyer',   label:'FOYER',           dim:'18×22 ft', sqft:396,  x:60, y:60, w:130,h:160, icon:'🚪', features:['Private elevator access','Marble flooring','Art gallery walls'] },
          { id:'great',   label:'GREAT ROOM',      dim:'42×28 ft', sqft:1176, x:190,y:60, w:340,h:230, icon:'🛋', features:['36 ft double-height ceiling','Floor-to-ceiling glazing','Bespoke fireplace'] },
          { id:'dining',  label:'DINING',          dim:'22×18 ft', sqft:396,  x:530,y:60, w:180,h:110, icon:'🍽', features:['Formal entertaining','Designer pendant lighting','Butler service hatch'] },
          { id:'kitchen', label:"CHEF'S KITCHEN",  dim:'24×20 ft', sqft:480,  x:530,y:170,w:180,h:120, icon:'👨‍🍳', features:['Gaggenau appliances','Marble island 14 ft','Wine cooler 300 bottles'] },
          { id:'suite',   label:'PRIMARY SUITE',   dim:'26×22 ft', sqft:572,  x:60, y:220,w:200,h:170, icon:'🛏', features:['His & hers bathrooms','Private dressing salon','Direct terrace access'] },
          { id:'bath',    label:'PRIMARY BATH',    dim:'16×14 ft', sqft:224,  x:260,y:290,w:130,h:100, icon:'🚿', features:['Heated onyx floors','Soaking tub','Rain shower + steam'] },
          { id:'closet',  label:'DRESSING',        dim:'14×12 ft', sqft:168,  x:260,y:220,w:130,h:70,  icon:'👔', features:['Custom fitted wardrobes','Jewellery display cabinet','Island dresser'] },
          { id:'office',  label:'LIBRARY / STUDY', dim:'18×16 ft', sqft:288,  x:390,y:220,w:150,h:170, icon:'📚', features:['Floor-to-ceiling bookshelves','Private bar','Panoramic city views'] },
          { id:'powder',  label:'POWDER ROOM',     dim:'8×6 ft',   sqft:48,   x:540,y:290,w:80, h:100, icon:'🪞', features:['Gold fixtures','Bespoke vanity','Artwork display'] },
          { id:'staff',   label:'STAFF SUITE',     dim:'10×8 ft',  sqft:80,   x:620,y:290,w:90, h:100, icon:'🔑', features:['En-suite bathroom','Separate entrance','Service kitchen access'] },
          { id:'corr',    label:'GALLERY HALL',    dim:'',         sqft:0,    x:60, y:390,w:650,h:50,  icon:'🖼', features:['Curated artwork corridor','Heated floors','Smart lighting zones'] },
        ],
        walls: [
          'M60,60 H710 V440 H60 Z',
          'M190,60 V220','M530,60 V290','M530,170 H710',
          'M60,220 H260','M260,220 V390','M260,290 H390',
          'M390,220 V390','M540,290 H710','M620,290 V390','M60,390 H710',
        ],
        doors: [{ x:190,y:220,r:30,a1:-90,a2:0 },{ x:260,y:390,r:25,a1:90,a2:180 },{ x:390,y:390,r:25,a1:90,a2:0 },{ x:540,y:390,r:25,a1:90,a2:0 }],
        windows: [{ x:190,y:60,w:200,h:4 },{ x:530,y:60,w:180,h:4 },{ x:706,y:60,w:4,h:230 },{ x:60,y:220,w:4,h:170 }],
      },
      {
        name: 'Upper Floor', totalSqFt: 2100,
        rooms: [
          { id:'library', label:'SKYLINE LOUNGE',  dim:'38×24 ft', sqft:912, x:60, y:60, w:310,h:180, icon:'🌆', features:['Mezzanine overlook','Premium sound system','Retractable skylight'] },
          { id:'bed2',    label:'BEDROOM 2',       dim:'20×18 ft', sqft:360, x:60, y:240,w:170,h:150, icon:'🛏', features:['King size bed','En-suite bathroom','Walk-in wardrobe'] },
          { id:'bed2bath',label:'SUITE BATH',      dim:'12×10 ft', sqft:120, x:230,y:240,w:140,h:150, icon:'🚿', features:['Marble surfaces','Heated floor','Rain shower'] },
          { id:'cinema',  label:'PRIVATE CINEMA',  dim:'28×20 ft', sqft:560, x:370,y:60, w:200,h:180, icon:'🎬', features:['4K laser projection','Dolby Atmos','12-seat recliner seating'] },
          { id:'gym',     label:'FITNESS SUITE',   dim:'24×18 ft', sqft:432, x:370,y:240,w:200,h:150, icon:'💪', features:['Technogym equipment','Mirror wall','Recovery room adjacent'] },
          { id:'bed3',    label:'BEDROOM 3',       dim:'18×16 ft', sqft:288, x:570,y:60, w:140,h:180, icon:'🛏', features:['Twin or double config','En-suite','City panorama'] },
          { id:'spa',     label:'SPA & RECOVERY',  dim:'16×16 ft', sqft:256, x:570,y:240,w:140,h:150, icon:'🧖', features:['Infrared sauna','Cold plunge','Steam room'] },
        ],
        walls: ['M60,60 H710 V390 H60 Z','M370,60 V390','M570,60 V390','M60,240 H370','M230,240 V390','M370,240 H570'],
        doors: [{ x:60,y:240,r:25,a1:-90,a2:0 },{ x:370,y:240,r:25,a1:-90,a2:0 }],
        windows: [{ x:60,y:60,w:310,h:4 },{ x:370,y:60,w:340,h:4 },{ x:706,y:60,w:4,h:330 },{ x:60,y:60,w:4,h:180 }],
      },
      {
        name: 'Terrace', totalSqFt: 1800,
        rooms: [
          { id:'infpool',  label:'INFINITY POOL',     dim:'40×12 ft', sqft:480, x:60, y:80, w:360,h:90,  icon:'🏊', features:['Heated year-round','Overflow edge','Underwater lighting'] },
          { id:'terrace',  label:'MAIN TERRACE',      dim:'50×30 ft', sqft:1500,x:60, y:170,w:360,h:220, icon:'☀️', features:['Teak decking','Retractable pergola','Outdoor AV system'] },
          { id:'okitchen', label:'OUTDOOR KITCHEN',   dim:'20×12 ft', sqft:240, x:420,y:80, w:170,h:90,  icon:'🔥', features:['Wolf grill','Marble counter','Wine refrigerator'] },
          { id:'lounge',   label:'LOUNGE CABANA',     dim:'22×18 ft', sqft:396, x:420,y:170,w:170,h:130, icon:'🛖', features:['All-weather sofas','Firepit table','Bioclimatic pergola'] },
          { id:'hottub',   label:'HOT TUB',           dim:'10×10 ft', sqft:100, x:590,y:80, w:120,h:90,  icon:'♨️', features:['8-person hydrotherapy','Chromotherapy lights','City view'] },
          { id:'garden',   label:'GARDEN TERRACE',    dim:'18×18 ft', sqft:324, x:590,y:170,w:120,h:220, icon:'🌿', features:['Landscape architect design','Automated irrigation','Vertical planting wall'] },
        ],
        walls: ['M60,60 H710 V390 H60 Z','M420,60 V390','M590,60 V390','M60,170 H420','M420,170 H590','M60,80 H420'],
        doors: [],
        windows: [],
      },
    ],
  },

  /* ─── p5: Ironwood Chalet — Zermatt, Switzerland ─────────── */
  p5: {
    meta: {
      title: 'Ironwood Chalet', loc: 'Zermatt, Switzerland',
      tag: 'Ski-in/out Alpine Retreat', ref: 'LX/CH/003',
      price: '$6,000', beds: 7, baths: 8, sqft: '9,100',
      desc: 'A commanding presence above Zermatt with direct Matterhorn sightlines. Ancient larch wood meets contemporary alpine luxury in seven private suites.',
      chips: ['Ski-in/out', 'Matterhorn View', 'Indoor Pool', 'Wine Cave', 'Wellness Suite', 'Helipad'],
    },
    floors: [
      {
        name: 'Ground Floor', totalSqFt: 5200,
        rooms: [
          { id:'ski',   label:'SKI BOOT ROOM',     dim:'16×16 ft', sqft:256, x:60, y:60, w:140,h:140, icon:'⛷', features:['Individual heated boot racks','Equipment storage for 14','Drying room'] },
          { id:'hall',  label:'GREAT ALPINE HALL', dim:'32×26 ft', sqft:832, x:200,y:60, w:280,h:220, icon:'🏔', features:['Double-height larch ceiling','Matterhorn views north','Hand-forged chandelier'] },
          { id:'ktch',  label:'CHEF KITCHEN',      dim:'26×16 ft', sqft:416, x:480,y:60, w:230,h:100, icon:'👨‍🍳', features:['Gaggenau suite appliances','Granite island','Fondue + raclette station'] },
          { id:'din',   label:'DINING HALL',       dim:'26×16 ft', sqft:416, x:480,y:160,w:230,h:120, icon:'🍽', features:['14-seat antler dining table','Panoramic Matterhorn wall','Wine cave hatch'] },
          { id:'fire',  label:'FIRESIDE LOUNGE',   dim:'16×14 ft', sqft:224, x:60, y:200,w:140,h:80,  icon:'🔥', features:['Original stone fireplace','Sheepskin seating','Aperitif service'] },
          { id:'mud',   label:'MUDROOM',           dim:'32×18 ft', sqft:576, x:200,y:280,w:280,h:160, icon:'🎿', features:['Boot washing station','Map reading table','Avalanche kit storage'] },
          { id:'games', label:'GAMES ROOM',        dim:'26×18 ft', sqft:468, x:480,y:280,w:230,h:160, icon:'🎱', features:['Billiards + table tennis','Wine cave (350 bottles)','Cinema projection'] },
        ],
        walls: [
          'M60,60 H710 V280 H480 V440 H60 Z',
          'M200,60 V440','M480,60 V440',
          'M60,200 H200','M480,160 H710',
          'M200,280 H480',
        ],
        doors: [{ x:200,y:200,r:28,a1:-90,a2:0 },{ x:480,y:280,r:25,a1:0,a2:90 }],
        windows: [{ x:200,y:60,w:280,h:4 },{ x:480,y:60,w:230,h:4 },{ x:706,y:60,w:4,h:220 },{ x:60,y:60,w:4,h:140 }],
      },
      {
        name: 'Upper Suites', totalSqFt: 3900,
        rooms: [
          { id:'master',  label:'MASTER SUITE',    dim:'24×22 ft', sqft:528, x:60, y:60, w:220,h:200, icon:'🛏', features:['Direct Matterhorn view','Balcony with hot tub','Dressing salon adjacent'] },
          { id:'mbath',   label:'MASTER BATH',     dim:'18×20 ft', sqft:360, x:280,y:60, w:150,h:200, icon:'🚿', features:['Freestanding copper tub','Sauna alcove','Heated stone floors'] },
          { id:'bed2',    label:'GUEST SUITE 2',   dim:'16×20 ft', sqft:320, x:430,y:60, w:140,h:200, icon:'🛏', features:['Bunk + king configuration','En-suite shower','Mountain view'] },
          { id:'bed3',    label:'GUEST SUITE 3',   dim:'16×20 ft', sqft:320, x:570,y:60, w:140,h:200, icon:'🛏', features:['Family suite layout','Separate children\'s room','Valley view'] },
          { id:'sauna',   label:'SAUNA & PLUNGE',  dim:'22×18 ft', sqft:396, x:60, y:260,w:200,h:180, icon:'🧖', features:['Finnish sauna 8-person','Ice plunge pool','Steam room'] },
          { id:'hottub',  label:'INDOOR HOT TUB',  dim:'22×18 ft', sqft:396, x:260,y:260,w:200,h:180, icon:'♨️', features:['Heated pool 4×8 m','Chromotherapy jets','Matterhorn vista'] },
          { id:'landing', label:'UPPER LANDING',   dim:'26×18 ft', sqft:468, x:460,y:260,w:250,h:180, icon:'🔑', features:['Access to all suites','Powder room','Lift access'] },
        ],
        walls: ['M60,60 H710 V440 H60 Z','M280,60 V260','M430,60 V260','M570,60 V260','M60,260 H710','M260,260 V440','M460,260 V440'],
        doors: [{ x:280,y:260,r:25,a1:90,a2:0 },{ x:60,y:260,r:25,a1:-90,a2:0 }],
        windows: [{ x:60,y:60,w:650,h:4 },{ x:706,y:60,w:4,h:200 },{ x:60,y:260,w:4,h:180 }],
      },
    ],
  },

  /* ─── p6: Isla Umbra — Exuma, Bahamas ────────────────────── */
  p6: {
    meta: {
      title: 'Isla Umbra', loc: 'Exuma, Bahamas',
      tag: 'Private Island', ref: 'LX/BS/001',
      price: '$15,000', beds: 10, baths: 12, sqft: '14,000',
      desc: 'Your own island in the Exumas. Crystal lagoon, 14 structures, private airstrip, dive centre and a team of 22 dedicated to a single family\'s pleasure.',
      chips: ['Private Island', 'Airstrip', 'Dive Centre', 'Fleet of Vessels', 'Beach Club', 'Helicopter Pad'],
    },
    floors: [
      {
        name: 'Main Compound', totalSqFt: 9800,
        rooms: [
          { id:'atrium',   label:'GRAND ATRIUM',    dim:'34×20 ft', sqft:680, x:70, y:70, w:230,h:80,  icon:'🏛', features:['Open pavilion on stilts','Ocean breeze by design','Local coral stone floors'] },
          { id:'ocean',    label:'OCEAN LOUNGE',    dim:'34×18 ft', sqft:612, x:70, y:160,w:230,h:70,  icon:'🌊', features:['360° ocean views','Sun-through wicker ceiling','Direct beach steps'] },
          { id:'dining',   label:'GREAT DINING',    dim:'32×20 ft', sqft:640, x:360,y:70, w:240,h:80,  icon:'🍽', features:['Table for 20','Private chef station','Conch shell chandelier'] },
          { id:'kitchen',  label:'ISLAND KITCHEN',  dim:'32×18 ft', sqft:576, x:360,y:160,w:240,h:70,  icon:'👨‍🍳', features:['Freshly-caught seafood daily','Outdoor wood-fired grill','Spice & herb garden'] },
          { id:'lagoon',   label:'LAGOON POOL',     dim:'14×20 ft', sqft:280, x:70, y:300,w:100,h:130, icon:'🏊', features:['Infinity into turquoise lagoon','Night-lit mosaic','Freshwater'] },
          { id:'dive',     label:'DIVE CENTRE',     dim:'14×20 ft', sqft:280, x:185,y:300,w:110,h:130, icon:'🤿', features:['Full PADI equipment','Compressor + tanks','Direct reef access'] },
          { id:'villa1',   label:'OCEAN VILLA 1',   dim:'16×20 ft', sqft:320, x:360,y:300,w:110,h:130, icon:'🛏', features:['Overwater stilts','Glass floor panel','Plunge pool on deck'] },
          { id:'villa2',   label:'OCEAN VILLA 2',   dim:'16×20 ft', sqft:320, x:480,y:300,w:130,h:130, icon:'🛏', features:['Sunset orientation','Private beach path','Outdoor rain shower'] },
          { id:'helipad',  label:'HELI PAD + DOCK', dim:'10×60 ft', sqft:600, x:650,y:70, w:50, h:360, icon:'🚁', features:['FAA-certified pad','Deep-water dock for 80 ft yacht','Fuel station'] },
        ],
        walls: [
          'M60,60 H310 V240 H60 Z',
          'M355,60 H625 V240 H355 Z',
          'M310,130 H355 V170 H310 Z',
          'M60,290 H310 V440 H60 Z',
          'M355,290 H625 V440 H355 Z',
          'M640,60 H710 V440 H640 Z',
          'M60,160 H310','M355,160 H625',
          'M185,290 V440','M470,290 V440',
        ],
        doors: [],
        windows: [{ x:60,y:60,w:250,h:4 },{ x:355,y:60,w:270,h:4 }],
      },
      {
        name: 'Sky & Event Level', totalSqFt: 4200,
        rooms: [
          { id:'sky',    label:'SKY TERRACE',     dim:'34×22 ft', sqft:748, x:60, y:60, w:310,h:200, icon:'🌅', features:['Island panorama 360°','Outdoor cinema','Private bar + butler'] },
          { id:'event',  label:'EVENT PAVILION',  dim:'30×22 ft', sqft:660, x:370,y:60, w:170,h:200, icon:'🎉', features:['Weddings & celebrations','AV + lighting rig','In-water stage'] },
          { id:'obs',    label:'OBSERVATION DECK',dim:'18×22 ft', sqft:396, x:540,y:60, w:170,h:200, icon:'🔭', features:['Stargazing telescope','Zero light pollution','Cocktail lounge'] },
          { id:'garden', label:'SKY GARDEN',      dim:'65×22 ft', sqft:1430,x:60, y:260,w:650,h:180, icon:'🌺', features:['Tropical planted terrace','Hammock grove','Sunset yoga platform'] },
        ],
        walls: ['M60,60 H710 V440 H60 Z','M370,60 V260','M540,60 V260','M60,260 H710'],
        doors: [],
        windows: [{ x:60,y:60,w:650,h:4 },{ x:706,y:60,w:4,h:200 }],
      },
    ],
  },

  /* ─── p7: Versailles Sur Mer — Côte d'Azur, France ──────── */
  p7: {
    meta: {
      title: 'Versailles Sur Mer', loc: "Côte d'Azur, France",
      tag: 'French Riviera Villa', ref: 'LX/FR/022',
      price: '$9,800', beds: 8, baths: 9, sqft: '11,200',
      desc: 'Baroque grandeur elevated to the contemporary. Eight suites of incomparable proportion overlook a turquoise bay — a private Riviera stage.',
      chips: ['Sea Terrace', 'Ballroom', 'Wine Cave', 'Mooring Dock', 'Helipad', 'Chef + Butler'],
    },
    floors: [
      {
        name: 'Piano Nobile', totalSqFt: 6800,
        rooms: [
          { id:'foyer',   label:'GRAND FOYER',        dim:'20×18 ft', sqft:360, x:60, y:60, w:140,h:140, icon:'🚪', features:['Versailles-pattern marble','Bronze chandelier 4 m','Art Deco staircase'] },
          { id:'salon',   label:'SALON DE RÉCEPTION', dim:'40×22 ft', sqft:880, x:200,y:60, w:340,h:200, icon:'🛋', features:['Louis XVI boiserie panelling','Sea-facing terrasse doors','Original Aubusson tapestry'] },
          { id:'kitchen', label:'CUISINE GASTRONOMIQUE', dim:'22×18 ft', sqft:396, x:540,y:60, w:170,h:100, icon:'👨‍🍳', features:['Michelin-pedigree kitchen','Miele + Wolf suite','Private dining prep'] },
          { id:'dining',  label:'SALLE À MANGER',     dim:'22×16 ft', sqft:352, x:540,y:160,w:170,h:100, icon:'🍽', features:['14-seat Baccarat table','Sea panorama','Sommelier service'] },
          { id:'suite',   label:'SUITE MAÎTRESSE',    dim:'28×22 ft', sqft:616, x:60, y:200,w:260,h:180, icon:'🛏', features:['Private sea terrace','Canopied king bed','His & hers dressing'] },
          { id:'bath',    label:'BAIN PRIVÉ',         dim:'18×14 ft', sqft:252, x:320,y:280,w:150,h:100, icon:'🚿', features:['Onyx bath surround','Gold Dornbracht fittings','Perfumery cabinet'] },
          { id:'dress',   label:'DRESSING BOUDOIR',   dim:'14×10 ft', sqft:140, x:320,y:200,w:150,h:80,  icon:'👗', features:['Chanel-designed wardrobes','Vanity lighting stage','Jewellery safe'] },
          { id:'cave',    label:'CAVE À VIN',         dim:'12×10 ft', sqft:120, x:470,y:200,w:100,h:80,  icon:'🍷', features:['600 bottles curated','Tasting room','Expert sommelier'] },
          { id:'terr',    label:'GRANDE TERRASSE',    dim:'65×18 ft', sqft:1170,x:60, y:380,w:650,h:60,  icon:'☀️', features:['Panoramic Riviera terrace','Heated infinity pool 25 m','Mooring dock below'] },
        ],
        walls: [
          'M60,60 H710 V440 H60 Z',
          'M200,60 V200','M540,60 V280','M540,160 H710',
          'M60,200 H320','M320,200 V380','M320,280 H540',
          'M470,200 V280','M60,380 H710',
        ],
        doors: [{ x:200,y:200,r:28,a1:-90,a2:0 },{ x:320,y:380,r:25,a1:90,a2:180 }],
        windows: [{ x:200,y:60,w:340,h:4 },{ x:60,y:60,w:4,h:200 },{ x:706,y:60,w:4,h:320 }],
      },
      {
        name: 'Étage des Suites', totalSqFt: 4400,
        rooms: [
          { id:'belvede', label:'BELVÉDÈRE LOUNGE', dim:'34×22 ft', sqft:748, x:60, y:60, w:300,h:200, icon:'🌊', features:['180° Riviera panorama','Champagne terrace','Private telescope'] },
          { id:'suite2',  label:'SUITE PRESTIGE',   dim:'20×18 ft', sqft:360, x:360,y:60, w:180,h:200, icon:'🛏', features:['Sea view balcony','King canopied bed','Marble en-suite'] },
          { id:'suite3',  label:'SUITE CLASSIQUE',  dim:'18×18 ft', sqft:324, x:540,y:60, w:170,h:200, icon:'🛏', features:['Period styling','Balcony with sun loungers','Separate bath/shower'] },
          { id:'jardin',  label:'JARDIN SUSPENDU',  dim:'65×22 ft', sqft:1430,x:60, y:260,w:650,h:180, icon:'🌹', features:['Rose and lavender garden','Pergola dining for 8','Evening torchlight'] },
        ],
        walls: ['M60,60 H710 V440 H60 Z','M360,60 V260','M540,60 V260','M60,260 H710'],
        doors: [{ x:360,y:260,r:25,a1:90,a2:0 }],
        windows: [{ x:60,y:60,w:300,h:4 },{ x:360,y:60,w:350,h:4 },{ x:706,y:60,w:4,h:200 }],
      },
    ],
  },

  /* ─── p8: The Arctic Lodge — Tromsø, Norway ─────────────── */
  p8: {
    meta: {
      title: 'The Arctic Lodge', loc: 'Tromsø, Norway',
      tag: 'Nordic Aurora Retreat', ref: 'LX/NO/011',
      price: '$4,200', beds: 5, baths: 5, sqft: '5,800',
      desc: 'Watch the Northern Lights from your heated glass dome suite. A Nordic sanctuary where midnight-sun summers and aurora winters are each a spectacle.',
      chips: ['Aurora Views', 'Glass Domes', 'Arctic Spa', 'Dog Sledding', 'Snowmobile', 'Private Chef'],
    },
    floors: [
      {
        name: 'Ground Level', totalSqFt: 3600,
        rooms: [
          { id:'entry',  label:'ARCTIC ENTRANCE',   dim:'16×16 ft', sqft:256, x:60, y:60, w:140,h:140, icon:'❄️', features:['Thermal airlock entry','Snowsuit + boot storage','Welcome firepit'] },
          { id:'glass',  label:'GLASS GREAT ROOM',  dim:'32×26 ft', sqft:832, x:200,y:60, w:280,h:220, icon:'🔭', features:['3-sided panoramic glass walls','Northern Lights lounge','Aurora alert system'] },
          { id:'ktch',   label:'NORDIC KITCHEN',    dim:'26×16 ft', sqft:416, x:480,y:60, w:230,h:100, icon:'👨‍🍳', features:['Arctic foraging menu','Wood-fired Viking oven','Reindeer + seafood focus'] },
          { id:'din',    label:'AURORA DINING',     dim:'26×16 ft', sqft:416, x:480,y:160,w:230,h:120, icon:'🍽', features:['Glass ceiling aurora dining','8-seat birch table','Candlelight reflections'] },
          { id:'lounge', label:'FIRESIDE LOUNGE',   dim:'16×12 ft', sqft:192, x:60, y:200,w:140,h:80,  icon:'🔥', features:['Original soapstone hearth','Reindeer hides','Board games + library'] },
          { id:'mud',    label:'EXPEDITION ROOM',   dim:'32×18 ft', sqft:576, x:200,y:280,w:280,h:160, icon:'🎿', features:['Snowmobile + gear storage','Dog sled briefing room','Equipment rental'] },
          { id:'staff',  label:'STAFF WING',        dim:'26×18 ft', sqft:468, x:480,y:280,w:230,h:160, icon:'🔑', features:['4 staff rooms','Kitchen prep extension','Separate entrance'] },
        ],
        walls: [
          'M60,60 H710 V280 H480 V440 H60 Z',
          'M200,60 V440','M480,60 V440',
          'M60,200 H200','M480,160 H710',
          'M200,280 H480',
        ],
        doors: [{ x:200,y:200,r:28,a1:-90,a2:0 }],
        windows: [{ x:200,y:60,w:280,h:4 },{ x:480,y:60,w:230,h:4 },{ x:706,y:60,w:4,h:220 }],
      },
      {
        name: 'Aurora Suites', totalSqFt: 2200,
        rooms: [
          { id:'aurora',  label:'AURORA GLASS DOME',  dim:'26×22 ft', sqft:572, x:60, y:60, w:220,h:200, icon:'🌌', features:['360° glass sleeping dome','Aurora borealis direct view','Heated glass floor'] },
          { id:'mbath',   label:'ICE BATH SUITE',     dim:'18×20 ft', sqft:360, x:280,y:60, w:150,h:200, icon:'🧊', features:['Cold plunge pool','Chromotherapy sauna','Arctic mineral steam'] },
          { id:'bed2',    label:'FJORD BEDROOM',      dim:'16×20 ft', sqft:320, x:430,y:60, w:140,h:200, icon:'🛏', features:['Fjord panorama','Sheepskin layered king','En-suite nordic bath'] },
          { id:'bed3',    label:'FOREST BEDROOM',     dim:'16×20 ft', sqft:320, x:570,y:60, w:140,h:200, icon:'🌲', features:['Birch forest view','Sleeping loft option','Log fire stove'] },
          { id:'spa',     label:'ARCTIC SPA',         dim:'22×18 ft', sqft:396, x:60, y:260,w:200,h:180, icon:'🧖', features:['Heated outdoor pool','Seaweed wrap treatment','Aurora night therapy'] },
          { id:'hot',     label:'HOT TUB TERRACE',    dim:'22×18 ft', sqft:396, x:260,y:260,w:200,h:180, icon:'♨️', features:['Outdoor heated tub –20°C','Starfield mirror pool','Northern Lights primary view'] },
          { id:'loft',    label:'READING LOFT',       dim:'26×18 ft', sqft:468, x:460,y:260,w:250,h:180, icon:'📚', features:['Norwegian literature collection','Heated skylight','Binocular station'] },
        ],
        walls: ['M60,60 H710 V440 H60 Z','M280,60 V260','M430,60 V260','M570,60 V260','M60,260 H710','M260,260 V440','M460,260 V440'],
        doors: [{ x:280,y:260,r:25,a1:90,a2:0 }],
        windows: [{ x:60,y:60,w:220,h:4 },{ x:280,y:60,w:430,h:4 },{ x:706,y:60,w:4,h:200 }],
      },
    ],
  },

  /* ─── p9: Miramare Palace — Positano, Italy ──────────────── */
  p9: {
    meta: {
      title: 'Miramare Palace', loc: 'Positano, Italy',
      tag: 'Clifftop Palazzo', ref: 'LX/IT/031',
      price: '$7,500', beds: 9, baths: 10, sqft: '12,000',
      desc: 'A Renaissance palazzo perched above the most photographed coastline in the world. Nine centuries of history held in hand-painted majolica, frescoed ceilings and carved travertine.',
      chips: ['Amalfi Coast', 'Private Boat Mooring', 'Fresco Ceilings', 'Wine Archive', 'Private Chef', 'Helicopter Landing'],
    },
    floors: [
      {
        name: 'Piano Nobile', totalSqFt: 7200,
        rooms: [
          { id:'vest',   label:'GRAND VESTIBULE',  dim:'16×16 ft', sqft:256, x:60, y:60, w:130,h:120, icon:'🚪', features:['18th-century mosaic floor','Arched loggia entrance','Sculptural fountain'] },
          { id:'salon',  label:'PIANO NOBILE',     dim:'38×22 ft', sqft:836, x:190,y:60, w:280,h:200, icon:'🛋', features:['Baroque frescoed vault','Coast panorama','Antique Venetian furnishings'] },
          { id:'ball',   label:'GRAND BALLROOM',   dim:'28×22 ft', sqft:616, x:470,y:60, w:240,h:200, icon:'💃', features:['Original terrazzo floor','Crystal chandelier 3 m','Formal entertainment hall'] },
          { id:'lib',    label:'PRIVATE LIBRARY',  dim:'16×14 ft', sqft:224, x:60, y:180,w:130,h:120, icon:'📚', features:['16th-century collection','Hidden reading alcoves','View of Amalfi coast'] },
          { id:'ktch',   label:'ESTATE CUCINA',    dim:'24×16 ft', sqft:384, x:60, y:300,w:190,h:140, icon:'👨‍🍳', features:['Original wood-fired oven','Michelin-trained staff','Terracotta floor'] },
          { id:'serv',   label:'SERVICE HALL',     dim:'28×7 ft',  sqft:196, x:190,y:260,w:280,h:50,  icon:'🔑', features:['Butler station','Wine lift from cantina','Discrete service flow'] },
          { id:'east',   label:'EAST LOGGIA',      dim:'28×18 ft', sqft:504, x:470,y:260,w:240,h:180, icon:'🌅', features:['Sea-facing arched loggia','Lemon tree planting','Alfresco breakfasts'] },
        ],
        walls: [
          'M60,60 H710 V440 H60 Z',
          'M190,60 V310','M470,60 V440',
          'M60,180 H190','M60,300 H190',
          'M190,260 H470','M190,310 H470',
        ],
        doors: [{ x:190,y:180,r:25,a1:-90,a2:0 },{ x:470,y:260,r:25,a1:-90,a2:0 }],
        windows: [{ x:190,y:60,w:520,h:4 },{ x:706,y:60,w:4,h:200 },{ x:60,y:60,w:4,h:120 }],
      },
      {
        name: 'Suite Level', totalSqFt: 4800,
        rooms: [
          { id:'master',  label:'MASTER APPARTAMENTI',dim:'26×20 ft', sqft:520, x:60, y:60, w:200,h:200, icon:'🛏', features:['Fresco bedroom ceiling','Sea + coast panorama','Private belvedere terrace'] },
          { id:'gal',     label:'SALA DEGLI SPECCHI', dim:'18×20 ft', sqft:360, x:260,y:60, w:200,h:200, icon:'🪞', features:['Hall of mirrors replica','Library of rare maps','Sitting room fireplace'] },
          { id:'guests',  label:'GUEST WING',         dim:'28×20 ft', sqft:560, x:460,y:60, w:250,h:200, icon:'🛏', features:['3 private suites','Individual sea terraces','En-suite marble baths'] },
          { id:'bed2',    label:'CAMERA DUE',         dim:'20×18 ft', sqft:360, x:60, y:260,w:200,h:180, icon:'🛏', features:['King + alcove bed','Garden terrace access','Hand-painted tiles'] },
          { id:'bed3',    label:'CAMERA TRE',         dim:'20×18 ft', sqft:360, x:260,y:260,w:200,h:180, icon:'🛏', features:['Twin configuration','Majolica decor','Lemon grove view'] },
          { id:'logg',    label:'LOGGIA BELVEDERE',   dim:'28×18 ft', sqft:504, x:460,y:260,w:250,h:180, icon:'🌊', features:['Open-air sea terrace','Hammock installation','Sunset aperitivo'] },
        ],
        walls: ['M60,60 H710 V440 H60 Z','M260,60 V440','M460,60 V260','M460,260 V440','M60,260 H710'],
        doors: [{ x:260,y:260,r:25,a1:90,a2:0 }],
        windows: [{ x:60,y:60,w:650,h:4 },{ x:706,y:60,w:4,h:200 }],
      },
    ],
  },

  /* ─── p10: The Sakura House — Kyoto, Japan ───────────────── */
  p10: {
    meta: {
      title: 'The Sakura House', loc: 'Kyoto, Japan',
      tag: 'Wabi-Sabi Villa', ref: 'LX/JP/007',
      price: '$3,800', beds: 4, baths: 4, sqft: '4,200',
      desc: 'A masterwork of wabi-sabi philosophy set within a private machiya garden. Ancient cypress, sliding fusuma panels and centuries of refined silence.',
      chips: ['Private Onsen', 'Zen Garden', 'Tea Ceremony', 'Kyoto Views', 'Ikebana Studio', 'Chef Kaiseki'],
    },
    floors: [
      {
        name: 'Garden Level', totalSqFt: 2800,
        rooms: [
          { id:'genkan', label:'GENKAN (ENTRY)',   dim:'16×12 ft', sqft:192, x:60, y:60, w:220,h:160, icon:'🚪', features:['Stone step transition','Bespoke tokonoma niche','Seasonal ikebana display'] },
          { id:'dining', label:'DINING ROOM',      dim:'16×10 ft', sqft:160, x:280,y:60, w:180,h:100, icon:'🍽', features:['Kaiseki service for 8','Paper lantern lighting','Garden view sliding panels'] },
          { id:'kitchen',label:'KITCHEN',          dim:'14×10 ft', sqft:140, x:460,y:60, w:130,h:100, icon:'👨‍🍳', features:['Dashi and grilling station','Open to garden','Seasonal market sourcing'] },
          { id:'master', label:'MASTER ZASHIKI',   dim:'18×12 ft', sqft:216, x:590,y:60, w:120,h:160, icon:'🛏', features:['Futon on tatami','Hand-woven shoji','Pine ceiling beams'] },
          { id:'outdoor',label:'ENGAWA TERRACE',   dim:'16×10 ft', sqft:160, x:280,y:160,w:180,h:60,  icon:'🌸', features:['Wooden veranda walk','Moss garden view','Seasonal sakura canopy'] },
          { id:'wetroom',label:'OFURO BATHROOM',   dim:'14×10 ft', sqft:140, x:460,y:160,w:130,h:60,  icon:'🛁', features:['Hinoki cypress ofuro tub','Cold + hot flow system','Shoji-screen modesty'] },
          { id:'deck',   label:'GLASS-FLOOR DECK', dim:'65×14 ft', sqft:910, x:60, y:220,w:650,h:140, icon:'✨', features:['Carp pond below glass','Night reflections','Nightingale floor edge'] },
        ],
        walls: [
          'M60,60 H710 V300 H60 Z',
          'M280,60 V220','M460,60 V220','M590,60 V220',
          'M280,160 H460','M460,160 H590',
          'M60,300 H710',
        ],
        doors: [{ x:280,y:220,r:25,a1:90,a2:0 },{ x:460,y:220,r:25,a1:90,a2:0 }],
        windows: [{ x:60,y:60,w:220,h:4 },{ x:280,y:60,w:430,h:4 },{ x:706,y:60,w:4,h:240 }],
      },
      {
        name: 'Upper Pavilions', totalSqFt: 1400,
        rooms: [
          { id:'tea',    label:'CHASHITSU (TEA HOUSE)',dim:'18×16 ft', sqft:288, x:60, y:60, w:280,h:200, icon:'🍵', features:['Ura Senke tradition','4.5-mat tearoom','Roji garden entry path'] },
          { id:'medit',  label:'MEDITATION DECK',     dim:'22×16 ft', sqft:352, x:340,y:60, w:200,h:200, icon:'🧘', features:['Rock garden view','Bell and incense','Dawn mindfulness'] },
          { id:'onsen',  label:'PRIVATE ONSEN',       dim:'18×16 ft', sqft:288, x:540,y:60, w:170,h:200, icon:'♨️', features:['Natural mineral spring','Hinoki wood surround','Outdoor rotenburo option'] },
          { id:'garden', label:'KARESANSUI GARDEN',   dim:'65×22 ft', sqft:1430,x:60, y:260,w:650,h:180, icon:'🪨', features:['Dry stone garden','Mossy stone lanterns','Koi channel border'] },
        ],
        walls: ['M60,60 H710 V440 H60 Z','M340,60 V260','M540,60 V260','M60,260 H710'],
        doors: [{ x:340,y:260,r:25,a1:90,a2:0 }],
        windows: [{ x:60,y:60,w:280,h:4 },{ x:340,y:60,w:370,h:4 },{ x:706,y:60,w:4,h:200 }],
      },
    ],
  },

  /* ─── p11: Patagonia Wild — Torres del Paine, Chile ─────── */
  p11: {
    meta: {
      title: 'Patagonia Wild', loc: 'Torres del Paine, Chile',
      tag: 'Remote Wilderness Lodge', ref: 'LX/CL/018',
      price: '$5,200', beds: 6, baths: 6, sqft: '7,200',
      desc: 'At the edge of the world, an exquisite lodge meets an untamed wilderness. Glaciers, condors and the Towers of Paine — your private horizon.',
      chips: ['Glacial Views', 'Private Trails', 'Guide Service', 'Stargazing', 'Wildlife Photography', 'Fly Fishing'],
    },
    floors: [
      {
        name: 'Wilderness Level', totalSqFt: 4800,
        rooms: [
          { id:'wind',   label:'WINDBREAK ENTRY',   dim:'16×16 ft', sqft:256, x:60, y:60, w:140,h:140, icon:'🌪', features:['Thermal airlock vestibule','Expedition gear wall','Hand-drawn trail maps'] },
          { id:'lounge', label:'WILDERNESS LOUNGE',  dim:'32×26 ft', sqft:832, x:200,y:60, w:280,h:220, icon:'🏔', features:['Glacier panorama glass','Reclaimed condor-wood beams','Conservation photo archive'] },
          { id:'ktch',   label:'EXPEDITION KITCHEN', dim:'26×16 ft', sqft:416, x:480,y:60, w:230,h:100, icon:'👨‍🍳', features:['Locally-sourced produce','Open fire grill table','Foraging pantry'] },
          { id:'din',    label:'PANORAMIC DINING',   dim:'26×16 ft', sqft:416, x:480,y:160,w:230,h:120, icon:'🍽', features:['Towers of Paine vista','12-seat hand-hewn table','Candlelit evenings'] },
          { id:'fire',   label:'FIRESIDE STUDY',     dim:'16×14 ft', sqft:224, x:60, y:200,w:140,h:80,  icon:'🔥', features:['Research library','3D topographic maps','Field journals collection'] },
          { id:'gear',   label:'GEAR + GUIDE ROOM',  dim:'32×18 ft', sqft:576, x:200,y:280,w:280,h:160, icon:'🎒', features:['Full expedition kit','Fly-fishing tackle','Drone + camera station'] },
          { id:'staff',  label:'GUIDE QUARTERS',     dim:'26×18 ft', sqft:468, x:480,y:280,w:230,h:160, icon:'🧭', features:['4 local guide rooms','Briefing room','Daily weather station'] },
        ],
        walls: [
          'M60,60 H710 V280 H480 V440 H60 Z',
          'M200,60 V440','M480,60 V440',
          'M60,200 H200','M480,160 H710',
          'M200,280 H480',
        ],
        doors: [{ x:200,y:200,r:28,a1:-90,a2:0 }],
        windows: [{ x:200,y:60,w:280,h:4 },{ x:480,y:60,w:230,h:4 },{ x:706,y:60,w:4,h:220 }],
      },
      {
        name: 'Summit Suites', totalSqFt: 2400,
        rooms: [
          { id:'master',  label:'SUMMIT MASTER',      dim:'24×22 ft', sqft:528, x:60, y:60, w:220,h:200, icon:'🛏', features:['Direct Torres view','Stargazing skylight','Dawn condor flight view'] },
          { id:'mbath',   label:'WILDERNESS BATH',    dim:'18×20 ft', sqft:360, x:280,y:60, w:150,h:200, icon:'🚿', features:['Glacial mineral water','Copper soaking tub','Rock + timber surround'] },
          { id:'bed2',    label:'EXPLORER SUITE',     dim:'16×20 ft', sqft:320, x:430,y:60, w:140,h:200, icon:'🛏', features:['Bunk + king layout','Private deck','Mountain sunrise'] },
          { id:'bed3',    label:'LOOKOUT SUITE',      dim:'16×20 ft', sqft:320, x:570,y:60, w:140,h:200, icon:'🛏', features:['360° glacier view','Heated viewing platform','Wildlife spotting scope'] },
          { id:'sauna',   label:'PATAGONIAN SAUNA',   dim:'22×18 ft', sqft:396, x:60, y:260,w:200,h:180, icon:'🧖', features:['Wood-fired eucalyptus sauna','Ice river plunge','Outdoor fire pit'] },
          { id:'star',    label:'STARGAZING DECK',    dim:'22×18 ft', sqft:396, x:260,y:260,w:200,h:180, icon:'🌠', features:['Zero light pollution','Laser telescope','Southern Cross observation'] },
          { id:'loft',    label:'UPPER LANDING',      dim:'26×18 ft', sqft:468, x:460,y:260,w:250,h:180, icon:'🔑', features:['Access to all suites','Warming lounge','Emergency descent room'] },
        ],
        walls: ['M60,60 H710 V440 H60 Z','M280,60 V260','M430,60 V260','M570,60 V260','M60,260 H710','M260,260 V440','M460,260 V440'],
        doors: [{ x:280,y:260,r:25,a1:90,a2:0 }],
        windows: [{ x:60,y:60,w:650,h:4 },{ x:706,y:60,w:4,h:200 }],
      },
    ],
  },

  /* ─── p12: Overwater Sanctum — Bora Bora ─────────────────── */
  p12: {
    meta: {
      title: 'Overwater Sanctum', loc: 'Bora Bora, French Polynesia',
      tag: 'Overwater Villa', ref: 'LX/PF/044',
      price: '$8,900', beds: 3, baths: 4, sqft: '3,600',
      desc: 'Rise each morning directly above the world\'s clearest lagoon. A glass-floor paradise — coral, sharks and sea turtles beneath your feet.',
      chips: ['Glass Floor', 'Lagoon Access', 'Overwater', 'Snorkelling', 'Private Chef', 'Sunset Bar'],
    },
    floors: [
      {
        name: 'Main Level', totalSqFt: 2400,
        rooms: [
          { id:'pavilion',label:'LIVING PAVILION',   dim:'24×18 ft', sqft:432, x:60, y:60, w:220,h:160, icon:'🛋', features:['Palm-thatch open roof','Coral-weave furnishings','Infinity lagoon merge'] },
          { id:'dining',  label:'LAGOON DINING',     dim:'18×10 ft', sqft:180, x:280,y:60, w:180,h:100, icon:'🍽', features:['Glass floor panel beneath table','Live sea life below','Sunrise orientation'] },
          { id:'kitchen', label:'SKY KITCHEN',       dim:'14×10 ft', sqft:140, x:460,y:60, w:130,h:100, icon:'👨‍🍳', features:['Island breakfast bar','Tropical fruits + sashimi','Pass-through to deck'] },
          { id:'master',  label:'LAGOON MASTER',     dim:'14×18 ft', sqft:252, x:590,y:60, w:120,h:160, icon:'🛏', features:['Over-water infinity deck','Glass floor at foot of bed','Private plunge pool'] },
          { id:'outdoor', label:'WATER TERRACE',     dim:'18×10 ft', sqft:180, x:280,y:160,w:180,h:60,  icon:'🌊', features:['Steps direct into lagoon','Sun pad over water','Snorkel station'] },
          { id:'wet',     label:'CORAL SPA ROOM',    dim:'14×10 ft', sqft:140, x:460,y:160,w:130,h:60,  icon:'🌺', features:['Couples massage room','Natural coral + oil treatments','Outdoor rinse shower'] },
          { id:'glassdeck',label:'GLASS-FLOOR DECK', dim:'65×14 ft', sqft:910, x:60, y:220,w:650,h:140, icon:'✨', features:['Full glass deck panel','Black-tip reef sharks below','Bioluminescence at night'] },
        ],
        walls: [
          'M60,60 H710 V300 H60 Z',
          'M280,60 V220','M460,60 V220','M590,60 V220',
          'M280,160 H460','M460,160 H590',
          'M60,300 H710',
        ],
        doors: [{ x:280,y:220,r:25,a1:90,a2:0 }],
        windows: [{ x:60,y:60,w:220,h:4 },{ x:280,y:60,w:430,h:4 },{ x:706,y:60,w:4,h:240 }],
      },
      {
        name: 'Sky Level', totalSqFt: 1200,
        rooms: [
          { id:'spa',    label:'CORAL SPA',          dim:'32×22 ft', sqft:704, x:60, y:60, w:280,h:200, icon:'🧖', features:['Moana ritual treatments','Overwater plunge pool','Couples hammam'] },
          { id:'medit',  label:'MEDITATION DECK',    dim:'22×22 ft', sqft:484, x:340,y:60, w:200,h:200, icon:'🌅', features:['Lagoon panorama','Sunrise yoga','Silent hour 6–8 am'] },
          { id:'infinity',label:'INFINITY POOL',     dim:'18×22 ft', sqft:396, x:540,y:60, w:170,h:200, icon:'🏊', features:['Horizon merge with lagoon','Champagne service','Underwater lighting'] },
          { id:'sunset', label:'SUNSET TERRACE',     dim:'65×22 ft', sqft:1430,x:60, y:260,w:650,h:180, icon:'🌺', features:['Tiki cocktail bar','Fire-dancer performances','Flower petal pool float'] },
        ],
        walls: ['M60,60 H710 V440 H60 Z','M340,60 V260','M540,60 V260','M60,260 H710'],
        doors: [{ x:340,y:260,r:25,a1:90,a2:0 }],
        windows: [{ x:60,y:60,w:280,h:4 },{ x:340,y:60,w:370,h:4 },{ x:706,y:60,w:4,h:200 }],
      },
    ],
  },

};

/* ══════════════════════════════════════════════════════════════
   RENDERER
══════════════════════════════════════════════════════════════ */
function FloorPlanRenderer({ plan }) {
  const [floorIdx,     setFloorIdx]     = useState(0);
  const [activeRoom,   setActiveRoom]   = useState(null);
  const [animKey,      setAnimKey]      = useState(0);
  const [transitioning,setTransitioning]= useState(false);

  const floor  = plan.floors[floorIdx];
  const { meta } = plan;

  /* ── debounce ref: prevents blink when mouse crosses room borders ── */
  const leaveTimer = useRef(null);

  /* cleanup on unmount */
  useEffect(() => () => { if (leaveTimer.current) clearTimeout(leaveTimer.current); }, []);

  function handleRoomEnter(roomId) {
    /* cancel any pending "clear" — mouse re-entered a room before delay fired */
    if (leaveTimer.current) { clearTimeout(leaveTimer.current); leaveTimer.current = null; }
    setActiveRoom(roomId);
  }

  function handleSVGLeave() {
    /* delay clearing so crossing wall-gaps between rooms doesn't flicker */
    leaveTimer.current = setTimeout(() => { setActiveRoom(null); leaveTimer.current = null; }, 120);
  }

  function switchFloor(i) {
    if (i === floorIdx || transitioning) return;
    if (leaveTimer.current) { clearTimeout(leaveTimer.current); leaveTimer.current = null; }
    setTransitioning(true);
    setActiveRoom(null);
    setTimeout(() => { setFloorIdx(i); setAnimKey(k => k + 1); setTransitioning(false); }, 380);
  }

  const hovered = activeRoom ? floor.rooms.find(r => r.id === activeRoom) : null;

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: `
        .fp2-wrap{display:grid;grid-template-columns:340px 1fr;min-height:calc(100vh - 72px);background:#05050a;font-family:'Cormorant Garamond',serif;margin-top:72px;}
        @media(max-width:900px){.fp2-wrap{grid-template-columns:1fr;margin-top:60px;min-height:calc(100vh - 60px);}}
        /* overflow:hidden prevents any child element from bleeding into the right panel */
        .fp2-left{background:#09090f;border-right:1px solid rgba(201,169,110,.12);padding:2rem 2rem 2.5rem;display:flex;flex-direction:column;gap:0;overflow-y:auto;overflow-x:hidden;position:relative;}
        .fp2-back{display:inline-flex;align-items:center;gap:.5rem;font-size:.6rem;letter-spacing:.16em;text-transform:uppercase;color:rgba(240,236,228,.35);text-decoration:none;transition:color .2s;margin-bottom:2rem;padding:.3em 0;}
        .fp2-back:hover{color:var(--gold,#c9a96e);}
        .fp2-tag{font-size:.6rem;letter-spacing:.18em;text-transform:uppercase;color:var(--gold,#c9a96e);margin-bottom:.75rem;font-weight:600;}
        .fp2-title{font-size:clamp(1.8rem,3vw,2.4rem);font-weight:300;line-height:1.1;color:#f0ece4;margin-bottom:1.25rem;}
        .fp2-title em{color:var(--gold,#c9a96e);font-style:italic;}
        .fp2-desc{font-size:.82rem;color:rgba(240,236,228,.45);line-height:1.8;margin-bottom:1.5rem;}
        .fp2-book{display:inline-block;padding:.7em 1.6em;border:1px solid rgba(201,169,110,.4);border-radius:2px;font-size:.62rem;letter-spacing:.16em;text-transform:uppercase;color:var(--gold,#c9a96e);text-decoration:none;transition:all .25s;margin-bottom:2rem;align-self:flex-start;}
        .fp2-book:hover{background:rgba(201,169,110,.08);border-color:var(--gold,#c9a96e);}
        .fp2-divider{height:1px;background:rgba(201,169,110,.1);margin:1.5rem 0;}
        .fp2-stats{display:grid;grid-template-columns:1fr 1fr;gap:1.25rem;margin-bottom:1.75rem;}
        .fp2-stat-num{font-size:2rem;font-weight:300;color:#f0ece4;line-height:1;letter-spacing:-.02em;}
        .fp2-stat-unit{font-size:.65rem;color:var(--gold,#c9a96e);letter-spacing:.1em;margin:.15rem 0;}
        .fp2-stat-lbl{font-size:.65rem;color:rgba(240,236,228,.3);letter-spacing:.06em;}
        .fp2-chips{display:flex;flex-wrap:wrap;gap:.5rem;margin-bottom:2rem;}
        .fp2-chip{font-size:.58rem;letter-spacing:.1em;text-transform:uppercase;padding:.35em .85em;border:1px solid rgba(201,169,110,.18);border-radius:2px;color:rgba(240,236,228,.5);background:rgba(201,169,110,.04);}
        /* stable bottom area — prevents layout shift when card appears/disappears */
        .fp2-bottom-area{margin-top:auto;min-height:190px;display:flex;flex-direction:column;justify-content:flex-end;}
        .fp2-room-card{background:rgba(201,169,110,.05);border:1px solid rgba(201,169,110,.2);border-radius:8px;padding:1.25rem;animation:fpCardIn .3s ease;}
        @keyframes fpCardIn{from{opacity:0;transform:translateY(8px);}to{opacity:1;transform:translateY(0);}}
        .fp2-room-icon{font-size:1.5rem;margin-bottom:.6rem;}
        .fp2-room-name{font-size:1.3rem;color:#f0ece4;margin-bottom:.2rem;}
        .fp2-room-dim{font-size:.7rem;color:var(--gold,#c9a96e);letter-spacing:.1em;margin-bottom:.75rem;}
        .fp2-room-features{display:flex;flex-direction:column;gap:.4rem;}
        .fp2-room-feat{display:flex;align-items:center;gap:.5rem;font-size:.72rem;color:rgba(240,236,228,.5);}
        .fp2-room-feat::before{content:'';width:14px;height:1px;flex-shrink:0;background:rgba(201,169,110,.5);}
        .fp2-right{display:flex;flex-direction:column;background:#07070d;}
        .fp2-topbar{display:flex;align-items:center;justify-content:space-between;padding:1.25rem 2rem;border-bottom:1px solid rgba(201,169,110,.1);}
        .fp2-ref{font-size:.6rem;letter-spacing:.2em;color:rgba(240,236,228,.25);}
        .fp2-tabs{display:flex;gap:0;}
        .fp2-tab{background:transparent;border:none;cursor:pointer;font-family:'Cormorant Garamond',serif;font-size:.65rem;letter-spacing:.18em;text-transform:uppercase;color:rgba(240,236,228,.3);padding:.75em 1.5em;border-bottom:2px solid transparent;transition:all .25s;}
        .fp2-tab.active{color:#f0ece4;border-bottom-color:var(--gold,#c9a96e);}
        .fp2-tab:hover:not(.active){color:rgba(240,236,228,.6);}
        .fp2-canvas{flex:1;display:flex;align-items:center;justify-content:center;padding:2.5rem;transition:opacity .38s ease;}
        .fp2-canvas.fading{opacity:0;}
        .fp2-svg{width:100%;max-width:760px;max-height:520px;}
        .fp-wall{stroke:rgba(240,236,228,.85);stroke-width:2;fill:none;stroke-dasharray:var(--len,2000);stroke-dashoffset:var(--len,2000);animation:fpDrawWall 1.8s cubic-bezier(.16,1,.3,1) both;pointer-events:none;}
        @keyframes fpDrawWall{to{stroke-dashoffset:0;}}
        /* ── Room rects: NO will-change (avoids compositing-layer repaint flash) ──
           Use animation-fill-mode:both so opacity:0 applies before delay fires.
           Remove will-change:fill — simple fill change doesn't need a GPU layer. */
        .fp-room{
          opacity:0;
          animation:fpRoomIn .5s ease both;
          cursor:pointer;
          transition:fill .25s ease;
        }
        @keyframes fpRoomIn{from{opacity:0;}to{opacity:1;}}
        /* Use ONLY the .hov class for highlight (no CSS :hover) to avoid dual-state flicker */
        .fp-room.hov{fill:rgba(201,169,110,.18) !important;}
        .fp-window{fill:rgba(100,160,255,.35);stroke:rgba(100,160,255,.6);stroke-width:1;opacity:0;animation:fpRoomIn .5s ease 1.4s both;pointer-events:none;}
        .fp-door{fill:rgba(201,169,110,.08);stroke:rgba(201,169,110,.5);stroke-width:1;stroke-dasharray:3 2;opacity:0;animation:fpRoomIn .4s ease 1.6s both;pointer-events:none;}
        .fp-label{font-family:'Cormorant Garamond',serif;font-size:9px;letter-spacing:.12em;text-transform:uppercase;fill:rgba(201,169,110,.75);pointer-events:none;opacity:0;animation:fpLabelIn .5s ease both;transition:fill .25s ease;}
        .fp-label-active{fill:rgba(201,169,110,1);}
        @keyframes fpLabelIn{from{opacity:0;transform:translateY(4px);}to{opacity:1;transform:translateY(0);}}
        .fp-dim{font-family:'Cormorant Garamond',serif;font-size:7px;fill:rgba(240,236,228,.2);pointer-events:none;opacity:0;animation:fpLabelIn .4s ease both;}
        .fp2-summary{display:flex;align-items:center;gap:2rem;padding:.75rem 2rem;border-top:1px solid rgba(201,169,110,.08);font-size:.62rem;letter-spacing:.1em;text-transform:uppercase;color:rgba(240,236,228,.28);}
        .fp2-summary-item b{color:rgba(201,169,110,.7);font-weight:600;}
        .fp2-legend{display:flex;gap:1.5rem;padding:.75rem 2rem;border-top:1px solid rgba(201,169,110,.06);}
        .fp2-leg-item{display:flex;align-items:center;gap:.4rem;font-size:.58rem;letter-spacing:.1em;color:rgba(240,236,228,.25);}
        .fp2-leg-dot{width:10px;height:10px;border-radius:1px;}
      ` }} />

      <SimpleNavbar withBookTour />

      <div className="fp2-wrap">

        {/* ══ LEFT PANEL ══ */}
        <aside className="fp2-left">
          <Link href="/properties" className="fp2-back">
            <svg viewBox="0 0 10 10" fill="none" width="10" height="10">
              <path d="M7 2L3 5l4 3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
            </svg>
            Back to Properties
          </Link>

          <div className="fp2-tag">{meta.tag} · {meta.loc}</div>
          <h1 className="fp2-title">{meta.title.split(' ').map((w, i) =>
            i === 0 ? <span key={i}>{w} </span>
            : <em key={i}>{w}{i < meta.title.split(' ').length - 1 ? ' ' : ''}</em>
          )}</h1>

          <p className="fp2-desc">{meta.desc}</p>

          <Link href="/contact" className="fp2-book">› Book a Private Visit</Link>
          <div className="fp2-divider" />

          <div className="fp2-stats">
            <div>
              <div className="fp2-stat-num">{meta.sqft}</div>
              <div className="fp2-stat-unit">sq. ft.</div>
              <div className="fp2-stat-lbl">total interior</div>
            </div>
            <div>
              <div className="fp2-stat-num">{meta.beds}</div>
              <div className="fp2-stat-unit">beds</div>
              <div className="fp2-stat-lbl">private suites</div>
            </div>
            <div>
              <div className="fp2-stat-num">{meta.baths}</div>
              <div className="fp2-stat-unit">baths</div>
              <div className="fp2-stat-lbl">en-suite</div>
            </div>
            <div>
              <div className="fp2-stat-num">{meta.price}</div>
              <div className="fp2-stat-unit">/night</div>
              <div className="fp2-stat-lbl">from per night</div>
            </div>
          </div>

          <div className="fp2-chips">
            {meta.chips.map(c => <span key={c} className="fp2-chip">{c}</span>)}
          </div>

          {/* stable bottom area — fixed min-height stops layout shift on hover */}
          <div className="fp2-bottom-area">
            {hovered ? (
              <div className="fp2-room-card" key={hovered.id}>
                <div className="fp2-room-icon">{hovered.icon}</div>
                <div className="fp2-room-name">{hovered.label}</div>
                <div className="fp2-room-dim">
                  {hovered.dim && <>{hovered.dim} &nbsp;·&nbsp;</>}
                  {hovered.sqft > 0 && <>{hovered.sqft.toLocaleString()} sq ft</>}
                </div>
                <div className="fp2-room-features">
                  {hovered.features.map((f, i) => <div key={i} className="fp2-room-feat">{f}</div>)}
                </div>
              </div>
            ) : (
              <div style={{ padding:'1rem 0', fontSize:'.7rem', color:'rgba(240,236,228,.2)', letterSpacing:'.1em' }}>
                HOVER ANY ROOM FOR DETAILS
              </div>
            )}
          </div>
        </aside>

        {/* ══ RIGHT PANEL ══ */}
        <div className="fp2-right">

          <div className="fp2-topbar">
            <div className="fp2-ref">Ref · {meta.ref}</div>
            <div className="fp2-tabs">
              {plan.floors.map((f, i) => (
                <button key={i} className={`fp2-tab${floorIdx === i ? ' active' : ''}`}
                  onClick={() => switchFloor(i)}>
                  {f.name}
                </button>
              ))}
            </div>
          </div>

          <div className={`fp2-canvas${transitioning ? ' fading' : ''}`}>
            <svg key={animKey} className="fp2-svg" viewBox="0 0 770 470" xmlns="http://www.w3.org/2000/svg"
              onMouseLeave={handleSVGLeave}>
              <defs>
                <pattern id="fpGrid" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M20 0 L0 0 0 20" fill="none" stroke="rgba(255,255,255,.03)" strokeWidth=".5"/>
                </pattern>
              </defs>
              <rect width="770" height="470" fill="url(#fpGrid)" style={{ pointerEvents:'none' }}/>

              {/* Room fills — debounced enter/leave to eliminate border-crossing blink */}
              {floor.rooms.map((room, i) => (
                <rect key={room.id}
                  className={`fp-room${activeRoom === room.id ? ' hov' : ''}`}
                  x={room.x} y={room.y} width={room.w} height={room.h}
                  fill="rgba(201,169,110,.04)" stroke="transparent" strokeWidth="0"
                  style={{ animationDelay: (0.8 + i * 0.04) + 's' }}
                  onMouseEnter={() => handleRoomEnter(room.id)}
                />
              ))}

              {/* Windows */}
              {floor.windows.map((w, i) => (
                <rect key={i} className="fp-window"
                  x={w.x} y={w.y} width={w.w} height={w.h}
                  style={{ animationDelay: (1.4 + i * 0.1) + 's' }} />
              ))}

              {/* Walls */}
              {floor.walls.map((d, i) => (
                <path key={i} className="fp-wall" d={d}
                  style={{ '--len': 2000, animationDelay: (i * 0.12) + 's', animationDuration: (1.2 + i * 0.05) + 's' }} />
              ))}

              {/* Doors */}
              {floor.doors.map((door, i) => (
                <path key={i} className="fp-door"
                  d={arcPath(door.x, door.y, door.r, door.a1, door.a2)}
                  style={{ animationDelay: (1.6 + i * 0.1) + 's' }} />
              ))}

              {/* Labels — pointer-events:none on all text so rooms beneath stay hittable */}
              {floor.rooms.map((room, i) => {
                const cx = room.x + room.w / 2;
                const cy = room.y + room.h / 2;
                const isActive = activeRoom === room.id;
                return (
                  <g key={room.id} style={{ pointerEvents:'none' }}>
                    <text className={`fp-label${isActive ? ' fp-label-active' : ''}`}
                      x={cx} y={cy - (room.dim ? 7 : 0)}
                      textAnchor="middle" dominantBaseline="middle"
                      style={{ animationDelay: (1.2 + i * 0.07) + 's' }}>
                      {room.label}
                    </text>
                    {room.dim && (
                      <text className="fp-dim"
                        x={cx} y={cy + 9}
                        textAnchor="middle" dominantBaseline="middle"
                        style={{ animationDelay: (1.3 + i * 0.07) + 's' }}>
                        {room.dim}
                      </text>
                    )}
                  </g>
                );
              })}

              {/* Compass */}
              <g opacity=".35" transform="translate(720,30)" style={{ pointerEvents:'none' }}>
                <circle cx="15" cy="15" r="13" stroke="rgba(201,169,110,.3)" strokeWidth="1" fill="none"/>
                <text x="15" y="7" textAnchor="middle" fill="rgba(201,169,110,.8)" fontSize="7" fontFamily="sans-serif" letterSpacing=".1em">N</text>
                <line x1="15" y1="9" x2="15" y2="15" stroke="rgba(201,169,110,.6)" strokeWidth="1.5"/>
                <line x1="15" y1="15" x2="15" y2="21" stroke="rgba(255,255,255,.3)" strokeWidth="1"/>
              </g>

              {/* Scale */}
              <g opacity=".35" transform="translate(60,445)" style={{ pointerEvents:'none' }}>
                <line x1="0" y1="4" x2="60" y2="4" stroke="rgba(240,236,228,.4)" strokeWidth="1"/>
                <line x1="0" y1="0" x2="0" y2="8" stroke="rgba(240,236,228,.4)" strokeWidth="1"/>
                <line x1="60" y1="0" x2="60" y2="8" stroke="rgba(240,236,228,.4)" strokeWidth="1"/>
                <text x="30" y="16" textAnchor="middle" fill="rgba(240,236,228,.4)" fontSize="7" fontFamily="sans-serif">20 FT</text>
              </g>
            </svg>
          </div>

          <div className="fp2-summary">
            <div className="fp2-summary-item">Floor &nbsp;<b>{plan.floors[floorIdx].name}</b></div>
            <div className="fp2-summary-item">Area &nbsp;<b>{plan.floors[floorIdx].totalSqFt.toLocaleString()} sq ft</b></div>
            <div className="fp2-summary-item">Rooms &nbsp;<b>{plan.floors[floorIdx].rooms.length}</b></div>
            <div className="fp2-summary-item" style={{ marginLeft:'auto' }}>
              {activeRoom
                ? <span style={{ color:'rgba(201,169,110,.6)' }}>{floor.rooms.find(r => r.id === activeRoom)?.label}</span>
                : 'Hover a room to explore'}
            </div>
          </div>

          <div className="fp2-legend">
            <div className="fp2-leg-item">
              <div className="fp2-leg-dot" style={{ background:'rgba(201,169,110,.14)',border:'1px solid rgba(201,169,110,.3)' }} />
              Living Areas
            </div>
            <div className="fp2-leg-item">
              <div className="fp2-leg-dot" style={{ background:'rgba(100,160,255,.35)',border:'1px solid rgba(100,160,255,.4)' }} />
              Windows / Glazing
            </div>
            <div className="fp2-leg-item">
              <div className="fp2-leg-dot" style={{ background:'transparent',border:'1px dashed rgba(201,169,110,.5)' }} />
              Door Swing
            </div>
          </div>

        </div>
      </div>

      <PageScripts />
    </>
  );
}

/* ══════════════════════════════════════════════════════════════
   PAGE ENTRY
══════════════════════════════════════════════════════════════ */
export default function FloorPlanDynamicPage() {
  const params = useParams();
  const id = params?.id || 'p4';
  const plan = ALL_PLANS[id] || ALL_PLANS['p4'];
  return <FloorPlanRenderer plan={plan} />;
}
