
import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import '../App.css';

function LearningDetails() {
  const { topic } = useParams();
  const [language, setLanguage] = useState('en');

  const content = {
    'business-ideas': {
      icon: '💡',
      en: {
        title: 'Home Business Ideas',
        intro: 'Explore different business opportunities that you can start from home.',
        sections: [
          {
            heading: '1. Food Business',
            points: [
              'Start a homemade tiffin service.',
              'Prepare homemade snacks and sweets.',
              'Start a catering or lunch service.'
            ]
          },
          {
            heading: '2. Fashion & Tailoring',
            points: [
              'Start a tailoring business.',
              'Offer blouse stitching and alterations.',
              'Sell handmade clothing and accessories.'
            ]
          },
          {
            heading: '3. Beauty Services',
            points: [
              'Provide beauty services from home.',
              'Offer makeup and mehendi services.',
              'Start a small home salon.'
            ]
          },
          {
            heading: '4. Handmade Products',
            points: [
              'Make handmade jewellery.',
              'Create candles and decorative items.',
              'Sell handmade gift products.'
            ]
          }
        ]
      },
      mr: {
        title: 'घरगुती व्यवसायाच्या कल्पना',
        intro: 'तुम्ही घरातून सुरू करू शकता अशा विविध व्यवसायांच्या संधी जाणून घ्या.',
        sections: [
          {
            heading: '1. खाद्यपदार्थांचा व्यवसाय',
            points: [
              'घरगुती डब्बा सेवा सुरू करा.',
              'घरगुती नाश्त्याचे पदार्थ आणि मिठाई तयार करा.',
              'केटरिंग किंवा जेवणाची सेवा सुरू करा.'
            ]
          },
          {
            heading: '2. फॅशन आणि शिवणकाम',
            points: [
              'शिवणकामाचा व्यवसाय सुरू करा.',
              'ब्लाउज शिवणे आणि कपड्यांची दुरुस्ती करा.',
              'हाताने बनवलेले कपडे आणि वस्तू विक्री करा.'
            ]
          },
          {
            heading: '3. सौंदर्य सेवा',
            points: [
              'घरातून सौंदर्य सेवा द्या.',
              'मेकअप आणि मेहंदी सेवा सुरू करा.',
              'घरातून छोटा ब्युटी पार्लर सुरू करा.'
            ]
          },
          {
            heading: '4. हस्तनिर्मित वस्तू',
            points: [
              'हाताने बनवलेले दागिने तयार करा.',
              'मेणबत्त्या आणि सजावटीच्या वस्तू बनवा.',
              'हाताने बनवलेल्या भेटवस्तू विक्री करा.'
            ]
          }
        ]
      },
      hi: {
        title: 'घर से शुरू होने वाले व्यवसाय के विचार',
        intro: 'घर से शुरू किए जा सकने वाले अलग-अलग व्यवसायों के बारे में जानें।',
        sections: [
          {
            heading: '1. खाद्य पदार्थों का व्यवसाय',
            points: [
              'घर से टिफिन सेवा शुरू करें।',
              'घर पर नाश्ते और मिठाइयाँ बनाएँ।',
              'केटरिंग या लंच सेवा शुरू करें।'
            ]
          },
          {
            heading: '2. फैशन और सिलाई',
            points: [
              'सिलाई का व्यवसाय शुरू करें।',
              'ब्लाउज सिलाई और कपड़ों की मरम्मत करें।',
              'हाथ से बने कपड़े और एक्सेसरीज़ बेचें।'
            ]
          },
          {
            heading: '3. ब्यूटी सेवाएँ',
            points: [
              'घर से ब्यूटी सेवाएँ दें।',
              'मेकअप और मेहंदी की सेवाएँ दें।',
              'घर पर छोटा ब्यूटी पार्लर शुरू करें।'
            ]
          },
          {
            heading: '4. हस्तनिर्मित उत्पाद',
            points: [
              'हाथ से गहने बनाएँ।',
              'मोमबत्तियाँ और सजावटी वस्तुएँ बनाएँ।',
              'हाथ से बने उपहार बेचें।'
            ]
          }
        ]
      }
    },

    'start-business': {
      icon: '🚀',
      en: {
        title: 'How to Start a Business',
        intro: 'Follow these simple steps to start your own home-based business.',
        sections: [
          {
            heading: '1. Choose Your Business Idea',
            points: [
              'Identify your skills and interests.',
              'Choose a product or service.',
              'Understand customer requirements.'
            ]
          },
          {
            heading: '2. Plan Your Business',
            points: [
              'Decide your target customers.',
              'Calculate your starting investment.',
              'Prepare a simple business plan.'
            ]
          },
          {
            heading: '3. Arrange Resources',
            points: [
              'Arrange required materials and equipment.',
              'Decide your working hours.',
              'Prepare your products or services.'
            ]
          },
          {
            heading: '4. Promote Your Business',
            points: [
              'Share your business with friends and family.',
              'Use WhatsApp and social media.',
              'Create a business profile on this portal.'
            ]
          }
        ]
      },
      mr: {
        title: 'व्यवसाय कसा सुरू करावा?',
        intro: 'स्वतःचा घरगुती व्यवसाय सुरू करण्यासाठी या सोप्या पायऱ्या वापरा.',
        sections: [
          {
            heading: '1. व्यवसायाची कल्पना निवडा',
            points: [
              'तुमची कौशल्ये आणि आवडी ओळखा.',
              'एखादे उत्पादन किंवा सेवा निवडा.',
              'ग्राहकांच्या गरजा समजून घ्या.'
            ]
          },
          {
            heading: '2. व्यवसायाचे नियोजन करा',
            points: [
              'तुमचे ग्राहक कोण असतील ते ठरवा.',
              'सुरुवातीची गुंतवणूक मोजा.',
              'सोपे व्यवसाय नियोजन तयार करा.'
            ]
          },
          {
            heading: '3. आवश्यक साधने जमा करा',
            points: [
              'आवश्यक साहित्य आणि उपकरणे जमा करा.',
              'कामाची वेळ ठरवा.',
              'तुमची उत्पादने किंवा सेवा तयार करा.'
            ]
          },
          {
            heading: '4. व्यवसायाची जाहिरात करा',
            points: [
              'मित्र आणि कुटुंबीयांना व्यवसायाबद्दल सांगा.',
              'WhatsApp आणि सोशल मीडियाचा वापर करा.',
              'या पोर्टलवर व्यवसायाची प्रोफाइल तयार करा.'
            ]
          }
        ]
      },
      hi: {
        title: 'व्यवसाय कैसे शुरू करें?',
        intro: 'अपना घर-आधारित व्यवसाय शुरू करने के लिए इन आसान चरणों का पालन करें।',
        sections: [
          {
            heading: '1. व्यवसाय का विचार चुनें',
            points: [
              'अपने कौशल और रुचियों को पहचानें।',
              'कोई उत्पाद या सेवा चुनें।',
              'ग्राहकों की जरूरतों को समझें।'
            ]
          },
          {
            heading: '2. अपने व्यवसाय की योजना बनाएँ',
            points: [
              'अपने लक्षित ग्राहकों को तय करें।',
              'शुरुआती निवेश की गणना करें।',
              'एक सरल व्यवसाय योजना बनाएँ।'
            ]
          },
          {
            heading: '3. जरूरी संसाधन जुटाएँ',
            points: [
              'जरूरी सामग्री और उपकरण जुटाएँ।',
              'काम करने का समय तय करें।',
              'अपने उत्पाद या सेवाएँ तैयार करें।'
            ]
          },
          {
            heading: '4. अपने व्यवसाय का प्रचार करें',
            points: [
              'दोस्तों और परिवार को अपने व्यवसाय के बारे में बताएँ।',
              'WhatsApp और सोशल मीडिया का उपयोग करें।',
              'इस पोर्टल पर अपना व्यवसाय प्रोफाइल बनाएँ।'
            ]
          }
        ]
      }
    },

    registration: {
      icon: '📋',
      en: {
        title: 'Registration & License Guidance',
        intro: 'Understand basic registrations and licenses that may apply to your business.',
        sections: [
          {
            heading: '1. Udyam Registration',
            points: [
              'Udyam Registration is for eligible Micro, Small and Medium Enterprises (MSMEs).',
              'The official registration portal is free.',
              'Check eligibility and requirements before applying.'
            ]
          },
          {
            heading: '2. Food Business License',
            points: [
              'Food businesses may require FSSAI registration or a license.',
              'The requirement depends on the type and scale of food business.',
              'Check the official FSSAI website for current rules.'
            ]
          },
          {
            heading: '3. Local Permissions',
            points: [
              'Some businesses may require local municipal permissions.',
              'Requirements can vary by business type and location.',
              'Check with your local authority before starting.'
            ]
          },
          {
            heading: '4. Important Documents',
            points: [
              'Aadhaar card and PAN card, where applicable.',
              'Business address details.',
              'Bank account and other documents as required.'
            ]
          }
        ]
      },
      mr: {
        title: 'व्यवसाय नोंदणी आणि परवाना मार्गदर्शन',
        intro: 'तुमच्या व्यवसायासाठी लागू होणाऱ्या नोंदणी आणि परवान्यांची माहिती जाणून घ्या.',
        sections: [
          {
            heading: '1. उद्यम नोंदणी',
            points: [
              'उद्यम नोंदणी पात्र सूक्ष्म, लघु आणि मध्यम उद्योगांसाठी आहे.',
              'अधिकृत नोंदणी पोर्टलवर नोंदणी विनामूल्य आहे.',
              'अर्ज करण्यापूर्वी पात्रता आणि आवश्यक अटी तपासा.'
            ]
          },
          {
            heading: '2. खाद्य व्यवसाय परवाना',
            points: [
              'खाद्य व्यवसायासाठी FSSAI नोंदणी किंवा परवाना लागू होऊ शकतो.',
              'परवाना व्यवसायाच्या प्रकारावर आणि आकारावर अवलंबून असतो.',
              'सध्याचे नियम जाणून घेण्यासाठी अधिकृत FSSAI वेबसाइट तपासा.'
            ]
          },
          {
            heading: '3. स्थानिक परवानग्या',
            points: [
              'काही व्यवसायांसाठी स्थानिक महानगरपालिकेची परवानगी लागू शकते.',
              'आवश्यकता व्यवसायाचा प्रकार आणि ठिकाणानुसार बदलू शकतात.',
              'व्यवसाय सुरू करण्यापूर्वी स्थानिक प्रशासनाकडे चौकशी करा.'
            ]
          },
          {
            heading: '4. महत्त्वाची कागदपत्रे',
            points: [
              'आवश्यकतेनुसार आधार कार्ड आणि PAN कार्ड.',
              'व्यवसायाच्या पत्त्याची माहिती.',
              'बँक खाते आणि आवश्यक इतर कागदपत्रे.'
            ]
          }
        ]
      },
      hi: {
        title: 'व्यवसाय पंजीकरण और लाइसेंस की जानकारी',
        intro: 'अपने व्यवसाय के लिए जरूरी पंजीकरण और लाइसेंस के बारे में जानें।',
        sections: [
          {
            heading: '1. उद्यम पंजीकरण',
            points: [
              'उद्यम पंजीकरण पात्र सूक्ष्म, लघु और मध्यम उद्योगों के लिए है।',
              'आधिकारिक पंजीकरण पोर्टल पर पंजीकरण मुफ्त है।',
              'आवेदन करने से पहले पात्रता और जरूरी शर्तें जाँचें।'
            ]
          },
          {
            heading: '2. खाद्य व्यवसाय लाइसेंस',
            points: [
              'खाद्य व्यवसाय के लिए FSSAI पंजीकरण या लाइसेंस जरूरी हो सकता है।',
              'यह आवश्यकता व्यवसाय के प्रकार और आकार पर निर्भर करती है।',
              'नियमों के लिए आधिकारिक FSSAI वेबसाइट देखें।'
            ]
          },
          {
            heading: '3. स्थानीय अनुमति',
            points: [
              'कुछ व्यवसायों के लिए स्थानीय नगरपालिका की अनुमति जरूरी हो सकती है।',
              'आवश्यकताएँ व्यवसाय और स्थान के अनुसार बदल सकती हैं।',
              'व्यवसाय शुरू करने से पहले स्थानीय प्रशासन से जानकारी लें।'
            ]
          },
          {
            heading: '4. जरूरी दस्तावेज',
            points: [
              'जहाँ लागू हो, आधार कार्ड और PAN कार्ड।',
              'व्यवसाय के पते की जानकारी।',
              'बैंक खाता और अन्य जरूरी दस्तावेज।'
            ]
          }
        ]
      }
    },

    marketing: {
      icon: '📱',
      en: {
        title: 'Marketing Tips',
        intro: 'Promote your business and reach more customers using simple marketing methods.',
        sections: [
          {
            heading: '1. WhatsApp Marketing',
            points: [
              'Create a WhatsApp Business profile.',
              'Share product photos and price details.',
              'Use status updates to inform customers.'
            ]
          },
          {
            heading: '2. Social Media Marketing',
            points: [
              'Create an Instagram business account.',
              'Post clear photos and videos.',
              'Share customer reviews with permission.'
            ]
          },
          {
            heading: '3. Customer Relationships',
            points: [
              'Communicate politely with customers.',
              'Provide good quality products and services.',
              'Ask happy customers for feedback.'
            ]
          },
          {
            heading: '4. Local Promotion',
            points: [
              'Tell people in your local area about your business.',
              'Share your business details in relevant local groups.',
              'Use this portal to showcase your business.'
            ]
          }
        ]
      },
      mr: {
        title: 'व्यवसायाच्या मार्केटिंगसाठी टिप्स',
        intro: 'सोप्या मार्केटिंग पद्धती वापरून तुमच्या व्यवसायाची जाहिरात करा आणि अधिक ग्राहक मिळवा.',
        sections: [
          {
            heading: '1. WhatsApp मार्केटिंग',
            points: [
              'WhatsApp Business प्रोफाइल तयार करा.',
              'उत्पादनांचे फोटो आणि किंमती शेअर करा.',
              'ग्राहकांना माहिती देण्यासाठी Status वापरा.'
            ]
          },
          {
            heading: '2. सोशल मीडिया मार्केटिंग',
            points: [
              'Instagram वर व्यवसायाचे अकाउंट तयार करा.',
              'स्पष्ट फोटो आणि व्हिडिओ पोस्ट करा.',
              'परवानगी घेऊन ग्राहकांचे अभिप्राय शेअर करा.'
            ]
          },
          {
            heading: '3. ग्राहकांशी संबंध',
            points: [
              'ग्राहकांशी नम्रपणे संवाद साधा.',
              'चांगल्या दर्जाची उत्पादने आणि सेवा द्या.',
              'समाधानी ग्राहकांकडून अभिप्राय मागा.'
            ]
          },
          {
            heading: '4. स्थानिक जाहिरात',
            points: [
              'तुमच्या परिसरातील लोकांना व्यवसायाबद्दल सांगा.',
              'योग्य स्थानिक ग्रुपमध्ये व्यवसायाची माहिती शेअर करा.',
              'तुमचा व्यवसाय दाखवण्यासाठी या पोर्टलचा वापर करा.'
            ]
          }
        ]
      },
      hi: {
        title: 'मार्केटिंग के आसान तरीके',
        intro: 'आसान मार्केटिंग तरीकों से अपने व्यवसाय का प्रचार करें और अधिक ग्राहक पाएँ।',
        sections: [
          {
            heading: '1. WhatsApp मार्केटिंग',
            points: [
              'WhatsApp Business प्रोफाइल बनाएँ।',
              'उत्पादों की तस्वीरें और कीमतें साझा करें।',
              'ग्राहकों को जानकारी देने के लिए Status का उपयोग करें।'
            ]
          },
          {
            heading: '2. सोशल मीडिया मार्केटिंग',
            points: [
              'Instagram पर व्यवसाय अकाउंट बनाएँ।',
              'साफ तस्वीरें और वीडियो पोस्ट करें।',
              'अनुमति लेकर ग्राहकों की राय साझा करें।'
            ]
          },
          {
            heading: '3. ग्राहकों से अच्छे संबंध',
            points: [
              'ग्राहकों से विनम्रता से बात करें।',
              'अच्छी गुणवत्ता वाले उत्पाद और सेवाएँ दें।',
              'संतुष्ट ग्राहकों से प्रतिक्रिया माँगें।'
            ]
          },
          {
            heading: '4. स्थानीय प्रचार',
            points: [
              'अपने इलाके के लोगों को व्यवसाय के बारे में बताएँ।',
              'संबंधित स्थानीय ग्रुप में व्यवसाय की जानकारी साझा करें।',
              'अपने व्यवसाय को दिखाने के लिए इस पोर्टल का उपयोग करें।'
            ]
          }
        ]
      }
    },

    pricing: {
      icon: '💰',
      en: {
        title: 'Pricing Guide',
        intro: 'Learn how to calculate costs and decide the right selling price.',
        sections: [
          {
            heading: '1. Calculate Product Cost',
            points: [
              'Calculate the cost of raw materials.',
              'Include packaging and transportation costs.',
              'Include electricity and other expenses.'
            ]
          },
          {
            heading: '2. Add Your Labour Cost',
            points: [
              'Calculate the time spent making the product.',
              'Decide a fair amount for your work.',
              'Include this amount in the total cost.'
            ]
          },
          {
            heading: '3. Add Profit',
            points: [
              'Decide a reasonable profit margin.',
              'Compare prices of similar products.',
              'Keep the price affordable for customers.'
            ]
          },
          {
            heading: '4. Example',
            points: [
              'Raw materials: ₹50',
              'Packaging and other expenses: ₹10',
              'Labour cost: ₹20',
              'Total cost: ₹80',
              'Profit: ₹20',
              'Selling price: ₹100'
            ]
          }
        ]
      },
      mr: {
        title: 'उत्पादनाची किंमत कशी ठरवावी?',
        intro: 'खर्चाची गणना करून योग्य विक्री किंमत कशी ठरवायची ते शिका.',
        sections: [
          {
            heading: '1. उत्पादनाचा खर्च मोजा',
            points: [
              'कच्च्या मालाचा खर्च मोजा.',
              'पॅकिंग आणि वाहतुकीचा खर्च जोडा.',
              'वीज आणि इतर खर्च समाविष्ट करा.'
            ]
          },
          {
            heading: '2. तुमच्या मेहनतीचा खर्च जोडा',
            points: [
              'उत्पादन तयार करण्यासाठी लागणारा वेळ मोजा.',
              'तुमच्या कामासाठी योग्य मोबदला ठरवा.',
              'हा खर्च एकूण खर्चात जोडा.'
            ]
          },
          {
            heading: '3. नफा जोडा',
            points: [
              'योग्य नफ्याचे प्रमाण ठरवा.',
              'समान उत्पादनांच्या किंमतींची तुलना करा.',
              'ग्राहकांना परवडेल अशी किंमत ठेवा.'
            ]
          },
          {
            heading: '4. उदाहरण',
            points: [
              'कच्चा माल: ₹50',
              'पॅकिंग आणि इतर खर्च: ₹10',
              'मेहनतीचा खर्च: ₹20',
              'एकूण खर्च: ₹80',
              'नफा: ₹20',
              'विक्री किंमत: ₹100'
            ]
          }
        ]
      },
      hi: {
        title: 'उत्पाद की कीमत कैसे तय करें?',
        intro: 'खर्च की गणना करके सही बिक्री मूल्य तय करना सीखें।',
        sections: [
          {
            heading: '1. उत्पाद की लागत निकालें',
            points: [
              'कच्चे माल की लागत निकालें।',
              'पैकिंग और परिवहन का खर्च जोड़ें।',
              'बिजली और अन्य खर्च भी जोड़ें।'
            ]
          },
          {
            heading: '2. अपनी मेहनत का खर्च जोड़ें',
            points: [
              'उत्पाद बनाने में लगने वाला समय गिनें।',
              'अपने काम का उचित मेहनताना तय करें।',
              'इस रकम को कुल लागत में जोड़ें।'
            ]
          },
          {
            heading: '3. मुनाफा जोड़ें',
            points: [
              'उचित मुनाफे का प्रतिशत तय करें।',
              'मिलते-जुलते उत्पादों की कीमतों की तुलना करें।',
              'ग्राहकों के बजट के अनुसार कीमत रखें।'
            ]
          },
          {
            heading: '4. उदाहरण',
            points: [
              'कच्चा माल: ₹50',
              'पैकिंग और अन्य खर्च: ₹10',
              'मेहनत का खर्च: ₹20',
              'कुल लागत: ₹80',
              'मुनाफा: ₹20',
              'बिक्री मूल्य: ₹100'
            ]
          }
        ]
      }
    },

    'business-growth': {
      icon: '📈',
      en: {
        title: 'Business Growth Tips',
        intro: 'Learn simple ways to attract more customers and grow your home-based business.',
        sections: [
          {
            heading: '1. Get More Customers',
            points: [
              'Share your business details with friends and family.',
              'Promote your products in local WhatsApp groups.',
              'Create an attractive business profile.',
              'Offer introductory discounts when suitable.'
            ]
          },
          {
            heading: '2. Build Customer Trust',
            points: [
              'Provide good quality products and services.',
              'Be honest about prices and delivery time.',
              'Respond politely to customer questions.',
              'Share genuine customer reviews with permission.'
            ]
          },
          {
            heading: '3. Get Repeat Orders',
            points: [
              'Maintain product quality.',
              'Provide good customer service.',
              'Inform previous customers about new products.',
              'Offer loyalty benefits when affordable.'
            ]
          },
          {
            heading: '4. Improve Your Business',
            points: [
              'Understand customer feedback.',
              'Keep records of sales and expenses.',
              'Introduce new products based on demand.',
              'Set small monthly business goals.'
            ]
          },
          {
            heading: '5. Create Your Brand',
            points: [
              'Choose a simple and memorable business name.',
              'Create a logo for your business.',
              'Use consistent colours and packaging.',
              'Share clear and attractive product photos.'
            ]
          }
        ]
      },
      mr: {
        title: 'व्यवसाय वाढवण्यासाठी टिप्स',
        intro: 'अधिक ग्राहक मिळवण्यासाठी आणि घरगुती व्यवसाय वाढवण्यासाठी सोपे मार्ग शिका.',
        sections: [
          {
            heading: '1. अधिक ग्राहक मिळवा',
            points: [
              'मित्र आणि कुटुंबीयांसोबत व्यवसायाची माहिती शेअर करा.',
              'स्थानिक WhatsApp ग्रुपमध्ये उत्पादनांची जाहिरात करा.',
              'आकर्षक व्यवसाय प्रोफाइल तयार करा.',
              'योग्य असल्यास सुरुवातीला सवलत द्या.'
            ]
          },
          {
            heading: '2. ग्राहकांचा विश्वास जिंका',
            points: [
              'चांगल्या दर्जाची उत्पादने आणि सेवा द्या.',
              'किंमत आणि डिलिव्हरीच्या वेळेबद्दल प्रामाणिक राहा.',
              'ग्राहकांच्या प्रश्नांना नम्रपणे उत्तर द्या.',
              'परवानगी घेऊन खरे ग्राहक अभिप्राय शेअर करा.'
            ]
          },
          {
            heading: '3. पुन्हा ऑर्डर मिळवा',
            points: [
              'उत्पादनांचा दर्जा कायम ठेवा.',
              'ग्राहकांना चांगली सेवा द्या.',
              'जुन्या ग्राहकांना नवीन उत्पादनांची माहिती द्या.',
              'परवडत असल्यास नियमित ग्राहकांना विशेष फायदे द्या.'
            ]
          },
          {
            heading: '4. व्यवसायात सुधारणा करा',
            points: [
              'ग्राहकांचे अभिप्राय समजून घ्या.',
              'विक्री आणि खर्चाची नोंद ठेवा.',
              'मागणीनुसार नवीन उत्पादने सुरू करा.',
              'दर महिन्याचे छोटे व्यवसाय उद्दिष्ट ठरवा.'
            ]
          },
          {
            heading: '5. स्वतःचा ब्रँड तयार करा',
            points: [
              'सोपे आणि लक्षात राहील असे व्यवसायाचे नाव निवडा.',
              'व्यवसायासाठी लोगो तयार करा.',
              'पॅकिंग आणि रंगांमध्ये एकसारखेपणा ठेवा.',
              'उत्पादनांचे स्पष्ट आणि आकर्षक फोटो शेअर करा.'
            ]
          }
        ]
      },
      hi: {
        title: 'व्यवसाय बढ़ाने के तरीके',
        intro: 'अधिक ग्राहक पाने और अपने घर-आधारित व्यवसाय को बढ़ाने के आसान तरीके सीखें।',
        sections: [
          {
            heading: '1. अधिक ग्राहक पाएँ',
            points: [
              'दोस्तों और परिवार के साथ व्यवसाय की जानकारी साझा करें।',
              'स्थानीय WhatsApp ग्रुप में अपने उत्पादों का प्रचार करें।',
              'आकर्षक व्यवसाय प्रोफाइल बनाएँ।',
              'जरूरत के अनुसार शुरुआती छूट दें।'
            ]
          },
          {
            heading: '2. ग्राहकों का विश्वास जीतें',
            points: [
              'अच्छी गुणवत्ता वाले उत्पाद और सेवाएँ दें।',
              'कीमत और डिलीवरी के समय के बारे में ईमानदार रहें।',
              'ग्राहकों के सवालों का विनम्रता से जवाब दें।',
              'अनुमति लेकर ग्राहकों की सच्ची राय साझा करें।'
            ]
          },
          {
            heading: '3. दोबारा ऑर्डर पाएँ',
            points: [
              'उत्पादों की गुणवत्ता बनाए रखें।',
              'ग्राहकों को अच्छी सेवा दें।',
              'पुराने ग्राहकों को नए उत्पादों की जानकारी दें।',
              'संभव हो तो नियमित ग्राहकों को विशेष लाभ दें।'
            ]
          },
          {
            heading: '4. अपने व्यवसाय में सुधार करें',
            points: [
              'ग्राहकों की प्रतिक्रिया समझें।',
              'बिक्री और खर्च का रिकॉर्ड रखें।',
              'मांग के अनुसार नए उत्पाद शुरू करें।',
              'हर महीने छोटे व्यवसाय लक्ष्य तय करें।'
            ]
          },
          {
            heading: '5. अपना ब्रांड बनाएँ',
            points: [
              'व्यवसाय के लिए आसान और याद रहने वाला नाम चुनें।',
              'अपने व्यवसाय का लोगो बनाएँ।',
              'पैकिंग और रंगों में एकरूपता रखें।',
              'उत्पादों की साफ और आकर्षक तस्वीरें साझा करें।'
            ]
          }
        ]
      }
    }
  };

  const page = content[topic]?.[language];

  const labels = {
    en: {
      back: '← Back to Learning',
      notFound: 'Page Not Found',
      resources: 'Official Government Resources',
      resourceIntro: 'Visit these official websites for registration and business guidance.'
    },
    mr: {
      back: '← शिकण्याच्या पेजवर परत जा',
      notFound: 'पेज सापडले नाही',
      resources: 'अधिकृत सरकारी वेबसाइट',
      resourceIntro: 'नोंदणी आणि व्यवसाय मार्गदर्शनासाठी या अधिकृत वेबसाइटला भेट द्या.'
    },
    hi: {
      back: '← लर्निंग पेज पर वापस जाएँ',
      notFound: 'पेज नहीं मिला',
      resources: 'आधिकारिक सरकारी वेबसाइट',
      resourceIntro: 'पंजीकरण और व्यवसाय की जानकारी के लिए इन आधिकारिक वेबसाइट पर जाएँ।'
    }
  };

  if (!page) {
    return (
      <div className="learning-details-page">
        <div className="container text-center">
          <h2>{labels[language].notFound}</h2>
          <Link to="/learning" className="btn btn-danger mt-3">
            {labels[language].back}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="learning-details-page">
      <div className="container">

        <div className="text-end mb-4">
          <button
            className="btn btn-outline-danger me-2"
            onClick={() => setLanguage('en')}
            disabled={language === 'en'}
          >
            English
          </button>

          <button
            className="btn btn-outline-danger me-2"
            onClick={() => setLanguage('mr')}
            disabled={language === 'mr'}
          >
            मराठी
          </button>

          <button
            className="btn btn-outline-danger"
            onClick={() => setLanguage('hi')}
            disabled={language === 'hi'}
          >
            हिंदी
          </button>
        </div>

        <div className="text-center mb-5">
          <div className="learning-icon">{content[topic].icon}</div>
          <h1 className="learning-details-heading">{page.title}</h1>
          <p className="learning-subtitle">{page.intro}</p>
        </div>

        <div className="row g-4">
          {page.sections.map((section, index) => (
            <div className="col-md-6" key={index}>
              <div className="learning-info-card h-100">
                <h4 className="learning-title">{section.heading}</h4>

                <ul className="mt-3">
                  {section.points.map((point, pointIndex) => (
                    <li className="mb-2" key={pointIndex}>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {topic === 'registration' && (
          <div className="learning-info-card mt-4">
            <h4 className="learning-title">
              {labels[language].resources}
            </h4>

            <p className="learning-description mt-3">
              {labels[language].resourceIntro}
            </p>

            <ul>
              <li className="mb-2">
                <a
                  href="https://udyamregistration.gov.in/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Udyam Registration Official Website
                </a>
              </li>

              <li className="mb-2">
                <a
                  href="https://www.fssai.gov.in/"
                  target="_blank"
                  rel="noreferrer"
                >
                  FSSAI Official Website
                </a>
              </li>

              <li className="mb-2">
                <a
                  href="https://www.startupindia.gov.in/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Startup India Official Website
                </a>
              </li>
            </ul>
          </div>
        )}

        <div className="text-center mt-5">
          <Link to="/learning" className="learning-back-btn">
            {labels[language].back}
          </Link>
        </div>

      </div>
    </div>
  );
}

export default LearningDetails;
