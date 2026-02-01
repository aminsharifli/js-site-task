let cardcontainer = document.getElementById('cardcontainer')
const oyun = ["CS2", "Fortnite", "PUBG", "Point Blank", "Dota 2", "Apex Legends", "Minecraft" , "Call of Duty"];
const haqqinda = ["Əfsanəvi FPS təcrübəsi","Battle Royale əyləncəsi","100# adam arasından sağ qalmağı bacar və birinci ol","Klassik FPS aksiyası","MMORPG növünün №1 oyunu","Battle Royale oyunu","Dostlarınla ev inşa et və macəranın danını çıxar","Aksiyon sevenlerin oyunu"];
const qiymet = ["20 azn"," 15 azn"," 10 azn"," 10 azn","20 azn","5 azn","5 azn","20 azn"];
const img = [
    "https://gaming-cdn.com/images/products/9459/orig/counter-strike-2-pc-mac-game-steam-cover.jpg?v=1742208833","https://cms-assets.unrealengine.com/cm6l5gfpm05kr07my04cqgy2x/cm9wwjg2r2n9e08n4hrfeouns","https://cdn1.epicgames.com/spt-assets/53ec4985296b4facbe3a8d8d019afba9/pubg-battlegrounds-16v1j.jpg","https://wallpaperset.com/w/full/f/5/3/73620.jpg","https://i.pcmag.com/imagery/reviews/00xeme7ybg1aolezzfqxhjv-4-hero-image-gallery.fit_scale.size_1050x594.v1569475078.jpg", "https://www.nvidia.com/content/dam/en-zz/Solutions/GeForce/campaigns/frames-win-games/apex/geforce-frames-win-games-apex-legends-og-image-1200x630.jpg", "https://assets.nintendo.com/image/upload/c_fill,w_1200/q_auto:best/f_auto/dpr_2.0/store/software/switch/70010000000964/a28a81253e919298beab2295e39a56b7a5140ef15abdb56135655e5c221b2a3a","https://www.callofduty.com/content/dam/atvi/callofduty/cod-touchui/store/games/bo6/Store_BO6PDP_Hero.webp"
];

for (let i = 0 ; i < oyun.length ; i++){
    cardcontainer.innerHTML += `
        <div class="col-md-6 col-lg-3">
                <div class="card game-card">
                    <img src="${img[i]}" class="card-img-top">
                    <div class="card-body text-center">
                        <h5>${oyun[i]}</h5>
                        <p>${haqqinda[i]}</p>
                        <br>
                        <p>Turnir qiymətləri :</p>
                        <p>${qiymet[i]}</p>
                    </div>
                </div>
            </div>
            `
}