export type Language = 'en' | 'ar' | 'zh' | 'fr' | 'es' | 'pt';

export type Translation = {
  title: string;
  subtitle: string;
  slogan: string;
  manifesto_p1: string;
  manifesto_p2: string;
  sign_title: string;
  name_label: string;
  email_label: string;
  country_label: string;
  sign_button: string;
  live_counter: string;
  share: string;
  signing: string;
  signed: string;
  palestine_slogan: string;
  email_sent: string;
};

export const translations: Record<Language, Translation> = {
  en: {
    title: "I Stand With Iran",
    subtitle: "The Minab School Manifesto",
    slogan: "Justice for Minab. Peace for Tomorrow.",
    manifesto_p1: "On February 28, 2026, the world stood still as the Minab School was reduced to ash and rubble. One hundred and twenty innocent children, whose only crime was seeking an education, had their futures violently stolen. This was not just an attack on a building; it was an assault on humanity, a deliberate extinguishing of 120 bright lights.",
    manifesto_p2: "We refuse to let their memory fade into the statistics of conflict. This is a global call for international justice and unquestionable sovereignty. We demand accountability. We stand with the grieving families, and we stand with the resilient people of Iran. Our voices will not be silenced until justice is served and true peace is secured.",
    sign_title: "Add Your Name to the Manifesto",
    name_label: "Full Name",
    email_label: "Email Address",
    country_label: "Country",
    sign_button: "Sign the Manifesto",
    live_counter: "Live Global Support Signatures",
    share: "Amplify Our Voice",
    signing: "Signing...",
    signed: "Thank you for your support.",
    palestine_slogan: "Iran stands with Palestine",
    email_sent: "A confirmation email has been sent to your address in your selected language.",
  },
  ar: {
    title: "أنا أتضامن مع إيران",
    subtitle: "بيان مدرسة ميناب",
    slogan: "العدالة لميناب. السلام للغد.",
    manifesto_p1: "في 28 فبراير 2026، توقف العالم عن الحركة بينما تحولت مدرسة ميناب إلى رماد وركام. مائة وعشرون طفلاً بريئاً، جريمتهم الوحيدة كانت السعي وراء التعليم، سُرقت مستقبلهم بعنف. لم يكن هذا مجرد هجوم على مبنى؛ كان اعتداءً على الإنسانية، وإطفاءً متعمداً لـ 120 نوراً ساطعاً.",
    manifesto_p2: "نرفض أن تتلاشى ذكراهم في إحصائيات الصراع. هذه دعوة عالمية للعدالة الدولية والسيادة التي لا جدال فيها. نحن نطالب بالمساءلة. نحن نقف مع العائلات الثكلى، ونقف مع الشعب الإيراني الصامد. لن يتم إسكات أصواتنا حتى تتحقق العدالة ويتم تأمين السلام الحقيقي.",
    sign_title: "أضف اسمك إلى البيان",
    name_label: "الاسم الكامل",
    email_label: "عنوان البريد الإلكتروني",
    country_label: "البلد",
    sign_button: "وقع على البيان",
    live_counter: "توقيعات الدعم العالمي المباشر",
    share: "تضخيم صوتنا",
    signing: "يتم التوقيع...",
    signed: "شكرا لدعمك.",
    palestine_slogan: "إيران تقف مع فلسطين",
    email_sent: "تم إرسال بريد إلكتروني للتأكيد إلى عنوانك باللغة التي اخترتها.",
  },
  zh: {
    title: "我与伊朗同在",
    subtitle: "米纳布学校宣言",
    slogan: "为米纳伸张正义。为明天祈求和平。",
    manifesto_p1: "2026年2月28日，米纳布学校化为灰烬和瓦砾，世界为之停滞。120名无辜的儿童，他们唯一的罪过就是寻求教育，但他们的未来却被暴力夺走。这不仅是对一栋建筑的袭击，更是对人类的侮辱，是蓄意熄灭120盏明灯。",
    manifesto_p2: "我们拒绝让他们的记忆在冲突的统计数据中消退。这是对国际正义和不容置疑的主权的全球呼吁。我们要求追究责任。我们与悲痛的家庭同在，我们与坚韧的伊朗人民同在。在正义得到伸张、真正的和平得到保障之前，我们的声音不会被压制。",
    sign_title: "在宣言上签名",
    name_label: "全名",
    email_label: "电子邮件地址",
    country_label: "国家",
    sign_button: "签署宣言",
    live_counter: "全球实时支持签名",
    share: "扩大我们的声音",
    signing: "签署中...",
    signed: "感谢您的支持。",
    palestine_slogan: "伊朗与巴勒斯坦同在",
    email_sent: "确认邮件已以您选择的语言发送到您的邮箱。",
  },
  fr: {
    title: "Je soutiens l'Iran",
    subtitle: "Le Manifeste de l'École Minab",
    slogan: "Justice pour Minab. Paix pour demain.",
    manifesto_p1: "Le 28 février 2026, le monde s'est figé alors que l'école de Minab était réduite en cendres et en décombres. Cent vingt enfants innocents, dont le seul crime était de chercher à s'instruire, ont vu leur avenir violemment volé. Ce n'était pas seulement une attaque contre un bâtiment ; c'était un assaut contre l'humanité, l'extinction délibérée de 120 lumières brillantes.",
    manifesto_p2: "Nous refusons de laisser leur mémoire s'effacer dans les statistiques des conflits. C'est un appel mondial à la justice internationale et à une souveraineté incontestable. Nous exigeons des comptes. Nous sommes aux côtés des familles en deuil, et nous sommes aux côtés du peuple iranien résilient. Nos voix ne seront pas réduites au silence tant que la justice ne sera pas rendue et que la vraie paix ne sera pas assurée.",
    sign_title: "Ajoutez votre nom au manifeste",
    name_label: "Nom complet",
    email_label: "Adresse e-mail",
    country_label: "Pays",
    sign_button: "Signer le Manifeste",
    live_counter: "Signatures de soutien mondial en direct",
    share: "Amplifiez notre voix",
    signing: "Signature...",
    signed: "Merci pour votre soutien.",
    palestine_slogan: "L'Iran est solidaire de la Palestine",
    email_sent: "Un e-mail de confirmation a été envoyé à votre adresse dans la langue sélectionnée.",
  },
  es: {
    title: "Yo estoy con Irán",
    subtitle: "El Manifiesto de la Escuela Minab",
    slogan: "Justicia para Minab. Paz para el mañana.",
    manifesto_p1: "El 28 de febrero de 2026, el mundo se paralizó cuando la Escuela Minab fue reducida a cenizas y escombros. A ciento veinte niños inocentes, cuyo único delito era buscar una educación, se les robó violentamente su futuro. No fue sólo un ataque a un edificio; fue un asalto a la humanidad, la extinción deliberada de 120 luces brillantes.",
    manifesto_p2: "Nos negamos a dejar que su memoria se desvanezca en las estadísticas de los conflictos. Este es un llamado global por la justicia internacional y la soberanía incuestionable. Exigimos rendición de cuentas. Estamos con las familias en duelo y estamos con el resiliente pueblo de Irán. Nuestras voces no serán silenciadas hasta que se haga justicia y se asegure la verdadera paz.",
    sign_title: "Añade tu nombre al manifiesto",
    name_label: "Nombre completo",
    email_label: "Correo electrónico",
    country_label: "País",
    sign_button: "Firmar el Manifiesto",
    live_counter: "Firmas locales de apoyo mundial",
    share: "Amplifica nuestra voz",
    signing: "Firmando...",
    signed: "Gracias por tu apoyo.",
    palestine_slogan: "Irán apoya a Palestina",
    email_sent: "Se ha enviado un correo electrónico de confirmación a su dirección en el idioma seleccionado.",
  },
  pt: {
    title: "Eu estou com o Irã",
    subtitle: "O Manifesto da Escola Minab",
    slogan: "Justiça para Minab. Paz para o amanhã.",
    manifesto_p1: "Em 28 de fevereiro de 2026, o mundo parou enquanto a Escola Minab era reduzida a cinzas e escombros. Cento e vinte crianças inocentes, cujo único crime era buscar uma educação, tiveram seus futuros violentamente roubados. Não foi apenas um ataque a um prédio; foi um ataque à humanidade, a extinção deliberada de 120 luzes brilhantes.",
    manifesto_p2: "Recusamo-nos a deixar que sua memória desapareça nas estatísticas de conflitos. Este é um apelo global por justiça internacional e soberania inquestionável. Exigimos punição. Estamos com as famílias em luto e com o resiliente povo do Irã. Nossas vozes não serão silenciadas até que a justiça seja feita e a verdadeira paz seja garantida.",
    sign_title: "Adicione seu nome ao manifesto",
    name_label: "Nome completo",
    email_label: "Endereço de e-mail",
    country_label: "País",
    sign_button: "Assinar o Manifesto",
    live_counter: "Assinaturas de apoio global ao vivo",
    share: "Amplifique nossa voz",
    signing: "Assinando...",
    signed: "Obrigado pelo seu apoio.",
    palestine_slogan: "O Irã está com a Palestina",
    email_sent: "Um e-mail de confirmação foi enviado para o seu endereço no idioma selecionado.",
  }
};
