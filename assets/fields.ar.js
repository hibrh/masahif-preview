/* The six-field description of every Qur'an (Arabic pages). Read by site.js fieldsOf().
   d (التوثيق): 'ok' موثَّق, 'at' منسوب, '' = — (awaiting Ibrahim's decision)
   w (الوقف):   'kh' برسم الخزانة, 'hb' محبَّس بعد نسخه, 'kh hb' both, '' = —
   t (النوع):   'ms' (default) مخطوط, 'li' طبعة حجرية, 'pr' مخطوط منشور طباعيا, '' = —
   s, c, p override what site.js derives from the data: s (الحال) and c (التمام) from status, p (نماذج) from the plates and PDFs
   cd: the text of «تاريخ النسخ» when the date of the card is not a copy date; cp, pl: copyist and place of the lost Qur'ans */
window.MS_FIELDS = {
 adarisa:{ qarawiyyin902:{d:'at'} },
 murabitun:{
  almeria:{d:'ok'}, munich:{d:'ok'}, cordoba538:{d:'ok'}, uppsala:{d:'ok'}, madina:{s:'no', d:'ok', c:'', p:'no', cd:'12 ذو الحجة 488هـ · 1095م'} },
 muwahhidun:{
  murtada:{d:'ok', w:'hb'}, sharishi:{d:'ok'}, ceuta:{d:'ok'}, ghattus578:{d:'ok'}, valencia:{d:'ok'}, seville:{d:'ok'},
  pink:{d:'at', w:'hb', cd:'غير مذكور؛ وُقف في صفر 650هـ، فنسخه قبل ذلك'},
  abuishaq:{d:'at', w:'hb', cd:'غير مذكور؛ وُقفت في 22 شعبان 635هـ، فنسخها قبل ذلك'},
  malaga:{d:'ok', w:'hb'}, tinmal:{d:'ok', w:'hb', cd:'632هـ؛ أما 649هـ فتاريخ وقفها'},
  murri:{d:'ok'}, ghattus:{d:'ok'}, ibnmarzuq:{d:''}, anon:{d:'ok'} },
 marini:{
  yaqub:{d:'ok', w:'kh hb'}, aqsa:{d:''}, houston:{d:'ok'},
  mecca703:{d:'', cd:'غير معروف؛ أُرسلت إلى مكة سنة 703هـ', cp:'أحمد بن الحسن، كما ذكر ابن خلدون'},
  chella:{d:'', cp:'السلطان أبو الحسن بيده'}, medina:{d:'', cp:'السلطان أبو الحسن بيده'}, mecca:{d:'', cp:'السلطان أبو الحسن بيده'},
  hebron:{d:'', cp:'بدأها السلطان أبو الحسن', pl:'بدأها في بجاية'},
  abusaid:{d:'ok', w:'kh hb', cd:'غير مؤرخ؛ محصور في مدة حكم السلطان أبي سعيد عثمان (بين 710 و731هـ)'},
  inan:{d:'at', w:'hb', cd:'غير مؤرخ؛ يُقدَّر بين 749 و759هـ بسبب وقفه'},
  ar385:{d:'ok'}, khalili:{d:'ok'}, met3721:{d:'at'}, bnrm739:{d:''} },
 wattasi:{
  qarawiyyin879:{d:'at', w:'hb', cd:'غير معروف؛ والمعروف تاريخ تحبيسه: 949هـ'}, green1304:{d:'at'} },
 saadi:{
  mansur:{d:'ok', w:'kh'}, ghalib:{d:'ok', w:'kh'}, maryam:{d:'ok', w:'kh'}, abdalqadir:{d:'ok', w:'kh'}, sufyani:{d:'ok'}, ghazwani1063:{d:'ok'},
  akbar:{d:'at', w:'hb', cd:'غير معروف؛ والمعروف تاريخ تحبيسه: رمضان 1011هـ'},
  tunis4137:{d:''}, arabe7253:{d:''}, hasani:{d:'ok'}, ibnhusayn:{d:'ok'},
  qarawiyyin5:{d:'at', w:'hb', cd:'غير معروف؛ حُبّس في جمادى الآخرة 1020هـ، فنسخه قبل ذلك'},
  lyautey:{s:'', d:''}, dra1069:{d:'ok'}, malta:{d:'ok'} },
 alawi:{
  ali1142:{d:'', w:'hb'}, aisha:{d:'ok'}, qandusi:{d:'ok'}, amina:{s:'', d:'at'},
  litho1296:{d:'', t:'li', cd:'غير معروف؛ وتاريخ الطبع 1296هـ'},
  zouitn1347:{d:'', t:'li', cd:'غير معروف؛ وتاريخ الطبعة الأولى 1347هـ'},
  bahaoui1387:{d:'', t:'pr', p:'part'},
  musabba1417:{d:'', t:'pr', cd:'غير معروف؛ وتاريخ الطبع 1417هـ'},
  hamidi:{d:'', t:'', cd:'غير معروف لكل مصحف؛ بدأ كتابتها سنة 1420هـ'},
  muhammadi1431:{d:'', t:'pr', cd:'غير معروف؛ وتاريخ الأمر به 8 ربيع الأول 1431هـ'},
  medina1155:{d:'', cd:'غير معروف؛ أُهديت سنة 1155هـ'},
  zabadi:{d:'', cp:'فاطمة بنت علي الزبادي'}, tamsamani:{d:'', cp:'محمد بن الحاج محمد الريفي التمسماني'} }
};
