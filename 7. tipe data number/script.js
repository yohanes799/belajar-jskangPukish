let nilai = 10; // nilai - integer bilangan bulat
let nilai_float = 10.23; // float
let nilai_big_int = 123456782719838838953053n;

console.log( nilai_float);
console.log( typeof nilai);
console.log( typeof nilai_big_int);


// menggunakan data ini gimana?

let angka = 5.789;
let angka_int = parseInt(angka);
console.log(angka_int);

// parseInt digunakan untuk mengambil angka integer

let angka_2 = 10.78;
let angka_2_float = parseFloat(angka_2);
console.log(angka_2_float);


// merubah string

let data = "10.98" + 10;
console.log(data); // akan nempel 10 nya
console.log(parseInt(data))// mengambil integernya
console.log(parseInt(data)+10)// menambahkan integer dengan 10 jadi hasilnya 20

//contoh 

let pembelian = "10000";
let pajak = 1200;
let bayar = parseInt(pembelian) + pajak;
console.log(bayar);
