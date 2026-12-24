// L020 thumbnail in the v7 glass look (crimson, jet black, warm ivory, charcoal): the photo itself is the glass plate, the key word sits on a crimson one.
// Photo: Sergio Tittarini, CC BY 2.0 (ger under star trails; original colours, sky calmed).
const BG=()=>`<div class="a" style="inset:0;background:radial-gradient(80% 80% at 50% 40%,#2f2d2d 0%,#161515 60%,#0b0b0b 100%)"></div>${BEAM(-300,300,1300,260,-52,.9,56)}${BEAM(600,-60,1300,240,-52,.6,56,1)}`;
const SRC=IMG('episodes/L020-mongol-ger/img/thumb-night-ger.jpg'),POS='position:absolute;left:250px;top:-232px;width:1390px;';
const SIDE='-webkit-mask-image:linear-gradient(90deg,transparent 2%,#000 34%);mask-image:linear-gradient(90deg,transparent 2%,#000 34%);';
// outline of the ger in the picture (1390 px wide), softened a little: only the ger stays sharp and bright
const GER=`url('data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="1390" height="928"><filter id="f" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="2.2"/></filter><path filter="url(#f)" d="M296 928L302 812L320 760L328 728L340 700L351 678L353 654L362 636L386 624L440 606L500 594L560 586L606 580L624 570L650 568L686 571L688 526L696 526L700 573L752 582L800 597L856 612L900 630L912 646L914 684L922 712L926 740L936 780L942 806L956 830L956 928Z"/></svg>')}')`;
const ART={w:1280,h:720,html:()=>BG()+HERO({x:640,y:360,w:1236,h:676,r:.30,k:1.6,a:90,p:1.15,th:1.05,t:1},BG(),{run:0,u:.9,
  under:`<div class="a" style="inset:0;background:#111"></div><img src="${SRC}" style="${POS}${SIDE}filter:blur(1.6px) brightness(.72)">
   <img src="${SRC}" style="${POS}-webkit-mask-image:${GER};mask-image:${GER};filter:contrast(1.06) brightness(1.14) saturate(1.15)">
   <div class="a" style="inset:0;background:linear-gradient(90deg,rgba(14,14,14,.92) 0%,rgba(14,14,14,.76) 28%,rgba(14,14,14,.18) 50%,rgba(14,14,14,0) 60%),linear-gradient(180deg,rgba(14,14,14,.55) 0%,rgba(14,14,14,0) 26%)"></div>`,
  c:`<div class="a" style="left:78px;top:300px;text-align:left;font-weight:700">${LN('байшин',130,'g','letter-spacing:-.05em')}${LN('яагаад',84,'g','letter-spacing:-.045em;margin-top:10px')}${LN('нурдаггүй вэ?',84,'g','letter-spacing:-.045em;margin-top:-6px')}</div>
   <div class="a" style="left:150px;bottom:20px;font-size:15px;font-weight:500;letter-spacing:0;color:rgba(245,240,230,.8)">Зураг: Sergio Tittarini · CC BY 2.0 · Wikimedia Commons</div>`})
 +LOGO(640,46,84,'filter:drop-shadow(0 2px 14px rgba(0,0,0,.8))')
 +P({x:424,y:234,w:716,h:172,r:.42,a:90,p:1,th:1,t:1.1},{run:0,u:1.7,hot:true,body:'linear-gradient(180deg,rgba(204,30,56,.96),rgba(168,14,38,.97))',c:COL(LN('Хадаасгүй',138,'g','font-weight:700;letter-spacing:-.05em'))})
 +P({x:1060,y:234,w:318,h:92,r:.5,a:0,p:1,th:1,t:1.1},{run:0,u:2.2,frost:true,c:COL(LN('2 цагт босно',46,'g'))})};
