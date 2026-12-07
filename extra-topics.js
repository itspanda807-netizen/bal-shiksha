// Naye topics aur parent help. Naya topic jodne ke liye bas yahan object add karein.
const EXTRA_TOPICS = {
  hi: [
    { id: "kavita", icon: "🌙", color: "#dbe9ff", title: "कविता: चंदा मामा", subtitle: "छोटी सी लय वाली कविता",
      lesson: "चंदा मामा रात में आते हैं, सबको मीठी रोशनी देते हैं।",
      story: "चंदा मामा बादलों के पीछे छिपे, फिर मुस्कुराकर बाहर आए। बच्चे ताली बजाकर बोले: चंदा मामा, आओ!",
      quiz: [
        { q: "चंदा मामा कब आते हैं?", o: ["🌅 सुबह", "🌙 रात"], a: 1 },
        { q: "बच्चे क्या बजाते हैं?", o: ["👏 ताली", "🥁 ढोल"], a: 0 } ] },
    { id: "rang", icon: "🎨", color: "#ffe3f1", title: "रंग", subtitle: "आसमान, पत्ते, सूरज",
      lesson: "आसमान नीला होता है, पत्ते हरे होते हैं, और सूरज पीला होता है।",
      story: "एक बच्चा रंगों का डिब्बा लेकर बैठा। उसने आसमान नीला, पत्ते हरे और सूरज पीला रंगा।",
      quiz: [
        { q: "आसमान का रंग कौन सा है?", o: ["🟦 नीला", "🟥 लाल"], a: 0 },
        { q: "पत्तों का रंग कौन सा है?", o: ["🟩 हरा", "🟨 पीला"], a: 0 } ] },
    { id: "prakriti", icon: "🌳", color: "#e3f7e0", title: "प्रकृति", subtitle: "पेड़, सूरज और बारिश",
      lesson: "पेड़ हमें छाया और साफ हवा देते हैं। बारिश से पौधे बढ़ते हैं।",
      story: "एक नन्हे पौधे ने सूरज से पूछा, मैं कैसे बड़ा होऊँ? सूरज बोला, पानी और धूप से।",
      quiz: [
        { q: "हमें साफ हवा कौन देता है?", o: ["🌳 पेड़", "🚗 गाड़ी"], a: 0 },
        { q: "पौधा बड़ा होने के लिए क्या चाहिए?", o: ["☀️ धूप और पानी", "🍫 चॉकलेट"], a: 0 } ] },
    { id: "gk", icon: "🦚", color: "#fff3d6", title: "सामान्य ज्ञान", subtitle: "हमारा देश भारत",
      lesson: "भारत का राष्ट्रीय पक्षी मोर है। मोर के सुंदर पंख होते हैं।",
      story: "मोर नाचता है तो उसके रंग-बिरंगे पंख खिल उठते हैं। इसलिए मोर हमारा राष्ट्रीय पक्षी है।",
      quiz: [
        { q: "भारत का राष्ट्रीय पक्षी कौन सा है?", o: ["🦚 मोर", "🐧 पेंगुइन"], a: 0 },
        { q: "मोर किस चीज़ के लिए जाना जाता है?", o: ["🎨 सुंदर पंख", "🐟 मछली"], a: 0 } ] }
  ],
  en: [
    { id: "kavita", icon: "🌙", color: "#dbe9ff", title: "Poem: Moon Uncle", subtitle: "A short rhyme",
      lesson: "Moon Uncle comes at night and gives us soft, bright light.",
      story: "The moon hid behind the clouds, then peeped out with a smile. The children clapped and said: Come out, Moon Uncle!",
      quiz: [
        { q: "When does Moon Uncle come?", o: ["🌅 Morning", "🌙 Night"], a: 1 },
        { q: "What did the children do?", o: ["👏 Clapped", "😴 Slept"], a: 0 } ] },
    { id: "rang", icon: "🎨", color: "#ffe3f1", title: "Colours", subtitle: "Sky, leaves, sun",
      lesson: "The sky is blue, leaves are green, and the sun is yellow.",
      story: "A child opened a box of colours. She painted the sky blue, the leaves green and the sun yellow.",
      quiz: [
        { q: "What colour is the sky?", o: ["🟦 Blue", "🟥 Red"], a: 0 },
        { q: "What colour are the leaves?", o: ["🟩 Green", "🟨 Yellow"], a: 0 } ] },
    { id: "prakriti", icon: "🌳", color: "#e3f7e0", title: "Nature", subtitle: "Trees, sun and rain",
      lesson: "Trees give us shade and fresh air. Rain helps plants grow.",
      story: "A small plant asked the sun, how do I grow? The sun said: with water and sunlight.",
      quiz: [
        { q: "Who gives us fresh air?", o: ["🌳 Trees", "🚗 Cars"], a: 0 },
        { q: "What does a plant need to grow?", o: ["☀️ Sunlight and water", "🍫 Chocolate"], a: 0 } ] },
    { id: "gk", icon: "🦚", color: "#fff3d6", title: "General Knowledge", subtitle: "Our country, India",
      lesson: "The national bird of India is the peacock. It has beautiful feathers.",
      story: "When a peacock dances, its colourful feathers open wide. That is why it is our national bird.",
      quiz: [
        { q: "What is India's national bird?", o: ["🦚 Peacock", "🐧 Penguin"], a: 0 },
        { q: "The peacock is famous for?", o: ["🎨 Beautiful feathers", "🐟 Fish"], a: 0 } ] }
  ],
  mr: [
    { id: "kavita", icon: "🌙", color: "#dbe9ff", title: "कविता: चांदोबा", subtitle: "छोटी गोड कविता",
      lesson: "चांदोबा रात्री येतो, सर्वांना छान प्रकाश देतो.",
      story: "चांदोबा ढगांमागे लपला, मग हसत बाहेर आला. मुले टाळ्या वाजवून म्हणाली: चांदोबा, ये!",
      quiz: [
        { q: "चांदोबा कधी येतो?", o: ["🌅 सकाळी", "🌙 रात्री"], a: 1 },
        { q: "मुलांनी काय केले?", o: ["👏 टाळ्या वाजवल्या", "😴 झोपली"], a: 0 } ] },
    { id: "rang", icon: "🎨", color: "#ffe3f1", title: "रंग", subtitle: "आकाश, पाने, सूर्य",
      lesson: "आकाश निळे असते, पाने हिरवी असतात आणि सूर्य पिवळा असतो.",
      story: "एका मुलीने रंगांचा डबा उघडला. तिने आकाश निळे, पाने हिरवी आणि सूर्य पिवळा रंगवला.",
      quiz: [
        { q: "आकाशाचा रंग कोणता?", o: ["🟦 निळा", "🟥 लाल"], a: 0 },
        { q: "पानांचा रंग कोणता?", o: ["🟩 हिरवा", "🟨 पिवळा"], a: 0 } ] },
    { id: "prakriti", icon: "🌳", color: "#e3f7e0", title: "निसर्ग", subtitle: "झाडे, सूर्य आणि पाऊस",
      lesson: "झाडे आपल्याला सावली आणि शुद्ध हवा देतात. पावसाने रोपटी वाढतात.",
      story: "एका छोट्या रोपट्याने सूर्याला विचारले, मी कसा वाढू? सूर्य म्हणाला, पाणी आणि ऊन मिळाले तर.",
      quiz: [
        { q: "शुद्ध हवा कोण देते?", o: ["🌳 झाड", "🚗 गाडी"], a: 0 },
        { q: "रोपटे वाढण्यासाठी काय हवे?", o: ["☀️ ऊन आणि पाणी", "🍫 चॉकलेट"], a: 0 } ] },
    { id: "gk", icon: "🦚", color: "#fff3d6", title: "सामान्य ज्ञान", subtitle: "आपला देश भारत",
      lesson: "भारताचा राष्ट्रीय पक्षी मोर आहे. मोराला सुंदर पिसारा असतो.",
      story: "मोर नाचतो तेव्हा त्याचे रंगीत पिसे फुलतात. म्हणून मोर आपला राष्ट्रीय पक्षी आहे.",
      quiz: [
        { q: "भारताचा राष्ट्रीय पक्षी कोणता?", o: ["🦚 मोर", "🐧 पेंग्विन"], a: 0 },
        { q: "मोर कशासाठी प्रसिद्ध आहे?", o: ["🎨 सुंदर पिसारा", "🐟 मासा"], a: 0 } ] }
  ]
};

const HELP = {
  hi: { title: "मदद और सुझाव", tips: [
    "हर दिन 15-20 मिनट काफी हैं। बच्चे को थकने न दें।",
    "बच्चे के साथ बैठकर सुनें और हर सवाल पर बात करें।",
    "गलत जवाब पर डाँटें नहीं, बस सही जवाब साथ में दोहराएँ।",
    "कोई विषय मुश्किल लगे तो उसे फिर से पढ़ें, जल्दबाज़ी न करें।",
    "प्रगति कुछ सीखने के बाद रीसेट करने के लिए ऊपर का Reset बटन इस्तेमाल करें।"
  ]},
  en: { title: "Help and tips", tips: [
    "15-20 minutes a day is enough. Do not let the child get tired.",
    "Sit with your child, listen, and talk about each question.",
    "Do not scold for wrong answers. Just say the right answer together.",
    "If a topic feels hard, read it again. Do not rush.",
    "Use the Reset button above to start fresh after your child has learnt a topic."
  ]},
  mr: { title: "मदत आणि सूचना", tips: [
    "रोज 15-20 मिनिटे पुरेशी आहेत. मुलाला थकवू नका.",
    "मुलासोबत बसून ऐका आणि प्रत्येक प्रश्नावर बोला.",
    "चुकीच्या उत्तरावर ओरडू नका, फक्त योग्य उत्तर एकत्र म्हणा.",
    "एखादा धडा कठीण वाटला तर पुन्हा वाचा, घाई करू नका.",
    "मुलाने धडा शिकल्यानंतर नवीन सुरुवातीसाठी वरचे Reset बटण वापरा."
  ]}
};
