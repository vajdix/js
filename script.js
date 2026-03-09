const valtas = document.getElementById("valtas")
const ertek = document.getElementById("ertek")


function frissValuta(){
    let valuta = document.getElementById("valuta").value
    return valuta
}

function frissOsszeg(){
    let osszeg = document.getElementById("osszeg").value
    return osszeg
}

valtas.addEventListener("click", function(){
    if(frissValuta() == "eur"){
        apihoki(frissOsszeg(), "EUR/HUF")
    }
    if(frissValuta() == "gbp"){
        apihoki(frissOsszeg(),"GBP/HUF")
    }
    if(frissValuta() == "usd"){
        apihoki(frissOsszeg(),"USD/HUF")
    }
})


async function apihoki(osszeg, valutaUrl){
    const geci = await fetch('https://hexarate.paikama.co/api/rates/' + valutaUrl + "/latest").then(function(result){
        console.log(result.json().then(function(please){
            console.log(please.data.mid)
            console.log(osszeg)
            ertek.innerHTML = (Number(osszeg))/Number(please.data.mid)
        }))
    })
}