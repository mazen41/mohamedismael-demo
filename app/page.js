"use client";
import { useEffect, useMemo, useState } from "react";
import {IMG} from "./images";

const PHONE = "+201033600080";
const IG = "https://www.instagram.com/mohamedismaelcouture/";

const GOWNS = [
  { id:1, img:IMG["10.jpg"], cat:"ballgown", hijab:true, rent:32000, buy:89000,
    en:{n:"Look 01 — Sculpted in Light", d:"Hand-embroidered bodice, cathedral veil, detachable overskirt: two silhouettes in one gown.", s:"Ballgown · silver beadwork · sizes 36–48"},
    ar:{n:"لوك ٠١ — منحوت من النور", d:"صدر مطرّز يدويًا، طرحة كاتدرائية، وجيبة خارجية بتتفك: شكلين في فستان واحد.", s:"بالجاون · تطريز فضي · مقاسات ٣٦–٤٨"} },
  { id:2, img:IMG["3.jpg"], cat:"mermaid", hijab:true, rent:26000, buy:72000,
    en:{n:"Look 02 — Fluid Draping", d:"Fitted lace mermaid with sheer long sleeves and a flowing train.", s:"Mermaid · French lace · sizes 34–46"},
    ar:{n:"لوك ٠٢ — انسيابية هادية", d:"ميرميد دانتيل ضيّق بأكمام شفافة طويلة وديل انسيابي.", s:"ميرميد · دانتيل فرنساوي · مقاسات ٣٤–٤٦"} },
  { id:3, img:IMG["5.jpg"], cat:"ballgown", hijab:false, rent:38000, buy:105000,
    en:{n:"Look 03 — Royal Presence", d:"Voluminous tulle skirt, crystal corset, oversized satin bow at the back.", s:"Ballgown · crystals · sizes 36–50"},
    ar:{n:"لوك ٠٣ — حضور ملكي", d:"جيبة تول ضخمة، كورسيه كريستال، وفيونكة ساتان كبيرة من ورا.", s:"بالجاون · كريستال · مقاسات ٣٦–٥٠"} },
  { id:4, img:IMG["4.jpg"], cat:"mermaid", hijab:true, rent:22000, buy:61000,
    en:{n:"Look 04 — Cathedral Veil", d:"Minimal fitted gown made for the veil: beaded edge, endless train.", s:"Mermaid · beaded veil · sizes 34–44"},
    ar:{n:"لوك ٠٤ — طرحة كاتدرائية", d:"فستان بسيط ضيّق معمول عشان الطرحة: حافة مطرّزة وديل طويل.", s:"ميرميد · طرحة مطرّزة · مقاسات ٣٤–٤٤"} },
  { id:5, img:IMG["1.jpg"], cat:"ballgown", hijab:true, rent:29000, buy:79000,
    en:{n:"Look 05 — Timeless Elegance", d:"Off-shoulder neckline, pearl embroidery, soft romantic volume.", s:"Ballgown · pearls · sizes 36–48"},
    ar:{n:"لوك ٠٥ — أناقة خالدة", d:"أوف شولدر، تطريز لؤلؤ، وحجم رومانسي ناعم.", s:"بالجاون · لؤلؤ · مقاسات ٣٦–٤٨"} },
  { id:6, img:IMG["11.jpg"], cat:"evening", hijab:false, rent:14000, buy:38000,
    en:{n:"Look 06 — Sister of the Bride", d:"Evening couture in deep red: flowing skirt, sculpted waist.", s:"Evening · satin · sizes 34–46"},
    ar:{n:"لوك ٠٦ — أخت العروسة", d:"سهرة كوتور أحمر غامق: جيبة انسيابية ووسط منحوت.", s:"سهرة · ساتان · مقاسات ٣٤–٤٦"} },
  { id:7, img:IMG["2.jpg"], cat:"mermaid", hijab:true, rent:24000, buy:66000,
    en:{n:"Look 07 — Pearl Sleeves", d:"Sheer sleeves finished with pearl buttons — made to be adapted for hijab.", s:"Mermaid · pearl cuffs · sizes 34–46"},
    ar:{n:"لوك ٠٧ — أكمام لؤلؤ", d:"أكمام شفافة بزراير لؤلؤ — جاهز يتظبط للمحجبات.", s:"ميرميد · أساور لؤلؤ · مقاسات ٣٤–٤٦"} },
  { id:8, img:IMG["8.jpg"], cat:"ballgown", hijab:false, rent:45000, buy:128000,
    en:{n:"Look 08 — The Signature", d:"The house statement gown: dense silver embroidery, grand train.", s:"Ballgown · signature · sizes 36–48"},
    ar:{n:"لوك ٠٨ — التوقيع", d:"فستان الدار الأساسي: تطريز فضي كثيف وديل مهيب.", s:"بالجاون · سيجنتشر · مقاسات ٣٦–٤٨"} },
];

const BRANCHES = [
  { id:"cairo", en:"Cairo", ar:"القاهرة", noteEn:"Flagship atelier — exact address confirmed on your booking call (listings differ).", noteAr:"الأتيليه الرئيسي — العنوان بالظبط بيتأكد في مكالمة الحجز (القوائم مختلفة)." },
  { id:"mansoura", en:"Mansoura", ar:"المنصورة", noteEn:"Bridal salon — fittings by appointment.", noteAr:"صالون زفاف — القياس بالحجز." },
  { id:"portsaid", en:"Port Said", ar:"بورسعيد", noteEn:"The first branch — where the house began.", noteAr:"أول فرع — من هنا بدأت الدار." },
];

const T = {
  ar:{ dir:"rtl", demo:"نسخة تجريبية (Demo) — الأسعار تقريبية للعرض، والصور صور عرض مش فساتين الدار",
    collection:"الكولكشن", rentbuy:"إيجار ولا شرا؟", book:"احجزي معاد", branches:"الفروع", faq:"أسئلة",
    eyebrow:"Mohamed Ismael Haute Couture · محمد إسماعيل",
    h1a:"فستانك،", h1b:"بسعره ومكانه.", lede:"من غير ما تستني رد في الكومنتات: شوفي الكولكشن، قارني الإيجار بالشرا، واحجزي معاد قياس في القاهرة أو المنصورة أو بورسعيد — وادفعي العربون أونلاين.",
    cta1:"شوفي اللوكس", cta2:"احجزي قياس",
    s1:"متابِعة على إنستجرام", s2:"فروع: قاهرة · منصورة · بورسعيد", s3:"سنة قياس وتظبيط",
    cap:"صور عرض تجريبية — مش فساتين محمد إسماعيل",
    a1t:"بكام؟", a1p:"كل لوك مكتوب عليه سعر الإيجار وسعر الشرا جنب بعض. مفيش «ابعتيلنا خاص».",
    a2t:"المكان فين؟", a2p:"٣ فروع: القاهرة، المنصورة، وبورسعيد (أول فرع). اختاري الفرع وانتي بتحجزي.",
    a3t:"أحجز إزاي؟", a3p:"اختاري اليوم والساعة، ادفعي عربون الحجز، ويوصلك تأكيد برقم الحجز على طول.",
    colT:"الكولكشن — لوك بوك", colS:"أسعار تجريبية تقريبية بالجنيه للعرض بس. السعر النهائي بيتأكد في الأتيليه حسب المقاس والتعديلات.",
    all:"الكل", ballgown:"بالجاون", mermaid:"ميرميد", evening:"سهرة", hijab:"ينفع محجبات",
    rent:"إيجار", buy:"شرا", egp:"ج.م", approx:"تقريبي · Demo", bookLook:"احجزي اللوك ده", shortlist:"القايمة القصيرة",
    rbT:"إيجار ولا شرا؟ بصراحة.", rbS:"نفس الفستان، اختيارين. دي المقارنة اللي بتتسأل في كل كومنت — مكتوبة هنا مرة واحدة.",
    rentT:"الإيجار", buyT:"الشرا",
    rentL:["بتدفعي حوالي ثلث سعر الشرا","قياس وتظبيط على مقاسك قبل الفرح","الطرحة والجيبة الخارجية إضافات اختيارية","تأمين مسترد بيتحجز ويرجع بعد التسليم","تسليم خلال ٣ أيام بعد الفرح"],
    buyL:["الفستان بيبقى بتاعك — ذكرى أو يتباع بعدين","تفصيل كوتور من الصفر على مقاسك بالظبط","تعديلات وتظبيطات لحد يوم الفرح","مدة تنفيذ أطول: ٦–١٠ أسابيع","مناسب لو عايزة تصميم مش موجود عند حد"],
    calcT:"احسبي تكلفتك", calcS:"اختاري اللوك وطريقة الحجز والإضافات — الرقم اللي هتشوفيه هو اللي هتدفعيه عربون وباقي.",
    gown:"الفستان", mode:"طريقة الحجز", extras:"إضافات",
    exVeil:"طرحة مطرّزة كاتدرائية", exOver:"جيبة خارجية (شكل تاني للفستان)", exHijab:"تظبيط محجبات (أكمام وبطانة)", exRush:"تنفيذ مستعجل",
    sumT:"ملخص الحجز", subtotal:"الإجمالي التقريبي", deposit:"العربون دلوقتي (٣٠٪)", balance:"الباقي عند القياس الأخير", insurance:"تأمين مسترد (إيجار بس)",
    bookT:"احجزي معاد القياس", bookS:"اختاري الفرع واليوم والساعة، وكمّلي بياناتك والدفع في نفس الخطوة.",
    branch:"الفرع", date:"اليوم", time:"الساعة", service:"نوع المعاد",
    svc1:"قياس فستان جاهز", svc2:"استشارة تفصيل كوتور", svc3:"استلام / تسليم إيجار",
    name:"الاسم بالكامل", email:"الإيميل", phone:"رقم الموبايل", address:"العنوان", city:"المدينة / المحافظة", notes:"ملاحظات (تاريخ الفرح، المقاس…)",
    pay:"طريقة الدفع", card:"كارت بنكي", cash:"كاش في الفرع", instapay:"InstaPay / تحويل",
    cardNo:"رقم الكارت", exp:"MM/YY", cvc:"CVC", confirm:"أكّدي الحجز وادفعي العربون",
    err:"راجعي البيانات: الاسم، إيميل صحيح، موبايل، عنوان، مدينة، يوم وساعة — وبيانات الكارت لو اخترتي كارت.",
    doneT:"اتحجز معادك ✓", doneP:"رقم الحجز", doneNote:"دي نسخة تجريبية — مفيش دفع حقيقي حصل. في النسخة الحقيقية هيوصلك تأكيد على الإيميل والموبايل.",
    again:"حجز جديد", call:"اتصلي بينا", ig:"إنستجرام",
    brT:"الفروع", brS:"المواعيد التجريبية: ١١ صباحًا – ٦ مساءً، الجمعة إجازة. العنوان الدقيق لكل فرع بيتأكد في مكالمة التأكيد.",
    faqT:"الأسئلة اللي بتتسأل كل يوم",
    faqs:[["الفستان ينفع محجبات؟","أيوه — لوكس كتير جاهزة للتظبيط (أكمام شفافة مبطنة وبطانة صدر). علّمي على «ينفع محجبات» في الفلاتر، وزوّدي إضافة التظبيط في الحاسبة."],
      ["الإيجار كام يوم؟","الاستلام قبل الفرح بيومين، والتسليم خلال ٣ أيام بعده. التأمين المسترد بيرجع كامل لو الفستان رجع سليم."],
      ["أنا برّه مصر، ينفع أطلب؟","الدار ليها متابعين برّه مصر كتير. التفصيل عن بُعد بيبدأ باستشارة فيديو ومقاسات دقيقة — اختاري «استشارة تفصيل» واكتبي بلدك في الملاحظات."],
      ["التفصيل بياخد قد إيه؟","من ٦ لـ١٠ أسابيع حسب التطريز. لو فرحك قرب، فيه تنفيذ مستعجل كإضافة."],
      ["العربون بيرجع؟","عربون حجز المعاد بيتحسب من تمن الفستان. الإلغاء قبل المعاد بـ٤٨ ساعة بيترحّل لمعاد تاني."]],
    foot:"نسخة تجريبية معمولة للعرض — مش الموقع الرسمي. الأسعار والمواعيد والصور تقريبية/تجريبية ومش من الدار. الرقم والفروع من مصادر عامة.",
    fri:"جمعة إجازة", taken:"محجوز", depositNote:"العربون ٣٠٪ من الإجمالي التقريبي. الدفع هنا تجريبي.",
    hijabBadge:"ينفع محجبات", close:"اقفلي", lead:"مدة التنفيذ: إيجار جاهز · تفصيل ٦–١٠ أسابيع",
  },
  en:{ dir:"ltr", demo:"Demo concept — prices are approximate for display; imagery is demo stock, not the house's gowns",
    collection:"Collection", rentbuy:"Rent or buy?", book:"Book a fitting", branches:"Branches", faq:"FAQ",
    eyebrow:"Mohamed Ismael Haute Couture",
    h1a:"Your gown,", h1b:"priced & placed.", lede:"No more waiting for a comment reply: browse the collection, compare rent vs buy side by side, and book a fitting in Cairo, Mansoura or Port Said — deposit paid online.",
    cta1:"View the looks", cta2:"Book a fitting",
    s1:"followers on Instagram", s2:"branches: Cairo · Mansoura · Port Said", s3:"of fittings & alterations",
    cap:"Demo imagery — not Mohamed Ismael gowns",
    a1t:"How much?", a1p:"Every look shows its rent price and buy price side by side. No “DM for price”.",
    a2t:"Where?", a2p:"Three branches: Cairo, Mansoura, and Port Said (the first). Pick yours while booking.",
    a3t:"How do I book?", a3p:"Choose a day and time, pay the booking deposit, get a confirmation code instantly.",
    colT:"The Collection — Lookbook", colS:"Approximate demo prices in EGP, for display only. Final price is confirmed at the atelier by size and alterations.",
    all:"All", ballgown:"Ballgown", mermaid:"Mermaid", evening:"Evening", hijab:"Hijab-friendly",
    rent:"Rent", buy:"Buy", egp:"EGP", approx:"approx. · demo", bookLook:"Book this look", shortlist:"Shortlist",
    rbT:"Rent or buy? Honestly.", rbS:"The same gown, two ways. The comparison asked in every comment — written once, here.",
    rentT:"Rent", buyT:"Buy",
    rentL:["About a third of the buy price","Fitting and alterations to your size before the day","Veil and overskirt as optional extras","Refundable insurance held, returned on hand-back","Return within 3 days after the wedding"],
    buyL:["The gown is yours — keepsake or resale","Couture made from scratch to your exact measurements","Alterations right up to the wedding day","Longer lead time: 6–10 weeks","For a design nobody else will wear"],
    calcT:"Estimate your total", calcS:"Pick the look, rent or buy, and extras — see the deposit now and the balance later.",
    gown:"Gown", mode:"Rent or buy", extras:"Extras",
    exVeil:"Beaded cathedral veil", exOver:"Detachable overskirt (second silhouette)", exHijab:"Hijab adaptation (sleeves & lining)", exRush:"Rush making",
    sumT:"Booking summary", subtotal:"Approx. total", deposit:"Deposit now (30%)", balance:"Balance at final fitting", insurance:"Refundable insurance (rent only)",
    bookT:"Book your fitting", bookS:"Choose branch, day and time — then your details and payment in the same step.",
    branch:"Branch", date:"Day", time:"Time", service:"Appointment type",
    svc1:"Ready gown fitting", svc2:"Couture commission consult", svc3:"Rental pickup / return",
    name:"Full name", email:"Email", phone:"Mobile number", address:"Address", city:"City / governorate", notes:"Notes (wedding date, size…)",
    pay:"Payment method", card:"Bank card", cash:"Cash at branch", instapay:"InstaPay / transfer",
    cardNo:"Card number", exp:"MM/YY", cvc:"CVC", confirm:"Confirm booking & pay deposit",
    err:"Please check: name, a valid email, mobile, address, city, day & time — and card details if paying by card.",
    doneT:"Your fitting is booked ✓", doneP:"Booking code", doneNote:"This is a demo — no real payment was taken. In production you'd get email + SMS confirmation.",
    again:"New booking", call:"Call us", ig:"Instagram",
    brT:"Branches", brS:"Demo hours: 11am–6pm, closed Fridays. Each branch's exact address is confirmed on your confirmation call.",
    faqT:"Asked every single day",
    faqs:[["Can a gown be adapted for hijab?","Yes — many looks are ready for adaptation (lined sheer sleeves, bodice lining). Use the hijab-friendly filter and add the adaptation extra in the estimator."],
      ["How long is a rental?","Pickup two days before the wedding, return within three days after. Insurance is fully refunded if the gown comes back intact."],
      ["I'm outside Egypt — can I order?","The house has a large international following. Remote commissions start with a video consult and precise measurements — choose “couture consult” and note your country."],
      ["How long does couture take?","6–10 weeks depending on embroidery. Rush making is available as an extra."],
      ["Is the deposit refundable?","Your appointment deposit counts toward the gown. Cancelling 48h ahead moves it to a new appointment."]],
    foot:"Demo concept made for presentation — not the official website. Prices, hours and imagery are approximate/demo, not from the house. Phone and branches from public sources.",
    fri:"Closed Fri", taken:"Taken", depositNote:"Deposit is 30% of the approx. total. Payment here is a demo.",
    hijabBadge:"Hijab-friendly", close:"Close", lead:"Lead time: rental ready · couture 6–10 weeks",
  },
};

const EXTRAS = [
  { id:"veil", price:3500, key:"exVeil" },
  { id:"over", price:6000, key:"exOver" },
  { id:"hijab", price:2500, key:"exHijab" },
  { id:"rush", price:8000, key:"exRush" },
];
const SLOTS = ["11:00","12:30","14:00","15:30","17:00"];
const fmt = (n) => n.toLocaleString("en-US");

export default function Page(){
  const [lang,setLang]=useState("ar");
  const t=T[lang];
  useEffect(()=>{document.documentElement.lang=lang;document.documentElement.dir=t.dir;},[lang,t.dir]);
  const [filter,setFilter]=useState("all");
  const [fav,setFav]=useState([]);
  const [detail,setDetail]=useState(null);
  const [gownId,setGownId]=useState(1);
  const [mode,setMode]=useState("rent");
  const [extras,setExtras]=useState(["veil"]);
  const [branch,setBranch]=useState("cairo");
  const [date,setDate]=useState("");
  const [slot,setSlot]=useState("");
  const [service,setService]=useState("svc1");
  const [form,setForm]=useState({name:"",email:"",phone:"",address:"",city:"",notes:"",pay:"card",cardNo:"",exp:"",cvc:""});
  const [err,setErr]=useState("");
  const [done,setDone]=useState(null);

  const days=useMemo(()=>{const out=[];const d=new Date();for(let i=1;i<=14;i++){const x=new Date(d);x.setDate(d.getDate()+i);out.push(x);}return out;},[]);
  const gown=GOWNS.find(g=>g.id===gownId)||GOWNS[0];
  const base=mode==="rent"?gown.rent:gown.buy;
  const extrasTotal=EXTRAS.filter(e=>extras.includes(e.id)).reduce((s,e)=>s+e.price,0);
  const total=base+extrasTotal;
  const deposit=Math.round(total*0.3);
  const insurance=mode==="rent"?10000:0;

  const shown=GOWNS.filter(g=>filter==="all"||(filter==="hijab"?g.hijab:g.cat===filter));
  const toggleFav=(id)=>setFav(f=>f.includes(id)?f.filter(x=>x!==id):[...f,id]);
  const toggleExtra=(id)=>setExtras(x=>x.includes(id)?x.filter(y=>y!==id):[...x,id]);
  const set=(k,v)=>setForm(f=>({...f,[k]:v}));
  const pickLook=(g)=>{setGownId(g.id);setDetail(null);document.getElementById("book")?.scrollIntoView({behavior:"smooth"});};

  function submit(e){
    e.preventDefault();
    const emailOk=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email);
    const phoneOk=form.phone.replace(/\D/g,"").length>=10;
    const cardOk=form.pay!=="card"||(form.cardNo.replace(/\D/g,"").length>=15&&/^\d{2}\/\d{2}$/.test(form.exp)&&form.cvc.length>=3);
    if(!form.name.trim()||!emailOk||!phoneOk||!form.address.trim()||!form.city.trim()||!date||!slot||!cardOk){setErr(t.err);return;}
    setErr("");
    setDone({code:"MI-"+Math.random().toString(36).slice(2,8).toUpperCase(),gown,mode,branch,date,slot,total,deposit,insurance,name:form.name});
  }

  const dayLabel=(d)=>d.toLocaleDateString(lang==="ar"?"ar-EG":"en-GB",{weekday:"short",day:"numeric",month:"short"});
  const branchName=(id)=>{const b=BRANCHES.find(x=>x.id===id);return lang==="ar"?b.ar:b.en;};

  return(
  <div dir={t.dir} lang={lang}>
    <div className="topbar">{t.demo}</div>
    <header><div className="wrap nav">
      <a className="logo" href="#top"><span className="mono">MI</span><span><b>MOHAMED ISMAEL</b><span>Haute Couture</span></span></a>
      <nav className="links">
        <a href="#collection">{t.collection}</a><a href="#rentbuy">{t.rentbuy}</a><a href="#branches">{t.branches}</a><a href="#faq">{t.faq}</a>
        <span aria-label={t.shortlist}>♥ {fav.length}</span>
        <button className="pill" onClick={()=>setLang(lang==="ar"?"en":"ar")}>{lang==="ar"?"English":"العربية"}</button>
        <a className="pill dark keep" href="#book" style={{textDecoration:"none"}}>{t.book}</a>
      </nav>
    </div></header>

    <main id="top">
      <div className="wrap hero">
        <div className="hero-copy">
          <p className="eyebrow">{t.eyebrow}</p>
          <h1>{t.h1a}<br/><em>{t.h1b}</em></h1>
          <p className="lede">{t.lede}</p>
          <div className="cta"><a className="btn" href="#collection">{t.cta1}</a><a className="btn ghost" href="#book">{t.cta2}</a></div>
          <div className="stats">
            <div className="stat"><b>1.4M</b><span>{t.s1}</span></div>
            <div className="stat"><b>3</b><span>{t.s2}</span></div>
            <div className="stat"><b>6–10</b><span>{lang==="ar"?"أسابيع تفصيل كوتور":"weeks couture making"}</span></div>
          </div>
        </div>
        <div className="hero-img"><img src={IMG["10.jpg"]} alt="Bridal gown — demo imagery"/><div className="caption">{t.cap} · @mohamedismaelcouture</div></div>
      </div>

      <div className="wrap"><div className="answers">
        <div className="answer"><h3>{t.a1t}</h3><p>{t.a1p}</p></div>
        <div className="answer"><h3>{t.a2t}</h3><p>{t.a2p}</p></div>
        <div className="answer"><h3>{t.a3t}</h3><p>{t.a3p}</p></div>
      </div></div>

      <section id="collection"><div className="wrap">
        <div className="sec-head"><div><p className="eyebrow">Lookbook · 2026</p><h2>{t.colT}</h2><p className="sub">{t.colS}</p></div>
          <div className="filters">
            {["all","ballgown","mermaid","evening","hijab"].map(f=>(
              <button key={f} className={"chip"+(filter===f?" on":"")} onClick={()=>setFilter(f)}>{t[f]}</button>))}
          </div></div>
        <div className="grid">
          {shown.map(g=>(
            <article className="card" key={g.id}>
              <div className="ph"><img src={g.img} alt={g[lang].n+" — demo imagery"} loading="lazy"/>
                <span className="lookno">LOOK {String(g.id).padStart(2,"0")}</span>
                <button className={"heart"+(fav.includes(g.id)?" on":"")} aria-label={t.shortlist} onClick={()=>toggleFav(g.id)}>♥</button></div>
              <div className="card-body">
                <h3>{g[lang].n}</h3><p className="meta">{g[lang].d}</p>
                <p className="meta">{g[lang].s}{g.hijab?" · "+t.hijabBadge:""}</p>
                <div className="prices">
                  <div><span>{t.rent}</span><b>{fmt(g.rent)}</b> {t.egp}</div>
                  <div><span>{t.buy}</span><b>{fmt(g.buy)}</b> {t.egp}</div>
                </div>
                <p className="note">{t.approx}</p>
                <button className="btn ghost" onClick={()=>setDetail(g)}>{lang==="ar"?"التفاصيل":"Details"}</button>
                <button className="btn" onClick={()=>pickLook(g)}>{t.bookLook}</button>
              </div>
            </article>))}
        </div>
      </div></section>

      <section id="rentbuy" className="dark"><div className="wrap">
        <div className="sec-head"><div><p className="eyebrow" style={{color:"#b08d57"}}>Rent vs Buy</p><h2>{t.rbT}</h2><p className="sub">{t.rbS}</p></div></div>
        <div className="compare">
          <div className="panel"><h3>{t.rentT}</h3><ul>{t.rentL.map(x=><li key={x}>{x}</li>)}</ul></div>
          <div className="panel"><h3>{t.buyT}</h3><ul>{t.buyL.map(x=><li key={x}>{x}</li>)}</ul></div>
        </div>
      </div></section>

      <section id="book"><div className="wrap">
        <div className="sec-head"><div><p className="eyebrow">Atelier Appointment</p><h2>{t.bookT}</h2><p className="sub">{t.bookS} {t.calcS}</p></div></div>
        {done?(
          <div className="success"><h3>{t.doneT}</h3>
            <p>{t.doneP}: <b dir="ltr">{done.code}</b><br/>
            {done.gown[lang].n} · {done.mode==="rent"?t.rent:t.buy} · {branchName(done.branch)}<br/>
            {done.date} · {done.slot}<br/>
            {t.deposit}: <b>{fmt(done.deposit)} {t.egp}</b> · {t.subtotal}: {fmt(done.total)} {t.egp}
            {done.insurance?<> · {t.insurance}: {fmt(done.insurance)} {t.egp}</>:null}</p>
            <p className="note">{t.doneNote}</p>
            <button className="btn" onClick={()=>setDone(null)}>{t.again}</button>
          </div>
        ):(
        <form onSubmit={submit} noValidate>
          {err&&<div className="err">{err}</div>}
          <div className="calc">
            <div className="panel light">
              <h3>{t.calcT}</h3>
              <div className="two">
                <div className="field"><label>{t.gown}</label>
                  <select value={gownId} onChange={e=>setGownId(Number(e.target.value))}>
                    {GOWNS.map(g=><option key={g.id} value={g.id}>{g[lang].n}</option>)}
                  </select></div>
                <div className="field"><label>{t.mode}</label>
                  <select value={mode} onChange={e=>setMode(e.target.value)}>
                    <option value="rent">{t.rent} — {fmt(gown.rent)} {t.egp}</option>
                    <option value="buy">{t.buy} — {fmt(gown.buy)} {t.egp}</option>
                  </select></div>
              </div>
              <label>{t.extras}</label>
              {EXTRAS.map(e=>(
                <label className="check" key={e.id}>
                  <input type="checkbox" checked={extras.includes(e.id)} onChange={()=>toggleExtra(e.id)}/>
                  <span>{t[e.key]} — <b>{fmt(e.price)} {t.egp}</b> <span className="note">({t.approx})</span></span>
                </label>))}
              <p className="note" style={{marginTop:14}}>{t.lead}</p>

              <h3 style={{marginTop:34}}>{t.bookT}</h3>
              <div className="two">
                <div className="field"><label>{t.branch}</label>
                  <select value={branch} onChange={e=>setBranch(e.target.value)}>
                    {BRANCHES.map(b=><option key={b.id} value={b.id}>{lang==="ar"?b.ar:b.en}</option>)}
                  </select></div>
                <div className="field"><label>{t.service}</label>
                  <select value={service} onChange={e=>setService(e.target.value)}>
                    <option value="svc1">{t.svc1}</option><option value="svc2">{t.svc2}</option><option value="svc3">{t.svc3}</option>
                  </select></div>
              </div>
              <div className="field"><label>{t.date}</label>
                <div className="slots">
                  {days.map(d=>{const iso=d.toISOString().slice(0,10);const fri=d.getDay()===5;return(
                    <button type="button" key={iso} disabled={fri} title={fri?t.fri:""}
                      className={"slot"+(date===iso?" on":"")} onClick={()=>{setDate(iso);setSlot("");}}>
                      {dayLabel(d)}{fri?" · "+t.fri:""}</button>);})}
                </div></div>
              <div className="field"><label>{t.time}</label>
                <div className="slots">
                  {SLOTS.map((s,i)=>{const taken=date&&(date.charCodeAt(9)+i)%4===0;return(
                    <button type="button" key={s} disabled={!date||taken} title={taken?t.taken:""}
                      className={"slot"+(slot===s?" on":"")} onClick={()=>setSlot(s)} dir="ltr">{s}</button>);})}
                </div></div>

              <div className="two">
                <div className="field"><label>{t.name} *</label><input value={form.name} onChange={e=>set("name",e.target.value)} autoComplete="name"/></div>
                <div className="field"><label>{t.phone} *</label><input value={form.phone} onChange={e=>set("phone",e.target.value)} inputMode="tel" autoComplete="tel" placeholder="01xxxxxxxxx"/></div>
              </div>
              <div className="field"><label>{t.email} *</label><input type="email" value={form.email} onChange={e=>set("email",e.target.value)} autoComplete="email" placeholder="you@example.com"/></div>
              <div className="two">
                <div className="field"><label>{t.address} *</label><input value={form.address} onChange={e=>set("address",e.target.value)} autoComplete="street-address"/></div>
                <div className="field"><label>{t.city} *</label><input value={form.city} onChange={e=>set("city",e.target.value)}/></div>
              </div>
              <div className="field"><label>{t.notes}</label><textarea value={form.notes} onChange={e=>set("notes",e.target.value)}/></div>

              <div className="field"><label>{t.pay}</label>
                <div className="slots">
                  {[["card",t.card],["instapay",t.instapay],["cash",t.cash]].map(([v,l])=>(
                    <button type="button" key={v} className={"slot"+(form.pay===v?" on":"")} onClick={()=>set("pay",v)}>{l}</button>))}
                </div></div>
              {form.pay==="card"&&(
                <div>
                  <div className="field"><label>{t.cardNo} *</label>
                    <input dir="ltr" inputMode="numeric" placeholder="4242 4242 4242 4242" value={form.cardNo}
                      onChange={e=>set("cardNo",e.target.value.replace(/[^\d]/g,"").slice(0,16).replace(/(.{4})/g,"$1 ").trim())}/></div>
                  <div className="two">
                    <div className="field"><label>{t.exp} *</label><input dir="ltr" placeholder="12/28" value={form.exp}
                      onChange={e=>{let v=e.target.value.replace(/[^\d]/g,"").slice(0,4);if(v.length>2)v=v.slice(0,2)+"/"+v.slice(2);set("exp",v);}}/></div>
                    <div className="field"><label>{t.cvc} *</label><input dir="ltr" inputMode="numeric" placeholder="123" value={form.cvc}
                      onChange={e=>set("cvc",e.target.value.replace(/[^\d]/g,"").slice(0,4))}/></div>
                  </div>
                </div>)}
            </div>

            <aside className="summary">
              <h3>{t.sumT}</h3>
              <img src={gown.img} alt="" style={{width:"100%",height:190,objectFit:"cover",marginBottom:16}}/>
              <div className="row"><span>{gown[lang].n}</span><span>{mode==="rent"?t.rent:t.buy}</span></div>
              <div className="row"><span>{branchName(branch)}</span><span dir="ltr">{date||"—"} {slot}</span></div>
              <div className="row"><span>{t.subtotal}</span><b>{fmt(total)} {t.egp}</b></div>
              {insurance>0&&<div className="row"><span>{t.insurance}</span><span>{fmt(insurance)} {t.egp}</span></div>}
              <div className="row"><span>{t.balance}</span><span>{fmt(total-deposit)} {t.egp}</span></div>
              <div className="row total"><span>{t.deposit}</span><b>{fmt(deposit)} {t.egp}</b></div>
              <p className="note" style={{margin:"14px 0"}}>{t.depositNote} {t.approx}.</p>
              <button className="btn gold" type="submit" style={{width:"100%"}}>{t.confirm}</button>
              <p style={{marginTop:16,display:"flex",gap:16,flexWrap:"wrap"}}>
                <a href={"tel:"+PHONE}>{t.call}: <span dir="ltr">0103 360 0080</span></a>
                <a href={IG} target="_blank" rel="noreferrer">{t.ig} @mohamedismaelcouture</a>
              </p>
            </aside>
          </div>
        </form>)}
      </div></section>

      <section id="branches" style={{paddingTop:0}}><div className="wrap">
        <div className="sec-head"><div><h2>{t.brT}</h2><p className="sub">{t.brS}</p></div></div>
        <div className="branches">
          {BRANCHES.map(b=>(
            <div className="branch" key={b.id}><h3>{lang==="ar"?b.ar:b.en}</h3>
              <p>{lang==="ar"?b.noteAr:b.noteEn}</p>
              <p><a href={"tel:"+PHONE} dir="ltr">0103 360 0080</a> · 11:00–18:00</p>
              <button className="btn ghost" onClick={()=>{setBranch(b.id);document.getElementById("book")?.scrollIntoView({behavior:"smooth"});}}>{t.book}</button>
            </div>))}
        </div>
      </div></section>

      <section id="faq" style={{paddingTop:0}}><div className="wrap">
        <div className="sec-head"><div><h2>{t.faqT}</h2></div></div>
        <div className="faq">{t.faqs.map(([q,a])=>(<details key={q}><summary>{q}</summary><p>{a}</p></details>))}</div>
      </div></section>
    </main>

    <footer><div className="wrap">
      <b>MOHAMED ISMAEL — HAUTE COUTURE</b>
      <p>{t.foot}</p>
      <p><a href={IG} target="_blank" rel="noreferrer">@mohamedismaelcouture</a> · <a href="https://www.instagram.com/mohamedismaelbridal/" target="_blank" rel="noreferrer">@mohamedismaelbridal</a> · <a href={"tel:"+PHONE} dir="ltr">+20 103 360 0080</a></p>
    </div></footer>

    <div className="mobilebar">
      <a className="btn ghost" href={"tel:"+PHONE}>{t.call}</a>
      <a className="btn" href="#book">{t.book}</a>
    </div>

    {detail&&(
      <div className="modal" onClick={()=>setDetail(null)}>
        <div className="modal-box" onClick={e=>e.stopPropagation()}>
          <div className="ph"><img src={detail.img} alt={detail[lang].n}/></div>
          <div className="modal-body">
            <button className="close" aria-label={t.close} onClick={()=>setDetail(null)}>×</button>
            <p className="eyebrow">LOOK {String(detail.id).padStart(2,"0")}</p>
            <h2 style={{fontSize:34}}>{detail[lang].n}</h2>
            <p className="sub">{detail[lang].d}</p>
            <p className="meta" style={{margin:"16px 0"}}>{detail[lang].s}{detail.hijab?" · "+t.hijabBadge:""}<br/>{t.lead}<br/>{t.cap}</p>
            <div className="prices">
              <div><span>{t.rent}</span><b>{fmt(detail.rent)}</b> {t.egp}</div>
              <div><span>{t.buy}</span><b>{fmt(detail.buy)}</b> {t.egp}</div>
            </div>
            <p className="note" style={{margin:"12px 0 20px"}}>{t.approx} · {t.insurance}: {fmt(10000)} {t.egp}</p>
            <button className="btn" style={{width:"100%"}} onClick={()=>pickLook(detail)}>{t.bookLook}</button>
          </div>
        </div>
      </div>)}
  </div>);
}
