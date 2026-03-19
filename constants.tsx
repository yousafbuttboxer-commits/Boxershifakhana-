
import { TreatmentCategory, Testimonial } from './types';
import { Brain, Ear, Activity, Heart, Bone, Footprints, Wind, Eye, Thermometer, UserCheck, Smile, Droplet, Sun } from 'lucide-react';
import React from 'react';

// Mapping strings to Lucide components for dynamic rendering
export const ICON_MAP: Record<string, React.FC<any>> = {
  Brain: Brain,
  Ear: Ear,
  Activity: Activity,
  Heart: Heart, 
  Bone: Bone,
  Footprints: Footprints,
  Wind: Wind,
  Eye: Eye,
  Thermometer: Thermometer,
  UserCheck: UserCheck,
  Smile: Smile,
  Droplet: Droplet,
  Sun: Sun
};

// NOTE TO HAKEEM SAHAB: You can replace the 'remedy' text below with your specific expert formulations.
export const TREATMENTS_DATA: TreatmentCategory[] = [
  {
    id: 'hair-head',
    title: '1. Head & Hair (Amraz-e-Raas)',
    description: 'Specialized Regimental (Ilaj-bit-Tadbeer) and Pharmacotherapy for scalp disorders.',
    treatments: [
      {
        name: 'Hair Fall (Girtay Baal / گرتے بال)',
        remedy: 'Roghan-e-Baiza Murgh & Itrifal Ustukhuddus. / روغن بیضہ مرغ اور اطریفل اسطوخودوس۔'
      },
      {
        name: 'Alopecia (Ganja Pan / گنجا پن)',
        remedy: 'Marham-e-Jadeed with Roghan-e-Zaitoon (Topical). / مرہم جدید اور روغن زیتون (بیرونی)۔'
      },
      {
        name: 'Premature Greying (Qabl-az-Waqt Safedi / بالوں کا سفید ہونا)',
        remedy: 'Itrifal Sagheer & Kushta Faulad (Oral). / اطریفل صغیر اور کشتہ فولاد۔'
      },
      {
        name: 'Dandruff (Sikri / خشکی سکری)',
        remedy: 'Roghan-e-Neem followed by Arq-e-Gulab washing. / روغن نیم اور عرق گلاب سے دھلائی۔'
      },
      {
        name: 'Itchy Scalp (Sar ki Kharish / سر کی خارش)',
        remedy: 'Roghan-e-Kamila & Musaffi-e-Khoon syrups. / روغن کمیلہ اور مصفی خون شربت۔'
      },
      {
        name: 'Weak Roots (Balon ki Kamzori / بالوں کی جڑوں کی کمزوری)',
        remedy: 'Roghan-e-Badam Shirin & Khamira Gaozaban. / روغن بادام شیریں اور خمیرہ گاؤزبان۔'
      },
      {
        name: 'Lice Treatment (Jooen / جوئیں)',
        remedy: 'Arq-e-Neem & Roghan-e-Dhatura (Caution Required). / عرق نیم اور روغن دھتورہ (احتیاط لازمی ہے)۔'
      }
    ],
    iconName: 'Smile',
    image: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'brain-nerves',
    title: '2. Brain & Nerves (Amraz-e-Dimagh)',
    description: 'Correction of Mizaj-e-Dimagh using Muqawwi-e-Dimagh (Brain Tonics).',
    treatments: [
      {
        name: 'Melancholia (Malikholiya / مالیخولیا)',
        remedy: 'Sharbat-e-Ahmed Shah & Mufarrah-e-Yaqooti. / شربت احمد شاہ اور مفرح یاقوتی۔'
      },
      {
        name: 'Migraine (Shaqeeqa / شقیقہ)',
        remedy: 'Itrifal Ustukhuddus & Roghan-e-Kahu (Massage). / اطریفل اسطوخودوس اور روغن کاہو۔'
      },
      {
        name: 'Chronic Headache (Suda-e-Muzmin / پرانا سر درد)',
        remedy: 'Itrifal Kishneezi & Roghan-e-Labub. / اطریفل کشنیزی اور روغن لبوب۔'
      },
      {
        name: 'Half-Headache (Adha Sisi / آدھا سیسی)',
        remedy: 'Roghan-e-Qust (Forehead Application). / روغن قسط (پیشانی پر لیپ)۔'
      },
      {
        name: 'Epilepsy (Mirgi / مرگی)',
        remedy: 'Khamira Gaozaban Ambari Jadwar Ood Saleeb Wala. / خمیرہ گاؤزبان عنبری جدوار عود صلیب والا۔'
      },
      {
        name: 'Paralysis (Falij / فالج)',
        remedy: 'Majun Azaraqi & Roghan-e-Surkh (Massage). / معجون ازراقی اور روغن سرخ سے مالش۔'
      },
      {
        name: 'Facial Palsy (Laqwa / لقوہ)',
        remedy: 'Majun Jograj Gugal & Fasad (Venesection - if required). / معجون جوگراج گوگل اور فصد (اگر ضرورت ہو)۔'
      },
      {
        name: 'Amnesia (Nisyan / نسیان - بھولنا)',
        remedy: 'Khamira Abresham Hakim Arshad Wala. / خمیرہ ابریشم حکیم ارشد والا۔'
      },
      {
        name: 'Insomnia (Sahab / بے خوابی)',
        remedy: 'Roghan-e-Kaddu (Scalp/Feet Massage). / روغن کدو (سر اور پاؤں کی مالش)۔'
      },
      {
        name: 'Anxiety (Iztirab / گھبراہٹ)',
        remedy: 'Khamira Marwareed. / خمیرہ مروارید۔'
      },
      {
        name: 'Depression (Rak-e-Nafsi / ذہنی دباؤ)',
        remedy: 'Mufarrah-e-Yaqooti & Arq-e-Gaozaban. / مفرح یاقوتی اور عرق گاؤزبان۔'
      },
      {
        name: 'Vertigo (Dwar / چکر آنا)',
        remedy: 'Jawarish Amla & Kushta Marjan. / جوارش آملہ اور کشتہ مرجان۔'
      },
      {
        name: 'Tremors (Rasha / رعشہ)',
        remedy: 'Majun Falasfa & Majun Chobchini. / معجون فلاسفہ اور معجون چوب چینی۔'
      }
    ],
    iconName: 'Brain',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'eye',
    title: '3. Eyes (Amraz-e-Chashm)',
    description: 'Opthalmic tonics and collyriums (Surma/Kohl) for vision.',
    treatments: [
      {
        name: 'Weak Eyesight (Zauf-e-Basarat / نظر کی کمزوری)',
        remedy: 'Khamira Gaozaban & Arq-e-Gulab (Eyewash). / خمیرہ گاؤزبان اور عرق گلاب۔'
      },
      {
        name: 'Cataract Initial Stage (Nazla-ul-Ma / موتیابند)',
        remedy: 'Surma-e-Mugolliz & Arq-e-Mako. / سرمہ مغلظ اور عرق مکو۔'
      },
      {
        name: 'Conjunctivitis (Ashob-e-Chashm / آشوب چشم)',
        remedy: 'Arq-e-Mako (Drops) & Purging (Munzij-e-Safra). / عرق مکو (قطرے) اور منضج صفرا۔'
      },
      {
        name: 'Watery Eyes (Dama / آنکھوں سے پانی بہنا)',
        remedy: 'Itrifal Kishneezi & Arq-e-Badiyan. / اطریفل کشنیزی اور عرق بادیان۔'
      },
      {
        name: 'Night Blindness (Ratonadhi / شب کوری)',
        remedy: 'Jawarish Jalinus & Fish Oil Capsules. / جوارش جالینوس اور مچھلی کا تیل۔'
      },
      {
        name: 'Sty (Guhanjani / گوہانجنی)',
        remedy: 'Zimad-e-Rasaut (Paste application). / ضماد رسوت۔'
      }
    ],
    iconName: 'Eye',
    image: 'https://images.unsplash.com/photo-1559563362-c667ba5f5480?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'ent',
    title: '4. Ear, Nose & Throat (Amraz-e-Anf o Uzn)',
    description: 'Specific therapies for ENT infections and blockages.',
    treatments: [
      {
        name: 'Chronic Sinusitis (Iltehab-e-Tajaweef / سائنس)',
        remedy: 'Inhalation of Joshanda & Itrifal Ustukhuddus. / جوشاندہ کی بھاپ اور اطریفل اسطوخودوس۔'
      },
      {
        name: 'Cold & Flu (Nazla Zukam / نزلہ زکام)',
        remedy: 'Lauq-e-Sapistan & Sharbat-e-Nazla. / لعوق سپستاں اور شربت نزلہ۔'
      },
      {
        name: 'Nose Bleed (Ruaaf / نکسیر)',
        remedy: 'Qurs-e-Bandish-e-Khoon & Sirka (Inhalation). / قرص بندش خون اور سرکہ۔'
      },
      {
        name: 'Nasal Polyps (Bawaseer-e-Anf / ناک کا گوشت)',
        remedy: 'Roghan-e-Kalonji (Nasal Drops). / روغن کلونجی (قطرے)۔'
      },
      {
        name: 'Ear Pain (Waja-ul-Uzn / کان کا درد)',
        remedy: 'Roghan-e-Gul (Lukewarm Drops). / روغن گل (نیم گرم قطرے)۔'
      },
      {
        name: 'Ear Discharge (Sailan-e-Uzn / کان بہنا)',
        remedy: 'Roghan-e-Neem & Safi (Systemic). / روغن نیم اور صافی۔'
      },
      {
        name: 'Tinnitus (Taneen / کان بجنا)',
        remedy: 'Roghan-e-Badam (Ear Drops) & Khamira Gaozaban. / روغن بادام اور خمیرہ گاؤزبان۔'
      },
      {
        name: 'Hard of Hearing (Siqal-e-Samat / اونچا سننا)',
        remedy: 'Itrifal Ustukhuddus & Roghan-e-Balsan. / اطریفل اسطوخودوس اور روغن بلسان۔'
      },
      {
        name: 'Tonsillitis (Warum-e-Lauzatain / ٹانسلز)',
        remedy: 'Sharbat Toot Siah (Gargle & Oral). / شربت توت سیاہ (غرارے اور پینا)۔'
      },
      {
        name: 'Sore Throat (Waja-ul-Halaq / گلے کا درد)',
        remedy: 'Lauq-e-Nazli & Sharbat-e-Banafsha. / لعوق نزلی اور شربت بنفشہ۔'
      },
      {
        name: 'Voice Hoarseness (Awaz Baithna / آواز کا بیٹھنا)',
        remedy: 'Lauq-e-Katan & Chewing Mulethi. / لعوق کتان اور ملٹھی۔'
      }
    ],
    iconName: 'Ear',
    image: 'https://images.unsplash.com/photo-1530497610245-94d3c16cda28?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'teeth-mouth',
    title: '5. Teeth & Mouth (Amraz-e-Asnan)',
    description: 'Oral hygiene using Sunun (Tooth powders) and Gargles.',
    treatments: [
      {
        name: 'Toothache (Waja-ul-Asnan / دانت کا درد)',
        remedy: 'Roghan-e-Laung (Clove Oil) Application. / روغن لونگ کا استعمال۔'
      },
      {
        name: 'Bleeding Gums (Damvi Lissa / مسوڑھوں سے خون)',
        remedy: 'Sunun-e-Post-Mughilan (Gum Powder). / سنون پوست مغیلاں۔'
      },
      {
        name: 'Pyorrhea (Peep / پائیریا)',
        remedy: 'Manjan Surkh & Gargle with Alum water. / منجن سرخ اور پھٹکری کے پانی کے غرارے۔'
      },
      {
        name: 'Bad Breath (Bakhr-ul-Fam / منہ کی بدبو)',
        remedy: 'Jawarish Shahi & Chewing Cardamom. / جوارش شاہی اور الائچی چبانا۔'
      },
      {
        name: 'Mouth Ulcers (Qula / منہ کے چھالے)',
        remedy: 'Lauq-e-Sapistan (Application) or Kathha. / لعوق سپستاں (لگانا) یا کتھا۔'
      }
    ],
    iconName: 'Smile',
    image: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f72?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'respiratory',
    title: '6. Chest & Lungs (Amraz-e-Sadr)',
    description: 'Muqawwi-e-Riya (Lung Tonics) and Expectorants.',
    treatments: [
      {
        name: 'Asthma (Zeeq-un-Nafas / دمہ)',
        remedy: 'Lauq-e-Katan & Sharbat-e-Saduri. / لعوق کتان اور شربت صدوری۔'
      },
      {
        name: 'Dry Cough (Sual-e-Yabis / خشک کھانسی)',
        remedy: 'Lauq-e-Sapistan Khayar Shambari. / لعوق سپستاں خیار شمبری۔'
      },
      {
        name: 'Productive Cough (Sual-e-Ratb / بلغمی کھانسی)',
        remedy: 'Sharbat-e-Sadr & Lauq-e-Nazli. / شربت صدر اور لعوق نزلی۔'
      },
      {
        name: 'Bronchitis (Warum-e-Shoab / سانس کی نالی کی سوجن)',
        remedy: 'Sharbat-e-Eijaz & Steam Inhalation. / شربت اعجاز اور بھاپ۔'
      },
      {
        name: 'Pneumonia (Zaat-ul-Riya / نمونیا)',
        remedy: 'Khamira Banafsha & Zimaad-e-Sadr (Chest Poultice). / خمیرہ بنفشہ اور ضماد صدر۔'
      },
      {
        name: 'Chest Congestion (Jakaar / سینے کی جکڑن)',
        remedy: 'Joshanda Decoction & Roghan-e-Surkh Massage. / جوشاندہ اور روغن سرخ کی مالش۔'
      }
    ],
    iconName: 'Wind',
    image: 'https://images.unsplash.com/photo-1584362917165-52e812c8c68f?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'heart',
    title: '7. Heart (Amraz-e-Qalb)',
    description: 'Mufarrah (Exhilarants) and Muqawwi-e-Qalb (Heart Tonics).',
    treatments: [
      {
        name: 'Palpitations (Khafgan / دل کی دھڑکن)',
        remedy: 'Khamira Gaozaban Ambari Jawahir Wala. / خمیرہ گاؤزبان عنبری جواہر والا۔'
      },
      {
        name: 'High Blood Pressure (Ziyanti-e-Dam / ہائی بلڈ پریشر)',
        remedy: 'Dawa-ul-Misk Motadil Jawahir Wali. / دوا المسک معتدل جواہر والی۔'
      },
      {
        name: 'Low Blood Pressure (Zauf-e-Dam / لو بلڈ پریشر)',
        remedy: 'Khamira Marwareed & Sharbat-e-Anar. / خمیرہ مروارید اور شربت انار۔'
      },
      {
        name: 'Heart Weakness (Zauf-e-Qalb / دل کی کمزوری)',
        remedy: 'Khamira Abresham Hakim Arshad Wala. / خمیرہ ابریشم حکیم ارشد والا۔'
      },
      {
        name: 'Angina (Waja-ul-Fawad / دل کا درد)',
        remedy: 'Arq-e-Gulab & Arq-e-Bed Mushk (Immediate support). / عرق گلاب اور عرق بید مشک۔'
      },
      {
        name: 'High Cholesterol (Charbi / کولیسٹرول)',
        remedy: 'Maullaham Do Atisha & Arq-e-Zira. / ماء اللحم دو آتشہ اور عرق زیرہ۔'
      }
    ],
    iconName: 'Heart',
    image: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'stomach',
    title: '8. Stomach (Amraz-e-Meda)',
    description: 'Correction of Digestion (Hazm) using Jawarishat.',
    treatments: [
      {
        name: 'Indigestion (Sue-Hazm / بدہضمی)',
        remedy: 'Jawarish Jalinoos & Namak-e-Sulemani. / جوارش جالینوس اور نمک سلیمانی۔'
      },
      {
        name: 'Gastritis (Warum-e-Meda / معدے کی سوجن)',
        remedy: 'Arq-e-Mako & Jawarish Mastagi. / عرق مکو اور جوارش مصطگی۔'
      },
      {
        name: 'Acidity (Tezabiyat / تیزابیت)',
        remedy: 'Jawarish Anarain & Qurs-e-Alkali. / جوارش انارین اور قرص الکلی۔'
      },
      {
        name: 'Stomach Ulcer (Qarha-e-Meda / معدے کا زخم)',
        remedy: 'Qurs-e-Sadaf & Lub-e-Behidana. / قرص صدف اور لعاب بہی دانہ۔'
      },
      {
        name: 'Flatulence (Riyah / گیس - اپھارہ)',
        remedy: 'Jawarish Kamuni & Arq-e-Badiyan. / جوارش کمونی اور عرق بادیان۔'
      },
      {
        name: 'Loss of Appetite (Zauf-e-Ishtiha / بھوک نہ لگنا)',
        remedy: 'Sharbat-e-Fauleh & Jawarish Amla. / شربت فولاد اور جوارش آملہ۔'
      },
      {
        name: 'Nausea & Vomiting (Qai / متلی اور الٹی)',
        remedy: 'Jawarish Anarain & Arq-e-Nana. / جوارش انارین اور عرق نانہ۔'
      }
    ],
    iconName: 'Activity',
    image: 'https://images.unsplash.com/photo-1506084868230-bb9d95c24759?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'liver',
    title: '9. Liver & Spleen (Amraz-e-Jigar)',
    description: 'Hepatoprotective agents (Muqawwi-e-Jigar) and detoxifiers.',
    treatments: [
      {
        name: 'Jaundice (Yarqan / یرقان)',
        remedy: 'Sharbat-e-Bazoori Motadil & Arq-e-Kasni. / شربت بزوری معتدل اور عرق کاسنی۔'
      },
      {
        name: 'Black Jaundice (Yarqan Aswad / یرقان اسود)',
        remedy: 'Majun Dabeed-ul-Ward & Arq-e-Mako (Long term therapy). / معجون دبید الورد اور عرق مکو۔'
      },
      {
        name: 'Bilious Disorders (Safra / صفرا)',
        remedy: 'Sharbat-e-Imli & Sharbat-e-Aloo Bukhara. / شربت املی اور شربت آلو بخارہ۔'
      },
      {
        name: 'Fatty Liver (Tashham-ul-Kibd / جگر کی چربی)',
        remedy: 'Dawa-ul-Kurkum & Arq-e-Kasni. / دوا الکرکم اور عرق کاسنی۔'
      },
      {
        name: 'Liver Cirrhosis (Talaiyuf-ul-Kibd / جگر کا سکڑنا)',
        remedy: 'Jawarish Anarain & Camel Milk (Supportive). / جوارش انارین اور اونٹنی کا دودھ۔'
      },
      {
        name: 'Enlarged Spleen (Warum-e-Tihal / تلی کا بڑھنا)',
        remedy: 'Sharbat-e-Deenar & Majun Dabeed-ul-Ward. / شربت دینار اور معجون دبید الورد۔'
      },
      {
        name: 'Anemia (Su-ul-Qinya / خون کی کمی)',
        remedy: 'Sharbat-e-Faulad & Kushta Faulad. / شربت فولاد اور کشتہ فولاد۔'
      }
    ],
    iconName: 'Droplet',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'intestine',
    title: '10. Intestines (Amraz-e-Ama\'a)',
    description: 'Correction of bowel movements and intestinal health.',
    treatments: [
      {
        name: 'Constipation (Qabz / قبض)',
        remedy: 'Itrifal Mulayyan or Roghan-e-Arandi (Castor Oil). / اطریفل ملین یا روغن ارنڈی۔'
      },
      {
        name: 'Chronic Diarrhea (Ishal / اسہال)',
        remedy: 'Jawarish Mastagi & Habb-e-Pechish. / جوارش مصطگی اور حب پیچش۔'
      },
      {
        name: 'Dysentery (Pechish / پیچش)',
        remedy: 'Murabba Bael & Sharbat-e-Habb-ul-Aas. / مربہ بیل اور شربت حب الآس۔'
      },
      {
        name: 'Piles/Hemorrhoids (Bawaseer / بواسیر)',
        remedy: 'Majun Muqil & Habb-e-Bawaseer Khooni/Badi. / معجون مقل اور حب بواسیر۔'
      },
      {
        name: 'IBS (Sangarhni / سنگرہنی)',
        remedy: 'Jawarish Tabashir & Habb-e-Pechish. / جوارش طباشیر اور حب پیچش۔'
      },
      {
        name: 'Intestinal Worms (Deedan-e-Ama / پیٹ کے کیڑے)',
        remedy: 'Qurs-e-Deedan & Itrifal Didan. / قرص دیدان اور اطریفل دیدان۔'
      }
    ],
    iconName: 'Activity',
    image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'kidney',
    title: '11. Kidney & Bladder (Amraz-e-Kuliya)',
    description: 'Diuretics (Mudirr-e-Baul) and Lithotriptics (Mufattit-e-Hasat).',
    treatments: [
      {
        name: 'Kidney Pain (Waja-ul-Kuliya / گردے کا درد)',
        remedy: 'Jawarish Zaruni Ambari. / جوارش زرعونی عنبری۔'
      },
      {
        name: 'Kidney Stone (Hisat-e-Kuliya / گردے کی پتھری)',
        remedy: 'Majun Sang-e-Sarmahi & Kushta Hajrul Yahud. / معجون سنگ سرماہی اور کشتہ حجر الیہود۔'
      },
      {
        name: 'Bladder Stone (Hisat-e-Masana / مثانے کی پتھری)',
        remedy: 'Sharbat-e-Bazoori & Majun Aqrab. / شربت بزوری اور معجون عقرب۔'
      },
      {
        name: 'Burning Urine (Sozish-e-Baul / پیشاب کی جلن)',
        remedy: 'Sharbat-e-Bazoori Motadil. / شربت بزوری معتدل۔'
      },
      {
        name: 'UTI (Ufunat-e-Baul / پیشاب کا انفیکشن)',
        remedy: 'Arq-e-Kasni & Arq-e-Mako. / عرق کاسنی اور عرق مکو۔'
      },
      {
        name: 'Bed Wetting (Sals-ul-Baul / بستر پر پیشاب)',
        remedy: 'Majun Masik-ul-Baul & Jawarish Zaruni. / معجون ماسک البول اور جوارش زرعونی۔'
      },
      {
        name: 'Kidney Weakness (Zauf-e-Kuliya / گردے کی کمزوری)',
        remedy: 'Majun Falasfa & Majun Kundur. / معجون فلاسفہ اور معجون کندر۔'
      }
    ],
    iconName: 'Droplet',
    image: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'mens-health',
    title: '12. Men\'s Health (Amraz-e-Makhsoosa)',
    description: 'Aphrodisiacs (Muqawwi-e-Bah) and Retentive agents (Mumsik).',
    treatments: [
      {
        name: 'Spermatorrhea (Jaryan / جریان)',
        remedy: 'Majun Arad Khurma & Kushta Qalai. / معجون آرد خرما اور کشتہ قلعی۔'
      },
      {
        name: 'Premature Ejaculation (Surat-e-Inzal / سرعت انزال)',
        remedy: 'Majun Mumsik & Habb-e-Mumsik. / معجون ممسک اور حب ممسک۔'
      },
      {
        name: 'Erectile Dysfunction (Zauf-e-Bah / مردانہ کمزوری)',
        remedy: 'Labub-e-Kabir & Majun Salab. / لبوب کبیر اور معجون ثعلب۔'
      },
      {
        name: 'Nocturnal Emission (Ehtelam / احتلام)',
        remedy: 'Qurs-e-Ehtelam & Majun Mughalliz. / قرص احتلام اور معجون مغلظ۔'
      },
      {
        name: 'Low Sperm Count (Qillat-e-Jaraseem / جراثیم کی کمی)',
        remedy: 'Majun Salab & Kushta Nuqra. / معجون ثعلب اور کشتہ نقرہ۔'
      }
    ],
    iconName: 'UserCheck',
    image: 'https://images.unsplash.com/photo-1495555961986-6d4c1f9a1122?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'womens-health',
    title: '13. Women\'s Health (Amraz-e-Niswan)',
    description: 'Uterine Tonics (Muqawwi-e-Raham) and Hormonal balance.',
    treatments: [
      {
        name: 'Leucorrhoea (Sailan-ul-Raham / لیکوریا)',
        remedy: 'Majun Supari Pak & Kushta Baiza Murgh. / معجون سپاری پاک اور کشتہ بیضہ مرغ۔'
      },
      {
        name: 'Irregular Periods (Kharabi-e-Haiz / ماہواری کی خرابی)',
        remedy: 'Sharbat-e-Mako & Arq-e-Badiyan. / شربت مکو اور عرق بادیان۔'
      },
      {
        name: 'Painful Periods (Waja-ul-Haiz / ماہواری کا درد)',
        remedy: 'Habb-e-Mudir & Sharbat-e-Deenar. / حب مدر اور شربت دینار۔'
      },
      {
        name: 'PCOS/PCOD (Rasoli / پانی کی تھیلیاں)',
        remedy: 'Majun Dabid-ul-Ward & Arq-e-Niswan. / معجون دبید الورد اور عرق نسواں۔'
      },
      {
        name: 'Infertility (Banjhpan / بانجھ پن)',
        remedy: 'Majun Hamal Ambari Alvi Khani. / معجون حمل عنبری علوی خانی۔'
      }
    ],
    iconName: 'UserCheck',
    image: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'joints',
    title: '14. Joints & Bones (Amraz-e-Mafasil)',
    description: 'Anti-inflammatory drugs and Analgesics (Musakkin-e-Alam).',
    treatments: [
      {
        name: 'Arthritis (Gathiya / گٹھیا)',
        remedy: 'Majun Suranjan & Habb-e-Suranjan. / معجون سورنجان اور حب سورنجان۔'
      },
      {
        name: 'Rheumatism (Waja-ul-Mafasil / جوڑوں کا درد)',
        remedy: 'Roghan-e-Malkangni & Majun Chobchini. / روغن مالکاگنی اور معجون چوب چینی۔'
      },
      {
        name: 'Sciatica (Irq-un-Nisa / عرق النسا)',
        remedy: 'Hijamah (Cupping) & Majun Ushba. / حجامہ اور معجون عشبہ۔'
      },
      {
        name: 'Gout (Niqras / نقرس)',
        remedy: 'Habb-e-Asgand & Jawarish Zaruni. / حب اسگند اور جوارش زرعونی۔'
      },
      {
        name: 'Backache (Kamar Dard / کمر درد)',
        remedy: 'Majun Chobchini & Roghan-e-Surkh. / معجون چوب چینی اور روغن سرخ۔'
      },
      {
        name: 'Osteoporosis (Haddiyon ki Kamzori / ہڈیوں کی کمزوری)',
        remedy: 'Kushta Baiza Murgh & Kushta Sadaf. / کشتہ بیضہ مرغ اور کشتہ صدف۔'
      }
    ],
    iconName: 'Bone',
    image: 'https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'skin',
    title: '15. Skin (Amraz-e-Jild)',
    description: 'Blood Purifiers (Musaffi-e-Khoon) for dermatological issues.',
    treatments: [
      {
        name: 'Acne & Pimples (Keel Mahase / کیل مہاسے)',
        remedy: 'Safi Syrup & Sharbat-e-Unnab. / صافی سیرپ اور شربت عناب۔'
      },
      {
        name: 'Eczema (Chambal / چمبل)',
        remedy: 'Roghan-e-Neem & Marham-e-Kafoor. / روغن نیم اور مرہم کافور۔'
      },
      {
        name: 'Psoriasis (Da-us-Sadaf / چھلکے دار جلد)',
        remedy: 'Marham-e-Raal & Itrifal Shahtara. / مرہم رال اور اطریفل شاہترہ۔'
      },
      {
        name: 'Itching (Kharish / خارش)',
        remedy: 'Itrifal Shahtara & Arq-e-Mundi. / اطریفل شاہترہ اور عرق منڈی۔'
      },
      {
        name: 'Ringworm (Daad / داد)',
        remedy: 'Roghan-e-Kamila & Gandhak Solution. / روغن کمیلہ اور گندھک کا محلول۔'
      },
      {
        name: 'Scabies (Jarb / خشک خارش)',
        remedy: 'Marham-e-Gandhak. / مرہم گندھک۔'
      },
      {
        name: 'Vitiligo (Bars / برص - سفید داغ)',
        remedy: 'Roghan-e-Babchi (Topical - with Sun Exposure). / روغن بابچی (دھوپ میں)۔'
      },
      {
        name: 'Urticaria (Chapaki / چھپاکی)',
        remedy: 'Itrifal Shahtara & Arq-e-Gulab. / اطریفل شاہترہ اور عرق گلاب۔'
      }
    ],
    iconName: 'Footprints',
    image: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'fevers-general',
    title: '16. Fevers & General (Hummiyat)',
    description: 'Antipyretics (Daf-e-Humma) and General Tonics.',
    treatments: [
      {
        name: 'Typhoid (Humma-e-Tiyafud / ٹائیفائیڈ)',
        remedy: 'Khaksi (Khubkalan) Decoction & Khamira Marwareed. / خاکسی کا جوشاندہ اور خمیرہ مروارید۔'
      },
      {
        name: 'Malaria (Humma-e-Ijamia / ملیریا)',
        remedy: 'Habb-e-Bukhar & Arq-e-Gaozaban. / حب بخار اور عرق گاؤزبان۔'
      },
      {
        name: 'Chronic Fever (Bukhar / پرانا بخار)',
        remedy: 'Sharbat-e-Khaksi & Sharbat-e-Banafsha. / شربت خاکسی اور شربت بنفشہ۔'
      },
      {
        name: 'General Weakness (Zauf-e-Aam / کمزوری)',
        remedy: 'Maullaham & Majun Falasfa. / ماء اللحم اور معجون فلاسفہ۔'
      },
      {
        name: 'Obesity (Motapa / موٹاپا)',
        remedy: 'Luk Maghsool & Safoof-e-Muhazzil. / لک مغسول اور سفوف مہزل۔'
      },
      {
        name: 'Diabetes Management (Ziabetus / شوگر)',
        remedy: 'Qurs-e-Ziabetus & Kushta Baiza Murgh. / قرص ذیابیطس اور کشتہ بیضہ مرغ۔'
      }
    ],
    iconName: 'Thermometer',
    image: 'https://images.unsplash.com/photo-1583324113626-70df0f4deaab?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'feet',
    title: '17. Feet & Nails (Amraz-e-Paon)',
    description: 'Treatment for extremities including skin and nails.',
    treatments: [
      {
        name: 'Cracked Heels (Eri Phatna / ایڑیاں پھٹنا)',
        remedy: 'Marham-e-Ral & Roghan-e-Sarson. / مرہم رال اور سرسوں کا تیل۔'
      },
      {
        name: 'Fungal Nail Infection (Nakhun ka Fungus / ناخن کا فنگس)',
        remedy: 'Roghan-e-Neem (Topical). / روغن نیم۔'
      },
      {
        name: 'Corns (Gokhru / گوکھرو)',
        remedy: 'Marham-e-Dakhilyun. / مرہم داخلیون۔'
      },
      {
        name: 'Burning Feet (Paon ki Jalan / پاؤں کی جلن)',
        remedy: 'Roghan-e-Kaddu or Henna application. / روغن کدو یا مہندی۔'
      }
    ],
    iconName: 'Footprints',
    image: 'https://images.unsplash.com/photo-1549298263-f62d1842408c?auto=format&fit=crop&w=800&q=80'
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: 1,
    name: "Aarav Patel",
    condition: "Migraine (Shaqeeqa)",
    quote: "I suffered from severe Shaqeeqa for years. The Hakeem's treatment for 'Malikholiya' related stress totally cured me.",
    rating: 5
  },
  {
    id: 2,
    name: "Fatima Khan",
    condition: "PCOS",
    quote: "Conventional medicine failed me. Unani herbal medicines regulated my periods within 3 months.",
    rating: 5
  },
  {
    id: 3,
    name: "Rahul Singh",
    condition: "Sciatica (Irq-un-Nisa)",
    quote: "The Hijama therapy coupled with Roghan massage worked wonders for my leg pain.",
    rating: 4
  }
];
