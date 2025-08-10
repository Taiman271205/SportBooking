import React from "react";
import { useNavigate } from 'react-router-dom';
import './Arena.css';
import { Link } from "react-router-dom";

function Arena() {
  const navigate = useNavigate();

  const handleMapClick = () => {
    // If opening an external map (like Google Maps):
    window.open("https://www.google.com/maps/place/%D0%90%D0%BB%D0%BC%D0%B0%D1%82%D1%8B/data=!4m2!3m1!1s0x38836e7d16c5cbab:0x3d44668fad986d76?sa=X&ved=1t:242&ictx=111");

    // If navigating to an internal route like /map:
    // navigate('/map');
  };

  return ( 
    <div className="logo">
      <div className="leftnavbar">
                <ul>
                    <Link to="/Home">🏠Home</Link>
                    <Link to="/About">📰About</Link>
                    <Link to="/Arena">🏟️Arena</Link>
                    <Link to="/Timer">⏲️Timer</Link>
                </ul>
      </div>
      <div className="arena">
        <img 
          src="https://avatars.mds.yandex.net/get-altay/6950449/2a000001849b7dbb13944c55e0203d25d4af/XXXL" 
          alt="Kaysar Arena"
        />
        <h3>Kaysar Arena</h3>
        <p>Алматы, ул. Айманова, 193А📍</p>
        <p>Тел номер: +7(701) 371-03-00📞 </p>
        <button onClick={handleMapClick}>Қартаны қарау</button>
      </div>

      <div className="arena">
        <img 
          src="https://avatars.mds.yandex.net/get-altay/10700095/2a0000018ac20de214133d6abc585be1525d/XXXL" 
          alt="Spartak Arena"
        />
        <h3>Spartak Arena</h3>
        <p>Стадион спартак арена Алматы📍</p>
        <p>Тел номер: +7(???) ???-??-??📞 </p>
        <button onClick={handleMapClick}>Қартаны қарау</button>
      </div>

      <div className="arena">
        <img 
          src="https://rus.azattyq-ruhy.kz/cache/imagine/1200/uploads/news/2025/07/18/687ab6fc7b9d2852152274.jpg.webp" 
          alt="Central Stadium"
        />
        <h3>Central Stadium</h3>
        <p>ул. Сатпаева 29/3, Алматы📍</p>
        <p>Тел номер: +7 (7272) 92 47 23📞 </p>
        <button onClick={handleMapClick}>Қартаны қарау</button>
      </div>

      <div className="arena">
        <img 
          src="https://sxodim.com/uploads/images/2023/05/22/7eef19aa90dc0525d86e264063b7a75e.jpg" 
          alt="Dinamo Stadium"
        />
        <h3>Dinamo Stadium</h3>
        <p>Наурызбай Батыра 93/79, Алматы📍</p>
        <p>Тел номер: +7(727) 272-98-13📞 </p>
        <button onClick={handleMapClick}>Қартаны қарау</button>
      </div>

      <div className="arena">
        <img 
          src="https://avatars.mds.yandex.net/get-altay/11937297/2a0000018e15d1a1c7a8b6e3ef1356dd0f95/orig" 
          alt="Oina fk"
        />
        <h3>Oina FK</h3>
        <p>Jarys Arena Алматы📍</p>
        <p>Тел номер: +7(700)-354-54-94📞 </p>
        <button onClick={handleMapClick}>Қартаны қарау</button>
      </div>

      <div className="arena">
        <img 
          src="https://sporttap.kz/images/playgrounds/big/1698301972.jpg" 
          alt="Zharys Arena"
        />
        <h3>Zharys Arena</h3>
        <p>7W4C+C6R, ул. Шарипова, Алматы📍</p>
        <p>Тел номер: +7(???) ???-??-??📞 </p>
        <button onClick={handleMapClick}>Қартаны қарау</button>
      </div>

      <div className="arena">
        <img 
          src="https://optim.tildacdn.pro/tild3635-3965-4739-b239-333536353439/-/format/webp/b1f33ced7b41507e8358.jpg.webp" 
          alt="Almaty Arena"
        />
        <h3>Almaty Arena ледовый дворец</h3>
        <p>Нуркент микрорайон, 7 Алматы📍</p>
        <p>Тел номер: +7(727)225-10-10📞 </p>
        <button onClick={handleMapClick}>Қартаны қарау</button>
      </div>

      <div className="arena">
        <img 
          src="https://olympic.kz/images/1555566607.jpg" 
          alt="Halyk Arena"
        />
        <h3>Halyk Arena</h3>
        <p>Алматы, Кульжинский тракт 2д.📍</p>
        <p>Тел номер:  +7 (727) 390 68 00, +7 (727) 315–70–07.📞 </p>
        <button onClick={handleMapClick}>Қартаны қарау</button>
      </div>

      <div className="arena">
        <img 
          src="https://avatars.mds.yandex.net/get-altay/10494556/2a0000018e42925f606a1b2f07df2281ba3a/orig" 
          alt="Central pool"
        />
        <h3>Ortalyq Bassein</h3>
        <p>пр-т. Абая, Алматы📍</p>
        <p>Тел номер: +7 (7272) 55 58 88📞 </p>
        <button onClick={handleMapClick}>Қартаны қарау</button>
      </div>

      <div className="arena">
        <img 
          src="https://dfitness.kz/templates/dlemarket/images/bassein_6.jpg" 
          alt="D-fitness"
        />
        <h3>D-fitness</h3>
        <p>улица Шаляпина 20 A, Алматы📍</p>
        <p>Тел номер:  +7 (727) 303 2600📞 </p>
        <button onClick={handleMapClick}>Қартаны қарау</button>
      </div>

      <div className="arena">
        <img 
          src="https://lh3.googleusercontent.com/gps-cs-s/AC9h4nqgmVRXyx-Fh1um0Qm4nXb34Um7GLndYqo8RBTcML7YJci-es3cikTvxF_FpLQgg1IHbuOfslhZwIBVUGjaeCywric0Ee_TiKmygDoPhYOvq7fAL26l8k-cNZVzb8pjrn1ch8TznQ=s1360-w1360-h1020-rw" 
          alt="Sports club academy"
        />
        <h3>Спортивный Клуб Академии спорта и туризма</h3>
        <p>Улица Байтурсынова 105а, Алматы📍</p>
        <p>Тел номер:  8 (7272) 92 38 31📞 </p>
        <button onClick={handleMapClick}>Қартаны қарау</button>
      </div>

      <div className="arena">
        <img 
          src="https://abbarena.kz/uploads/slider/sportzal.jpg" 
          alt="ABB Arena"
        />
        <h3>ABB Arena</h3>
        <p>3-й переулок, 53📍</p>
        <p>Тел номер:  +7 (700) 300-02-91 📞 </p>
        <button onClick={handleMapClick}>Қартаны қарау</button>
      </div>

      <div className="arena">
        <img 
          src="https://avatars.mds.yandex.net/get-altay/5534173/2a000001841f39d86d50047a45577a438273/orig" 
          alt="Tennis Arena"
        />
        <h3>Спортивно-тренировочный комплекс</h3>
        <p>Алматы, Абая проспект 159, ​1 этаж📍</p>
        <p>Тел номер:  ??? 📞 </p>
        <button onClick={handleMapClick}>Қартаны қарау</button>
      </div>

      <div className="arena">
        <img 
          src="https://avatars.mds.yandex.net/get-altay/8133749/2a00000187fb83798a9d93c84cfb7333ffc0/orig" 
          alt="Other sports"
        />
        <h3>Special boarding school №2</h3>
        <p>Алматы, Ходжанова 40📍</p>
        <p>Тел номер:  8 (727)-377-3700.📞 </p>
        <button onClick={handleMapClick}>Қартаны қарау</button>
      </div>

      <div className="arena">
        <img 
          src="https://i6.photo.2gis.com/main/geo/67/9430047374982678/view" 
          alt="Chess Arena"
        />
        <h3>Центр Шахматного Искусства Каисса</h3>
        <p>Алматы, Микрорайон Аксай 1, 15Б​ 1 этаж📍</p>
        <p>Тел номер:  +7 (701) 380‒00‒88 📞 </p>
        <button onClick={handleMapClick}>Қартаны қарау</button>
      </div>
    </div>
  );
}

export default Arena;
