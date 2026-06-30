let sz=""
for (const elem of kulonTomb) {
    sz+=`
        <div class="col-sm-6">
            <div class="kartya">
                <p class="text-center cimecske2">${elem.nev}</p>
                <p class="text-center"><img class="img-fluid kep" src="kepek/${elem.kep}" alt=""></p>
                <p class="leirasSzoveg">${elem.szoveg}</p>                
            </div>
        </div>
    `
}
document.getElementById("foDiv").innerHTML=sz

