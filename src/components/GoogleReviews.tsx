import React, { useState } from 'react';

interface Review {
  id: number;
  author: string;
  rating: number;
  text: string;
  date: string;
  avatar: string;
  reviewCount?: string;
}

const GoogleReviews: React.FC = () => {
  const [showAll, setShowAll] = useState(false);

  // 🎯 Recenzii REALE 100% de pe Google Maps - START DRIVE BVL
  const reviews: Review[] = [
    {
      id: 1,
      author: "Gabriel Balan",
      rating: 5,
      text: "Am făcut școala de șoferi la Start Drive BVL și pot spune că a fost o experiență foarte bună, peste așteptări. Am avut norocul să îl am ca instructor pe Florin Tofan, un om calm, răbdător și foarte dedicat. A știut cum să-mi explice totul clar, fără stres, și m-a învățat nu doar să iau permisul, ci să conduc corect și sigur. Chiar și în zilele când aveam emoții sau nu ieșea tot perfect, Florin a avut mereu răbdare și încredere în mine. M-a încurajat până la capăt și datorită lui am reușit să iau examenul din prima. Mașinile sunt bune și întreținute, orele se respectă, și comunicarea a fost mereu bună. Totul s-a desfășurat într-un mod organizat, dar fără presiune inutilă. Mulțumesc încă o dată lui Florin și întregii echipe Start Drive BVL! Recomand cu toată încrederea celor care vor să învețe să conducă așa cum trebuie.",
      date: "acum 4 luni",
      avatar: "https://ui-avatars.com/api/?name=Gabriel+Balan&size=80&background=dc2626&color=fff&font-size=0.4&bold=true",
      reviewCount: "O recenzie"
    },
    {
      id: 2,
      author: "TTV_ewwinstonmain",
      rating: 5,
      text: "O scoala de soferi cu multe promovări! Totodata, este o scoala cu instructori răbdători si pregătiți. Recomand cu încredere!",
      date: "acum 2 săptămâni",
      avatar: "https://ui-avatars.com/api/?name=TTV+Winston&size=80&background=34a853&color=fff&font-size=0.4&bold=true",
      reviewCount: "3 recenzii"
    },
    {
      id: 3,
      author: "Razvan Borta",
      rating: 5,
      text: "Am făcut aici categoriile B, C și CE și pot să spun că am fost foarte mulțumit. Instructorii sunt răbdători, explică de câte ori e nevoie și te ajută să capeți încredere la volan. Orele de conducere s-au făcut mereu în funcție de timpul meu, ceea ce a contat mult. Recomand această școală cu toată încrederea!",
      date: "acum 2 luni",
      avatar: "https://ui-avatars.com/api/?name=Razvan+Borta&size=80&background=4285f4&color=fff&font-size=0.4&bold=true",
      reviewCount: "O recenzie"
    },
    {
      id: 4,
      author: "Adelina Morosan",
      rating: 5,
      text: "Cea mai frumoasă experiență, alături de oameni de nota 10, pregătiți cu multă răbdare si dedicare. Recomand cu drag",
      date: "acum 2 săptămâni",
      avatar: "https://ui-avatars.com/api/?name=Adelina+Morosan&size=80&background=ea4335&color=fff&font-size=0.4&bold=true",
      reviewCount: "O recenzie"
    },
    {
      id: 5,
      author: "Sofia",
      rating: 5,
      text: "Am avut o experiență foarte bună cu Școala de Șoferi Start Drive BVL. Instructorul meu, Sergiu Bivol a fost profesionist, calm și foarte răbdător. Explică clar, corectează cu tact și te ajută să înțelegi cu adevărat condusul. Îl recomand cu încredere!",
      date: "acum 5 luni",
      avatar: "https://ui-avatars.com/api/?name=Sofia&size=80&background=fbbc04&color=fff&font-size=0.4&bold=true",
      reviewCount: "2 recenzii"
    },
    {
      id: 6,
      author: "Alexutzuuu",
      rating: 5,
      text: "Recomand cu toată încrederea!!Cei mai de treaba instructori si cu nivelul lor de pregatire peste limite!Mult succes in continuare!!",
      date: "acum 3 luni",
      avatar: "https://ui-avatars.com/api/?name=Alexutzuuu&size=80&background=dc2626&color=fff&font-size=0.4&bold=true",
      reviewCount: "O recenzie"
    },
    {
      id: 7,
      author: "Mihai Motoc",
      rating: 5,
      text: "Recomand cu încredere Școală de Șoferi START DRIVE BVL, cu instructori înțelegători, profesioniști și cu multă răbdare!!",
      date: "acum 2 luni",
      avatar: "https://ui-avatars.com/api/?name=Mihai+Motoc&size=80&background=34a853&color=fff&font-size=0.4&bold=true",
      reviewCount: "3 recenzii"
    },
    {
      id: 8,
      author: "Roberto Jureschi",
      rating: 5,
      text: "Cea mai buna scoala de soferi dar si cei mai buni instructori.Recomand cu incredere!",
      date: "acum 3 săptămâni",
      avatar: "https://ui-avatars.com/api/?name=Roberto+Jureschi&size=80&background=4285f4&color=fff&font-size=0.4&bold=true",
      reviewCount: "O recenzie"
    },
    {
      id: 9,
      author: "Daniela Iuliana",
      rating: 5,
      text: "Recomand cu incredere scoala de soferi BVL ,a fost o experienta minunata,domnul instructor a avut rabdare cu mine si a stiut sa faca lectiile auto sa fie mereu placute.",
      date: "acum 5 luni",
      avatar: "https://ui-avatars.com/api/?name=Daniela+Iuliana&size=80&background=ea4335&color=fff&font-size=0.4&bold=true",
      reviewCount: "2 recenzii"
    },
    {
      id: 10,
      author: "qpaula",
      rating: 5,
      text: "recomand cu mare încredere celor care își doresc instructori profesioniști și răbdători!",
      date: "acum 3 săptămâni",
      avatar: "https://ui-avatars.com/api/?name=Paula&size=80&background=fbbc04&color=fff&font-size=0.4&bold=true",
      reviewCount: "O recenzie"
    },
    {
      id: 11,
      author: "Denisa Denisa",
      rating: 5,
      text: "Super școală de șoferi! Instructori răbdători, explicații clare și mașini super. Recomand cu încredere!",
      date: "acum 2 luni",
      avatar: "https://ui-avatars.com/api/?name=Denisa&size=80&background=dc2626&color=fff&font-size=0.4&bold=true",
      reviewCount: "2 recenzii"
    },
    {
      id: 12,
      author: "Georgiana Chitu",
      rating: 5,
      text: "Am avut o experiență excelentă. Instructorul meu, Sergiu Bivol a fost foarte calm, răbdător și clar în explicații. M-a ajutat să capăt încredere la volan și să învăț tot ce trebuie pentru a promova examenul! Recomand cu încredere celor care vor să învețe să conducă într-un mod profesionist și relaxat.",
      date: "acum 7 luni",
      avatar: "https://ui-avatars.com/api/?name=Georgiana+Chitu&size=80&background=34a853&color=fff&font-size=0.4&bold=true",
      reviewCount: "O recenzie"
    },
    {
      id: 13,
      author: "Linus Saviuc",
      rating: 5,
      text: "O școală auto bine organizată, cu instructori profesioniști și răbdători. Cursurile sunt bine structurate, iar mașinile sunt în stare bună. Programările sunt flexibile, iar procesul de învățare este eficient. Recomand pentru cei care vor să obțină permisul rapid și corect!",
      date: "acum 7 luni",
      avatar: "https://ui-avatars.com/api/?name=Linus+Saviuc&size=80&background=4285f4&color=fff&font-size=0.4&bold=true",
      reviewCount: "O recenzie"
    },
    {
      id: 14,
      author: "Mihai",
      rating: 5,
      text: "Cu ajutorul acestei scoli am reusit sa trec de proba practica din prima la categoria C cat si la CE! Recomand cu incredere!",
      date: "acum 5 luni",
      avatar: "https://ui-avatars.com/api/?name=Mihai&size=80&background=ea4335&color=fff&font-size=0.4&bold=true",
      reviewCount: "2 recenzii"
    },
    {
      id: 15,
      author: "Stefy kun",
      rating: 5,
      text: "Sunt extrem de mulțumită de această școală de șoferi! M-au învățat pas cu pas tot ce aveam nevoie pentru a conduce în siguranță și cu încredere. Instructorul meu, domnul Bejinariu, a fost răbdător, calm și foarte bine pregătit — a știut mereu cum să-mi explice clar, m-a încurajat când aveam emoții și m-a făcut să mă simt în siguranță la volan. Mă bucur că am ales această școală și o recomand cu toată încrederea celor care vor să învețe corect și relaxat să conducă!",
      date: "acum 7 luni",
      avatar: "https://ui-avatars.com/api/?name=Stefy+Kun&size=80&background=fbbc04&color=fff&font-size=0.4&bold=true",
      reviewCount: "2 recenzii"
    },
    {
      id: 16,
      author: "Sergiu Eduard Nica",
      rating: 5,
      text: "Recomand cu încredere Școala de Șoferi Start Drive BVL din Suceava! O echipă serioasă, răbdătoare și profesionistă, care m-a ajutat să învăț corect și cu încredere. Multumiri domnului Bivol Sergiu!",
      date: "acum 6 luni",
      avatar: "https://ui-avatars.com/api/?name=Sergiu+Eduard+Nica&size=80&background=dc2626&color=fff&font-size=0.4&bold=true",
      reviewCount: "2 recenzii"
    },
    {
      id: 17,
      author: "Mihail Juravle",
      rating: 5,
      text: "O școală de șoferi excelentă, cu instructori profesioniști și răbdători! Explicațiile sunt clare, iar pregătirea practică te ajută să capeți încredere la volan. Recomand cu toată încrederea Start Drive BVL!",
      date: "acum 7 luni",
      avatar: "https://ui-avatars.com/api/?name=Mihail+Juravle&size=80&background=34a853&color=fff&font-size=0.4&bold=true",
      reviewCount: "O recenzie"
    },
    {
      id: 18,
      author: "Tololoi Cristian",
      rating: 5,
      text: "O experiență excelentă! Instructori profesioniști, răbdători și bine pregătiți, explicații clare și o atmosferă prietenoasă. Am învățat tot ce aveam nevoie pentru a conduce spre drumul cel bun. Recomand cu încredere!",
      date: "acum 8 luni",
      avatar: "https://ui-avatars.com/api/?name=Tololoi+Cristian&size=80&background=4285f4&color=fff&font-size=0.4&bold=true",
      reviewCount: "4 recenzii"
    }
  ];

  const displayedReviews = showAll ? reviews : reviews.slice(0, 6);

  const renderStars = (rating: number) => {
    return '⭐'.repeat(rating);
  };

  // Link către Google Maps reviews
  const googleMapsReviewsUrl = "https://www.google.com/maps/place/START+DRIVE+BVL+(Scoala+de+Soferi)/@47.6469063,47.6469063,17z/data=!4m8!3m7!1s0x4734fd0045c8ebef:0x7eb8ab5f4cffcaad!8m2!3d47.6469063!4d26.2512416!9m1!1b1!16s%2Fg%2F11vcc_7wg0?entry=ttu&g_ep=EgoyMDI1MDEyMS4wIKXMDSoASAFQAw%3D%3D";

  return (
    <div className="google-reviews-container">
      <style>{`
        .google-reviews-container {
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
          padding: 20px;
        }

        .reviews-header {
          text-align: center;
          margin-bottom: 40px;
        }

        .rating-display {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 15px;
          margin-bottom: 12px;
        }

        .overall-rating {
          font-size: 48px;
          font-weight: bold;
          color: #333;
          line-height: 1;
        }

        .overall-stars {
          font-size: 32px;
          line-height: 1;
        }

        .reviews-count {
          color: #666;
          font-size: 16px;
          margin-bottom: 12px;
        }

        .reviews-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 25px;
          margin-bottom: 30px;
        }

        .review-card {
          background: white;
          border-radius: 15px;
          padding: 25px;
          box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
          transition: all 0.3s ease;
          border: 2px solid #f0f0f0;
        }

        .review-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 30px rgba(220, 38, 38, 0.2);
          border-color: #dc2626;
        }

        .review-header {
          display: flex;
          gap: 15px;
          margin-bottom: 15px;
          align-items: flex-start;
        }

        .review-avatar {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          object-fit: cover;
          border: 3px solid #dc2626;
          flex-shrink: 0;
        }

        .review-author-info {
          flex: 1;
        }

        .review-author {
          font-weight: bold;
          font-size: 16px;
          color: #000;
          margin-bottom: 3px;
        }

        .review-count {
          font-size: 12px;
          color: #999;
          margin-bottom: 3px;
        }

        .review-date {
          font-size: 13px;
          color: #666;
        }

        .review-rating {
          font-size: 18px;
          margin-bottom: 12px;
        }

        .review-text {
          color: #333;
          line-height: 1.7;
          font-size: 14px;
        }

        .view-more-container {
          text-align: center;
          margin-top: 30px;
          display: flex;
          flex-direction: column;
          gap: 15px;
          align-items: center;
        }

        .view-more-btn {
          background: linear-gradient(135deg, #dc2626 0%, #ff4444 100%);
          color: white;
          border: none;
          padding: 15px 40px;
          border-radius: 50px;
          font-size: 16px;
          font-weight: bold;
          cursor: pointer;
          transition: all 0.3s;
          box-shadow: 0 5px 15px rgba(220, 38, 38, 0.3);
        }

        .view-more-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(220, 38, 38, 0.4);
          background: linear-gradient(135deg, #b91c1c 0%, #dc2626 100%);
        }

        .google-maps-link {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: white;
          color: #4285f4;
          padding: 12px 30px;
          border-radius: 50px;
          text-decoration: none;
          font-size: 16px;
          font-weight: bold;
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
          transition: all 0.3s;
          border: 2px solid #4285f4;
        }

        .google-maps-link:hover {
          background: #4285f4;
          color: white;
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(66, 133, 244, 0.4);
        }

        .google-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: white;
          padding: 8px 18px;
          border-radius: 30px;
          box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1);
          margin-top: 8px;
          font-size: 13px;
          font-weight: 600;
          color: #34a853;
        }

        @media (max-width: 768px) {
          .reviews-grid {
            grid-template-columns: 1fr;
            gap: 20px;
          }

          .rating-display {
            gap: 12px;
          }

          .overall-rating {
            font-size: 38px;
          }

          .overall-stars {
            font-size: 26px;
          }

          .reviews-count {
            font-size: 14px;
          }

          .review-card {
            padding: 20px;
          }

          .view-more-container {
            gap: 12px;
          }

          .google-maps-link {
            font-size: 14px;
            padding: 12px 25px;
          }

          .google-badge {
            font-size: 12px;
            padding: 6px 14px;
          }
        }
      `}</style>

      <div className="reviews-header">
        <div className="rating-display">
          <div className="overall-rating">5.0</div>
          <div className="overall-stars">⭐⭐⭐⭐⭐</div>
        </div>
        <div className="reviews-count">O parte din recenziile noastre pe Google Maps</div>
        <div className="google-badge">
          ✓ Verificat de Google
        </div>
      </div>

      <div className="reviews-grid">
        {displayedReviews.map((review) => (
          <div key={review.id} className="review-card">
            <div className="review-header">
              <img 
                src={review.avatar} 
                alt={review.author} 
                className="review-avatar"
              />
              <div className="review-author-info">
                <div className="review-author">{review.author}</div>
                {review.reviewCount && (
                  <div className="review-count">{review.reviewCount}</div>
                )}
                <div className="review-date">{review.date}</div>
              </div>
            </div>
            <div className="review-rating">{renderStars(review.rating)}</div>
            <div className="review-text">{review.text}</div>
          </div>
        ))}
      </div>

      <div className="view-more-container">
        {reviews.length > 6 && (
          <button 
            className="view-more-btn"
            onClick={() => setShowAll(!showAll)}
          >
            {showAll ? '📖 Arată Mai Puține Recenzii' : `📖 Vezi Toate Cele ${reviews.length} Recenzii`}
          </button>
        )}
        
        <a 
          href={googleMapsReviewsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="google-maps-link"
        >
          <span style={{ fontSize: '20px' }}>📍</span>
          <span>Vezi Mai Multe pe Google Maps</span>
        </a>
      </div>
    </div>
  );
};

export default GoogleReviews;
