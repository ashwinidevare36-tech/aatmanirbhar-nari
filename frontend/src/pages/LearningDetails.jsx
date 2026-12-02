
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import '../App.css';

const content = {
  'business-ideas': {
    icon: '💡',
    title: {
      English: 'Find the Right Business Idea',
      Marathi: 'योग्य व्यवसायाची कल्पना निवडा',
      Hindi: 'सही व्यवसाय का विचार चुनें'
    },
    intro: {
      English: 'Start with something you love, something you know and something people need.',
      Marathi: 'तुम्हाला आवडणारे, तुम्हाला जमणारे आणि लोकांना आवश्यक असणारे काम निवडा.',
      Hindi: 'ऐसा काम चुनें जो आपको पसंद हो, जिसे आप जानती हों और जिसकी लोगों को जरूरत हो।'
    },
    sections: [
      {
        heading: {
          English: 'Popular Home Business Ideas',
          Marathi: 'घरबसल्या सुरू करता येणारे व्यवसाय',
          Hindi: 'घर से शुरू किए जाने वाले लोकप्रिय व्यवसाय'
        },
        points: {
          English: [
            'Homemade food and tiffin service',
            'Tailoring and clothing alterations',
            'Beauty and makeup services',
            'Handmade jewellery and handicrafts',
            'Pickles, papad and homemade snacks',
            'Tuition and online classes'
          ],
          Marathi: [
            'घरगुती जेवण आणि टिफिन सेवा',
            'शिवणकाम आणि कपड्यांची दुरुस्ती',
            'ब्युटी आणि मेकअप सेवा',
            'हस्तकला आणि दागिने बनवणे',
            'लोणची, पापड आणि घरगुती पदार्थ',
            'शिकवणी आणि ऑनलाइन क्लासेस'
          ],
          Hindi: [
            'घर का खाना और टिफिन सेवा',
            'सिलाई और कपड़ों की मरम्मत',
            'ब्यूटी और मेकअप सेवाएं',
            'हस्तनिर्मित आभूषण और हस्तकला',
            'अचार, पापड़ और घर के बने स्नैक्स',
            'ट्यूशन और ऑनलाइन कक्षाएं'
          ]
        }
      },
      {
        heading: {
          English: 'How to Choose Your Idea',
          Marathi: 'व्यवसायाची कल्पना कशी निवडावी?',
          Hindi: 'व्यवसाय का विचार कैसे चुनें?'
        },
        points: {
          English: [
            'Identify your skills and interests.',
            'Understand what customers in your area need.',
            'Check your budget and available time.',
            'Start with a small and manageable idea.',
            'Ask people for feedback before investing more.'
          ],
          Marathi: [
            'तुमची कौशल्ये आणि आवडी ओळखा.',
            'तुमच्या परिसरातील ग्राहकांना काय हवे आहे ते समजून घ्या.',
            'तुमचे बजेट आणि उपलब्ध वेळ तपासा.',
            'लहान आणि सहज सांभाळता येणाऱ्या व्यवसायापासून सुरुवात करा.',
            'जास्त पैसे गुंतवण्यापूर्वी लोकांचे मत जाणून घ्या.'
          ],
          Hindi: [
            'अपनी प्रतिभा और रुचि पहचानें।',
            'अपने इलाके के ग्राहकों की जरूरत समझें।',
            'अपना बजट और उपलब्ध समय देखें।',
            'छोटे और आसान व्यवसाय से शुरुआत करें।',
            'ज्यादा निवेश से पहले लोगों की राय लें।'
          ]
        }
      }
    ]
  },

  'start-business': {
    icon: '🌷',
    title: {
      English: 'How to Start Your Business',
      Marathi: 'स्वतःचा व्यवसाय कसा सुरू करावा?',
      Hindi: 'अपना व्यवसाय कैसे शुरू करें?'
    },
    intro: {
      English: 'Turn your idea into a small business with planning and consistent effort.',
      Marathi: 'योग्य नियोजन आणि सातत्यपूर्ण प्रयत्नांनी तुमच्या कल्पनेचे व्यवसायात रूपांतर करा.',
      Hindi: 'सही योजना और लगातार मेहनत से अपने विचार को व्यवसाय में बदलें।'
    },
    sections: [
      {
        heading: {
          English: 'Steps to Start',
          Marathi: 'व्यवसाय सुरू करण्याच्या पायऱ्या',
          Hindi: 'व्यवसाय शुरू करने के चरण'
        },
        points: {
          English: [
            'Choose your business idea.',
            'Research your customers and competitors.',
            'Prepare a simple business plan.',
            'Calculate your starting cost and budget.',
            'Arrange tools, materials and suppliers.',
            'Decide your product price.',
            'Promote your business and collect feedback.'
          ],
          Marathi: [
            'व्यवसायाची कल्पना निवडा.',
            'ग्राहक आणि स्पर्धकांची माहिती घ्या.',
            'साधा व्यवसाय आराखडा तयार करा.',
            'सुरुवातीचा खर्च आणि बजेट ठरवा.',
            'साहित्य, साधने आणि पुरवठादार ठरवा.',
            'उत्पादनाची किंमत निश्चित करा.',
            'व्यवसायाची जाहिरात करा आणि ग्राहकांचे मत घ्या.'
          ],
          Hindi: [
            'व्यवसाय का विचार चुनें।',
            'ग्राहकों और प्रतिस्पर्धियों की जानकारी लें।',
            'एक सरल व्यवसाय योजना बनाएं।',
            'शुरुआती खर्च और बजट तय करें।',
            'सामग्री, उपकरण और सप्लायर की व्यवस्था करें।',
            'अपने उत्पाद की कीमत तय करें।',
            'व्यवसाय का प्रचार करें और ग्राहकों की राय लें।'
          ]
        }
      },
      {
        heading: {
          English: 'Start Small and Grow',
          Marathi: 'लहान सुरुवात करा आणि वाढवा',
          Hindi: 'छोटी शुरुआत करें और आगे बढ़ें'
        },
        points: {
          English: [
            'Test your product or service with a few customers.',
            'Maintain quality and timely delivery.',
            'Keep records of sales and expenses.',
            'Use customer feedback to improve.',
            'Expand when your business becomes stable.'
          ],
          Marathi: [
            'काही ग्राहकांसोबत उत्पादन किंवा सेवेची चाचणी करा.',
            'गुणवत्ता आणि वेळेवर सेवा कायम ठेवा.',
            'विक्री आणि खर्चाची नोंद ठेवा.',
            'ग्राहकांच्या मतानुसार सुधारणा करा.',
            'व्यवसाय स्थिर झाल्यावर त्याचा विस्तार करा.'
          ],
          Hindi: [
            'कुछ ग्राहकों के साथ अपने उत्पाद या सेवा का परीक्षण करें।',
            'गुणवत्ता और समय पर सेवा बनाए रखें।',
            'बिक्री और खर्च का रिकॉर्ड रखें।',
            'ग्राहकों की राय से सुधार करें।',
            'व्यवसाय स्थिर होने पर उसका विस्तार करें।'
          ]
        }
      }
    ]
  },

  registration: {
    icon: '📋',
    title: {
      English: 'Business Registration & Government Support',
      Marathi: 'व्यवसाय नोंदणी आणि सरकारी मदत',
      Hindi: 'व्यवसाय पंजीकरण और सरकारी सहायता'
    },
    intro: {
      English: 'Learn about registrations and official resources that may support your business.',
      Marathi: 'तुमच्या व्यवसायासाठी उपयुक्त नोंदणी आणि अधिकृत सरकारी योजनांची माहिती जाणून घ्या.',
      Hindi: 'अपने व्यवसाय के लिए उपयोगी पंजीकरण और सरकारी योजनाओं की जानकारी प्राप्त करें।'
    },
    sections: [
      {
        heading: {
          English: 'Important Registrations to Explore',
          Marathi: 'महत्त्वाच्या नोंदणी',
          Hindi: 'महत्वपूर्ण पंजीकरण'
        },
        points: {
          English: [
            'Udyam Registration: MSME registration through the official government portal.',
            'FSSAI Registration: Food business operators may need the applicable food safety registration or licence.',
            'GST Registration: Check whether GST registration applies to your business based on current rules.',
            'Local permissions: Check applicable local shop, trade or municipal requirements.'
          ],
          Marathi: [
            'उद्यम नोंदणी: अधिकृत सरकारी पोर्टलवर MSME नोंदणी.',
            'FSSAI नोंदणी: अन्न व्यवसायासाठी लागू असलेली अन्न सुरक्षा नोंदणी किंवा परवाना आवश्यक असू शकतो.',
            'GST नोंदणी: सध्याच्या नियमांनुसार तुमच्या व्यवसायाला GST लागू होतो का ते तपासा.',
            'स्थानिक परवानग्या: दुकान, व्यापार किंवा महानगरपालिकेचे लागू नियम तपासा.'
          ],
          Hindi: [
            'उद्यम पंजीकरण: आधिकारिक सरकारी पोर्टल पर MSME पंजीकरण।',
            'FSSAI पंजीकरण: खाद्य व्यवसाय के लिए लागू खाद्य सुरक्षा पंजीकरण या लाइसेंस जरूरी हो सकता है।',
            'GST पंजीकरण: वर्तमान नियमों के अनुसार अपने व्यवसाय पर GST की लागूता जांचें।',
            'स्थानीय अनुमति: दुकान, व्यापार या नगरपालिका के लागू नियम देखें।'
          ]
        }
      },
      {
        heading: {
          English: 'Useful Government Websites',
          Marathi: 'उपयुक्त सरकारी वेबसाइट्स',
          Hindi: 'उपयोगी सरकारी वेबसाइटें'
        },
        points: {
          English: [
            'Use only official government websites for registration.',
            'Read eligibility conditions before applying.',
            'Keep your identity and business documents ready.',
            'Avoid agents or websites promising guaranteed registration.'
          ],
          Marathi: [
            'नोंदणीसाठी फक्त अधिकृत सरकारी वेबसाइट वापरा.',
            'अर्ज करण्यापूर्वी पात्रतेच्या अटी वाचा.',
            'ओळखपत्र आणि व्यवसायाची कागदपत्रे तयार ठेवा.',
            'नोंदणीची हमी देणाऱ्या अनधिकृत एजंटपासून सावध राहा.'
          ],
          Hindi: [
            'पंजीकरण के लिए केवल आधिकारिक सरकारी वेबसाइट का उपयोग करें।',
            'आवेदन से पहले पात्रता की शर्तें पढ़ें।',
            'पहचान और व्यवसाय के दस्तावेज तैयार रखें।',
            'गारंटी देने वाले अनधिकृत एजेंटों से सावधान रहें।'
          ]
        }
      }
    ],
    links: [
      {
        title: 'Udyam Registration',
        url: 'https://udyamregistration.gov.in/'
      },
      {
        title: 'FSSAI / FoSCoS',
        url: 'https://foscos.fssai.gov.in/'
      },
      {
        title: 'Startup India',
        url: 'https://www.startupindia.gov.in/'
      }
    ]
  },

  marketing: {
    icon: '📱',
    title: {
      English: 'Marketing & Promotion',
      Marathi: 'मार्केटिंग आणि व्यवसायाची जाहिरात',
      Hindi: 'मार्केटिंग और प्रचार'
    },
    intro: {
      English: 'Help more people discover your products and services using simple marketing methods.',
      Marathi: 'सोप्या मार्केटिंग पद्धती वापरून अधिक ग्राहकांपर्यंत तुमची उत्पादने आणि सेवा पोहोचवा.',
      Hindi: 'आसान मार्केटिंग तरीकों से अपने उत्पादों और सेवाओं को अधिक लोगों तक पहुंचाएं।'
    },
    sections: [
      {
        heading: {
          English: 'Simple Ways to Promote',
          Marathi: 'जाहिरात करण्याचे सोपे मार्ग',
          Hindi: 'प्रचार करने के आसान तरीके'
        },
        points: {
          English: [
            'Create a WhatsApp Business profile.',
            'Share clear product photos and prices.',
            'Use Instagram and Facebook to show your work.',
            'Ask happy customers for reviews.',
            'Share your business profile with local groups.',
            'Keep your contact details updated.'
          ],
          Marathi: [
            'WhatsApp Business प्रोफाइल तयार करा.',
            'उत्पादनांचे स्पष्ट फोटो आणि किंमती शेअर करा.',
            'तुमचे काम दाखवण्यासाठी Instagram आणि Facebook वापरा.',
            'समाधानी ग्राहकांकडून अभिप्राय घ्या.',
            'स्थानिक ग्रुपमध्ये तुमची व्यवसाय प्रोफाइल शेअर करा.',
            'संपर्काची माहिती अपडेट ठेवा.'
          ],
          Hindi: [
            'WhatsApp Business प्रोफाइल बनाएं।',
            'उत्पादों की साफ तस्वीरें और कीमतें साझा करें।',
            'अपने काम को दिखाने के लिए Instagram और Facebook का उपयोग करें।',
            'संतुष्ट ग्राहकों से समीक्षा लें।',
            'स्थानीय ग्रुप में अपनी व्यवसाय प्रोफाइल साझा करें।',
            'संपर्क जानकारी अपडेट रखें।'
          ]
        }
      },
      {
        heading: {
          English: 'Build Customer Trust',
          Marathi: 'ग्राहकांचा विश्वास जिंका',
          Hindi: 'ग्राहकों का विश्वास जीतें'
        },
        points: {
          English: [
            'Use real photos of your work.',
            'Respond politely and quickly.',
            'Be clear about prices and delivery.',
            'Maintain product quality.',
            'Never make promises you cannot fulfil.'
          ],
          Marathi: [
            'तुमच्या कामाचे खरे फोटो वापरा.',
            'ग्राहकांना नम्रपणे आणि लवकर उत्तर द्या.',
            'किंमत आणि डिलिव्हरी स्पष्ट सांगा.',
            'उत्पादनाची गुणवत्ता राखा.',
            'पूर्ण करता येणार नाही अशी आश्वासने देऊ नका.'
          ],
          Hindi: [
            'अपने काम की असली तस्वीरें दिखाएं।',
            'ग्राहकों को विनम्रता से और जल्दी जवाब दें।',
            'कीमत और डिलीवरी स्पष्ट बताएं।',
            'उत्पाद की गुणवत्ता बनाए रखें।',
            'ऐसे वादे न करें जिन्हें पूरा नहीं कर सकतीं।'
          ]
        }
      }
    ]
  },

  pricing: {
    icon: '💰',
    title: {
      English: 'Pricing & Finance Management',
      Marathi: 'किंमत ठरवणे आणि आर्थिक नियोजन',
      Hindi: 'कीमत और वित्तीय प्रबंधन'
    },
    intro: {
      English: 'Understand your costs, set fair prices and keep track of your business money.',
      Marathi: 'खर्च समजून घ्या, योग्य किंमत ठरवा आणि व्यवसायाच्या पैशांची नोंद ठेवा.',
      Hindi: 'अपनी लागत समझें, सही कीमत तय करें और व्यवसाय के पैसों का हिसाब रखें।'
    },
    sections: [
      {
        heading: {
          English: 'How to Calculate Your Price',
          Marathi: 'उत्पादनाची किंमत कशी ठरवावी?',
          Hindi: 'अपने उत्पाद की कीमत कैसे तय करें?'
        },
        points: {
          English: [
            'Calculate raw material costs.',
            'Add packaging and delivery expenses.',
            'Include electricity, travel and other overheads.',
            'Add a reasonable profit margin.',
            'Compare prices in your local market.'
          ],
          Marathi: [
            'कच्च्या मालाचा खर्च मोजा.',
            'पॅकिंग आणि डिलिव्हरीचा खर्च जोडा.',
            'वीज, प्रवास आणि इतर खर्च समाविष्ट करा.',
            'योग्य नफ्याची रक्कम जोडा.',
            'स्थानिक बाजारातील किंमती तपासा.'
          ],
          Hindi: [
            'कच्चे माल की लागत निकालें।',
            'पैकिंग और डिलीवरी का खर्च जोड़ें।',
            'बिजली, यात्रा और अन्य खर्च शामिल करें।',
            'उचित लाभ जोड़ें।',
            'स्थानीय बाजार की कीमतों की तुलना करें।'
          ]
        }
      },
      {
        heading: {
          English: 'Manage Your Money',
          Marathi: 'पैशांचे व्यवस्थापन',
          Hindi: 'अपने पैसों का प्रबंधन करें'
        },
        points: {
          English: [
            'Keep business and personal money separate where possible.',
            'Record every sale and expense.',
            'Save bills and payment records.',
            'Review your profit regularly.',
            'Keep some money aside for emergencies.'
          ],
          Marathi: [
            'शक्य असल्यास व्यवसायाचे आणि वैयक्तिक पैसे वेगळे ठेवा.',
            'प्रत्येक विक्री आणि खर्चाची नोंद ठेवा.',
            'बिले आणि पेमेंट रेकॉर्ड जतन करा.',
            'नफ्याचा नियमित आढावा घ्या.',
            'आपत्कालीन परिस्थितीसाठी काही पैसे बाजूला ठेवा.'
          ],
          Hindi: [
            'जहां संभव हो व्यवसाय और निजी पैसे अलग रखें।',
            'हर बिक्री और खर्च का रिकॉर्ड रखें।',
            'बिल और भुगतान का रिकॉर्ड संभालें।',
            'अपने लाभ की नियमित जांच करें।',
            'आपातकाल के लिए कुछ पैसे बचाकर रखें।'
          ]
        }
      }
    ]
  },

  growth: {
    icon: '🚀',
    title: {
      English: 'Grow Your Business',
      Marathi: 'तुमचा व्यवसाय वाढवा',
      Hindi: 'अपने व्यवसाय को आगे बढ़ाएं'
    },
    intro: {
      English: 'Build a strong customer relationship and grow your business step by step.',
      Marathi: 'ग्राहकांशी चांगले संबंध निर्माण करा आणि टप्प्याटप्प्याने व्यवसाय वाढवा.',
      Hindi: 'ग्राहकों के साथ अच्छे संबंध बनाएं और धीरे-धीरे अपना व्यवसाय बढ़ाएं।'
    },
    sections: [
      {
        heading: {
          English: 'Ways to Grow',
          Marathi: 'व्यवसाय वाढवण्याचे मार्ग',
          Hindi: 'व्यवसाय बढ़ाने के तरीके'
        },
        points: {
          English: [
            'Understand what your customers like.',
            'Improve your product or service quality.',
            'Introduce new products based on demand.',
            'Build a consistent online presence.',
            'Encourage repeat orders and referrals.',
            'Connect with other local entrepreneurs.'
          ],
          Marathi: [
            'ग्राहकांना काय आवडते ते समजून घ्या.',
            'उत्पादन किंवा सेवेची गुणवत्ता सुधारा.',
            'मागणीनुसार नवीन उत्पादने सुरू करा.',
            'ऑनलाइन उपस्थिती नियमित ठेवा.',
            'पुन्हा ऑर्डर आणि शिफारशींना प्रोत्साहन द्या.',
            'इतर स्थानिक उद्योजिकांशी संपर्क वाढवा.'
          ],
          Hindi: [
            'समझें कि आपके ग्राहकों को क्या पसंद है।',
            'अपने उत्पाद या सेवा की गुणवत्ता सुधारें।',
            'मांग के अनुसार नए उत्पाद शुरू करें।',
            'ऑनलाइन उपस्थिति बनाए रखें।',
            'दोबारा ऑर्डर और सिफारिश को प्रोत्साहित करें।',
            'अन्य स्थानीय उद्यमियों से जुड़ें।'
          ]
        }
      },
      {
        heading: {
          English: 'Think Long Term',
          Marathi: 'दीर्घकालीन विचार करा',
          Hindi: 'लंबे समय के लिए योजना बनाएं'
        },
        points: {
          English: [
            'Set realistic monthly goals.',
            'Review sales and customer feedback.',
            'Improve one thing at a time.',
            'Learn new business and digital skills.',
            'Expand only when you are ready.'
          ],
          Marathi: [
            'वास्तविक मासिक उद्दिष्टे ठेवा.',
            'विक्री आणि ग्राहकांच्या अभिप्रायाचा आढावा घ्या.',
            'एकावेळी एका गोष्टीत सुधारणा करा.',
            'नवीन व्यवसाय आणि डिजिटल कौशल्ये शिका.',
            'तयारी झाल्यावरच व्यवसायाचा विस्तार करा.'
          ],
          Hindi: [
            'वास्तविक मासिक लक्ष्य तय करें।',
            'बिक्री और ग्राहकों की राय की समीक्षा करें।',
            'एक समय में एक सुधार करें।',
            'नए व्यवसाय और डिजिटल कौशल सीखें।',
            'तैयार होने पर ही व्यवसाय का विस्तार करें।'
          ]
        }
      }
    ]
  }
};

const languageNames = ['English', 'Marathi', 'Hindi'];

function LearningDetails() {
  const { topic } = useParams();
  const [language, setLanguage] = useState('English');

  const currentTopic = content[topic];

  if (!currentTopic) {
    return (
      <div className="learning-detail-not-found">
        <h2>Learning topic not found</h2>
        <Link to="/learning">← Back to Learning</Link>
      </div>
    );
  }

  const getText = (value) => {
    if (typeof value === 'string') return value;
    return value?.[language] || value?.English || '';
  };

  return (
    <div className="learning-detail-page">
      <header className="learning-detail-navbar">
        <Link to="/learning" className="learning-detail-brand">
          <span>✿</span>
          Aatmanirbhar Nari
        </Link>

        <Link to="/learning" className="learning-detail-back">
          ← All Learning Topics
        </Link>
      </header>

      <section className="learning-detail-hero">
        <div className="learning-detail-hero-icon">
          {currentTopic.icon}
        </div>

        <span>YOUR BUSINESS LEARNING GUIDE</span>
        <h1>{getText(currentTopic.title)}</h1>
        <p>{getText(currentTopic.intro)}</p>
      </section>

      <main className="learning-detail-main">
        <div className="learning-language-panel">
          <div>
            <span>CHOOSE YOUR LANGUAGE</span>
            <h3>Learn in the language you prefer</h3>
          </div>

          <div className="learning-language-buttons">
            {languageNames.map((item) => (
              <button
                key={item}
                className={language === item ? 'active' : ''}
                onClick={() => setLanguage(item)}
              >
                {item === 'Marathi' ? 'मराठी' : item === 'Hindi' ? 'हिंदी' : 'English'}
              </button>
            ))}
          </div>
        </div>

        <div className="learning-detail-sections">
          {currentTopic.sections.map((section, index) => (
            <article className="learning-detail-card" key={index}>
              <div className="learning-detail-card-heading">
                <span>{String(index + 1).padStart(2, '0')}</span>
                <h2>{getText(section.heading)}</h2>
              </div>

              <ul>
                {section.points[language].map((point, pointIndex) => (
                  <li key={pointIndex}>
                    <span className="learning-detail-check">✓</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {currentTopic.links && (
          <section className="learning-official-links">
            <span>OFFICIAL RESOURCES</span>
            <h2>Useful Government Websites</h2>
            <p>
              Always verify eligibility and requirements on the official
              government portal before applying.
            </p>

            <div className="learning-official-link-grid">
              {currentTopic.links.map((item) => (
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  key={item.title}
                >
                  <span>↗</span>
                  {item.title}
                </a>
              ))}
            </div>
          </section>
        )}

        <section className="learning-detail-bottom">
          <span>♡</span>
          <h2>Every big business begins with one small step.</h2>
          <p>Keep learning, keep believing and keep growing.</p>
          <Link to="/learning">Explore More Topics →</Link>
        </section>
      </main>

      <footer className="learning-detail-footer">
        © 2026 Aatmanirbhar Nari · Empowering Women Entrepreneurs
      </footer>
    </div>
  );
}

export default LearningDetails;
