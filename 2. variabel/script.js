// 1. variabel dengan let

let nama = "yohanes";

// tampilan data
console.log(nama);

// ubah variabel

nama = "vincent";
console.log(nama);

// 2. variabel dengan var

var namaDepan = "losan";
console.log(namaDepan);
namaDepan = "beni"
console.log(namaDepan)

// kelakuan dari let

let namaBelakang = "dodo";

// jika terdapat 2 variabel dalam kurung dan diluar maka ketika di eksekusi 
//  yang akan terbaca adalah nilai yg didalam mesikipun nilai varibel diluar sudah dibuat kecuali mereka
//  memangggil 2x variabel

{
    let namaBelakang = "dimas";
    console.log(namaBelakang);
}
console.log(namaBelakang);

// kelakuan var

var namaTengah = "keren";

{
    var namaTengah="elias";
    console.log(namaTengah);
}
console.log(namaTengah);

// kasus khusus jika tanpa keyword ( variabel ) akan menjadi var

gorengan = "tempe";
{
    gorengan = "tahu"
    console.log(gorengan);
}
console.log(gorengan);


// 3. const(biasnya pake kapital dan nilainya tetap)

const TTL = "10 maret 2022";
console.log(TTL);

TTL = "1 maei 2022";