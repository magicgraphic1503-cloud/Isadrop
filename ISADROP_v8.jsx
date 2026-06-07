import { useState } from "react";

// ─── LOGO ─────────────────────────────────────────────────────────────────────
function Logo({ size = 36 }) {
  return (
    <div style={{ display:"flex", alignItems:"center", gap:10 }}>
      <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
        <defs>
          <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#e8b84b"/><stop offset="100%" stopColor="#1a3a6e"/>
          </linearGradient>
          <linearGradient id="g2" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#e8b84b"/><stop offset="100%" stopColor="#f5d47a"/>
          </linearGradient>
        </defs>
        <polygon points="20,2 36,11 36,29 20,38 4,29 4,11" fill="url(#g1)" opacity="0.25"/>
        <polygon points="20,2 36,11 36,29 20,38 4,29 4,11" fill="none" stroke="url(#g1)" strokeWidth="1.5"/>
        <path d="M20 7 C20 7 11 18 11 24.5 C11 29.2 15.1 33 20 33 C24.9 33 29 29.2 29 24.5 C29 18 20 7 20 7Z" fill="url(#g2)" opacity="0.92"/>
        <path d="M20 13 L15.5 20.5 H18.5 V27 H21.5 V20.5 H24.5 Z" fill="#0d1f45" opacity="0.95"/>
      </svg>
      <div>
        <div style={{ fontFamily:"'Outfit',sans-serif", fontWeight:900, fontSize:size*0.55, letterSpacing:"2px",
          background:"linear-gradient(90deg,#e8b84b,#f5d47a)",
          WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", lineHeight:1 }}>ISADROP</div>
        <div style={{ fontSize:9, color:"#8aa0c8", letterSpacing:"1.5px", textTransform:"uppercase" }}>Smart Dropshipping</div>
      </div>
    </div>
  );
}

// ─── SUPPLIERS ────────────────────────────────────────────────────────────────
const SUPPLIERS = {
  amazon:     { name:"Amazon",     logo:"📦", color:"#ff9900", url:"https://www.amazon.com/", desc:"Prime delivery, produits certifiés", commission:"3-10%" },
  shein:      { name:"SHEIN",      logo:"👗", color:"#e91e8c", url:"https://www.shein.com/",  desc:"Mode fast-fashion, tendances TikTok", commission:"10-20%" },
  alibaba:    { name:"Alibaba",    logo:"🏭", color:"#ff6a00", url:"https://www.alibaba.com/",desc:"Grossiste B2B, prix fabricant",       commission:"5-8%" },
  aliexpress: { name:"AliExpress", logo:"🛒", color:"#e62e04", url:"https://www.aliexpress.com/", desc:"Millions de produits Chine",      commission:"4-9%" },
  temu:       { name:"Temu",       logo:"🎯", color:"#f97316", url:"https://www.temu.com/",   desc:"Prix ultra-bas, livraison gratuite", commission:"5-12%" },
  cjdrop:     { name:"CJ Drop",    logo:"⚡", color:"#2563eb", url:"https://cjdropshipping.com/", desc:"Fulfillment rapide, entrepôts US/EU", commission:"6-15%" },
  dhgate:     { name:"DHgate",     logo:"🌐", color:"#009b77", url:"https://www.dhgate.com/", desc:"Gros volumes B2B, escrow sécurisé",  commission:"5-10%" },
  spocket:    { name:"Spocket",    logo:"🚀", color:"#1a6fd4", url:"https://spocket.co/",     desc:"Fournisseurs US/EU, qualité premium", commission:"30%" },
};

// ─── PRODUCTS WITH RELIABLE IMAGES ───────────────────────────────────────────
// Images from open CDNs & product-specific sources that load reliably
const PRODUCTS = [
  // ÉLECTRONIQUE
  {
    id:1, name:"Écouteurs TWS Pro ANC Bluetooth 5.4",
    supplierPrice:8.50, category:"Électronique", supplier:"aliexpress",
    trending:true, trendScore:99, badge:"🔥 N°1 Mondial",
    sales:125000, rating:4.8, reviews:48200,
    // Reliable product image via picsum with electronics seed
    image:"https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500&q=80",
    fallback:"🎧", colors:["#0d1f0e","#16213e"],
    description:"Écouteurs sans fil TWS avec suppression active du bruit ANC, autonomie 60h boîtier inclus, IPX5, Bluetooth 5.4. Compatible iOS/Android.",
    features:["ANC actif","60h autonomie","IPX5","BT 5.4","Charge 15min"],
    specs:{"Bluetooth":"5.4","Autonomie":"60h","Driver":"12mm","Charge":"USB-C"},
    affiliateLink:"https://www.aliexpress.com/wholesale?SearchText=tws+earbuds+anc",
    tags:["audio","écouteurs","bluetooth","tws"]
  },
  {
    id:2, name:"Smartwatch Ultra AMOLED GPS 7j",
    supplierPrice:14.00, category:"Électronique", supplier:"aliexpress",
    trending:true, trendScore:97, badge:"⌚ Best-Seller",
    sales:89000, rating:4.7, reviews:31500,
    image:"https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=500&q=80",
    fallback:"⌚", colors:["#0f3460","#16213e"],
    description:"Montre connectée AMOLED 2.02\", GPS, SpO2, ECG, 100+ sports. Autonomie 7 jours. Étanche 5ATM.",
    features:["AMOLED 2.02\"","GPS","ECG + SpO2","100+ sports","5ATM"],
    specs:{"Écran":"AMOLED 2.02\"","GPS":"Intégré","Autonomie":"7 jours","Étanchéité":"5ATM"},
    affiliateLink:"https://www.aliexpress.com/wholesale?SearchText=smartwatch+amoled+ultra",
    tags:["montre","smartwatch","sport","gps"]
  },
  {
    id:3, name:"Chargeur GaN 140W 4 Ports",
    supplierPrice:12.00, category:"Électronique", supplier:"amazon",
    trending:true, trendScore:91, badge:"⚡ Tech 2026",
    sales:42000, rating:4.9, reviews:15200,
    image:"https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=500&q=80",
    fallback:"⚡", colors:["#0d1f0e","#0d1f45"],
    description:"Chargeur GaN III 140W, 4 ports (3x USB-C + 1x USB-A). MacBook Pro en 45min, iPhone 0→80% en 22min.",
    features:["140W total","3x USB-C","GaN III","CE/RoHS","6.5×6.5cm"],
    specs:{"Puissance":"140W","Ports":"3×USB-C + 1×USB-A","Tech":"GaN III"},
    affiliateLink:"https://www.amazon.com/s?k=gan+charger+140w",
    tags:["chargeur","gan","usb-c","rapide"]
  },
  {
    id:4, name:"Mini Projecteur 4K WiFi Android 11",
    supplierPrice:28.00, category:"Électronique", supplier:"aliexpress",
    trending:true, trendScore:88, badge:"🎬 Viral TikTok",
    sales:38000, rating:4.6, reviews:9800,
    image:"https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=500&q=80",
    fallback:"🎬", colors:["#061808","#2d0a5e"],
    description:"Projecteur portable 4K, 1000 lumens, WiFi, Android 11 intégré. Netflix/YouTube natif. Image jusqu'à 200 pouces.",
    features:["4K compat","1000 lumens","Android 11","WiFi+BT","200\""],
    specs:{"Luminosité":"1000 ANSI","OS":"Android 11","Projection":"200\""},
    affiliateLink:"https://www.aliexpress.com/wholesale?SearchText=mini+projector+4k+portable",
    tags:["projecteur","cinéma","4k","film"]
  },
  {
    id:5, name:"Robot Aspirateur LiDAR 4000Pa WiFi",
    supplierPrice:65.00, category:"Électronique", supplier:"amazon",
    trending:true, trendScore:93, badge:"🤖 Smart Home",
    sales:55000, rating:4.7, reviews:19800,
    image:"https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&q=80",
    fallback:"🤖", colors:["#091428","#132040"],
    description:"Robot aspirateur + laveur LiDAR, cartographie intelligente, 4000Pa, Alexa/Google. Autonomie 3h. Auto-vidage.",
    features:["LiDAR","4000Pa","Laveur intégré","Alexa+Google","Auto-vidage"],
    specs:{"Navigation":"LiDAR","Aspiration":"4000 Pa","Autonomie":"3h"},
    affiliateLink:"https://www.amazon.com/s?k=robot+vacuum+lidar+4000pa",
    tags:["robot","aspirateur","smart home","wifi"]
  },
  // BEAUTÉ
  {
    id:6, name:"Masque LED Thérapie 7 Longueurs d'onde",
    supplierPrice:18.00, category:"Beauté", supplier:"amazon",
    trending:true, trendScore:98, badge:"🌟 N°1 Beauté",
    sales:67000, rating:4.8, reviews:22100,
    image:"https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500&q=80",
    fallback:"💡", colors:["#3d0066","#6b0096"],
    description:"Masque LED rouge & bleue, 7 longueurs d'onde. Réduit rides, acné, taches. 20min/session. Certifié FDA.",
    features:["7 wavelengths","FDA certifié","Résultats J+14","USB-C","20min"],
    specs:{"Longueurs":"7 (630-850nm)","Certif.":"FDA Class II","Session":"20min"},
    affiliateLink:"https://www.amazon.com/s?k=led+light+therapy+mask",
    tags:["beauté","led","masque","anti-âge","acné"]
  },
  {
    id:7, name:"Sérum Niacinamide 10% + Zinc 30ml",
    supplierPrice:4.50, category:"Beauté", supplier:"alibaba",
    trending:true, trendScore:94, badge:"🧴 Skincare Hit",
    sales:95000, rating:4.7, reviews:38400,
    image:"https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500&q=80",
    fallback:"🧴", colors:["#003d2b","#005e42"],
    description:"Sérum Niacinamide 10% + Zinc 1%. Réduit pores, contrôle sébum, unifie le teint en 4 semaines. Vegan, sans parabènes.",
    features:["Niacinamide 10%","Zinc 1%","Vegan","Sans parabènes","30ml"],
    specs:{"Niacinamide":"10%","Zinc":"1%","Contenance":"30ml"},
    affiliateLink:"https://www.alibaba.com/trade/search?SearchText=niacinamide+serum",
    tags:["sérum","niacinamide","pores","peau"]
  },
  {
    id:8, name:"Brosse Lissante Ionique Céramique Pro",
    supplierPrice:22.00, category:"Beauté", supplier:"amazon",
    trending:true, trendScore:86, badge:"💇 Beauté Pro",
    sales:54000, rating:4.7, reviews:18900,
    image:"https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=500&q=80",
    fallback:"💇", colors:["#2a0845","#4a0f6e"],
    description:"Brosse lissante ionique, 5 températures 160-230°C, céramique-tourmaline anti-frisottis. Résultats salon en 10min.",
    features:["5 températures","Ionique","Céramique","10min résultat","Tous cheveux"],
    specs:{"Temp.":"160-230°C","Plaque":"Céramique","Câble":"360° rotatif"},
    affiliateLink:"https://www.amazon.com/s?k=ionic+hair+straightening+brush",
    tags:["cheveux","lissant","brosse","coiffure"]
  },
  {
    id:9, name:"Patchs Yeux Collagène Coréen 30 paires",
    supplierPrice:3.50, category:"Beauté", supplier:"aliexpress",
    trending:true, trendScore:90, badge:"🇰🇷 K-Beauty",
    sales:120000, rating:4.6, reviews:41200,
    image:"https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=500&q=80",
    fallback:"👁️", colors:["#1a3a4a","#0d2233"],
    description:"Patches sous-yeux collagène marin, acide hyaluronique, aloe vera. 30 paires. Réduit cernes en 20min.",
    features:["Collagène marin","Acide hyaluronique","Aloe vera","30 paires","20min"],
    specs:{"Contenu":"30 paires","Durée":"20 min","Origine":"K-Beauty"},
    affiliateLink:"https://www.aliexpress.com/wholesale?SearchText=korean+collagen+eye+patches",
    tags:["yeux","patches","cernes","k-beauty"]
  },
  // MODE
  {
    id:10, name:"Ensemble Survêtement Ribbed Femme",
    supplierPrice:9.00, category:"Mode", supplier:"shein",
    trending:true, trendScore:95, badge:"👗 SHEIN Top",
    sales:210000, rating:4.5, reviews:78600,
    image:"https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=500&q=80",
    fallback:"👗", colors:["#2a1535","#3d1f52"],
    description:"Set 2 pièces crop top + legging côtelé stretch. 12 coloris, coupe sculptante taille haute. XS-3XL.",
    features:["Ribbed stretch","12 coloris","Taille haute","Crop+Legging","XS-3XL"],
    specs:{"Matière":"95% Polyester","Tailles":"XS-3XL","Coloris":"12"},
    affiliateLink:"https://www.shein.com/Women-Ribbed-Set.html",
    tags:["mode","survêtement","femme","legging","yoga"]
  },
  {
    id:11, name:"Sneakers Platform Chunky Y2K",
    supplierPrice:16.00, category:"Mode", supplier:"shein",
    trending:true, trendScore:89, badge:"👟 Tendance 2026",
    sales:88000, rating:4.4, reviews:29300,
    image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80",
    fallback:"👟", colors:["#1a1a1a","#333333"],
    description:"Baskets plateforme chunky semelle 5cm. Style Y2K 2026. EVA ultra-légère, lacets plats larges. Pointures 35-42.",
    features:["Semelle 5cm","Y2K style","EVA légère","Lacets plats","35-42"],
    specs:{"Semelle":"5cm EVA","Style":"Y2K Chunky","Pointures":"35-42"},
    affiliateLink:"https://www.shein.com/Women-Chunky-Platform-Sneakers.html",
    tags:["chaussures","sneakers","plateforme","y2k"]
  },
  {
    id:12, name:"Sac à Main Cuir PU Luxe Femme",
    supplierPrice:11.00, category:"Mode", supplier:"temu",
    trending:true, trendScore:85, badge:"👜 Luxe Abordable",
    sales:72000, rating:4.5, reviews:24800,
    image:"https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&q=80",
    fallback:"👜", colors:["#2a1a0a","#4a2d15"],
    description:"Sac cuir PU premium, style luxe, multi-compartiments, bandoulière amovible. 8 coloris. 28×18×10cm.",
    features:["Cuir PU","8 coloris","Multi-compartiments","Bandoulière","28×18cm"],
    specs:{"Matière":"Cuir PU","Coloris":"8","Dimensions":"28×18×10cm"},
    affiliateLink:"https://www.temu.com/search_result.html?search_key=leather+handbag",
    tags:["sac","mode","femme","cuir","luxe"]
  },
  // MAISON
  {
    id:13, name:"Friteuse à Air 6L Smart WiFi 1800W",
    supplierPrice:32.00, category:"Maison", supplier:"amazon",
    trending:true, trendScore:92, badge:"🍗 Cuisine Hit",
    sales:145000, rating:4.8, reviews:52000,
    image:"https://images.unsplash.com/photo-1648183185045-7a5592e66b21?w=500&q=80",
    fallback:"🍗", colors:["#2a0f0f","#3d1515"],
    description:"Air fryer 6L, 1800W, 10 programmes, LCD tactile, WiFi + app. Sans huile. 80-200°C.",
    features:["6L","WiFi+app","10 programmes","LCD","Sans huile"],
    specs:{"Capacité":"6L","Puissance":"1800W","Temp.":"80-200°C"},
    affiliateLink:"https://www.amazon.com/s?k=air+fryer+6l+smart+wifi",
    tags:["cuisine","friteuse","air fryer","famille"]
  },
  {
    id:14, name:"Ruban LED RGB 10m Smart WiFi Alexa",
    supplierPrice:6.00, category:"Maison", supplier:"aliexpress",
    trending:true, trendScore:85, badge:"🌈 Déco Viral",
    sales:178000, rating:4.6, reviews:65000,
    image:"https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=500&q=80",
    fallback:"🌈", colors:["#1a0033","#330066"],
    description:"Ruban LED RGB 10m, 16M couleurs, WiFi Alexa/Google, mode musique, IP65.",
    features:["10m","16M couleurs","Alexa+Google","Mode musique","IP65"],
    specs:{"Longueur":"10m","Couleurs":"16M RGB","IP":"IP65"},
    affiliateLink:"https://www.aliexpress.com/wholesale?SearchText=rgb+led+strip+10m+wifi",
    tags:["led","lumière","déco","rgb","chambre"]
  },
  {
    id:15, name:"Humidificateur Ultrasons 4L Design Bois",
    supplierPrice:19.00, category:"Maison", supplier:"amazon",
    trending:true, trendScore:82, badge:"💨 Bien-être",
    sales:66000, rating:4.7, reviews:21300,
    image:"https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=500&q=80",
    fallback:"💨", colors:["#1a1206","#2d2010"],
    description:"Humidificateur ultrasons 4L design bois, silencieux <25dB, veilleuse 7 couleurs, arrêt auto.",
    features:["4L","<25dB","7 couleurs","Arrêt auto","Minuterie"],
    specs:{"Capacité":"4L","Bruit":"<25dB","Veilleuse":"7 couleurs"},
    affiliateLink:"https://www.amazon.com/s?k=humidifier+4l+wood+ultrasonic",
    tags:["humidificateur","maison","bien-être","air"]
  },
  // ANIMAUX
  {
    id:16, name:"Fontaine Chat Silencieuse 3L Filtrante",
    supplierPrice:11.00, category:"Animaux", supplier:"amazon",
    trending:true, trendScore:87, badge:"🐱 Pet Lover",
    sales:76000, rating:4.8, reviews:24100,
    image:"https://images.unsplash.com/photo-1548767797-d8c844163c4a?w=500&q=80",
    fallback:"🐱", colors:["#003355","#004477"],
    description:"Fontaine filtrante 3L, pompe <25dB, triple filtration, LED alerte eau basse. Sans BPA.",
    features:["3L","<25dB","Triple filtration","LED alerte","Sans BPA"],
    specs:{"Capacité":"3L","Bruit":"<25dB","Matériau":"Sans BPA"},
    affiliateLink:"https://www.amazon.com/s?k=cat+water+fountain+silent+3l",
    tags:["chat","chien","eau","fontaine","animal"]
  },
  {
    id:17, name:"Collier GPS Tracker Animaux IPX7",
    supplierPrice:19.00, category:"Animaux", supplier:"aliexpress",
    trending:true, trendScore:93, badge:"📍 Pet Safety",
    sales:61000, rating:4.7, reviews:18700,
    image:"https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=500&q=80",
    fallback:"📍", colors:["#003322","#005544"],
    description:"GPS temps réel, app iOS/Android, zone de sécurité, historique 90j, IPX7, autonomie 7j. SIM 1 mois.",
    features:["GPS temps réel","Zone sécurité","90j historique","IPX7","SIM incluse"],
    specs:{"GPS":"Temps réel","Autonomie":"7j","Waterproof":"IPX7"},
    affiliateLink:"https://www.aliexpress.com/wholesale?SearchText=pet+gps+tracker+collar",
    tags:["gps","collier","chat","chien","sécurité"]
  },
  // SPORT
  {
    id:18, name:"Correcteur Posture Bluetooth Vibrant",
    supplierPrice:13.00, category:"Sport", supplier:"aliexpress",
    trending:true, trendScore:94, badge:"🏃 Santé N°1",
    sales:82000, rating:4.7, reviews:27400,
    image:"https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&q=80",
    fallback:"🏃", colors:["#0a2a1a","#0d3d24"],
    description:"Correcteur posture intelligent, gyroscopique, vibrations rappel, app iOS/Android. 45g, invisible.",
    features:["Vibration","App iOS/Android","45g","Invisible","S-XL"],
    specs:{"Capteur":"Gyro 6 axes","Poids":"45g","Tailles":"S-XL"},
    affiliateLink:"https://www.aliexpress.com/wholesale?SearchText=posture+corrector+smart",
    tags:["posture","dos","sport","bureau","santé"]
  },
  {
    id:19, name:"Tapis Yoga 10mm TPE Écologique",
    supplierPrice:14.00, category:"Sport", supplier:"amazon",
    trending:true, trendScore:83, badge:"🧘 Wellness",
    sales:93000, rating:4.7, reviews:32100,
    image:"https://images.unsplash.com/photo-1601925228041-c2e56dd84c73?w=500&q=80",
    fallback:"🧘", colors:["#1a2a0a","#2a3d15"],
    description:"Tapis yoga TPE 10mm, antidérapant double face, sangle transport. 183×61cm. Yoga, Pilates, fitness.",
    features:["10mm","TPE écologique","Non-slip","Sangle","183×61cm"],
    specs:{"Épaisseur":"10mm","Matériau":"TPE","Dimensions":"183×61cm"},
    affiliateLink:"https://www.amazon.com/s?k=yoga+mat+10mm+tpe",
    tags:["yoga","tapis","fitness","pilates"]
  },
  {
    id:20, name:"Corde à Sauter Intelligente Compteur",
    supplierPrice:7.50, category:"Sport", supplier:"temu",
    trending:true, trendScore:80, badge:"🏋️ Cardio",
    sales:48000, rating:4.6, reviews:15600,
    image:"https://images.unsplash.com/photo-1598971861713-54ad16a7e72e?w=500&q=80",
    fallback:"🏋️", colors:["#0a1a2a","#152d44"],
    description:"Corde à sauter intelligente, compteur digital, chronomètre, calories. 2.8m ajustable.",
    features:["Compteur","Chronomètre","Calories","2.8m ajustable","LED"],
    specs:{"Longueur":"2.8m","Écran":"LED","Mesures":"Sauts+Cal+Temps"},
    affiliateLink:"https://www.temu.com/search_result.html?search_key=jump+rope+counter",
    tags:["corde","sport","cardio","fitness"]
  },
];

const MARKUP = 5;
const PAYPAL_EMAIL = "paypal.me/marckdawensley";
const WHATSAPP_NUMBER = "50933596363";
const STORE_EMAIL = "isadoramerone@gmail.com";

// MonCash logo as inline SVG data URL (red brand colors)
const MONCASH_LOGO = `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 40'><rect width='120' height='40' rx='8' fill='%23c8102e'/><text x='10' y='27' font-family='Arial' font-weight='bold' font-size='14' fill='white'>Pay</text><line x1='52' y1='6' x2='52' y2='34' stroke='white' stroke-width='1.5'/><polygon points='56,14 70,20 56,26' fill='white'/><text x='58' y='16' font-family='Arial' font-weight='bold' font-size='8' fill='white'>MON</text><text x='58' y='30' font-family='Arial' font-weight='bold' font-size='12' fill='white'>Cash</text></svg>`;
const NATCASH_LOGO = `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 40'><rect width='120' height='40' rx='8' fill='%23f07200'/><text x='10' y='27' font-family='Arial' font-weight='bold' font-size='18' fill='white'>nat</text><text x='52' y='27' font-family='Arial' font-weight='bold' font-size='18' fill='%230072ce'>cash</text></svg>`;

// ─── PRODUCT IMAGE ────────────────────────────────────────────────────────────
function Img({ p, h = 180, radius = 0 }) {
  const [err, setErr] = useState(false);
  if (!err) return (
    <img src={p.image} alt={p.name} onError={() => setErr(true)}
      style={{ width:"100%", height:h, objectFit:"cover", borderRadius:radius, display:"block" }} />
  );
  return (
    <div style={{ width:"100%", height:h, borderRadius:radius, display:"flex", alignItems:"center",
      justifyContent:"center", fontSize:h*0.35,
      background:`linear-gradient(135deg,${p.colors[0]},${p.colors[1]})` }}>
      {p.fallback}
    </div>
  );
}

// ─── PAYMENT MODAL ────────────────────────────────────────────────────────────

// ─── PAYMENT MODAL ────────────────────────────────────────────────────────────
function PaymentModal({ cart, markup, onClose, onSuccess }) {
  const [step, setStep] = useState(1);
  const [payMethod, setPayMethod] = useState("paypal");
  const [form, setForm] = useState({
    firstName:"", lastName:"", phone:"", address:"", city:"", pays:"",
    cardNum:"", cardExp:"", cardCvv:"", cardName:""
  });
  const [errors, setErrors] = useState({});

  const safeCart = cart && cart.length > 0 ? cart : [];
  const total = safeCart.reduce((s,i) => s + (i.supplierPrice + Number(markup)) * i.qty, 0).toFixed(2);
  const totalItems = safeCart.reduce((s,i) => s + i.qty, 0);

  const paysList = [
    "Haïti","Afghanistan","Afrique du Sud","Albanie","Algérie","Allemagne","Andorre","Angola",
    "Antigua-et-Barbuda","Arabie Saoudite","Argentine","Arménie","Australie","Autriche",
    "Azerbaïdjan","Bahamas","Bahreïn","Bangladesh","Barbade","Bélarus","Belgique","Belize",
    "Bénin","Bhoutan","Bolivie","Bosnie-Herzégovine","Botswana","Brésil","Brunei","Bulgarie",
    "Burkina Faso","Burundi","Cabo Verde","Cambodge","Cameroun","Canada","Chili","Chine",
    "Chypre","Colombie","Comores","Congo (Brazzaville)","Congo (RDC)","Corée du Nord",
    "Corée du Sud","Costa Rica","Côte d'Ivoire","Croatie","Cuba","Danemark","Djibouti",
    "Dominique","Égypte","Émirats Arabes Unis","Équateur","Érythrée","Espagne","Estonie",
    "Eswatini","États-Unis","Éthiopie","Fidji","Finlande","France","Gabon","Gambie",
    "Géorgie","Ghana","Grèce","Grenade","Guatemala","Guinée","Guinée-Bissau",
    "Guinée équatoriale","Guyana","Honduras","Hongrie","Inde","Indonésie","Irak","Iran",
    "Irlande","Islande","Israël","Italie","Jamaïque","Japon","Jordanie","Kazakhstan",
    "Kenya","Kirghizistan","Kiribati","Kosovo","Koweït","Laos","Lesotho","Lettonie",
    "Liban","Liberia","Libye","Liechtenstein","Lituanie","Luxembourg","Madagascar","Malawi",
    "Malaisie","Maldives","Mali","Malte","Maroc","Marshall","Mauritanie","Maurice",
    "Mexique","Micronésie","Moldavie","Monaco","Mongolie","Monténégro","Mozambique",
    "Myanmar","Namibie","Nauru","Népal","Nicaragua","Niger","Nigeria","Norvège",
    "Nouvelle-Zélande","Oman","Ouganda","Ouzbékistan","Pakistan","Palaos","Palestine",
    "Panama","Papouasie-Nouvelle-Guinée","Paraguay","Pays-Bas","Pérou","Philippines",
    "Pologne","Portugal","Qatar","République Centrafricaine","République Dominicaine",
    "République Tchèque","Roumanie","Royaume-Uni","Russie","Rwanda","Saint-Kitts-et-Nevis",
    "Saint-Vincent-et-les-Grenadines","Sainte-Lucie","Salvador","Samoa","São Tomé-et-Príncipe",
    "Sénégal","Serbie","Seychelles","Sierra Leone","Singapour","Slovaquie","Slovénie",
    "Somalie","Soudan","Soudan du Sud","Sri Lanka","Suède","Suisse","Suriname","Syrie",
    "Tadjikistan","Tanzanie","Tchad","Thaïlande","Timor-Leste","Togo","Tonga",
    "Trinité-et-Tobago","Tunisie","Turkménistan","Turquie","Tuvalu","Ukraine","Uruguay",
    "Vanuatu","Vatican","Venezuela","Viêt Nam","Yémen","Zambie","Zimbabwe"
  ];

  function setF(k,v){ setForm(f=>({...f,[k]:v})); setErrors(e=>({...e,[k]:""})); }

  function validateStep1(){
    const e={};
    if(!form.firstName.trim()) e.firstName="Requis";
    if(!form.lastName.trim()) e.lastName="Requis";
    if(!form.phone.trim()||form.phone.length<8) e.phone="Numéro invalide";
    if(!form.address.trim()) e.address="Requis";
    if(!form.pays) e.pays="Choisir un pays";
    setErrors(e);
    return Object.keys(e).length===0;
  }

  function validateStep2(){
    if(payMethod==="card"){
      const e={};
      if(!form.cardName.trim()) e.cardName="Requis";
      const raw=form.cardNum.replace(/\s/g,"");
      if(!raw||raw.length<16) e.cardNum="16 chiffres requis";
      if(!form.cardExp||!/^\d{2}\/\d{2}$/.test(form.cardExp)) e.cardExp="Format MM/AA";
      if(!form.cardCvv||form.cardCvv.length<3) e.cardCvv="CVV invalide";
      setErrors(e);
      return Object.keys(e).length===0;
    }
    return true;
  }

  function formatCard(v){ return v.replace(/\D/g,"").slice(0,16).replace(/(.{4})/g,"$1 ").trim(); }
  function formatExp(v){ const d=v.replace(/\D/g,"").slice(0,4); return d.length>=3?d.slice(0,2)+"/"+d.slice(2):d; }

  function nextStep(){
    if(step===1&&validateStep1()) setStep(2);
    else if(step===2&&validateStep2()){
      setStep(3);
      onSuccess({...form, payMethod, total, cart:safeCart});
    }
  }

  const inp=(label,key,placeholder,type="text",opts={})=>(
    <div>
      <label style={{fontSize:11,fontWeight:700,color:"#8aa0c8",display:"block",marginBottom:4}}>{label}</label>
      <input type={type} placeholder={placeholder} value={form[key]}
        onChange={e=>setF(key,opts.format?opts.format(e.target.value):e.target.value)}
        maxLength={opts.max}
        style={{width:"100%",background:"#0d1f45",border:`1.5px solid ${errors[key]?"#ef4444":"#1e3560"}`,borderRadius:9,padding:"10px 13px",fontSize:12,color:"#fff",fontFamily:"inherit"}}/>
      {errors[key]&&<div style={{fontSize:10,color:"#ef4444",marginTop:3}}>⚠ {errors[key]}</div>}
    </div>
  );

  return (
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,.92)",backdropFilter:"blur(12px)",zIndex:1000,display:"flex",alignItems:"center",justifyContent:"center",padding:16}}>
      <div style={{background:"#0a1835",border:"1px solid #1e3560",borderRadius:22,width:"100%",maxWidth:540,maxHeight:"92vh",overflowY:"auto",position:"relative"}}>

        {/* Header */}
        <div style={{padding:"20px 24px 14px",borderBottom:"1px solid #1a3060",position:"sticky",top:0,background:"#0a1835",zIndex:10}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
            <div>
              <h2 style={{fontSize:17,fontWeight:900,color:"#fff"}}>
                {step===1&&"📋 Vos informations"}
                {step===2&&"💳 Paiement"}
                {step===3&&"✅ Commande confirmée"}
              </h2>
              {step<3&&<div style={{fontSize:10,color:"#8aa0c8",marginTop:2}}>Étape {step}/2 — {totalItems} article{totalItems>1?"s":""} • Total: <strong style={{color:"#e8b84b"}}>${total}</strong></div>}
            </div>
            <button onClick={onClose} style={{background:"#1e3560",border:"none",color:"#8aa0c8",width:30,height:30,borderRadius:8,cursor:"pointer",fontSize:16}}>✕</button>
          </div>
          {step<3&&(
            <div style={{marginTop:12,height:3,background:"#132040",borderRadius:3}}>
              <div style={{height:"100%",width:step===1?"50%":"100%",background:"linear-gradient(90deg,#e8b84b,#f5d47a)",borderRadius:3,transition:"width .4s"}}/>
            </div>
          )}
        </div>

        <div style={{padding:"18px 24px"}}>

          {/* Cart summary — steps 1 & 2 */}
          {step<3&&(
            <div style={{background:"#0d1f45",border:"1px solid #1e3a70",borderRadius:14,padding:"14px 16px",marginBottom:20}}>
              <div style={{fontSize:10,fontWeight:800,color:"#e8b84b",textTransform:"uppercase",letterSpacing:"1px",marginBottom:12}}>
                🛒 Panier ({totalItems} article{totalItems>1?"s":""})
              </div>
              {safeCart.map(item=>{
                const sp=SUPPLIERS[item.supplier]||{logo:"🛍️",name:""};
                const itemTotal=((item.supplierPrice+Number(markup))*item.qty).toFixed(2);
                return(
                  <div key={item.id} style={{display:"flex",gap:10,alignItems:"center",padding:"8px 0",borderBottom:"1px solid #1e3560"}}>
                    <div style={{width:42,height:42,borderRadius:8,overflow:"hidden",flexShrink:0}}><Img p={item} h={42} radius={8}/></div>
                    <div style={{flex:1,minWidth:0}}>
                      <div style={{fontSize:11,fontWeight:700,color:"#fff",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{item.name}</div>
                      <div style={{fontSize:9,color:"#8aa0c8",marginTop:2}}>{sp.logo} {sp.name} • ×{item.qty}</div>
                    </div>
                    <div style={{fontSize:13,fontWeight:900,color:"#e8b84b",flexShrink:0}}>${itemTotal}</div>
                  </div>
                );
              })}
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:12,paddingTop:10,borderTop:"1px solid #1e3560"}}>
                <span style={{fontSize:12,color:"#8aa0c8",fontWeight:700}}>Total à payer</span>
                <span style={{fontSize:20,fontWeight:900,color:"#fff"}}>${total}</span>
              </div>
            </div>
          )}

          {/* STEP 1 */}
          {step===1&&(
            <div style={{display:"grid",gap:12}}>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
                {inp("Prénom *","firstName","Votre prénom")}
                {inp("Nom *","lastName","Votre nom")}
              </div>
              {inp("Téléphone *","phone","0555 123 456","tel")}
              {inp("Adresse *","address","N°, rue, quartier")}
              {inp("Ville","city","Votre ville")}
              <div>
                <label style={{fontSize:11,fontWeight:700,color:"#8aa0c8",display:"block",marginBottom:4}}>Pays *</label>
                <select value={form.pays} onChange={e=>setF("pays",e.target.value)}
                  style={{width:"100%",background:"#0d1f45",border:`1.5px solid ${errors.pays?"#ef4444":"#1e3560"}`,borderRadius:9,padding:"10px 13px",fontSize:12,color:form.pays?"#fff":"#3a5a90",fontFamily:"inherit"}}>
                  <option value="">Choisir votre pays</option>
                  {paysList.map(p=><option key={p} value={p} style={{background:"#0a1835"}}>{p}</option>)}
                </select>
                {errors.pays&&<div style={{fontSize:10,color:"#ef4444",marginTop:3}}>⚠ {errors.pays}</div>}
              </div>
              <button onClick={nextStep}
                style={{marginTop:8,width:"100%",background:"linear-gradient(135deg,#e8b84b,#f5d47a)",color:"#0d1f45",border:"none",borderRadius:11,padding:"13px",fontSize:14,fontWeight:900,cursor:"pointer"}}>
                Continuer → Paiement
              </button>
            </div>
          )}

          {/* STEP 2 */}
          {step===2&&(
            <div>
              <div style={{marginBottom:18}}>
                <div style={{fontSize:11,fontWeight:700,color:"#8aa0c8",marginBottom:10}}>Choisir votre moyen de paiement</div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
                  {[
                    {id:"paypal", icon:"🅿️", label:"PayPal",   sub:"Paiement sécurisé",  logo:null},
                    {id:"card",   icon:"💳", label:"Carte",     sub:"Visa / MasterCard",  logo:null},
                    {id:"moncash",icon:null,  label:"MonCash",  sub:"Paiement mobile HT", logo:MONCASH_LOGO},
                    {id:"natcash",icon:null,  label:"NatCash",  sub:"Paiement mobile HT", logo:NATCASH_LOGO},
                  ].map(m=>(
                    <button key={m.id} onClick={()=>setPayMethod(m.id)}
                      style={{background:payMethod===m.id?"rgba(232,184,75,.12)":"#0a1835",border:`2px solid ${payMethod===m.id?"#e8b84b":"#1e3560"}`,borderRadius:11,padding:"12px 8px",cursor:"pointer",textAlign:"center",transition:"all .2s"}}>
                      {m.logo?<img src={m.logo} alt={m.label} style={{height:32,objectFit:"contain",display:"block",margin:"0 auto 4px"}}/>:<div style={{fontSize:22,marginBottom:4}}>{m.icon}</div>}
                      <div style={{fontSize:11,fontWeight:700,color:payMethod===m.id?"#f5d47a":"#ccc"}}>{m.label}</div>
                      <div style={{fontSize:9,color:"#3a5a90",marginTop:2}}>{m.sub}</div>
                    </button>
                  ))}
                </div>
              </div>

              {payMethod==="paypal"&&(
                <div style={{background:"rgba(0,112,243,.08)",border:"1px solid rgba(0,112,243,.25)",borderRadius:12,padding:"16px 18px",marginBottom:16}}>
                  <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:10}}>
                    <span style={{fontSize:24}}>🅿️</span>
                    <div><div style={{fontSize:13,fontWeight:800,color:"#fff"}}>Paiement via PayPal</div><div style={{fontSize:10,color:"#888"}}>Envoyez le montant exact</div></div>
                  </div>
                  <div style={{background:"#0d1f45",border:"1px solid #1e3560",borderRadius:9,padding:"10px 14px",marginBottom:10}}>
                    <div style={{fontSize:9,color:"#8aa0c8",marginBottom:3}}>Lien PayPal</div>
                    <a href={`https://${PAYPAL_EMAIL}`} target="_blank" rel="noopener noreferrer" style={{fontSize:13,fontWeight:800,color:"#1a6fd4",textDecoration:"none"}}>{PAYPAL_EMAIL} ↗</a>
                  </div>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                    <span style={{fontSize:11,color:"#888"}}>Total ({totalItems} art.):</span>
                    <span style={{fontSize:20,fontWeight:900,color:"#e8b84b"}}>${total}</span>
                  </div>
                  <div style={{marginTop:10,fontSize:10,color:"#8aa0c8",lineHeight:1.6}}>📌 Indiquez votre nom en référence.<br/>📌 Envoyez une capture par WhatsApp.</div>
                </div>
              )}

              {payMethod==="card"&&(
                <div style={{marginBottom:16}}>
                  <div style={{background:"linear-gradient(135deg,#0d1f45,#1a3a6e)",border:"1px solid rgba(232,184,75,.3)",borderRadius:14,padding:"18px 20px",marginBottom:16,position:"relative",overflow:"hidden"}}>
                    <div style={{position:"absolute",top:-20,right:-20,width:100,height:100,background:"rgba(232,184,75,.1)",borderRadius:"50%"}}/>
                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
                      <div style={{fontSize:9,color:"rgba(255,255,255,.5)",letterSpacing:"2px"}}>CARTE BANCAIRE</div>
                      <div style={{display:"flex",gap:3}}><div style={{width:22,height:14,borderRadius:11,background:"#eb001b"}}/><div style={{width:22,height:14,borderRadius:11,background:"#f79e1b",marginLeft:-8}}/></div>
                    </div>
                    <div style={{fontSize:15,fontWeight:700,color:"#fff",letterSpacing:"3px",marginBottom:14,fontFamily:"monospace"}}>{form.cardNum||"•••• •••• •••• ••••"}</div>
                    <div style={{display:"flex",justifyContent:"space-between"}}>
                      <div><div style={{fontSize:8,color:"rgba(255,255,255,.4)",marginBottom:2}}>TITULAIRE</div><div style={{fontSize:11,color:"#fff",fontWeight:600}}>{form.cardName||"VOTRE NOM"}</div></div>
                      <div><div style={{fontSize:8,color:"rgba(255,255,255,.4)",marginBottom:2}}>EXPIRATION</div><div style={{fontSize:11,color:"#fff",fontWeight:600}}>{form.cardExp||"MM/AA"}</div></div>
                    </div>
                  </div>
                  <div style={{display:"grid",gap:12}}>
                    {inp("Nom sur la carte *","cardName","PRÉNOM NOM")}
                    {inp("Numéro de carte *","cardNum","1234 5678 9012 3456","text",{format:formatCard,max:19})}
                    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
                      {inp("Expiration *","cardExp","MM/AA","text",{format:formatExp,max:5})}
                      {inp("CVV *","cardCvv","123","text",{max:4})}
                    </div>
                  </div>
                  <div style={{marginTop:10,fontSize:10,color:"#3a5a90"}}>🔒 Paiement sécurisé</div>
                </div>
              )}

              {payMethod==="moncash"&&(
                <div style={{background:"rgba(255,60,0,.08)",border:"1px solid rgba(255,60,0,.25)",borderRadius:12,padding:"16px 18px",marginBottom:16}}>
                  <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:10}}>
                    <img src={MONCASH_LOGO} alt="MonCash" style={{height:36,objectFit:"contain",borderRadius:6}}/>
                    <div><div style={{fontSize:13,fontWeight:800,color:"#fff"}}>Paiement via MonCash</div><div style={{fontSize:10,color:"#888"}}>Envoyez le montant exact</div></div>
                  </div>
                  <div style={{background:"#0d1f45",border:"1px solid #1e3560",borderRadius:9,padding:"10px 14px",marginBottom:10}}>
                    <div style={{fontSize:9,color:"#8aa0c8",marginBottom:3}}>Numéro MonCash destinataire</div>
                    <div style={{fontSize:22,fontWeight:900,color:"#ff6030",letterSpacing:"2px"}}>34504130</div>
                  </div>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
                    <span style={{fontSize:11,color:"#888"}}>Total ({totalItems} art.):</span>
                    <span style={{fontSize:20,fontWeight:900,color:"#e8b84b"}}>${total}</span>
                  </div>
                  <div style={{fontSize:10,color:"#8aa0c8",lineHeight:1.6}}>📌 Indiquez votre nom en référence.<br/>📌 Envoyez une capture par WhatsApp.</div>
                </div>
              )}

              {payMethod==="natcash"&&(
                <div style={{background:"rgba(0,180,255,.08)",border:"1px solid rgba(0,180,255,.25)",borderRadius:12,padding:"16px 18px",marginBottom:16}}>
                  <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:10}}>
                    <img src={NATCASH_LOGO} alt="NatCash" style={{height:36,objectFit:"contain",borderRadius:6}}/>
                    <div><div style={{fontSize:13,fontWeight:800,color:"#fff"}}>Paiement via NatCash</div><div style={{fontSize:10,color:"#888"}}>Envoyez le montant exact</div></div>
                  </div>
                  <div style={{background:"#0d1f45",border:"1px solid #1e3560",borderRadius:9,padding:"10px 14px",marginBottom:10}}>
                    <div style={{fontSize:9,color:"#8aa0c8",marginBottom:3}}>Numéro NatCash destinataire</div>
                    <div style={{fontSize:22,fontWeight:900,color:"#00b4ff",letterSpacing:"2px"}}>33596363</div>
                  </div>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
                    <span style={{fontSize:11,color:"#888"}}>Total ({totalItems} art.):</span>
                    <span style={{fontSize:20,fontWeight:900,color:"#e8b84b"}}>${total}</span>
                  </div>
                  <div style={{fontSize:10,color:"#8aa0c8",lineHeight:1.6}}>📌 Indiquez votre nom en référence.<br/>📌 Envoyez une capture par WhatsApp.</div>
                </div>
              )}

              {/* Récapitulatif */}
              <div style={{background:"#0a1835",border:"1px solid #1e3560",borderRadius:11,padding:"12px 14px",marginBottom:16}}>
                <div style={{fontSize:10,fontWeight:700,color:"#8aa0c8",textTransform:"uppercase",letterSpacing:"0.5px",marginBottom:8}}>Récapitulatif</div>
                {[
                  ["Client",`${form.firstName} ${form.lastName}`],
                  ["Téléphone",form.phone],
                  ["Adresse",`${form.address}${form.city?", "+form.city:""}, ${form.pays}`],
                  ["Articles",`${totalItems} produit${totalItems>1?"s":""}`],
                  ["Paiement",payMethod==="paypal"?"PayPal":payMethod==="card"?"Carte":payMethod==="moncash"?"MonCash":"NatCash"],
                  ["Total",`$${total}`],
                ].map(([k,v])=>(
                  <div key={k} style={{display:"flex",justifyContent:"space-between",fontSize:11,padding:"3px 0",borderBottom:"1px solid #162040"}}>
                    <span style={{color:"#8aa0c8"}}>{k}</span>
                    <span style={{color:k==="Total"?"#e8b84b":"#fff",fontWeight:k==="Total"?900:600,maxWidth:"60%",textAlign:"right",wordBreak:"break-word"}}>{v}</span>
                  </div>
                ))}
              </div>

              <div style={{display:"flex",gap:10}}>
                <button onClick={()=>setStep(1)} style={{flex:1,background:"#0a1835",border:"1px solid #1e3560",color:"#8aa0c8",borderRadius:11,padding:"12px",fontSize:13,fontWeight:700,cursor:"pointer"}}>← Retour</button>
                <button onClick={nextStep} style={{flex:2,background:"linear-gradient(135deg,#e8b84b,#f5d47a)",color:"#0d1f45",border:"none",borderRadius:11,padding:"12px",fontSize:13,fontWeight:900,cursor:"pointer"}}>
                  {payMethod==="paypal"&&"✅ J'ai envoyé via PayPal"}
                  {payMethod==="card"&&"🔒 Confirmer le paiement"}
                  {payMethod==="moncash"&&"✅ J'ai envoyé via MonCash"}
                  {payMethod==="natcash"&&"✅ J'ai envoyé via NatCash"}
                </button>
              </div>
            </div>
          )}

          {/* STEP 3 — SUCCESS */}
          {step===3&&(
            <div style={{textAlign:"center",padding:"10px 0 20px"}}>
              <div style={{fontSize:64,marginBottom:12}}>🎉</div>
              <h3 style={{fontSize:20,fontWeight:900,color:"#fff",marginBottom:6}}>Commande confirmée!</h3>
              <p style={{fontSize:12,color:"#8aa0c8",marginBottom:18}}>
                {form.firstName} {form.lastName}, votre commande de {totalItems} article{totalItems>1?"s":""} a été enregistrée.
              </p>
              <div style={{background:"#0a1835",border:"1px solid #1e3560",borderRadius:12,padding:"14px 16px",marginBottom:16,textAlign:"left"}}>
                <div style={{fontSize:10,fontWeight:800,color:"#e8b84b",marginBottom:10,textTransform:"uppercase",letterSpacing:"1px"}}>Articles commandés</div>
                {safeCart.map(item=>(
                  <div key={item.id} style={{display:"flex",gap:10,alignItems:"center",padding:"7px 0",borderBottom:"1px solid #1e3560"}}>
                    <div style={{width:36,height:36,borderRadius:7,overflow:"hidden",flexShrink:0}}><Img p={item} h={36} radius={7}/></div>
                    <div style={{flex:1}}>
                      <div style={{fontSize:11,fontWeight:600,color:"#fff",lineHeight:1.3}}>{item.name.substring(0,38)}…</div>
                      <div style={{fontSize:9,color:"#8aa0c8"}}>×{item.qty}</div>
                    </div>
                    <div style={{fontSize:12,fontWeight:800,color:"#e8b84b"}}>${((item.supplierPrice+Number(markup))*item.qty).toFixed(2)}</div>
                  </div>
                ))}
                <div style={{display:"flex",justifyContent:"space-between",marginTop:12,paddingTop:8,borderTop:"1px solid #1e3560"}}>
                  {[["📱",form.phone],["📍",`${form.pays}${form.city?" / "+form.city:""}`],["💳",payMethod==="paypal"?"PayPal":payMethod==="card"?"Carte":payMethod==="moncash"?"MonCash":"NatCash"]].map(([k,v])=>(
                    <div key={k} style={{textAlign:"center"}}>
                      <div style={{fontSize:14}}>{k}</div>
                      <div style={{fontSize:9,fontWeight:700,color:"#d4e4ff",marginTop:2,maxWidth:90}}>{v}</div>
                    </div>
                  ))}
                </div>
                <div style={{textAlign:"center",marginTop:12,paddingTop:10,borderTop:"1px solid #1e3560"}}>
                  <div style={{fontSize:11,color:"#8aa0c8"}}>Total payé</div>
                  <div style={{fontSize:26,fontWeight:900,color:"#e8b84b"}}>${total}</div>
                </div>
              </div>
              <div style={{background:"rgba(232,184,75,.07)",border:"1px solid rgba(232,184,75,.2)",borderRadius:10,padding:"12px",marginBottom:16,fontSize:11,color:"#e8b84b",lineHeight:1.7}}>
                📦 Livraison estimée: 5-10 jours ouvrables<br/>
                📞 Vous serez contacté(e) au {form.phone} pour confirmation
              </div>
              <a href={`https://wa.me/${WHATSAPP_NUMBER}?text=Bonjour%20ISADROP!%20Commande%20de%20${form.firstName}%20${form.lastName}%20-%20${totalItems}%20article(s)%20-%20Total:%20$${total}`}
                target="_blank" rel="noopener noreferrer"
                style={{display:"flex",alignItems:"center",justifyContent:"center",gap:8,background:"#25d366",color:"#fff",borderRadius:11,padding:"12px",fontSize:13,fontWeight:800,textDecoration:"none",marginBottom:12}}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.122 1.532 5.856L.057 23.57a.5.5 0 0 0 .613.613l5.714-1.475A11.952 11.952 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.891 0-3.66-.524-5.17-1.434l-.371-.22-3.793.979.999-3.665-.241-.385A9.96 9.96 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/></svg>
                Confirmer via WhatsApp
              </a>
              <button onClick={onClose}
                style={{background:"linear-gradient(135deg,#e8b84b,#f5d47a)",color:"#0d1f45",border:"none",borderRadius:11,padding:"12px 32px",fontSize:14,fontWeight:900,cursor:"pointer",width:"100%"}}>
                Continuer mes achats
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}


// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [tab, setTab] = useState("store");
  const [markup, setMarkup] = useState(MARKUP);
  const [selected, setSelected] = useState(null);
  const [filterCat, setFilterCat] = useState("Tous");
  const [search, setSearch] = useState("");
  const [sideSearch, setSideSearch] = useState("");
  const [sideExp, setSideExp] = useState({ cats:true, sups:true });
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [orderProduct, setOrderProduct] = useState(null);
  const [cart, setCart] = useState([]);
  const [products, setProducts] = useState(PRODUCTS.map(p => ({...p})));
  const [adminUnlocked, setAdminUnlocked] = useState(false);
  const [adminPass, setAdminPass] = useState("");
  const [adminPassErr, setAdminPassErr] = useState(false);
  const [adminSection, setAdminSection] = useState("products");
  const [editingProduct, setEditingProduct] = useState(null);
  const [newProduct, setNewProduct] = useState(null);
  const [storeInfo, setStoreInfo] = useState({
    name: "ISADROP", tagline: "Smart Dropshipping",
    whatsapp: WHATSAPP_NUMBER, email: STORE_EMAIL,
    markup: MARKUP,
    banner: "🔥 Livraison rapide partout en Haïti — Paiement MonCash & NatCash acceptés !",
  });
  const [orders, setOrders] = useState([
    { id:"#ISA-4021", customer:"Amira K.", product:"TWS Earbuds Pro X5", qty:1, sale:13.50, revenue:5, supplier:"AliExpress", status:"Livré", date:"2026-05-30", pay:"Carte" },
    { id:"#ISA-4020", customer:"Karim B.", product:"Smartwatch Ultra", qty:1, sale:19, revenue:5, supplier:"AliExpress", status:"En transit", date:"2026-05-31", pay:"PayPal" },
    { id:"#ISA-4019", customer:"Sara H.", product:"Masque LED Thérapie", qty:2, sale:46, revenue:10, supplier:"Amazon", status:"Confirmé", date:"2026-06-01", pay:"Livraison" },
    { id:"#ISA-4018", customer:"Mehdi O.", product:"Sérum Niacinamide", qty:3, sale:28.5, revenue:15, supplier:"Alibaba", status:"En attente", date:"2026-06-02", pay:"PayPal" },
  ]);

  const cats = ["Tous", ...new Set(products.map(p => p.category))];
  const myRevenue = orders.reduce((s, o) => s + o.revenue, 0);

  const filtered = products.filter(p => {
    const cat = filterCat === "Tous" || p.category === filterCat;
    const q = search.toLowerCase();
    const txt = !q || p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) ||
      (p.tags||[]).some(t => t.includes(q)) || (SUPPLIERS[p.supplier]?.name||"").toLowerCase().includes(q);
    return cat && txt;
  });

  const sideCats = cats.filter(c => !sideSearch || c.toLowerCase().includes(sideSearch.toLowerCase()));
  const sideSups = Object.entries(SUPPLIERS).filter(([k, v]) =>
    !sideSearch || v.name.toLowerCase().includes(sideSearch.toLowerCase()));

  function handleOrder(info) {
    const { firstName, lastName, payMethod, total, cart: orderCart } = info;
    const items = orderCart || [];
    const totalQty = items.reduce((s,i)=>s+i.qty,0);
    const rev = Number(markup) * totalQty;
    const payLabel = payMethod==="paypal"?"PayPal":payMethod==="card"?"Carte":payMethod==="moncash"?"MonCash":"NatCash";
    const productNames = items.map(i=>`${i.name.substring(0,20)} x${i.qty}`).join(", ");
    setOrders(prev => [{
      id:`#ISA-${4030+prev.length}`, customer:`${firstName} ${lastName}`,
      product: productNames, qty:totalQty, sale:parseFloat(total), revenue:rev,
      supplier: items.length > 0 ? SUPPLIERS[items[0].supplier]?.name || "–" : "–",
      status:"En attente", date:new Date().toISOString().slice(0,10), pay:payLabel
    }, ...prev]);
    setCart([]);
  }

  const [cartAnim, setCartAnim] = useState(false);

  function addToCart(p) {
    setCart(prev => {
      const ex = prev.find(i => i.id===p.id);
      if (ex) return prev.map(i => i.id===p.id ? {...i, qty:i.qty+1} : i);
      return [...prev, {...p, qty:1}];
    });
    setCartAnim(true);
    setTimeout(() => setCartAnim(false), 400);
  }
  function removeFromCart(id) { setCart(prev => prev.filter(i => i.id!==id)); }
  function cartTotal() { return cart.reduce((s,i) => s + (i.supplierPrice+Number(markup))*i.qty, 0).toFixed(2); }

  const ADMIN_PASSWORD = "isadrop2026";

  const navItems = [
    { id:"store",     icon:"🛍️", label:"Boutique" },
    { id:"cart",      icon:"🛒", label:"Panier", badge:cart.reduce((s,i)=>s+i.qty,0)||null },
    { id:"tracking",  icon:"📍", label:"Suivi commande" },
    { id:"dashboard", icon:"◈",  label:"Dashboard" },
    { id:"orders",    icon:"📦", label:"Commandes", badge:orders.filter(o=>o.status==="En attente").length },
    { id:"suppliers", icon:"🤝", label:"Affiliations" },
    { id:"about",     icon:"ℹ️", label:"À propos" },
    { id:"settings",  icon:"⚙️", label:"Paramètres" },
    { id:"admin",     icon:"🔐", label:"Admin" },
  ];

  const STATUS_COLORS = {
    "Livré":      { bg:"#d1fae5", txt:"#065f46", dot:"#e8b84b" },
    "En transit": { bg:"#dbeafe", txt:"#1e40af", dot:"#3b82f6" },
    "Confirmé":   { bg:"#dbeafe", txt:"#1e40af", dot:"#3b82f6" },
    "En attente": { bg:"#fef3c7", txt:"#92400e", dot:"#f59e0b" },
  };

  return (
    <div style={{ fontFamily:"'Outfit',sans-serif", background:"#0d1f45", minHeight:"100vh", color:"#d4e4ff" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&display=swap');
        *{box-sizing:border-box;margin:0;padding:0}
        ::-webkit-scrollbar{width:4px}::-webkit-scrollbar-thumb{background:#1e3560;border-radius:4px}
        .btn{transition:all .18s;cursor:pointer;border:none}
        .btn:hover{filter:brightness(1.13);transform:scale(1.02)}
        .card{transition:all .22s;cursor:pointer}
        .card:hover{transform:translateY(-5px);box-shadow:0 18px 44px rgba(232,184,75,.22)!important}
        .card:hover .prod-img img{transform:scale(1.07)}
        .prod-img img{transition:transform .3s}
        .glow{animation:glow 2.5s infinite alternate}
        @keyframes glow{from{box-shadow:0 0 8px rgba(232,184,75,.35)}to{box-shadow:0 0 24px rgba(232,184,75,.6)}}
        .fade-in{animation:fadeIn .28s ease}
        @keyframes fadeIn{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}
        input:focus,select:focus{outline:none;border-color:#e8b84b!important;box-shadow:0 0 0 3px rgba(232,184,75,.18)}
        .sl{transition:all .15s;cursor:pointer;border:none;background:none;width:100%;text-align:left}
        .sl:hover{background:rgba(232,184,75,.12)!important;color:#f5d47a!important}
        .sscroll{overflow-y:auto;overflow-x:hidden}
        .sscroll::-webkit-scrollbar{width:2px}
        .sidebar{transition:width .25s cubic-bezier(.4,0,.2,1),opacity .2s}
        .sidebar-content{transition:opacity .2s}
        .cart-pulse{animation:cartPulse .4s ease}
        @keyframes cartPulse{0%{transform:scale(1)}50%{transform:scale(1.3)}100%{transform:scale(1)}}
      `}</style>

      {/* ── TOP CART BAR ── */}
      <div style={{ position:"fixed", top:0, left:sidebarOpen?230:56, right:0, height:52, background:"#0a1835", borderBottom:"1px solid #1e3560", zIndex:190, display:"flex", alignItems:"center", justifyContent:"flex-end", padding:"0 28px", gap:14, transition:"left .25s cubic-bezier(.4,0,.2,1)" }}>
        {/* Search bar in top */}
        <div style={{ position:"relative", flex:1, maxWidth:500 }}>
          <span style={{ position:"absolute", left:12, top:"50%", transform:"translateY(-50%)", fontSize:13, color:"#3a5a90" }}>🔍</span>
          <input value={search} onChange={e => { setSearch(e.target.value); if(e.target.value){setTab("store");setSelected(null);setFilterCat("Tous");} }}
            placeholder="Rechercher produit, catégorie..."
            style={{ width:"100%", background:"#132040", border:"1.5px solid #1e3560", borderRadius:10, padding:"8px 12px 8px 34px", fontSize:12, color:"#fff", fontFamily:"inherit" }}/>
          {search && <button className="btn" onClick={() => setSearch("")}
            style={{ position:"absolute", right:8, top:"50%", transform:"translateY(-50%)", background:"#1e3560", color:"#7090c0", border:"none", borderRadius:5, padding:"2px 6px", fontSize:11 }}>✕</button>}
        </div>
        {/* Cart icon button */}
        <button className={`btn${cartAnim?" cart-pulse":""}`} onClick={() => { setTab("cart"); setSelected(null); }}
          style={{ position:"relative", background: tab==="cart" ? "rgba(232,184,75,.2)" : "#132040", border:`2px solid ${tab==="cart"?"#e8b84b":"#1e3560"}`, borderRadius:12, padding:"7px 14px", display:"flex", alignItems:"center", gap:8, cursor:"pointer" }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={tab==="cart"?"#e8b84b":"#8aa0c8"} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
          </svg>
          {cart.reduce((s,i)=>s+i.qty,0) > 0 && (
            <span style={{ position:"absolute", top:-6, right:-6, background:"#e8b84b", color:"#0d1f45", fontSize:10, fontWeight:900, borderRadius:"50%", width:20, height:20, display:"flex", alignItems:"center", justifyContent:"center" }}>
              {cart.reduce((s,i)=>s+i.qty,0)}
            </span>
          )}
          {cart.reduce((s,i)=>s+i.qty,0) > 0 && (
            <span style={{ fontSize:11, fontWeight:800, color:"#e8b84b" }}>${cartTotal()}</span>
          )}
        </button>
      </div>

      {/* ── SIDEBAR ── */}
      <div className="sidebar" style={{ position:"fixed", top:0, left:0, width:sidebarOpen?230:56, height:"100vh", background:"#091428", borderRight:"1px solid #1e3560", display:"flex", flexDirection:"column", zIndex:200, overflow:"hidden" }}>
        <div style={{ padding:"18px 16px 12px", borderBottom:"1px solid #1e3560", flexShrink:0, display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          {sidebarOpen && <Logo size={28}/>}
          <button onClick={() => setSidebarOpen(o => !o)}
            style={{ background:"rgba(232,184,75,.12)", border:"1px solid rgba(232,184,75,.25)", color:"#e8b84b", borderRadius:8, width:28, height:28, cursor:"pointer", fontSize:16, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, marginLeft:sidebarOpen?8:0, transition:"all .2s" }}
            title={sidebarOpen?"Réduire":"Ouvrir"}>
            {sidebarOpen ? "‹" : "›"}
          </button>
        </div>

        <div className="sidebar-content" style={{ opacity:sidebarOpen?1:0, pointerEvents:sidebarOpen?"auto":"none", display:"flex", flexDirection:"column", flex:1, overflow:"hidden" }}>
        <div style={{ padding:"8px 10px", borderBottom:"1px solid #1e3560", flexShrink:0 }}>
          <div style={{ position:"relative" }}>
            <span style={{ position:"absolute", left:8, top:"50%", transform:"translateY(-50%)", fontSize:11, color:"#3a5a90" }}>🔍</span>
            <input value={sideSearch} onChange={e => setSideSearch(e.target.value)} placeholder="Filtrer le menu..."
              style={{ width:"100%", background:"#132040", border:"1px solid #1e3560", borderRadius:7, padding:"6px 8px 6px 24px", fontSize:11, color:"#ccc", fontFamily:"inherit" }}/>
          </div>
        </div>
        <div style={{ padding:"7px 7px 0", flexShrink:0 }}>
          {navItems.map(n => (
            <button key={n.id} className="sl btn" onClick={() => { setTab(n.id); setSelected(null); setSearch(""); }}
              style={{ display:"flex", alignItems:"center", gap:8, padding:"8px 10px", borderRadius:9, marginBottom:2,
                color:tab===n.id?"#0d1f45":"#8aa0c8",
                background:tab===n.id?"linear-gradient(135deg,#e8b84b,#f5d47a)":"transparent",
                border:tab===n.id?"1px solid #e8b84b":"1px solid transparent",
                fontWeight:tab===n.id?800:400, fontSize:12 }}>
              <span style={{ fontSize:13 }}>{n.icon}</span>
              <span style={{ flex:1 }}>{n.label}</span>
              {n.badge > 0 && <span style={{ background:"#e8b84b", color:"#0d1f45", fontSize:9, fontWeight:900, borderRadius:20, padding:"2px 6px" }}>{n.badge}</span>}
            </button>
          ))}
        </div>
        <div style={{ margin:"7px 12px", borderTop:"1px solid #1e3560", flexShrink:0 }}/>
        <div className="sscroll" style={{ flex:1, paddingBottom:8 }}>
          {(!sideSearch || sideCats.length > 0) && (
            <div>
              <button className="sl btn" onClick={() => setSideExp(p=>({...p,cats:!p.cats}))}
                style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"6px 14px", color:"#5a7ab0", fontSize:9, fontWeight:700, letterSpacing:"1px", textTransform:"uppercase" }}>
                <span>📂 Catégories ({cats.length-1})</span>
                <span style={{ transform:sideExp.cats?"rotate(90deg)":"rotate(0deg)", transition:"transform .2s", fontSize:12 }}>›</span>
              </button>
              {sideExp.cats && sideCats.map(c => (
                <button key={c} className="sl btn" onClick={() => { setFilterCat(c); setTab("store"); setSelected(null); setSearch(""); }}
                  style={{ display:"flex", alignItems:"center", gap:7, padding:"6px 14px 6px 20px",
                    color:filterCat===c&&tab==="store"?"#f5d47a":"#8aa0c8",
                    background:filterCat===c&&tab==="store"?"rgba(232,184,75,.12)":"transparent",
                    fontSize:11, borderRadius:7, marginBottom:1 }}>
                  <span style={{ width:4, height:4, borderRadius:"50%", background:filterCat===c?"#e8b84b":"#2a4070", flexShrink:0 }}/>
                  <span style={{ flex:1 }}>{c}</span>
                  <span style={{ fontSize:9, color:"#3a5a90" }}>{PRODUCTS.filter(p=>c==="Tous"||p.category===c).length}</span>
                </button>
              ))}
            </div>
          )}
          <div style={{ margin:"6px 12px", borderTop:"1px solid #1e3560" }}/>
          {(!sideSearch || sideSups.length > 0) && (
            <div>
              <button className="sl btn" onClick={() => setSideExp(p=>({...p,sups:!p.sups}))}
                style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"6px 14px", color:"#5a7ab0", fontSize:9, fontWeight:700, letterSpacing:"1px", textTransform:"uppercase" }}>
                <span>🤝 Affiliés ({Object.keys(SUPPLIERS).length})</span>
                <span style={{ transform:sideExp.sups?"rotate(90deg)":"rotate(0deg)", transition:"transform .2s", fontSize:12 }}>›</span>
              </button>
              {sideExp.sups && sideSups.map(([k,s]) => (
                <button key={k} className="sl btn" onClick={() => { setTab("suppliers"); setSideSearch(""); }}
                  style={{ display:"flex", alignItems:"center", gap:7, padding:"6px 14px 6px 20px", color:"#8aa0c8", fontSize:11, borderRadius:7, marginBottom:1 }}>
                  <span style={{ fontSize:12 }}>{s.logo}</span>
                  <span style={{ color:"#c0d0e8", fontWeight:600, flex:1 }}>{s.name}</span>
                  <span style={{ fontSize:9, color:"#e8b84b", background:"rgba(232,184,75,.1)", padding:"1px 5px", borderRadius:7, fontWeight:700 }}>{s.commission}</span>
                </button>
              ))}
            </div>
          )}
          {!sideSearch && <>
            <div style={{ margin:"6px 12px", borderTop:"1px solid #1e3560" }}/>
            <div style={{ padding:"6px 14px", color:"#5a7ab0", fontSize:9, fontWeight:700, letterSpacing:"1px", textTransform:"uppercase" }}>🔥 Recherches rapides</div>
            {["smartwatch","beauté","yoga","led","gps","sans fil","mode"].map(tag => (
              <button key={tag} className="sl btn" onClick={() => { setSearch(tag); setTab("store"); setSelected(null); setFilterCat("Tous"); }}
                style={{ padding:"5px 14px 5px 20px", fontSize:10, color:"#3a5a90", borderRadius:7, marginBottom:1 }}>
                # {tag}
              </button>
            ))}
          </>}
        </div>
        <div style={{ padding:"8px 8px 14px", borderTop:"1px solid #1e3560", flexShrink:0 }}>
          <div style={{ background:"linear-gradient(135deg,rgba(232,184,75,.15),rgba(26,58,110,.3))", border:"1px solid rgba(232,184,75,.3)", borderRadius:9, padding:"10px 12px" }}>
            <div style={{ fontSize:8, color:"#e8b84b", fontWeight:700, letterSpacing:"1px", textTransform:"uppercase", marginBottom:3 }}>Mes gains</div>
            <div style={{ fontSize:19, fontWeight:900, color:"#fff" }}>${myRevenue} <span style={{ fontSize:9, color:"#e8b84b" }}>USD</span></div>
            <div style={{ fontSize:9, color:"#8aa0c8", marginTop:1 }}>+${markup} / commande</div>
          </div>
        </div>
        </div>
      </div>

      {/* ── MAIN ── */}
      <div style={{ marginLeft:sidebarOpen?230:56, paddingTop:72, padding:"72px 26px 26px", minHeight:"100vh", transition:"margin-left .25s cubic-bezier(.4,0,.2,1)" }}>

        {/* ══ STORE ══ */}
        {tab==="store" && !selected && (
          <div className="fade-in">
            {!search && (
              <div style={{ background:"linear-gradient(135deg,#0d1f45,#0f2850,#091428)", borderRadius:16, padding:"24px 32px", marginBottom:20, position:"relative", overflow:"hidden" }}>
                <div style={{ position:"absolute", top:-40, right:-30, width:200, height:200, background:"rgba(232,184,75,.07)", borderRadius:"50%", filter:"blur(40px)", pointerEvents:"none" }}/>
                <h2 style={{ fontSize:22, fontWeight:900, color:"#fff", marginBottom:6 }}>
                  Produits Tendance <span style={{ background:"linear-gradient(90deg,#e8b84b,#f5d47a)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>2026</span>
                </h2>
                <p style={{ color:"#8aa0c8", fontSize:11, marginBottom:12 }}>
                  {PRODUCTS.length} produits sourcés — Amazon • SHEIN • Alibaba • AliExpress • Temu • DHgate • CJ Drop • Spocket
                </p>
                <div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>
                  {Object.values(SUPPLIERS).map(s => (
                    <span key={s.name} style={{ background:`${s.color}18`, border:`1px solid ${s.color}28`, color:"#aaa", fontSize:10, padding:"2px 9px", borderRadius:14 }}>
                      {s.logo} {s.name}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {/* Category pills */}
            <div style={{ display:"flex", gap:6, marginBottom:16, overflowX:"auto", paddingBottom:3 }}>
              {cats.map(c => (
                <button key={c} className="btn" onClick={() => setFilterCat(c)}
                  style={{ padding:"4px 13px", borderRadius:16, fontSize:10, fontWeight:600, whiteSpace:"nowrap",
                    border:"1px solid", borderColor:filterCat===c?"#e8b84b":"#1e3560",
                    background:filterCat===c?"rgba(232,184,75,.18)":"#132040",
                    color:filterCat===c?"#f5d47a":"#8aa0c8" }}>
                  {c} {filterCat===c && `(${filtered.length})`}
                </button>
              ))}
            </div>
            {filtered.length === 0 ? (
              <div style={{ textAlign:"center", padding:"60px 0", color:"#3a5a90" }}>
                <div style={{ fontSize:44, marginBottom:10 }}>🔍</div>
                <div style={{ fontSize:15, fontWeight:600 }}>Aucun produit trouvé</div>
              </div>
            ) : (
              <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:14 }}>
                {filtered.map(p => {
                  const sp = SUPPLIERS[p.supplier];
                  const price = (p.supplierPrice + Number(markup)).toFixed(2);
                  return (
                    <div key={p.id} className="card" onClick={() => setSelected(p)}
                      style={{ background:"#112050", border:"1px solid #1e3a70", borderRadius:14, overflow:"hidden", position:"relative" }}>
                      <div style={{ position:"absolute", top:8, right:8, zIndex:2, background:`${sp.color}ee`, color:"#fff", fontSize:8, fontWeight:800, borderRadius:6, padding:"2px 6px" }}>
                        {sp.logo} {sp.name}
                      </div>
                      {p.trending && (
                        <div style={{ position:"absolute", top:8, left:8, zIndex:2, background:"#e8b84b", color:"#0d1f45", fontSize:8, fontWeight:800, borderRadius:16, padding:"2px 7px" }}>
                          {p.badge}
                        </div>
                      )}
                      <div className="prod-img" style={{ height:155, overflow:"hidden", position:"relative" }}>
                        <Img p={p} h={155}/>
                        <div style={{ position:"absolute", bottom:6, right:7, background:"rgba(0,0,0,.7)", backdropFilter:"blur(5px)", borderRadius:10, padding:"2px 7px", fontSize:9, color:"#ffd700", fontWeight:700 }}>
                          📈 {p.trendScore}%
                        </div>
                      </div>
                      <div style={{ padding:"11px 12px 13px" }}>
                        <div style={{ fontSize:8, color:"#e8b84b", fontWeight:700, marginBottom:3, textTransform:"uppercase" }}>{p.category}</div>
                        <div style={{ fontSize:11, fontWeight:700, color:"#fff", marginBottom:6, lineHeight:1.3, minHeight:28 }}>{p.name}</div>
                        <div style={{ display:"flex", alignItems:"center", gap:5, marginBottom:7 }}>
                          <span style={{ fontSize:14, fontWeight:900, color:"#fff" }}>${price}</span>
                          <span style={{ fontSize:9, color:"#3a5a90", textDecoration:"line-through" }}>${p.supplierPrice}</span>
                          <span style={{ fontSize:8, color:"#e8b84b", background:"rgba(232,184,75,.1)", padding:"2px 5px", borderRadius:6, fontWeight:700 }}>+${markup}</span>
                        </div>
                        <div style={{ display:"flex", justifyContent:"space-between", fontSize:9, color:"#3a5a90", marginBottom:9 }}>
                          <span>⭐ {p.rating}</span>
                          <span>🛒 {(p.sales/1000).toFixed(0)}k vendus</span>
                        </div>
                        <div style={{ display:"flex", gap:6 }}>
                        <button className="btn" onClick={e => { e.stopPropagation(); addToCart(p); }}
                          style={{ flex:1, background:"#0b2a14", border:"1px solid #e8b84b55", color:"#e8b84b", borderRadius:8, padding:"7px", fontSize:11, fontWeight:700 }}>
                          + Panier
                        </button>
                        <button className="btn" onClick={e => { e.stopPropagation(); setOrderProduct(p); }}
                          style={{ flex:1, background:"linear-gradient(135deg,#e8b84b,#f5d47a)", color:"#0d1f45", borderRadius:8, padding:"7px", fontSize:11, fontWeight:700 }}>
                          🛒 Cmd
                        </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ══ PRODUCT DETAIL ══ */}
        {tab==="store" && selected && (() => {
          const p = selected;
          const sp = SUPPLIERS[p.supplier];
          const price = (p.supplierPrice + Number(markup)).toFixed(2);
          return (
            <div className="fade-in">
              <button className="btn" onClick={() => setSelected(null)}
                style={{ background:"#132040", border:"1px solid #1e3560", color:"#888", borderRadius:8, padding:"6px 15px", fontSize:12, marginBottom:20 }}>
                ← Retour
              </button>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:26 }}>
                <div>
                  <div style={{ borderRadius:16, overflow:"hidden", height:320, marginBottom:10, position:"relative" }}>
                    <Img p={p} h={320} radius={16}/>
                    <div style={{ position:"absolute", top:12, right:12, background:`${sp.color}ee`, color:"#fff", fontSize:10, fontWeight:800, borderRadius:8, padding:"3px 10px" }}>{sp.logo} {sp.name}</div>
                    {p.trending && <div style={{ position:"absolute", top:12, left:12, background:"#e8b84b", color:"#0d1f45", fontSize:9, fontWeight:800, borderRadius:16, padding:"3px 10px" }}>{p.badge}</div>}
                    <div style={{ position:"absolute", bottom:10, right:10, background:"rgba(0,0,0,.75)", backdropFilter:"blur(8px)", borderRadius:8, padding:"4px 10px", fontSize:10, color:"#ffd700" }}>
                      📈 {p.trendScore}%
                    </div>
                  </div>
                  <a href={p.affiliateLink} target="_blank" rel="noopener noreferrer"
                    style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:7, background:`${sp.color}14`, border:`1px solid ${sp.color}28`, borderRadius:9, padding:"10px", fontSize:11, fontWeight:700, textDecoration:"none", color:sp.color=="#000000"?"#ccc":sp.color }}>
                    {sp.logo} Voir sur {sp.name} ↗
                  </a>
                </div>
                <div>
                  <div style={{ fontSize:9, color:"#e8b84b", fontWeight:700, textTransform:"uppercase", letterSpacing:"1px", marginBottom:5 }}>{p.category}</div>
                  <h1 style={{ fontSize:19, fontWeight:900, color:"#fff", marginBottom:9, lineHeight:1.25 }}>{p.name}</h1>
                  <div style={{ display:"flex", alignItems:"center", gap:7, marginBottom:14 }}>
                    {[...Array(5)].map((_,i) => <span key={i} style={{ color:i<Math.floor(p.rating)?"#ffd700":"#222", fontSize:12 }}>★</span>)}
                    <span style={{ fontSize:11, color:"#777799" }}>{p.rating} ({p.reviews.toLocaleString()} avis)</span>
                  </div>
                  <div style={{ background:"linear-gradient(135deg,rgba(26,58,110,.1),rgba(26,111,212,.05))", border:"1px solid rgba(26,58,110,.2)", borderRadius:11, padding:"13px 15px", marginBottom:14 }}>
                    <div style={{ display:"flex", alignItems:"flex-end", gap:8, marginBottom:6 }}>
                      <span style={{ fontSize:28, fontWeight:900, color:"#fff" }}>${price}</span>
                      <span style={{ fontSize:13, color:"#3a5a90", textDecoration:"line-through", marginBottom:3 }}>${p.supplierPrice}</span>
                    </div>
                    <div style={{ display:"flex", gap:6 }}>
                      <span style={{ background:"rgba(232,184,75,.14)", color:"#e8b84b", fontSize:10, fontWeight:700, padding:"2px 8px", borderRadius:12 }}>✓ Marge: +${markup}</span>
                      <span style={{ background:"rgba(239,68,68,.1)", color:"#ef4444", fontSize:10, fontWeight:700, padding:"2px 8px", borderRadius:12 }}>Source: ${p.supplierPrice}</span>
                    </div>
                  </div>
                  <p style={{ color:"#8aa0c8", fontSize:12, lineHeight:1.7, marginBottom:14 }}>{p.description}</p>
                  <div style={{ display:"flex", flexWrap:"wrap", gap:5, marginBottom:14 }}>
                    {p.features.map(f => <span key={f} style={{ background:"#132040", border:"1px solid #1e3560", color:"#aaa", fontSize:10, padding:"3px 9px", borderRadius:14 }}>✓ {f}</span>)}
                  </div>
                  <div style={{ background:"#132040", border:"1px solid #1e3560", borderRadius:10, padding:"12px 13px", marginBottom:14 }}>
                    <div style={{ fontSize:9, fontWeight:700, color:"#fff", marginBottom:7, textTransform:"uppercase" }}>Spécifications</div>
                    {Object.entries(p.specs).map(([k,v]) => (
                      <div key={k} style={{ display:"flex", justifyContent:"space-between", fontSize:10, padding:"3px 0", borderBottom:"1px solid #162040" }}>
                        <span style={{ color:"#3a5a90" }}>{k}</span><span style={{ color:"#ccc", fontWeight:600 }}>{v}</span>
                      </div>
                    ))}
                  </div>
                  <div style={{ display:"flex", gap:5, flexWrap:"wrap", marginBottom:16 }}>
                    {p.tags.map(t => <span key={t} onClick={() => { setSearch(t); setSelected(null); }} style={{ background:"rgba(26,58,110,.08)", border:"1px solid #1e3560", color:"#8aa0c8", fontSize:9, padding:"2px 8px", borderRadius:11, cursor:"pointer" }}>#{t}</span>)}
                  </div>
                  <button className="btn glow" onClick={() => setOrderProduct(p)}
                    style={{ width:"100%", background:"linear-gradient(135deg,#e8b84b,#f5d47a)", color:"#0d1f45", borderRadius:11, padding:"12px", fontSize:14, fontWeight:900 }}>
                    🛒 Commander — ${price}
                  </button>
                </div>
              </div>
            </div>
          );
        })()}

        {/* ══ DASHBOARD ══ */}
        {tab==="dashboard" && (
          <div className="fade-in">
            <h1 style={{ fontSize:21, fontWeight:900, color:"#fff", marginBottom:4 }}>Tableau de bord</h1>
            <p style={{ color:"#8aa0c8", fontSize:12, marginBottom:20 }}>Vue d'ensemble de vos performances</p>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:13, marginBottom:20 }}>
              {[
                { label:"Mes revenus", v:`$${myRevenue}`, icon:"💰", sub:`+$${markup}/cmd`, c:"#e8b84b" },
                { label:"Commandes", v:orders.length, icon:"📦", sub:`${orders.filter(o=>o.status==="En attente").length} en attente`, c:"#e8b84b" },
                { label:"Produits", v:PRODUCTS.length, icon:"🛍️", sub:`${PRODUCTS.filter(p=>p.trending).length} tendance`, c:"#1a6fd4" },
                { label:"Affiliés", v:Object.keys(SUPPLIERS).length, icon:"🤝", sub:"Tous actifs", c:"#f59e0b" },
              ].map((s,i) => (
                <div key={i} style={{ background:"#132040", border:"1px solid #1e3560", borderRadius:13, padding:"15px 16px" }}>
                  <div style={{ display:"flex", justifyContent:"space-between", marginBottom:7 }}>
                    <span style={{ fontSize:22 }}>{s.icon}</span>
                    <span style={{ fontSize:9, color:s.c, background:`${s.c}15`, padding:"2px 6px", borderRadius:14, fontWeight:700 }}>{s.sub}</span>
                  </div>
                  <div style={{ fontSize:22, fontWeight:900, color:"#fff" }}>{s.v}</div>
                  <div style={{ fontSize:10, color:"#3a5a90", marginTop:2 }}>{s.label}</div>
                </div>
              ))}
            </div>
            <div style={{ background:"#132040", border:"1px solid #1e3560", borderRadius:15, padding:20 }}>
              <h3 style={{ fontSize:12, fontWeight:700, color:"#fff", marginBottom:14 }}>🔥 Top produits par tendance</h3>
              {[...PRODUCTS].sort((a,b)=>b.trendScore-a.trendScore).slice(0,8).map((p,i) => {
                const sp = SUPPLIERS[p.supplier];
                return (
                  <div key={p.id} style={{ display:"flex", alignItems:"center", gap:10, padding:"8px 0", borderBottom:i<7?"1px solid #1a2850":"none", cursor:"pointer" }}
                    onClick={() => { setSelected(p); setTab("store"); }}>
                    <span style={{ fontSize:11, fontWeight:900, color:["#ffd700","#c0c0c0","#cd7f32"][i]||"#333", width:16 }}>#{i+1}</span>
                    <div style={{ width:30, height:30, borderRadius:7, overflow:"hidden", flexShrink:0 }}><Img p={p} h={30}/></div>
                    <div style={{ flex:1 }}>
                      <div style={{ fontSize:11, fontWeight:600, color:"#fff" }}>{p.name.substring(0,28)}…</div>
                      <div style={{ fontSize:9, color:"#3a5a90" }}>{sp.logo} {sp.name}</div>
                    </div>
                    <div style={{ width:55, height:3, background:"#0a1835", borderRadius:3, overflow:"hidden" }}>
                      <div style={{ height:"100%", width:`${p.trendScore}%`, background:"linear-gradient(90deg,#e8b84b,#f5d47a)" }}/>
                    </div>
                    <span style={{ fontSize:10, color:"#1a6fd4", fontWeight:700, width:22 }}>{p.trendScore}</span>
                    <span style={{ fontSize:11, fontWeight:700, color:"#e8b84b" }}>+${markup}</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ══ ORDERS ══ */}
        {tab==="orders" && (
          <div className="fade-in">
            <h1 style={{ fontSize:21, fontWeight:900, color:"#fff", marginBottom:4 }}>Commandes</h1>
            <p style={{ color:"#8aa0c8", fontSize:12, marginBottom:20 }}>Toutes les commandes avec modes de paiement</p>
            <div style={{ background:"#132040", border:"1px solid #1e3560", borderRadius:15, overflow:"hidden" }}>
              <table style={{ width:"100%", borderCollapse:"collapse" }}>
                <thead>
                  <tr style={{ background:"#0a1835", borderBottom:"1px solid #1e3560" }}>
                    {["ID","Client","Produit","Qté","Total","Marge","Paiement","Fournisseur","Statut"].map(h => (
                      <th key={h} style={{ padding:"10px 12px", textAlign:"left", fontSize:9, fontWeight:700, color:"#333355", letterSpacing:"0.5px", textTransform:"uppercase" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {orders.map((o,i) => {
                    const sc = STATUS_COLORS[o.status]||{};
                    return (
                      <tr key={i} style={{ borderBottom:"1px solid #162040" }}>
                        <td style={{ padding:"11px 12px", fontSize:10, fontWeight:700, color:"#e8b84b" }}>{o.id}</td>
                        <td style={{ padding:"11px 12px", fontSize:11, color:"#ddd" }}>{o.customer}</td>
                        <td style={{ padding:"11px 12px", fontSize:10, color:"#888" }}>{o.product.substring(0,18)}…</td>
                        <td style={{ padding:"11px 12px", fontSize:11, color:"#ddd" }}>×{o.qty}</td>
                        <td style={{ padding:"11px 12px", fontSize:11, fontWeight:700, color:"#fff" }}>${o.sale}</td>
                        <td style={{ padding:"11px 12px" }}><span style={{ color:"#e8b84b", fontWeight:900, fontSize:12 }}>+${o.revenue}</span></td>
                        <td style={{ padding:"11px 12px" }}>
                          <span style={{ fontSize:9, fontWeight:700, padding:"2px 6px", borderRadius:12,
                            background:o.pay==="PayPal"?"rgba(0,112,243,.15)":o.pay==="Carte"?"rgba(26,58,110,.15)":"rgba(232,184,75,.1)",
                            color:o.pay==="PayPal"?"#60a5fa":o.pay==="Carte"?"#f5d47a":"#e8b84b" }}>
                            {o.pay==="PayPal"?"🅿️":o.pay==="Carte"?"💳":"💵"} {o.pay}
                          </span>
                        </td>
                        <td style={{ padding:"11px 12px", fontSize:10, color:"#e8b84b" }}>{o.supplier}</td>
                        <td style={{ padding:"11px 12px" }}>
                          <span style={{ background:sc.bg, color:sc.txt, fontSize:9, fontWeight:700, padding:"2px 7px", borderRadius:14, whiteSpace:"nowrap" }}>
                            <span style={{ display:"inline-block", width:4, height:4, borderRadius:"50%", background:sc.dot, marginRight:3 }}/>{o.status}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ══ AFFILIATIONS ══ */}
        {tab==="suppliers" && (
          <div className="fade-in">
            <h1 style={{ fontSize:21, fontWeight:900, color:"#fff", marginBottom:4 }}>Fournisseurs Affiliés</h1>
            <p style={{ color:"#8aa0c8", fontSize:12, marginBottom:20 }}>8 plateformes mondiales • Commissions + marge ISADROP</p>
            <div style={{ background:"linear-gradient(135deg,rgba(232,184,75,.08),rgba(26,111,212,.05))", border:"1px solid rgba(232,184,75,.18)", borderRadius:13, padding:"13px 16px", marginBottom:18, display:"flex", alignItems:"center", gap:14 }}>
              <span style={{ fontSize:26 }}>💰</span>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:13, fontWeight:800, color:"#fff" }}>Programme d'affiliation actif</div>
                <div style={{ fontSize:11, color:"#8aa0c8", marginTop:1 }}>Gagnez votre marge + la commission affiliée sur chaque vente.</div>
              </div>
              <div style={{ textAlign:"center" }}>
                <div style={{ fontSize:20, fontWeight:900, color:"#e8b84b" }}>+30%</div>
                <div style={{ fontSize:9, color:"#3a5a90" }}>Commission max</div>
              </div>
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:14 }}>
              {Object.entries(SUPPLIERS).map(([key,s]) => {
                const count = PRODUCTS.filter(p => p.supplier===key).length;
                return (
                  <div key={key} className="card" style={{ background:"#132040", border:`1px solid ${s.color}22`, borderRadius:15, padding:18 }}>
                    <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:12 }}>
                      <div style={{ width:46, height:46, background:`${s.color}18`, border:`1.5px solid ${s.color}28`, borderRadius:11, display:"flex", alignItems:"center", justifyContent:"center", fontSize:22 }}>{s.logo}</div>
                      <div style={{ flex:1 }}>
                        <div style={{ fontSize:14, fontWeight:800, color:"#fff" }}>{s.name}</div>
                        <div style={{ fontSize:10, color:"#8aa0c8", marginTop:1 }}>{s.desc}</div>
                      </div>
                      <div style={{ textAlign:"right" }}>
                        <div style={{ fontSize:14, fontWeight:900, color:"#e8b84b" }}>{s.commission}</div>
                        <div style={{ fontSize:8, color:"#3a5a90" }}>commission</div>
                      </div>
                    </div>
                    <div style={{ display:"flex", gap:8, marginBottom:12 }}>
                      {[["Produits",count||"∞"],["Statut","✅ Actif"],["Paiement","Mensuel"]].map(([l,v],j) => (
                        <div key={j} style={{ flex:1, background:"#0a1835", borderRadius:8, padding:"7px 9px", textAlign:"center" }}>
                          <div style={{ fontSize:12, fontWeight:800, color:"#fff" }}>{v}</div>
                          <div style={{ fontSize:8, color:"#333355", marginTop:1 }}>{l}</div>
                        </div>
                      ))}
                    </div>
                    <a href={s.url} target="_blank" rel="noopener noreferrer"
                      style={{ display:"block", textAlign:"center", background:`${s.color}16`, border:`1px solid ${s.color}28`, color:s.color==="000000"?"#ccc":s.color, borderRadius:8, padding:"8px", fontSize:12, fontWeight:700, textDecoration:"none" }}>
                      Accéder à {s.name} ↗
                    </a>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ══ SETTINGS ══ */}
        {tab==="settings" && (
          <div className="fade-in">
            <h1 style={{ fontSize:21, fontWeight:900, color:"#fff", marginBottom:4 }}>Paramètres</h1>
            <p style={{ color:"#8aa0c8", fontSize:12, marginBottom:20 }}>Configuration boutique & paiements</p>

            {/* Payment info */}
            <div style={{ background:"#132040", border:"1px solid #1e3560", borderRadius:15, padding:22, marginBottom:16 }}>
              <h3 style={{ fontSize:13, fontWeight:700, color:"#fff", marginBottom:14 }}>💳 Moyens de paiement configurés</h3>
              <div style={{ display:"grid", gap:10 }}>
                <div style={{ background:"rgba(0,112,243,.07)", border:"1px solid rgba(0,112,243,.2)", borderRadius:10, padding:"13px 15px", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                  <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                    <span style={{ fontSize:22 }}>🅿️</span>
                    <div>
                      <div style={{ fontSize:12, fontWeight:700, color:"#fff" }}>PayPal</div>
                      <div style={{ fontSize:10, color:"#60a5fa" }}>{PAYPAL_EMAIL}</div>
                    </div>
                  </div>
                  <span style={{ fontSize:10, color:"#e8b84b", background:"rgba(232,184,75,.1)", padding:"3px 8px", borderRadius:8, fontWeight:700 }}>✅ Actif</span>
                </div>
                <div style={{ background:"rgba(26,58,110,.07)", border:"1px solid rgba(26,58,110,.2)", borderRadius:10, padding:"13px 15px", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                  <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                    <span style={{ fontSize:22 }}>💳</span>
                    <div>
                      <div style={{ fontSize:12, fontWeight:700, color:"#fff" }}>Carte bancaire</div>
                      <div style={{ fontSize:10, color:"#f5d47a" }}>Visa / MasterCard / CIB</div>
                    </div>
                  </div>
                  <span style={{ fontSize:10, color:"#e8b84b", background:"rgba(232,184,75,.1)", padding:"3px 8px", borderRadius:8, fontWeight:700 }}>✅ Actif</span>
                </div>
                <div style={{ background:"rgba(255,60,0,.07)", border:"1px solid rgba(255,60,0,.2)", borderRadius:10, padding:"13px 15px", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                  <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                    <img src={MONCASH_LOGO} alt="MonCash" style={{ height:32, objectFit:"contain", borderRadius:5 }}/>
                    <div>
                      <div style={{ fontSize:12, fontWeight:700, color:"#fff" }}>MonCash</div>
                      <div style={{ fontSize:10, color:"#ff6030", letterSpacing:"1px", fontWeight:700 }}>34504130</div>
                    </div>
                  </div>
                  <span style={{ fontSize:10, color:"#e8b84b", background:"rgba(232,184,75,.1)", padding:"3px 8px", borderRadius:8, fontWeight:700 }}>✅ Actif</span>
                </div>
                <div style={{ background:"rgba(0,180,255,.07)", border:"1px solid rgba(0,180,255,.2)", borderRadius:10, padding:"13px 15px", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                  <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                    <img src={NATCASH_LOGO} alt="NatCash" style={{ height:32, objectFit:"contain", borderRadius:5 }}/>
                    <div>
                      <div style={{ fontSize:12, fontWeight:700, color:"#fff" }}>NatCash</div>
                      <div style={{ fontSize:10, color:"#00b4ff", letterSpacing:"1px", fontWeight:700 }}>33596363</div>
                    </div>
                  </div>
                  <span style={{ fontSize:10, color:"#e8b84b", background:"rgba(232,184,75,.1)", padding:"3px 8px", borderRadius:8, fontWeight:700 }}>✅ Actif</span>
                </div>
              </div>
            </div>

            {/* Markup */}
            <div style={{ background:"#132040", border:"1px solid #1e3560", borderRadius:15, padding:22 }}>
              <h3 style={{ fontSize:13, fontWeight:700, color:"#fff", marginBottom:5 }}>Majoration automatique ($)</h3>
              <p style={{ fontSize:11, color:"#8aa0c8", marginBottom:16 }}>Ajoutée à chaque prix fournisseur.</p>
              <div style={{ display:"flex", alignItems:"center", gap:16, marginBottom:18 }}>
                <div style={{ position:"relative" }}>
                  <span style={{ position:"absolute", left:10, top:"50%", transform:"translateY(-50%)", color:"#e8b84b", fontWeight:900, fontSize:16 }}>$</span>
                  <input type="number" min="0" max="200" value={markup} onChange={e => setMarkup(e.target.value)}
                    style={{ background:"#0a1835", border:"2px solid #e8b84b", borderRadius:9, padding:"10px 10px 10px 28px", fontSize:22, fontWeight:900, color:"#fff", width:100, fontFamily:"inherit" }}/>
                </div>
                <div>
                  <div style={{ color:"#e8b84b", fontWeight:700, fontSize:12 }}>Exemple: produit à $10 → vendu ${10+Number(markup)}</div>
                  <div style={{ fontSize:11, color:"#8aa0c8", marginTop:3 }}>Profit net: <strong style={{ color:"#fff" }}>${markup} / commande</strong></div>
                </div>
              </div>
            </div>

            {/* Contact & legal */}
            <div style={{ background:"#132040", border:"1px solid #1e3560", borderRadius:15, padding:22, marginTop:16 }}>
              <h3 style={{ fontSize:13, fontWeight:700, color:"#fff", marginBottom:12 }}>📬 Contact & Support</h3>
              <div style={{ display:"flex", gap:10, flexWrap:"wrap" }}>
                <a href={`mailto:${STORE_EMAIL}`} style={{ display:"flex", alignItems:"center", gap:6, background:"rgba(232,184,75,.07)", border:"1px solid rgba(232,184,75,.2)", borderRadius:9, padding:"9px 14px", textDecoration:"none", color:"#e8b84b", fontSize:11, fontWeight:700 }}>
                  ✉️ {STORE_EMAIL}
                </a>
                <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer"
                  style={{ display:"flex", alignItems:"center", gap:7, background:"#25d36620", border:"1px solid #25d36640", borderRadius:9, padding:"9px 14px", textDecoration:"none", color:"#25d366", fontSize:11, fontWeight:700 }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="#25d366"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.122 1.532 5.856L.057 23.57a.5.5 0 0 0 .613.613l5.714-1.475A11.952 11.952 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.891 0-3.66-.524-5.17-1.434l-.371-.22-3.793.979.999-3.665-.241-.385A9.96 9.96 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/></svg>
                  WhatsApp Support
                </a>
              </div>
            </div>
          </div>
        )}

        {/* ══ CART ══ */}
        {tab==="cart" && (
          <div className="fade-in">
            <h1 style={{ fontSize:21, fontWeight:900, color:"#fff", marginBottom:4 }}>🛒 Mon Panier</h1>
            <p style={{ color:"#8aa0c8", fontSize:12, marginBottom:20 }}>{cart.length} article{cart.length!==1?"s":""}</p>
            {cart.length===0 ? (
              <div style={{ textAlign:"center", padding:"60px 0", color:"#3a5a90" }}>
                <div style={{ fontSize:52, marginBottom:12 }}>🛒</div>
                <div style={{ fontSize:15, fontWeight:600, color:"#8aa0c8" }}>Votre panier est vide</div>
                <button className="btn" onClick={() => setTab("store")}
                  style={{ marginTop:16, background:"linear-gradient(135deg,#e8b84b,#f5d47a)", color:"#0d1f45", border:"none", borderRadius:10, padding:"10px 24px", fontSize:13, fontWeight:700, cursor:"pointer" }}>
                  Voir les produits
                </button>
              </div>
            ) : (
              <div>
                {cart.map(item => {
                  const price = (item.supplierPrice + Number(markup)) * item.qty;
                  return (
                    <div key={item.id} style={{ background:"#112050", border:"1px solid #1e3a70", borderRadius:14, padding:16, marginBottom:12, display:"flex", gap:14, alignItems:"center" }}>
                      <div style={{ width:64, height:64, borderRadius:10, overflow:"hidden", flexShrink:0 }}><Img p={item} h={64} radius={10}/></div>
                      <div style={{ flex:1 }}>
                        <div style={{ fontSize:12, fontWeight:700, color:"#fff", marginBottom:4 }}>{item.name.substring(0,40)}…</div>
                        <div style={{ fontSize:10, color:"#8aa0c8" }}>${(item.supplierPrice+Number(markup)).toFixed(2)} × {item.qty}</div>
                      </div>
                      <div style={{ display:"flex", flexDirection:"column", alignItems:"flex-end", gap:8 }}>
                        <div style={{ fontSize:16, fontWeight:900, color:"#e8b84b" }}>${price.toFixed(2)}</div>
                        <div style={{ display:"flex", gap:5 }}>
                          <button onClick={() => setCart(prev => prev.map(i => i.id===item.id ? {...i, qty:Math.max(1,i.qty-1)} : i))}
                            style={{ background:"#0d1f0e", border:"1px solid #1a3a1e", color:"#fff", width:26, height:26, borderRadius:6, cursor:"pointer", fontSize:14 }}>−</button>
                          <span style={{ color:"#fff", fontWeight:800, lineHeight:"26px", minWidth:16, textAlign:"center" }}>{item.qty}</span>
                          <button onClick={() => setCart(prev => prev.map(i => i.id===item.id ? {...i, qty:i.qty+1} : i))}
                            style={{ background:"#0d1f0e", border:"1px solid #1a3a1e", color:"#fff", width:26, height:26, borderRadius:6, cursor:"pointer", fontSize:14 }}>+</button>
                          <button onClick={() => removeFromCart(item.id)}
                            style={{ background:"rgba(239,68,68,.12)", border:"1px solid rgba(239,68,68,.2)", color:"#ef4444", width:26, height:26, borderRadius:6, cursor:"pointer", fontSize:12 }}>✕</button>
                        </div>
                      </div>
                    </div>
                  );
                })}
                <div style={{ background:"linear-gradient(135deg,rgba(232,184,75,.1),rgba(26,111,212,.06))", border:"1px solid rgba(232,184,75,.2)", borderRadius:14, padding:20, marginTop:16 }}>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
                    <div style={{ fontSize:14, color:"#8aa0c8" }}>Total panier</div>
                    <div style={{ fontSize:26, fontWeight:900, color:"#fff" }}>${cartTotal()}</div>
                  </div>
                  <button className="btn" onClick={() => { if(cart.length>0) setOrderProduct(cart[0]); }}
                    style={{ width:"100%", background:"linear-gradient(135deg,#e8b84b,#f5d47a)", color:"#0d1f45", border:"none", borderRadius:11, padding:"13px", fontSize:14, fontWeight:900, cursor:"pointer" }}>
                    🛒 Commander le panier
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ══ ORDER TRACKING ══ */}
        {tab==="tracking" && (
          <div className="fade-in">
            <h1 style={{ fontSize:21, fontWeight:900, color:"#fff", marginBottom:4 }}>📍 Suivi de Commande</h1>
            <p style={{ color:"#8aa0c8", fontSize:12, marginBottom:20 }}>Retrouvez le statut de votre commande</p>
            <div style={{ background:"#132040", border:"1px solid #1e3560", borderRadius:15, padding:22, marginBottom:16 }}>
              <div style={{ fontSize:12, fontWeight:700, color:"#8aa0c8", marginBottom:10 }}>Entrez votre numéro de commande</div>
              <div style={{ display:"flex", gap:10 }}>
                <input placeholder="Ex: #ISA-4021" id="trackInput"
                  style={{ flex:1, background:"#0d1f45", border:"1.5px solid #1e3560", borderRadius:9, padding:"10px 13px", fontSize:12, color:"#fff", fontFamily:"inherit" }}/>
                <button className="btn" onClick={() => {
                  const val = document.getElementById("trackInput").value.trim();
                  const found = orders.find(o => o.id.toLowerCase()===val.toLowerCase());
                  const el = document.getElementById("trackResult");
                  if(found) {
                    const sc = STATUS_COLORS[found.status]||{};
                    el.innerHTML = `<div style="padding:16px;background:#0a1835;border:1px solid #1e3560;border-radius:12px">
                      <div style="color:#e8b84b;font-weight:900;font-size:14px;margin-bottom:8px">${found.id}</div>
                      <div style="display:flex;gap:8px;flex-wrap:wrap">
                        <span style="background:${sc.bg};color:${sc.txt};padding:3px 10px;border-radius:12px;font-size:11px;font-weight:700">${found.status}</span>
                      </div>
                      <div style="margin-top:10px;font-size:11px;color:#888">
                        Client: ${found.customer}<br/>Produit: ${found.product}<br/>Date: ${found.date}<br/>Total: $${found.sale}
                      </div>
                    </div>`;
                  } else {
                    el.innerHTML = val ? `<div style="color:#ef4444;font-size:12px;padding:12px">Commande introuvable. Vérifiez votre numéro.</div>` : "";
                  }
                }}
                  style={{ background:"linear-gradient(135deg,#e8b84b,#f5d47a)", color:"#0d1f45", border:"none", borderRadius:9, padding:"10px 18px", fontSize:12, fontWeight:700, cursor:"pointer" }}>
                  Rechercher
                </button>
              </div>
              <div id="trackResult" style={{ marginTop:12 }}/>
            </div>
            <div style={{ background:"#132040", border:"1px solid #1e3560", borderRadius:15, padding:22 }}>
              <div style={{ fontSize:12, fontWeight:700, color:"#fff", marginBottom:14 }}>📦 Étapes de livraison</div>
              {[
                { icon:"✅", label:"Commande reçue", desc:"Votre commande est enregistrée" },
                { icon:"📦", label:"Traitement en cours", desc:"Nous préparons votre colis" },
                { icon:"🚚", label:"En transit", desc:"Votre colis est en route" },
                { icon:"🏠", label:"Livré", desc:"Colis livré à domicile" },
              ].map((s,i) => (
                <div key={i} style={{ display:"flex", gap:12, marginBottom:14 }}>
                  <div style={{ width:32, height:32, background:"rgba(232,184,75,.1)", border:"1px solid rgba(232,184,75,.2)", borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", fontSize:14, flexShrink:0 }}>{s.icon}</div>
                  <div>
                    <div style={{ fontSize:12, fontWeight:700, color:"#fff" }}>{s.label}</div>
                    <div style={{ fontSize:10, color:"#8aa0c8", marginTop:2 }}>{s.desc}</div>
                  </div>
                </div>
              ))}
              <div style={{ marginTop:8, padding:12, background:"rgba(37,211,102,.08)", border:"1px solid rgba(37,211,102,.2)", borderRadius:10, fontSize:11, color:"#25d366", display:"flex", alignItems:"center", gap:8 }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="#25d366"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.122 1.532 5.856L.057 23.57a.5.5 0 0 0 .613.613l5.714-1.475A11.952 11.952 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.891 0-3.66-.524-5.17-1.434l-.371-.22-3.793.979.999-3.665-.241-.385A9.96 9.96 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/></svg>
                Besoin d'aide? Contactez-nous sur WhatsApp:
                <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" style={{ color:"#25d366", fontWeight:800 }}>+509 3359 6363</a>
              </div>
            </div>
          </div>
        )}

        {/* ══ ABOUT ══ */}
        {tab==="about" && (
          <div className="fade-in">
            <h1 style={{ fontSize:21, fontWeight:900, color:"#fff", marginBottom:4 }}>À propos d'ISADROP</h1>
            <p style={{ color:"#8aa0c8", fontSize:12, marginBottom:20 }}>Notre histoire, nos valeurs, vos droits</p>

            <div style={{ background:"linear-gradient(135deg,#0d1f45,#0f2850)", border:"1px solid rgba(232,184,75,.2)", borderRadius:16, padding:26, marginBottom:16, position:"relative", overflow:"hidden" }}>
              <div style={{ position:"absolute", top:-30, right:-30, width:150, height:150, background:"rgba(232,184,75,.06)", borderRadius:"50%", filter:"blur(30px)" }}/>
              <Logo size={36}/>
              <p style={{ color:"#8aa0c8", fontSize:12, lineHeight:1.8, marginTop:16 }}>
                ISADROP est une plateforme de dropshipping intelligente basée en Haïti, permettant à nos clients d'accéder aux meilleurs produits tendance mondiaux — livrés directement à domicile, sans intermédiaire inutile.
              </p>
              <p style={{ color:"#8aa0c8", fontSize:12, lineHeight:1.8, marginTop:10 }}>
                Nous collaborons avec Amazon, AliExpress, SHEIN, Alibaba, Temu et d'autres plateformes de confiance pour vous offrir une sélection qualifiée à prix juste.
              </p>
            </div>

            {[
              { title:"🚚 Livraison", content:"Livraison standard 5-10 jours ouvrables. Après confirmation de commande, vous recevrez un suivi par WhatsApp. Livraison disponible en Haïti et à l'international." },
              { title:"↩️ Retours & Remboursements", content:"Tout produit défectueux ou non conforme peut être retourné sous 7 jours après réception. Contactez-nous sur WhatsApp avec photo du produit. Remboursement ou remplacement sous 5 jours ouvrables." },
              { title:"🔒 Politique de confidentialité", content:"Vos données personnelles (nom, téléphone, adresse) sont utilisées uniquement pour traiter votre commande. Elles ne sont jamais vendues ni partagées avec des tiers. Nous respectons votre vie privée." },
              { title:"📜 Conditions générales de vente", content:"En passant commande, vous acceptez nos conditions. Les prix affichés sont en USD. Le paiement est requis avant expédition. ISADROP se réserve le droit d'annuler toute commande frauduleuse." },
              { title:"✅ Avis clients vérifiés", content:"Nos produits affichent les notes et avis réels des plateformes fournisseurs (AliExpress, Amazon, etc.). Plus de 48 000 avis agrégés sur notre sélection. Satisfaction client garantie." },
            ].map((s,i) => (
              <div key={i} style={{ background:"#112050", border:"1px solid #1e3a70", borderRadius:14, padding:20, marginBottom:12 }}>
                <div style={{ fontSize:13, fontWeight:800, color:"#fff", marginBottom:8 }}>{s.title}</div>
                <div style={{ fontSize:11, color:"#8aa0c8", lineHeight:1.8 }}>{s.content}</div>
              </div>
            ))}

            <div style={{ background:"#112050", border:"1px solid #1e3a70", borderRadius:14, padding:20 }}>
              <div style={{ fontSize:13, fontWeight:800, color:"#fff", marginBottom:12 }}>📞 Nous contacter</div>
              <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
                <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer"
                  style={{ display:"flex", alignItems:"center", gap:10, background:"#25d36615", border:"1px solid #25d36630", borderRadius:10, padding:"13px 16px", textDecoration:"none" }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="#25d366"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.122 1.532 5.856L.057 23.57a.5.5 0 0 0 .613.613l5.714-1.475A11.952 11.952 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.891 0-3.66-.524-5.17-1.434l-.371-.22-3.793.979.999-3.665-.241-.385A9.96 9.96 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/></svg>
                  <div>
                    <div style={{ fontSize:12, fontWeight:800, color:"#25d366" }}>WhatsApp Support</div>
                    <div style={{ fontSize:10, color:"#8aa0c8" }}>+509 3359 6363 — Réponse en moins de 1h</div>
                  </div>
                </a>
                <a href={`mailto:${STORE_EMAIL}`}
                  style={{ display:"flex", alignItems:"center", gap:10, background:"rgba(232,184,75,.07)", border:"1px solid rgba(232,184,75,.2)", borderRadius:10, padding:"13px 16px", textDecoration:"none" }}>
                  <span style={{ fontSize:20 }}>✉️</span>
                  <div>
                    <div style={{ fontSize:12, fontWeight:800, color:"#e8b84b" }}>Email</div>
                    <div style={{ fontSize:10, color:"#8aa0c8" }}>{STORE_EMAIL}</div>
                  </div>
                </a>
              </div>
            </div>
          </div>
        )}

        {/* ══ ADMIN ══ */}
        {tab==="admin" && (
          <div className="fade-in">
            {!adminUnlocked ? (
              /* ── LOGIN SCREEN ── */
              <div style={{ maxWidth:400, margin:"60px auto 0", textAlign:"center" }}>
                <div style={{ fontSize:52, marginBottom:16 }}>🔐</div>
                <h1 style={{ fontSize:22, fontWeight:900, color:"#fff", marginBottom:6 }}>Panneau Administrateur</h1>
                <p style={{ color:"#8aa0c8", fontSize:12, marginBottom:32 }}>Accès réservé au propriétaire du site</p>
                <div style={{ background:"#112050", border:"1px solid #1e3a70", borderRadius:18, padding:28 }}>
                  <div style={{ fontSize:11, fontWeight:700, color:"#8aa0c8", marginBottom:8, textAlign:"left" }}>Mot de passe</div>
                  <input
                    type="password" placeholder="Entrez le mot de passe..."
                    value={adminPass} onChange={e => { setAdminPass(e.target.value); setAdminPassErr(false); }}
                    onKeyDown={e => { if(e.key==="Enter") { if(adminPass===ADMIN_PASSWORD){setAdminUnlocked(true);setAdminPass("");}else{setAdminPassErr(true);} } }}
                    style={{ width:"100%", background:"#0d1f45", border:`1.5px solid ${adminPassErr?"#ef4444":"#1e3560"}`, borderRadius:10, padding:"12px 14px", fontSize:14, color:"#fff", fontFamily:"inherit", marginBottom:8 }}
                  />
                  {adminPassErr && <div style={{ fontSize:11, color:"#ef4444", marginBottom:10, textAlign:"left" }}>⚠ Mot de passe incorrect</div>}
                  <button className="btn" onClick={() => { if(adminPass===ADMIN_PASSWORD){setAdminUnlocked(true);setAdminPass("");}else{setAdminPassErr(true);} }}
                    style={{ width:"100%", background:"linear-gradient(135deg,#e8b84b,#f5d47a)", color:"#0d1f45", border:"none", borderRadius:11, padding:"13px", fontSize:14, fontWeight:900, cursor:"pointer", marginBottom:16 }}>
                    🔓 Accéder
                  </button>
                  <div style={{ fontSize:10, color:"#3a5a90", background:"#0a1835", borderRadius:8, padding:"8px 12px" }}>
                    💡 Mot de passe par défaut: <strong style={{color:"#e8b84b"}}>isadrop2026</strong>
                  </div>
                </div>
              </div>
            ) : (
              /* ── ADMIN DASHBOARD ── */
              <div>
                {/* Header */}
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
                  <div>
                    <h1 style={{ fontSize:21, fontWeight:900, color:"#fff" }}>🔐 Panneau Admin</h1>
                    <p style={{ color:"#8aa0c8", fontSize:12 }}>Gérez votre boutique ISADROP</p>
                  </div>
                  <button className="btn" onClick={() => setAdminUnlocked(false)}
                    style={{ background:"rgba(239,68,68,.12)", border:"1px solid rgba(239,68,68,.25)", color:"#ef4444", borderRadius:10, padding:"8px 14px", fontSize:11, fontWeight:700, cursor:"pointer" }}>
                    🔒 Déconnexion
                  </button>
                </div>

                {/* Section tabs */}
                <div style={{ display:"flex", gap:8, marginBottom:22, flexWrap:"wrap" }}>
                  {[
                    { id:"products", icon:"🛍️", label:"Produits" },
                    { id:"orders",   icon:"📦", label:"Commandes" },
                    { id:"store",    icon:"🏪", label:"Boutique" },
                    { id:"stats",    icon:"📊", label:"Statistiques" },
                  ].map(s => (
                    <button key={s.id} className="btn" onClick={() => setAdminSection(s.id)}
                      style={{ background:adminSection===s.id?"linear-gradient(135deg,#e8b84b,#f5d47a)":"#112050",
                        color:adminSection===s.id?"#0d1f45":"#8aa0c8",
                        border:`1px solid ${adminSection===s.id?"#e8b84b":"#1e3560"}`,
                        borderRadius:10, padding:"9px 16px", fontSize:12, fontWeight:700, cursor:"pointer" }}>
                      {s.icon} {s.label}
                    </button>
                  ))}
                </div>

                {/* ── PRODUCTS SECTION ── */}
                {adminSection==="products" && (
                  <div>
                    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14 }}>
                      <div style={{ fontSize:13, fontWeight:800, color:"#fff" }}>Produits ({products.length})</div>
                      <button className="btn" onClick={() => setNewProduct({ id:`P${Date.now()}`, name:"", category:"", supplierPrice:10, tags:[], supplier:"aliexpress", rating:4.5, reviews:100, trending:false, badge:"", colors:["#112050","#1a3a6e"], fallback:"🛍️" })}
                        style={{ background:"linear-gradient(135deg,#e8b84b,#f5d47a)", color:"#0d1f45", border:"none", borderRadius:10, padding:"9px 16px", fontSize:12, fontWeight:800, cursor:"pointer" }}>
                        + Ajouter produit
                      </button>
                    </div>

                    {/* New product form */}
                    {newProduct && (
                      <div style={{ background:"#112050", border:"2px solid #e8b84b", borderRadius:16, padding:20, marginBottom:16 }}>
                        <div style={{ fontSize:13, fontWeight:800, color:"#e8b84b", marginBottom:14 }}>➕ Nouveau produit</div>
                        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:12 }}>
                          {[["Nom du produit","name"],["Catégorie","category"],["Prix fournisseur ($)","supplierPrice"],["Emoji/Icône","fallback"]].map(([lbl,key]) => (
                            <div key={key}>
                              <div style={{ fontSize:10, color:"#8aa0c8", marginBottom:4 }}>{lbl}</div>
                              <input value={newProduct[key]} onChange={e => setNewProduct(p=>({...p,[key]:key==="supplierPrice"?parseFloat(e.target.value)||0:e.target.value}))}
                                style={{ width:"100%", background:"#0d1f45", border:"1px solid #1e3560", borderRadius:8, padding:"9px 11px", fontSize:12, color:"#fff", fontFamily:"inherit" }}/>
                            </div>
                          ))}
                        </div>
                        <div style={{ marginBottom:12 }}>
                          <div style={{ fontSize:10, color:"#8aa0c8", marginBottom:4 }}>Fournisseur</div>
                          <select value={newProduct.supplier} onChange={e => setNewProduct(p=>({...p,supplier:e.target.value}))}
                            style={{ width:"100%", background:"#0d1f45", border:"1px solid #1e3560", borderRadius:8, padding:"9px 11px", fontSize:12, color:"#fff", fontFamily:"inherit" }}>
                            {Object.entries(SUPPLIERS).map(([k,s]) => <option key={k} value={k}>{s.logo} {s.name}</option>)}
                          </select>
                        </div>
                        <div style={{ marginBottom:14 }}>
                          <label style={{ display:"flex", alignItems:"center", gap:8, cursor:"pointer" }}>
                            <input type="checkbox" checked={newProduct.trending} onChange={e => setNewProduct(p=>({...p,trending:e.target.checked}))}/>
                            <span style={{ fontSize:12, color:"#8aa0c8" }}>🔥 Marquer comme tendance</span>
                          </label>
                        </div>
                        <div style={{ display:"flex", gap:10 }}>
                          <button className="btn" onClick={() => { setProducts(prev => [newProduct, ...prev]); setNewProduct(null); }}
                            style={{ flex:1, background:"linear-gradient(135deg,#e8b84b,#f5d47a)", color:"#0d1f45", border:"none", borderRadius:10, padding:"10px", fontSize:12, fontWeight:800, cursor:"pointer" }}>
                            ✅ Ajouter
                          </button>
                          <button className="btn" onClick={() => setNewProduct(null)}
                            style={{ flex:1, background:"#0a1835", border:"1px solid #1e3560", color:"#8aa0c8", borderRadius:10, padding:"10px", fontSize:12, fontWeight:700, cursor:"pointer" }}>
                            Annuler
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Products list */}
                    <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
                      {products.map(p => (
                        <div key={p.id}>
                          {editingProduct?.id===p.id ? (
                            /* Edit form */
                            <div style={{ background:"#112050", border:"2px solid #e8b84b", borderRadius:14, padding:18 }}>
                              <div style={{ fontSize:12, fontWeight:800, color:"#e8b84b", marginBottom:12 }}>✏️ Modifier: {p.name.substring(0,30)}</div>
                              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginBottom:10 }}>
                                {[["Nom","name"],["Catégorie","category"],["Prix fournisseur ($)","supplierPrice"],["Emoji","fallback"],["Note (ex: 4.5)","rating"],["Badge (ex: TOP VENTE)","badge"]].map(([lbl,key]) => (
                                  <div key={key}>
                                    <div style={{ fontSize:9, color:"#8aa0c8", marginBottom:3 }}>{lbl}</div>
                                    <input value={editingProduct[key]||""} onChange={e => setEditingProduct(ep=>({...ep,[key]:key==="supplierPrice"||key==="rating"?parseFloat(e.target.value)||0:e.target.value}))}
                                      style={{ width:"100%", background:"#0d1f45", border:"1px solid #1e3560", borderRadius:7, padding:"8px 10px", fontSize:11, color:"#fff", fontFamily:"inherit" }}/>
                                  </div>
                                ))}
                              </div>
                              <div style={{ marginBottom:10 }}>
                                <div style={{ fontSize:9, color:"#8aa0c8", marginBottom:3 }}>Fournisseur</div>
                                <select value={editingProduct.supplier} onChange={e => setEditingProduct(ep=>({...ep,supplier:e.target.value}))}
                                  style={{ width:"100%", background:"#0d1f45", border:"1px solid #1e3560", borderRadius:7, padding:"8px 10px", fontSize:11, color:"#fff", fontFamily:"inherit" }}>
                                  {Object.entries(SUPPLIERS).map(([k,s]) => <option key={k} value={k}>{s.logo} {s.name}</option>)}
                                </select>
                              </div>
                              <div style={{ marginBottom:12 }}>
                                <label style={{ display:"flex", alignItems:"center", gap:8, cursor:"pointer" }}>
                                  <input type="checkbox" checked={editingProduct.trending||false} onChange={e => setEditingProduct(ep=>({...ep,trending:e.target.checked}))}/>
                                  <span style={{ fontSize:11, color:"#8aa0c8" }}>🔥 Tendance</span>
                                </label>
                              </div>
                              <div style={{ display:"flex", gap:8 }}>
                                <button className="btn" onClick={() => { setProducts(prev => prev.map(x => x.id===editingProduct.id ? editingProduct : x)); setEditingProduct(null); }}
                                  style={{ flex:1, background:"linear-gradient(135deg,#e8b84b,#f5d47a)", color:"#0d1f45", border:"none", borderRadius:9, padding:"9px", fontSize:12, fontWeight:800, cursor:"pointer" }}>
                                  💾 Sauvegarder
                                </button>
                                <button className="btn" onClick={() => setEditingProduct(null)}
                                  style={{ flex:1, background:"#0a1835", border:"1px solid #1e3560", color:"#8aa0c8", borderRadius:9, padding:"9px", fontSize:12, cursor:"pointer" }}>
                                  Annuler
                                </button>
                              </div>
                            </div>
                          ) : (
                            /* Product row */
                            <div style={{ background:"#112050", border:"1px solid #1e3a70", borderRadius:12, padding:"12px 14px", display:"flex", alignItems:"center", gap:12 }}>
                              <div style={{ width:42, height:42, borderRadius:9, background:`linear-gradient(135deg,${p.colors[0]},${p.colors[1]})`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:20, flexShrink:0 }}>
                                {p.fallback}
                              </div>
                              <div style={{ flex:1, minWidth:0 }}>
                                <div style={{ fontSize:12, fontWeight:700, color:"#fff", whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{p.name}</div>
                                <div style={{ fontSize:10, color:"#8aa0c8", marginTop:2 }}>{p.category} • ${p.supplierPrice} → <span style={{color:"#e8b84b", fontWeight:700}}>${(p.supplierPrice+Number(markup)).toFixed(2)}</span></div>
                              </div>
                              <div style={{ display:"flex", gap:7, flexShrink:0 }}>
                                {p.trending && <span style={{ background:"rgba(239,68,68,.15)", color:"#f87171", fontSize:9, padding:"2px 7px", borderRadius:8, fontWeight:700 }}>🔥</span>}
                                <button className="btn" onClick={() => setEditingProduct({...p})}
                                  style={{ background:"rgba(232,184,75,.12)", border:"1px solid rgba(232,184,75,.25)", color:"#e8b84b", borderRadius:8, padding:"5px 10px", fontSize:11, fontWeight:700, cursor:"pointer" }}>
                                  ✏️
                                </button>
                                <button className="btn" onClick={() => setProducts(prev => prev.filter(x=>x.id!==p.id))}
                                  style={{ background:"rgba(239,68,68,.1)", border:"1px solid rgba(239,68,68,.2)", color:"#ef4444", borderRadius:8, padding:"5px 10px", fontSize:11, cursor:"pointer" }}>
                                  🗑️
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* ── ORDERS SECTION ── */}
                {adminSection==="orders" && (
                  <div>
                    <div style={{ fontSize:13, fontWeight:800, color:"#fff", marginBottom:14 }}>Gestion des commandes ({orders.length})</div>
                    <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
                      {orders.map(o => {
                        const sc = STATUS_COLORS[o.status]||{bg:"#1e3560",txt:"#fff",dot:"#e8b84b"};
                        return (
                          <div key={o.id} style={{ background:"#112050", border:"1px solid #1e3a70", borderRadius:14, padding:"14px 16px" }}>
                            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:10 }}>
                              <div>
                                <div style={{ fontSize:13, fontWeight:800, color:"#e8b84b" }}>{o.id}</div>
                                <div style={{ fontSize:11, color:"#fff", marginTop:2 }}>{o.customer}</div>
                                <div style={{ fontSize:10, color:"#8aa0c8", marginTop:1 }}>{o.product} × {o.qty} • {o.date}</div>
                              </div>
                              <div style={{ textAlign:"right" }}>
                                <div style={{ fontSize:16, fontWeight:900, color:"#fff" }}>${o.sale}</div>
                                <div style={{ fontSize:10, color:"#e8b84b" }}>+${o.revenue} profit</div>
                              </div>
                            </div>
                            <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                              <span style={{ background:sc.bg, color:sc.txt, fontSize:10, fontWeight:700, padding:"3px 10px", borderRadius:12 }}>{o.status}</span>
                              <div style={{ display:"flex", gap:6 }}>
                                {["En attente","Confirmé","En transit","Livré"].map(s => (
                                  <button key={s} className="btn" onClick={() => setOrders(prev => prev.map(x => x.id===o.id ? {...x,status:s} : x))}
                                    style={{ background:o.status===s?"linear-gradient(135deg,#e8b84b,#f5d47a)":"#0a1835", color:o.status===s?"#0d1f45":"#8aa0c8", border:`1px solid ${o.status===s?"#e8b84b":"#1e3560"}`, borderRadius:7, padding:"4px 8px", fontSize:9, fontWeight:700, cursor:"pointer" }}>
                                    {s}
                                  </button>
                                ))}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* ── STORE SETTINGS SECTION ── */}
                {adminSection==="store" && (
                  <div>
                    <div style={{ fontSize:13, fontWeight:800, color:"#fff", marginBottom:14 }}>Paramètres de la boutique</div>
                    <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
                      {[
                        ["🏪 Nom de la boutique","name","text"],
                        ["💬 Slogan","tagline","text"],
                        ["📢 Bannière promotionnelle","banner","text"],
                        ["📱 WhatsApp (sans +)","whatsapp","text"],
                        ["✉️ Email","email","email"],
                        ["💰 Majoration par défaut ($)","markup","number"],
                      ].map(([lbl,key,type]) => (
                        <div key={key} style={{ background:"#112050", border:"1px solid #1e3a70", borderRadius:12, padding:"14px 16px" }}>
                          <div style={{ fontSize:11, fontWeight:700, color:"#8aa0c8", marginBottom:8 }}>{lbl}</div>
                          <input type={type} value={storeInfo[key]} onChange={e => setStoreInfo(s=>({...s,[key]:e.target.value}))}
                            style={{ width:"100%", background:"#0d1f45", border:"1.5px solid #1e3560", borderRadius:9, padding:"10px 13px", fontSize:13, color:"#fff", fontFamily:"inherit" }}/>
                        </div>
                      ))}
                      <button className="btn" onClick={() => { setMarkup(Number(storeInfo.markup)); alert("✅ Paramètres sauvegardés!"); }}
                        style={{ background:"linear-gradient(135deg,#e8b84b,#f5d47a)", color:"#0d1f45", border:"none", borderRadius:12, padding:"14px", fontSize:14, fontWeight:900, cursor:"pointer" }}>
                        💾 Sauvegarder les paramètres
                      </button>
                    </div>
                  </div>
                )}

                {/* ── STATS SECTION ── */}
                {adminSection==="stats" && (
                  <div>
                    <div style={{ fontSize:13, fontWeight:800, color:"#fff", marginBottom:14 }}>📊 Statistiques</div>
                    <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:16 }}>
                      {[
                        { label:"Commandes totales", value:orders.length, icon:"📦", color:"#e8b84b" },
                        { label:"Revenus totaux", value:`$${orders.reduce((s,o)=>s+o.revenue,0)}`, icon:"💰", color:"#e8b84b" },
                        { label:"Ventes totales", value:`$${orders.reduce((s,o)=>s+o.sale,0).toFixed(0)}`, icon:"💳", color:"#1a6fd4" },
                        { label:"En attente", value:orders.filter(o=>o.status==="En attente").length, icon:"⏳", color:"#f59e0b" },
                        { label:"Livrées", value:orders.filter(o=>o.status==="Livré").length, icon:"✅", color:"#10b981" },
                        { label:"Produits actifs", value:products.length, icon:"🛍️", color:"#e8b84b" },
                      ].map((s,i) => (
                        <div key={i} style={{ background:"#112050", border:"1px solid #1e3a70", borderRadius:14, padding:"16px 14px", textAlign:"center" }}>
                          <div style={{ fontSize:24, marginBottom:6 }}>{s.icon}</div>
                          <div style={{ fontSize:22, fontWeight:900, color:s.color }}>{s.value}</div>
                          <div style={{ fontSize:10, color:"#8aa0c8", marginTop:4 }}>{s.label}</div>
                        </div>
                      ))}
                    </div>
                    <div style={{ background:"#112050", border:"1px solid #1e3a70", borderRadius:14, padding:20 }}>
                      <div style={{ fontSize:12, fontWeight:800, color:"#fff", marginBottom:12 }}>Répartition par statut</div>
                      {["En attente","Confirmé","En transit","Livré"].map(s => {
                        const count = orders.filter(o=>o.status===s).length;
                        const pct = orders.length ? Math.round(count/orders.length*100) : 0;
                        const sc = STATUS_COLORS[s]||{};
                        return (
                          <div key={s} style={{ marginBottom:10 }}>
                            <div style={{ display:"flex", justifyContent:"space-between", fontSize:11, marginBottom:4 }}>
                              <span style={{ color:"#d4e4ff" }}>{s}</span>
                              <span style={{ color:"#e8b84b", fontWeight:700 }}>{count} ({pct}%)</span>
                            </div>
                            <div style={{ height:6, background:"#0a1835", borderRadius:4 }}>
                              <div style={{ height:"100%", width:`${pct}%`, background:sc.dot||"#e8b84b", borderRadius:4, transition:"width .5s" }}/>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

              </div>
            )}
          </div>
        )}

      </div>
      <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer"
        style={{ position:"fixed", bottom:28, right:28, width:56, height:56, borderRadius:"50%", background:"#25d366", boxShadow:"0 4px 20px rgba(37,211,102,.5)", display:"flex", alignItems:"center", justifyContent:"center", textDecoration:"none", zIndex:500, transition:"transform .2s" }}
        onMouseEnter={e => e.currentTarget.style.transform="scale(1.1)"}
        onMouseLeave={e => e.currentTarget.style.transform="scale(1)"}>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.122 1.532 5.856L.057 23.57a.5.5 0 0 0 .613.613l5.714-1.475A11.952 11.952 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.891 0-3.66-.524-5.17-1.434l-.371-.22-3.793.979.999-3.665-.241-.385A9.96 9.96 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/></svg>
      </a>

      {/* ── PAYMENT MODAL ── */}
      {orderProduct && (
        <PaymentModal
          cart={cart.length > 0 ? cart : [orderProduct]}
          markup={markup}
          onClose={() => setOrderProduct(null)}
          onSuccess={(info) => { handleOrder(info); setOrderProduct(null); }}
        />
      )}
    </div>
  );
}
