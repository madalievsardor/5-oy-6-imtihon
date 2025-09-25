let name = prompt("Ismingizni kiriting:");
let surname = prompt("Familyangizni kiriting:");
let age = Number(prompt("Yoshingizni kiriting:"));

if(age >= 18) {
    let prava = confirm("Haydo'vchilik guvohnomasini olasizmi");
    if(prava) {
        let som = +prompt("Haydo'vchilik guvohnomasining narxi 350000 so'm. To'lovni kiriting: ")
        if(som >= 350000) {
            if(som === 350000) {
                alert(name + " " + surname + " siz haydo'vchilik guvohnomasiga ega bo'ldingiz tabriklaymiz)")
            } else {
                let qaytim = som - 350000;
                alert(name + " " + surname + " siz haydo'vchilik guvohnomasiga ega bo'ldingiz tabriklaymiz) \nQaytim " + qaytim + "so'm")
            }
        } else{
            alert("Siz kiritgan qiymat " + som + ". \n Haydo'vchilik guvohnomasining narxi 350ming so'm)")
        }
    } else{
        alert("Xo'p, keyinroq ham olish mumkin)");
    }
} else {
    alert("Balog'at yoshiga yetmagansiz!")
}