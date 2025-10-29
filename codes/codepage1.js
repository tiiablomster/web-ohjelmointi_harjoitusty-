document.getElementById('kissa').addEventListener('click', kissa);
document.getElementById('koira').addEventListener('click', koira);
document.getElementById('kettu').addEventListener('click', kettu);
document.getElementById('hevonen').addEventListener('click', hevonen);

function kissa(){
    document.getElementById('p1').textContent="Kissat ovat siroja lemmikkieläimiä, joilla huhutaan olevan yhdeksän elämää. Kissan sanotaan putoavan aina jaloilleen. Tavallisin kotikissa on niin sanottu maatiainen."
}

function koira(){
    document.getElementById('p2').textContent="Koirat ovat uskollisia lemmikkejä. Ne ovat suden sukulaisia. Maailmassa on yli 300 erilaista koirarotua. Suomen kansalliskoira on suomenpystykorva."
}

function kettu(){
    document.getElementById('p3').textContent="Olet saattanut törmätä Suomen luonnossa villinä elävään kettuun. Ketut kuuluvat koiraeläimiin. Kettuja elää luonnonvaraisena lähes koko maailmassa. Napakettu eli naali on Suomessa äärimmäisen uhanalainen laji."
}

function hevonen(){
    document.getElementById('p4').textContent="Ihminen kesytti hevosen jo yli 5000 vuotta sitten. Hevosia on käytetty apuna niin liikkumiseen kuin työntekoonkin. Ratsastus on suosittu harrastus, ja sen lisäksi hevosilla harrastetaan esimerkiksi raviurheilua."
}

