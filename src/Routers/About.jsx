import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './About.css'
import { Link } from "react-router-dom";

function About () {
    return (
        <div>
            <div className="leftnavbar">
                <ul>
                    <Link to="/Home">🏠Home</Link>
                    <Link to="/About">📰About</Link>
                    <Link to="/Arena">🏟️Arena</Link>
                    <Link to="/Timer">⏲️Timer</Link>
                </ul>
            </div>
            <div className="container">
                <h1>Компания туралы</h1>
                <h4> Sportbooking – бұл 2025 жылы Садубай Тайман негізін қалаған Алматыда (Қазақстан) орналасқан дедпулдық компания. <br/>
                Ол спорттық нысандарды онлайн іздеу және брондау платформасы ретінде жұмыс істейді. Компанияның 3 белсенді бәсекелестері бар. <br/>
                Оның басты бәсекелестері - Sportier, Joaka және SportPass.</h4>
                <h4>Компания мәліметтері</h4>
                <h4>Sportbooking – Қазақстандағы спорт нысандарын онлайн іздеу және брондау платформасы.<br/>
                Платформа пайдаланушыларға олардың геолокациясына, күні мен уақытына байланысты әртүрлі спорт нысандарын іздеуге мүмкіндік береді.<br/>
                Пайдаланушылар қалаған нысанды таңдап, онлайн төлем жасау арқылы брондауды растай алады.<br/>
                Компания серіктестеріне тапсырыстар мен төлемдерді сақтау үшін бағдарламалық шешімдерді ұсынады.</h4>

                <h4>
                    <b>Website</b> - SportBooking.kz<br/>
                    <b>Social</b> - Twitter, Facebook and Instagram<br/>
                    <b>Email</b> - ******SportBooking.kz<br/>
                    <b>Phone Number</b> - +7 (***) ***-**-**.<br/>
                </h4>
                <h1>Sportbooking құрылтайшылары мен директорлар кеңесі</h1>
                <h4>
                    Sportbooking негізін қалаушылар - Сергиу Болога. <br/>
                    Міне, Sportbooking командасының негізгі мүшелері туралы мәліметтер: <br/>
                    Сәдубай Тайман: Sportbooking.kz негізін қалаушы <br/>
                    Sportbooking негізін қалаушы профильдері мен кеңес мүшелерінің мәліметтерін қараңыз
                </h4>
                <h1>Sportbooking бәсекелестері мен баламалары</h1>
                <h4>Дамирдің веб-сайттар мұғалімінің үздік бәсекелестері. Міне тізімі <br/>
                    Qazaq рейтингі бойынша компания мәліметтерінің үздік 10 бәсекелестері: <br/>
                    Әлі 11 ші Орында көтерілді
                </h4>
                <div className="toptable">
                    <tr>
                        <th>Overall Rank</th>
                        <th>Website by</th>
                        <th>Websites.KZ</th>
                        <th>Short Description</th>
                        <th>Score</th>
                    </tr>
                    <tr>
                        <th>1st</th>
                        <td><b>Baqbergen</b></td>
                        <td>Ana tili.kz</td>
                        <td>(Қазақ тілін үйренушілерге арналған сайт. Жаңа сөздер, грамматикалық ережелер, жаттығулар мен видеосабақтар болады.)</td>
                        <td>100</td>
                    </tr>
                    <tr>
                        <th>2nd</th>
                        <td><b>Nurlan</b></td>
                        <td>Wonderful.kz???</td>
                        <td>???</td>
                        <td>100</td>
                    </tr>
                    <tr>
                        <th>3rd</th>
                        <td><b>Aibek</b></td>
                        <td>Cyber.Edu.kz</td>
                        <td>(Жасөспірімдерге арналған киберспорт мектебі платформасы (видео сабақтар, жаттығу карталары))</td>
                        <td>100</td>
                    </tr>
                    <tr>
                        <th>4th</th>
                        <td><b>Alinur</b></td>
                        <td>Qazaqmap.kz</td>
                        <td>(Қазақстандағы аз белгілі, бірақ қызықты орындарды көрсететін сайт. Адамдар өздері барып келген жерлермен бөлісе алады.)</td>
                        <td>100</td>
                    </tr>
                    <tr>
                        <th>5th</th>
                        <td><b>Nazym</b></td>
                        <td>"Talk2History"</td>
                        <td>Тарихи тұлғалармен сөйлесу чатботы(GPT API көмегімен тарихи тұлғалармен (Абай, Әл-Фараби, Наполеон) "тілдесуге" мүмкіндік.)</td>
                        <td>100</td>
                    </tr>
                    <tr>
                        <th>6th</th>
                        <td><b>Fatima</b></td>
                        <td>FaceId</td>
                        <td>(камера бет әлпетімен логин немесе регистариясы жасау)</td>
                        <td>100</td>
                    </tr>
                    <tr>
                        <th>7th</th>
                        <td><b>Merey</b></td>
                        <td>VolunQazaq</td>
                        <td>???</td>
                        <td>100</td>
                    </tr>
                    <tr>
                        <th>8th</th>
                        <td><b>Daryn</b></td>
                        <td>QazaqCinema.kz</td>
                        <td>(Қазақ фильмдері, актерлер, режиссерлер туралы ақпарат. Жаңа фильмдерге рецензиялар, трейлерлер, пікір қалдыру.)</td>
                        <td>100</td>
                    </tr>
                    <tr>
                        <th>9th</th>
                        <td><b>Aset</b></td>
                        <td>BeatBazar,kz</td>
                        <td>(Музыканттар мен битмейкерлер өз тректерін, минустарын сата алатын маркетплейс)</td>
                        <td>100</td>
                    </tr>
                    <tr>
                        <th>10th</th>
                        <td><b>Mahabbat</b></td>
                        <td>StudentLife.kz</td>
                        <td>(Студенттерге арналған сайт: жатақхана, стипендия, бос жұмыс орындары,
                             тегін курстар, жеңілдіктер туралы ақпарат.)
                             </td>
                        <td>100</td>
                    </tr>
                    <tr className="oneteen">
                        <th>11th</th>
                        <td><b>Taiman</b></td>
                        <td>SportBooking.kz</td>
                        <td>(Адамдар спортзал, футбол алаңы, бассейн сияқты
                             орындарды интернет арқылы брондай алады. Уақытты, күнді таңдайды.
                              Әр мекеме туралы пікір қалдыруға болады.)</td>
                        <td className="myscore">90</td>
                    </tr>
                </div>
            </div>
        </div>
    );
}

export default About