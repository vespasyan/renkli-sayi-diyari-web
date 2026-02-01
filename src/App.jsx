import { useState } from 'react';
import './App.css';

function MenuScreen({ onStart }) {
  return (
    <div className="screen menu-screen">
      <h1 className="title">Renkli Sayı Diyarı</h1>
      <button className="start-button" onClick={onStart}>
        Başla!
      </button>
    </div>
  );
}

function CompletionScreen({ score, totalQuestions, onRestart }) {
  return (
    <div className="screen completion-screen">
      <div className="completion-content">
        <h2 className="completion-title">Tebrikler!</h2>
        <div className="celebration-stars">
          <img src="/images/Golden_Star.png" alt="Star" className="celebration-star" />
          <img src="/images/Golden_Star.png" alt="Star" className="celebration-star" />
          <img src="/images/Golden_Star.png" alt="Star" className="celebration-star" />
        </div>
        <div className="score-display">
          {score}/{totalQuestions} Soruyu Doğru Cevapladın!
        </div>
        <button className="restart-button" onClick={onRestart}>
          Tekrar Oyna
        </button>
      </div>
    </div>
  );
}

function GameScreen({ onComplete }) {
  const shapes = [
    // Daire - Mavi
    { type: 'circle', color: 'mavi', image: '/images/Circle_Blue.png' },
    { type: 'circle', color: 'mavi', image: '/images/Circle_Blue.png' },
    { type: 'circle', color: 'mavi', image: '/images/Circle_Blue.png' },
    // Daire - Sarı
    { type: 'circle', color: 'sari', image: '/images/Circle_Yellow.png' },
    { type: 'circle', color: 'sari', image: '/images/Circle_Yellow.png' },
    { type: 'circle', color: 'sari', image: '/images/Circle_Yellow.png' },
    // Daire - Kırmızı
    { type: 'circle', color: 'kirmizi', image: '/images/Circle_Red.png' },
    { type: 'circle', color: 'kirmizi', image: '/images/Circle_Red.png' },
    { type: 'circle', color: 'kirmizi', image: '/images/Circle_Red.png' },
    // Daire - Turuncu
    { type: 'circle', color: 'turuncu', image: '/images/Circle_Orange.png' },
    { type: 'circle', color: 'turuncu', image: '/images/Circle_Orange.png' },
    // Daire - Yeşil
    { type: 'circle', color: 'yesil', image: '/images/Circle_Green.png' },
    { type: 'circle', color: 'yesil', image: '/images/Circle_Green.png' },
    // Daire - Mor
    { type: 'circle', color: 'mor', image: '/images/Circle_Purple.png' },
    { type: 'circle', color: 'mor', image: '/images/Circle_Purple.png' },
    
    // Kare - Mavi
    { type: 'square', color: 'mavi', image: '/images/Square_Blue.png' },
    { type: 'square', color: 'mavi', image: '/images/Square_Blue.png' },
    { type: 'square', color: 'mavi', image: '/images/Square_Blue.png' },
    // Kare - Sarı
    { type: 'square', color: 'sari', image: '/images/Square_Yellow.png' },
    { type: 'square', color: 'sari', image: '/images/Square_Yellow.png' },
    { type: 'square', color: 'sari', image: '/images/Square_Yellow.png' },
    // Kare - Kırmızı
    { type: 'square', color: 'kirmizi', image: '/images/Square_Red.png' },
    { type: 'square', color: 'kirmizi', image: '/images/Square_Red.png' },
    // Kare - Turuncu
    { type: 'square', color: 'turuncu', image: '/images/Square_Orange.png' },
    { type: 'square', color: 'turuncu', image: '/images/Square_Orange.png' },
    // Kare - Yeşil
    { type: 'square', color: 'yesil', image: '/images/Square_Green.png' },
    { type: 'square', color: 'yesil', image: '/images/Square_Green.png' },
    // Kare - Mor
    { type: 'square', color: 'mor', image: '/images/Square_Purple.png' },
    { type: 'square', color: 'mor', image: '/images/Square_Purple.png' },
    
    // Üçgen - Mavi
    { type: 'triangle', color: 'mavi', image: '/images/Triangle_Blue.png' },
    { type: 'triangle', color: 'mavi', image: '/images/Triangle_Blue.png' },
    { type: 'triangle', color: 'mavi', image: '/images/Triangle_Blue.png' },
    // Üçgen - Sarı
    { type: 'triangle', color: 'sari', image: '/images/Triangle_Yellow.png' },
    { type: 'triangle', color: 'sari', image: '/images/Triangle_Yellow.png' },
    // Üçgen - Kırmızı
    { type: 'triangle', color: 'kirmizi', image: '/images/Triangle_Red.png' },
    { type: 'triangle', color: 'kirmizi', image: '/images/Triangle_Red.png' },
    { type: 'triangle', color: 'kirmizi', image: '/images/Triangle_Red.png' },
    // Üçgen - Turuncu
    { type: 'triangle', color: 'turuncu', image: '/images/Triangle_Orange.png' },
    { type: 'triangle', color: 'turuncu', image: '/images/Triangle_Orange.png' },
    // Üçgen - Yeşil
    { type: 'triangle', color: 'yesil', image: '/images/Triangle_Green.png' },
    { type: 'triangle', color: 'yesil', image: '/images/Triangle_Green.png' },
    // Üçgen - Mor
    { type: 'triangle', color: 'mor', image: '/images/Triangle_Purple.png' },
    { type: 'triangle', color: 'mor', image: '/images/Triangle_Purple.png' },
    
    // Yıldız - Mavi
    { type: 'star', color: 'mavi', image: '/images/Star_Blue.png' },
    { type: 'star', color: 'mavi', image: '/images/Star_Blue.png' },
    // Yıldız - Sarı
    { type: 'star', color: 'sari', image: '/images/Star_Yellow.png' },
    { type: 'star', color: 'sari', image: '/images/Star_Yellow.png' },
    // Yıldız - Kırmızı
    { type: 'star', color: 'kirmizi', image: '/images/Star_Red.png' },
    { type: 'star', color: 'kirmizi', image: '/images/Star_Red.png' },
    // Yıldız - Turuncu
    { type: 'star', color: 'turuncu', image: '/images/Star_Orange.png' },
    // Yıldız - Yeşil
    { type: 'star', color: 'yesil', image: '/images/Star_Green.png' },
    // Yıldız - Mor
    { type: 'star', color: 'mor', image: '/images/Star_Purple.png' },
    
    // Beşgen - Mavi
    { type: 'pentagon', color: 'mavi', image: '/images/Pentagon_Blue.png' },
    { type: 'pentagon', color: 'mavi', image: '/images/Pentagon_Blue.png' },
    // Beşgen - Sarı
    { type: 'pentagon', color: 'sari', image: '/images/Pentagon_Yellow.png' },
    // Beşgen - Kırmızı
    { type: 'pentagon', color: 'kirmizi', image: '/images/Pentagon_Red.png' },
    { type: 'pentagon', color: 'kirmizi', image: '/images/Pentagon_Red.png' },
    // Beşgen - Turuncu
    { type: 'pentagon', color: 'turuncu', image: '/images/Pentagon_Orange.png' },
    // Beşgen - Yeşil
    { type: 'pentagon', color: 'yesil', image: '/images/Pentagon_Green.png' },
    // Beşgen - Mor
    { type: 'pentagon', color: 'mor', image: '/images/Pentagon_Purple.png' },
    
    // Altıgen - Mavi
    { type: 'hexagon', color: 'mavi', image: '/images/Hexagon_Blue.png' },
    // Altıgen - Sarı
    { type: 'hexagon', color: 'sari', image: '/images/Hexagon_Yellow.png' },
    { type: 'hexagon', color: 'sari', image: '/images/Hexagon_Yellow.png' },
    // Altıgen - Kırmızı
    { type: 'hexagon', color: 'kirmizi', image: '/images/Hexagon_Red.png' },
    // Altıgen - Turuncu
    { type: 'hexagon', color: 'turuncu', image: '/images/Hexagon_Orange.png' },
    // Altıgen - Yeşil
    { type: 'hexagon', color: 'yesil', image: '/images/Hexagon_Green.png' },
    // Altıgen - Mor
    { type: 'hexagon', color: 'mor', image: '/images/Hexagon_Purple.png' },
  ];

  const questions = [
    // KOLAY (1-10) - Tek şekil-renk
    { targets: [{ shape: 'circle', color: 'mavi', count: 1 }], colorDisplay: 'MAVİ', shapeDisplay: 'DİAIRE' },
    { targets: [{ shape: 'square', color: 'sari', count: 1 }], colorDisplay: 'SARI', shapeDisplay: 'KARE' },
    { targets: [{ shape: 'triangle', color: 'kirmizi', count: 1 }], colorDisplay: 'KIRMIZI', shapeDisplay: 'ÜÇGEN' },
    { targets: [{ shape: 'circle', color: 'sari', count: 2 }], colorDisplay: 'SARI', shapeDisplay: 'DİAIRE' },
    { targets: [{ shape: 'square', color: 'mavi', count: 2 }], colorDisplay: 'MAVİ', shapeDisplay: 'KARE' },
    { targets: [{ shape: 'triangle', color: 'sari', count: 2 }], colorDisplay: 'SARI', shapeDisplay: 'ÜÇGEN' },
    { targets: [{ shape: 'circle', color: 'kirmizi', count: 3 }], colorDisplay: 'KIRMIZI', shapeDisplay: 'DİAIRE' },
    { targets: [{ shape: 'square', color: 'kirmizi', count: 2 }], colorDisplay: 'KIRMIZI', shapeDisplay: 'KARE' },
    { targets: [{ shape: 'triangle', color: 'mavi', count: 3 }], colorDisplay: 'MAVİ', shapeDisplay: 'ÜÇGEN' },
    { targets: [{ shape: 'circle', color: 'sari', count: 3 }], colorDisplay: 'SARI', shapeDisplay: 'DİAIRE' },
    
    // ORTA (11-20) - Tek şekil-renk (ama daha zor sayılar)
    { targets: [{ shape: 'triangle', color: 'kirmizi', count: 4 }], colorDisplay: 'KIRMIZI', shapeDisplay: 'ÜÇGEN' },
    { targets: [{ shape: 'square', color: 'mavi', count: 4 }], colorDisplay: 'MAVİ', shapeDisplay: 'KARE' },
    { targets: [{ shape: 'circle', color: 'kirmizi', count: 5 }], colorDisplay: 'KIRMIZI', shapeDisplay: 'DİAIRE' },
    { targets: [{ shape: 'triangle', color: 'sari', count: 5 }], colorDisplay: 'SARI', shapeDisplay: 'ÜÇGEN' },
    { targets: [{ shape: 'square', color: 'sari', count: 4 }], colorDisplay: 'SARI', shapeDisplay: 'KARE' },
    { targets: [{ shape: 'star', color: 'mavi', count: 2 }], colorDisplay: 'MAVİ', shapeDisplay: 'YILDIZ' },
    { targets: [{ shape: 'pentagon', color: 'kirmizi', count: 2 }], colorDisplay: 'KIRMIZI', shapeDisplay: 'BEŞGEN' },
    { targets: [{ shape: 'hexagon', color: 'sari', count: 2 }], colorDisplay: 'SARI', shapeDisplay: 'ALTIGEN' },
    { targets: [{ shape: 'circle', color: 'turuncu', count: 3 }], colorDisplay: 'TURUNCU', shapeDisplay: 'DİAIRE' },
    { targets: [{ shape: 'square', color: 'yesil', count: 3 }], colorDisplay: 'YEŞİL', shapeDisplay: 'KARE' },
    
    // ZOR (21-30) - 2-3 şekil-renk kombinasyonu
    { targets: [{ shape: 'circle', color: 'sari', count: 2 }, { shape: 'square', color: 'mavi', count: 2 }], colorDisplay: 'SARI-MAVİ', shapeDisplay: 'DİAIRE-KARE' },
    { targets: [{ shape: 'triangle', color: 'kirmizi', count: 2 }, { shape: 'star', color: 'yesil', count: 2 }], colorDisplay: 'KIRMIZI-YEŞİL', shapeDisplay: 'ÜÇGEN-YILDIZ' },
    { targets: [{ shape: 'pentagon', color: 'turuncu', count: 2 }, { shape: 'hexagon', color: 'mor', count: 1 }], colorDisplay: 'TURUNCU-MOR', shapeDisplay: 'BEŞGEN-ALTIGEN' },
    { targets: [{ shape: 'circle', color: 'kirmizi', count: 3 }, { shape: 'triangle', color: 'sari', count: 3 }], colorDisplay: 'KIRMIZI-SARI', shapeDisplay: 'DİAIRE-ÜÇGEN' },
    { targets: [{ shape: 'square', color: 'turuncu', count: 2 }, { shape: 'star', color: 'mavi', count: 2 }], colorDisplay: 'TURUNCU-MAVİ', shapeDisplay: 'KARE-YILDIZ' },
    { targets: [{ shape: 'circle', color: 'yesil', count: 2 }, { shape: 'pentagon', color: 'kirmizi', count: 2 }], colorDisplay: 'YEŞİL-KIRMIZI', shapeDisplay: 'DİAIRE-BEŞGEN' },
    { targets: [{ shape: 'triangle', color: 'mor', count: 2 }, { shape: 'hexagon', color: 'sari', count: 2 }], colorDisplay: 'MOR-SARI', shapeDisplay: 'ÜÇGEN-ALTIGEN' },
    { targets: [{ shape: 'circle', color: 'mavi', count: 3 }, { shape: 'square', color: 'yesil', count: 2 }, { shape: 'triangle', color: 'turuncu', count: 2 }], colorDisplay: 'MAVİ-YEŞİL-TURUNCU', shapeDisplay: 'DİAIRE-KARE-ÜÇGEN' },
    { targets: [{ shape: 'star', color: 'sari', count: 2 }, { shape: 'pentagon', color: 'mor', count: 2 }], colorDisplay: 'SARI-MOR', shapeDisplay: 'YILDIZ-BEŞGEN' },
    { targets: [{ shape: 'hexagon', color: 'turuncu', count: 2 }, { shape: 'circle', color: 'kirmizi', count: 2 }, { shape: 'triangle', color: 'yesil', count: 2 }], colorDisplay: 'TURUNCU-KIRMIZI-YEŞİL', shapeDisplay: 'ALTIGEN-DİAIRE-ÜÇGEN' },
    
    // ÇOK ZOR (31-40) - 3-4 şekil-renk kombinasyonu
    { targets: [{ shape: 'circle', color: 'mavi', count: 2 }, { shape: 'square', color: 'sari', count: 2 }, { shape: 'triangle', color: 'kirmizi', count: 2 }], colorDisplay: 'MAVİ-SARI-KIRMIZI', shapeDisplay: 'DİAIRE-KARE-ÜÇGEN' },
    { targets: [{ shape: 'star', color: 'turuncu', count: 2 }, { shape: 'pentagon', color: 'yesil', count: 2 }, { shape: 'hexagon', color: 'mor', count: 2 }], colorDisplay: 'TURUNCU-YEŞİL-MOR', shapeDisplay: 'YILDIZ-BEŞGEN-ALTIGEN' },
    { targets: [{ shape: 'circle', color: 'yesil', count: 2 }, { shape: 'square', color: 'mor', count: 2 }, { shape: 'triangle', color: 'turuncu', count: 2 }, { shape: 'star', color: 'sari', count: 2 }], colorDisplay: 'YEŞİL-MOR-TURUNCU-SARI', shapeDisplay: 'DİAIRE-KARE-ÜÇGEN-YILDIZ' },
    { targets: [{ shape: 'pentagon', color: 'mavi', count: 2 }, { shape: 'hexagon', color: 'kirmizi', count: 2 }, { shape: 'star', color: 'yesil', count: 2 }], colorDisplay: 'MAVİ-KIRMIZI-YEŞİL', shapeDisplay: 'BEŞGEN-ALTIGEN-YILDIZ' },
    { targets: [{ shape: 'circle', color: 'turuncu', count: 3 }, { shape: 'square', color: 'mor', count: 2 }, { shape: 'triangle', color: 'sari', count: 2 }], colorDisplay: 'TURUNCU-MOR-SARI', shapeDisplay: 'DİAIRE-KARE-ÜÇGEN' },
    { targets: [{ shape: 'pentagon', color: 'sari', count: 2 }, { shape: 'hexagon', color: 'mavi', count: 2 }, { shape: 'star', color: 'kirmizi', count: 2 }, { shape: 'circle', color: 'yesil', count: 2 }], colorDisplay: 'SARI-MAVİ-KIRMIZI-YEŞİL', shapeDisplay: 'BEŞGEN-ALTIGEN-YILDIZ-DİAIRE' },
    { targets: [{ shape: 'triangle', color: 'mor', count: 2 }, { shape: 'square', color: 'turuncu', count: 2 }, { shape: 'pentagon', color: 'yesil', count: 2 }], colorDisplay: 'MOR-TURUNCU-YEŞİL', shapeDisplay: 'ÜÇGEN-KARE-BEŞGEN' },
    { targets: [{ shape: 'circle', color: 'sari', count: 2 }, { shape: 'triangle', color: 'mavi', count: 2 }, { shape: 'hexagon', color: 'turuncu', count: 2 }, { shape: 'star', color: 'mor', count: 2 }], colorDisplay: 'SARI-MAVİ-TURUNCU-MOR', shapeDisplay: 'DİAIRE-ÜÇGEN-ALTIGEN-YILDIZ' },
    { targets: [{ shape: 'square', color: 'kirmizi', count: 2 }, { shape: 'pentagon', color: 'turuncu', count: 2 }, { shape: 'star', color: 'yesil', count: 2 }], colorDisplay: 'KIRMIZI-TURUNCU-YEŞİL', shapeDisplay: 'KARE-BEŞGEN-YILDIZ' },
    { targets: [{ shape: 'circle', color: 'mor', count: 2 }, { shape: 'triangle', color: 'sari', count: 2 }, { shape: 'hexagon', color: 'mavi', count: 2 }, { shape: 'pentagon', color: 'kirmizi', count: 2 }], colorDisplay: 'MOR-SARI-MAVİ-KIRMIZI', shapeDisplay: 'DİAIRE-ÜÇGEN-ALTIGEN-BEŞGEN' },
  ];

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [squirrelImage, setSquirrelImage] = useState('/images/Squirrel_Normal.png');
  const [showStar, setShowStar] = useState(null); // null | 'silver' | 'golden'
  const [foundCount, setFoundCount] = useState(0);
  const [celebration, setCelebration] = useState(false);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [selectedShapeIndices, setSelectedShapeIndices] = useState([]);

  const currentQuestion = questions[currentQuestionIndex];

  // Sorulara göre dinamik olarak gösterilecek şekilleri oluştur
  const getDisplayShapes = () => {
    const allShapeVariants = {
      circle: { mavi: '/images/Circle_Blue.png', sari: '/images/Circle_Yellow.png', kirmizi: '/images/Circle_Red.png', turuncu: '/images/Circle_Orange.png', yesil: '/images/Circle_Green.png', mor: '/images/Circle_Purple.png' },
      square: { mavi: '/images/Square_Blue.png', sari: '/images/Square_Yellow.png', kirmizi: '/images/Square_Red.png', turuncu: '/images/Square_Orange.png', yesil: '/images/Square_Green.png', mor: '/images/Square_Purple.png' },
      triangle: { mavi: '/images/Triangle_Blue.png', sari: '/images/Triangle_Yellow.png', kirmizi: '/images/Triangle_Red.png', turuncu: '/images/Triangle_Orange.png', yesil: '/images/Triangle_Green.png', mor: '/images/Triangle_Purple.png' },
      star: { mavi: '/images/Star_Blue.png', sari: '/images/Star_Yellow.png', kirmizi: '/images/Star_Red.png', turuncu: '/images/Star_Orange.png', yesil: '/images/Star_Green.png', mor: '/images/Star_Purple.png' },
      pentagon: { mavi: '/images/Pentagon_Blue.png', sari: '/images/Pentagon_Yellow.png', kirmizi: '/images/Pentagon_Red.png', turuncu: '/images/Pentagon_Orange.png', yesil: '/images/Pentagon_Green.png', mor: '/images/Pentagon_Purple.png' },
      hexagon: { mavi: '/images/Hexagon_Blue.png', sari: '/images/Hexagon_Yellow.png', kirmizi: '/images/Hexagon_Red.png', turuncu: '/images/Hexagon_Orange.png', yesil: '/images/Hexagon_Green.png', mor: '/images/Hexagon_Purple.png' },
    };

    const shapeTypes = ['circle', 'square', 'triangle', 'star', 'pentagon', 'hexagon'];
    const colors = ['mavi', 'sari', 'kirmizi', 'turuncu', 'yesil', 'mor'];

    // Doğru şekilleri oluştur (grup sorularında tüm hedefleri ekle)
    const correctGroups = currentQuestion.targets.map(target => 
      Array(target.count).fill(null).map(() => ({
        type: target.shape,
        color: target.color,
        image: allShapeVariants[target.shape][target.color]
      }))
    ).flat();

    // Çeldirici şekilleri oluştur
    const distractors = [];
    const usedCombinations = new Set(
      currentQuestion.targets.map(t => `${t.shape}-${t.color}`)
    );

    // Soru zorluğuna göre çeldirici sayısını belirle
    let distractorCount = 6;
    if (currentQuestionIndex < 10) distractorCount = 4; // KOLAY
    else if (currentQuestionIndex < 20) distractorCount = 6; // ORTA
    else if (currentQuestionIndex < 30) distractorCount = 8; // ZOR
    else distractorCount = 10; // ÇOK ZOR

    while (distractors.length < distractorCount) {
      const randomShape = shapeTypes[Math.floor(Math.random() * shapeTypes.length)];
      const randomColor = colors[Math.floor(Math.random() * colors.length)];
      const combination = `${randomShape}-${randomColor}`;

      if (!usedCombinations.has(combination)) {
        usedCombinations.add(combination);
        distractors.push({
          type: randomShape,
          color: randomColor,
          image: allShapeVariants[randomShape][randomColor]
        });
      }
    }

    // Doğru şekiller ve çeldiricileri karıştır
    return [...correctGroups, ...distractors].sort(() => Math.random() - 0.5);
  };

  const allDisplayShapes = getDisplayShapes();
  const displayShapes = allDisplayShapes.filter((_, index) => !selectedShapeIndices.includes(index));

  const handleShapeClick = (shapeType, shapeColor) => {
    // Tıklanan şeklin herhangi bir target'ı karşılayıp karşılamadığını kontrol et
    const targetIndex = currentQuestion.targets.findIndex(
      target => target.shape === shapeType && target.color === shapeColor
    );
    const isCorrect = targetIndex !== -1;

    if (isCorrect) {
      // Doğru tıklamayı kaydet - hedef satırında sayacı azalt
      const newFoundCount = foundCount + 1;
      setFoundCount(newFoundCount);
      setSquirrelImage('/images/Squirrel_Happy.png');
      setCelebration(true);

      // Toplam hedef sayısını hesapla
      const totalTargets = currentQuestion.targets.reduce((sum, target) => sum + target.count, 0);

      if (newFoundCount >= totalTargets) {
        // Soru tamamlandı - her zaman GOLDEN_STAR
        const isLastQuestion = currentQuestionIndex === questions.length - 1;
        setShowStar('golden');
        setCorrectAnswers(correctAnswers + 1);

        setTimeout(() => {
          if (!isLastQuestion) {
            setCurrentQuestionIndex(currentQuestionIndex + 1);
            setFoundCount(0);
            setShowStar(null);
            setCelebration(false);
            setSquirrelImage('/images/Squirrel_Normal.png');
            setSelectedShapeIndices([]); // Yeni soruda seçimleri sıfırla
          } else {
            onComplete(correctAnswers + 1);
          }
        }, 2500);
      } else {
        // Tıklanan şekli gösterme listesinden kaldır
        setShowStar('silver');
        const clickedIndex = allDisplayShapes.findIndex(
          shape => shape.type === shapeType && shape.color === shapeColor && !selectedShapeIndices.includes(allDisplayShapes.indexOf(shape))
        );
        
        if (clickedIndex !== -1) {
          setSelectedShapeIndices([...selectedShapeIndices, clickedIndex]);
        }

        setTimeout(() => {
          setShowStar(null);
          setCelebration(false);
          setSquirrelImage('/images/Squirrel_Normal.png');
        }, 1500);
      }
    } else {
      setSquirrelImage('/images/Squirrel_Sad.png');
      setTimeout(() => {
        setSquirrelImage('/images/Squirrel_Normal.png');
      }, 1000);
    }
  };

  return (
    <div className="screen game-screen">
      <div className="question-counter">
        Soru {currentQuestionIndex + 1}/{questions.length}
      </div>

      <div className="game-content">
        <div className="instruction-text">
          {currentQuestion.targets.length === 1 
            ? `${currentQuestion.targets[0].count} tane ${currentQuestion.colorDisplay} ${currentQuestion.targets[0].shape.toUpperCase()}'i bul!`
            : `${currentQuestion.targets.map(t => `${t.count} tane ${t.color.toUpperCase()} ${t.shape.toUpperCase()}`).join(', ')}'i bul!`
          }
        </div>

        <div className="shapes-container">
          {(() => {
            // Grup büyüklüğünü soru zorluğuna göre belirle
            const groupSize = currentQuestionIndex < 20 ? 1 : (currentQuestionIndex < 30 ? 2 : 3);
            const groups = [];
            
            for (let i = 0; i < displayShapes.length; i += groupSize) {
              groups.push(displayShapes.slice(i, i + groupSize));
            }
            
            return groups.map((group, groupIndex) => (
              <div key={groupIndex} className="shape-group">
                {group.map((shape, shapeIndex) => (
                  <button
                    key={`${groupIndex}-${shapeIndex}`}
                    className="shape-button"
                    onClick={() => handleShapeClick(shape.type, shape.color)}
                    aria-label={`${shape.color} ${shape.type}`}
                  >
                    <img src={shape.image} alt={`${shape.color} ${shape.type}`} />
                  </button>
                ))}
              </div>
            ));
          })()}
        </div>

        <div className="squirrel-container">
          <img
            src={squirrelImage}
            alt="Sincap karakteri"
            className="squirrel-image"
          />
          {showStar && (
            <>
              <img src={`/images/${showStar === 'golden' ? 'Golden_Star' : 'Silver_Star'}.png`} alt="Yıldız" className="star-feedback" />
              <img src={`/images/${showStar === 'golden' ? 'Golden_Star' : 'Silver_Star'}.png`} alt="Yıldız" className="star-feedback star-feedback-2" />
              <img src={`/images/${showStar === 'golden' ? 'Golden_Star' : 'Silver_Star'}.png`} alt="Yıldız" className="star-feedback star-feedback-3" />
            </>
          )}
        </div>

        {celebration && <div className="celebration-message">Harika! 🎉</div>}

        <div className="progress-text">
          Bulundu: {foundCount}/{currentQuestion.targets.reduce((sum, target) => sum + target.count, 0)}
        </div>
      </div>
    </div>
  );
}

function App() {
  const [screen, setScreen] = useState('menu');
  const [finalScore, setFinalScore] = useState(0);

  const handleGameStart = () => {
    setScreen('game');
  };

  const handleGameComplete = (score) => {
    setFinalScore(score);
    setScreen('completion');
  };

  const handleRestart = () => {
    setScreen('menu');
  };

  return (
    <div className="app-container">
      {screen === 'menu' && <MenuScreen onStart={handleGameStart} />}
      {screen === 'game' && <GameScreen onComplete={handleGameComplete} />}
      {screen === 'completion' && (
        <CompletionScreen
          score={finalScore}
          totalQuestions={40}
          onRestart={handleRestart}
        />
      )}
    </div>
  );
}

export default App;
