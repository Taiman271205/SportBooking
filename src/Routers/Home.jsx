import React from "react";
import { useNavigate, useSearchParams } from 'react-router-dom';
import './Home.css'
import { Link } from "react-router-dom";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
function Home(){
    return(
        <div>
            <div className="leftnavbar">
                <ul>
                    <Link to="/Home">🏠Home</Link>
                    <Link to="/About">📰About</Link>
                    <Link to="/Arena">🏟️Arena</Link>
                    <Link to="/Timer">⏲️Timer</Link>
                </ul>
            </div>
            <div className="center">
                <h1>SportBooking.kz</h1>
            <h4>СПОРТ ҮШІН БІРІНШІ ӘЛЕУМЕТТІК ЖЕЛІЛІКТЕРДЕН СПОРТ ЖОЛДАСТАРЫҢЫЗДЫ ТАБЫҢЫЗ<br/>
            Жұбайларыңызға қосылыңыз немесе сүйікті командалық спорт түрлері бойынша мүлдем жаңа серіктес табыңыз.<br/>
            Өзіңіздің сүйікті спорт орнында басқа спорт әуесқойларын жинаңыз. Сағатыңызды брондаңыз.<br/>
            Мүлде жаңа көзқарас пен жолды ұсынатын бірінші мобильді қосымша <br/>
            спорт кешендерін, соның ішінде футбол алаңдарын, бассейндерді, шағын футбол алаңдарын пайдалану,<br/>
            волейбол теннисі және бірнеше ойыншыны ұйымдастыруды қажет ететін басқа спорт түрлері.</h4>
            <iframe width="600" height="400" src="https://www.youtube.com/embed/jLMCsd8yNWg" 
            title="Sports Booking EN" frameborder="0" allow="accelerometer; autoplay; clipboard-write; 
            encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin"
            allowfullscreen></iframe>
            <h1>Қазіргі шындық</h1>
            <div className="imaginestress">
                <img src="https://sportsbooking.bg/wp-content/uploads/2022/10/mockup1.png"/>
                <img src="https://i.pinimg.com/736x/3f/fe/bf/3ffebf9cb953a5eceb48bfd2d54db8a2.jpg"/>
                <img src="https://thumbs.dreamstime.com/b/modern-versus-sports-match-battle-competition-glossy-red-blue-navy-background-222066437.jpg"/>
            </div>
            <h4>(1-Cурет) - 1. Уақыт аралығын брондау үшін баяу және ескірген процедура<br/>
            2. Спорт кешендерінің орталықтандырылған мәліметтер базасының болмауы<br/>
            3.Сіздің сүйікті спорт түрімен айналысу үшін бірнеше сағат ішінде топты өздігінен ұйымдастыра алмау<br/>
            4.Ойыншыларды іздеу, слоттарды брондау үшін спорт кешендерін шақыру, растау және қатысу қажеттілігі<br/>
            біздің мобильді қосымшамызда бірнеше рет басу арқылы бүкіл ұйым жойылады</h4>
            <h4>(2-Сурет) - "Спорттық брондау жоспары A немесе B жоспары" тіркесі спорттық іс-шаралар <br/>
            немесе оқиғалар үшін резервтік жоспардың болуын білдіреді.<br/>
            Бұл спортты ұйымдастыру немесе оған қатысу кезінде ықтимал мәселелерді қарастырып, балама<br/>
            орын алған шаралар.</h4>
            <h4>(3-Сурет) - Спорт контекстінде «Қызылға қарсы көк» түсінігі жиі командалық форматқа сілтеме жасайды, мұнда қатысушылар<br/>
            әдетте «Қызыл» және «Көк» деп белгіленген екі командаға бөлінеді. Бұл пішім әртүрлі спорт пен ойындарда жиі қолданылады,<br/>
            гольф, бейне ойындар, тіпті бокс жаттығулары бағдарламаларын қоса. </h4>
            </div>
            <section>
                <div className="footer">
                    <div className="downs">
                        <h4>Біз үшін <br/>
                        - Жаттығуға көмектесетін қолданба <br/>
                        көбірек және сіз қалаған уақытта. </h4>
                    </div>
                    <div className="downs">
                        <h4>Авторы: Taiman <br/>
                        <a href="https://www.instagram.com/sportsbooking/">@sportsbooking</a></h4>
                    </div>
                    <div className="downs">
                        <h4> Әлеуметтік медиа <br/>
                            Youtube Жоқ- @SportsBooking.kz<br/>
                            Facebook Жоқ - @SportsBooking.kz</h4>
                    </div>
                    <div className="downs">
                        <h4>Бізбен хабарласыңы <br/>
                        Email - Жоқ. <br/>
                        Whatsapp - +7 (???) ???-??-??</h4>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Home