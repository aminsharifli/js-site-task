let trcontainer = document.getElementById('trcontainer')
const ad = ["Point Blank Turniri", "CS2 Pro League", "PUBG Survival", "DreamLeague Season 27", "ALGS: 2026", "Major 2026"];
const game = ["Point Blank","Counter Strike 2","PUBG","Dota 2","Apex Legends","Counter Strike 2"];
const tarix = ["21.02.2026","12.02.2026","13.02.2026","25.02.2026","05.02.2026","01.02.2026"];
const qazanc = ["500","900","1000","1000","1200","3000"];
for (let i = 0 ; i < ad.length ; i++){
    trcontainer.innerHTML += `
        <div class="col-md-6 col-lg-4">
                <div class="card tournaments h-100">
                    <div class="card-body">
                        <h5 class="card-title">${ad[i]}</h5>
                        <p><b>Oyun:</b> ${game[i]}</p>
                        <p><b>Tarix:</b> ${tarix[i]}</p>
                        <p><b>Mükafat:</b> ${qazanc[i]} kupon</p>
                        <a href="#" class="btn btn-primary w-100">Turnirə Qoşul</a>
                    </div>
                </div>
            </div>
            `
}