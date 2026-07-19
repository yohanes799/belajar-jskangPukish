// operasi string


// mengambil salah satu karakter
let dataString = "abcdef";
let dataChar = dataString.charAt(0);
console.log(`character pada index 0 = ${dataChar}`)
dataChar = dataString.charAt(1);
console.log(`character pada index 1 = ${dataChar}`)
dataChar = dataString.charAt(2);
console.log(`character pada index 2 = ${dataChar}`)
dataChar = dataString.charAt(3);
console.log(`character pada index 3 = ${dataChar}`)
dataChar = dataString.charAt(4);
console.log(`character pada index 4 = ${dataChar}`)

// 2. menyambung string 
let namaDepan = "Zoni";
let namaBelakanng = "Sumarto";

// cara 1
//let namaLengkap = namaDepan.concat(namaBelakanng);

let namaLengkap = namaDepan.concat(' ',namaBelakanng,' si keren');
console.log(namaLengkap);

// concat untuk menyambungkan


// 3. mengambil index
console.log(namaLengkap.indexOf('Z'))
console.log(namaLengkap.indexOf('a'))
console.log(namaLengkap.indexOf('k'))
console.log(namaLengkap.indexOf('i'))

// 4. sub-string
// meskipun kebalik hasilnya sama
console.log(namaLengkap.substring(5,12))
console.log(namaLengkap.substring(12,5))

// cara kedua sub string

let namaLengkap_5_12 = namaLengkap.substring(5,12);
console.log(namaLengkap_5_12);

// 5. slice
// sama macam sub string cuma dia harus beraturan jika terbalik hasilnya kosong
console.log(namaLengkap.slice(5,12));
console.log(namaLengkap.slice(12,5)); // hasilnya kosong

// 6. replace
// mengganti objeck
let namaBaru = namaLengkap.replace('Zoni Sumarto','Vincet dodon')
console.log(namaBaru); 

// cara kedua
namaLengkap = namaLengkap.replace('Zoni Sumarto','Vincet dodon')
console.log(namaLengkap); 

// 7. tolower
console.log(namaLengkap.toLowerCase());
// 8. upppercase
console.log(namaLengkap.toUpperCase());

// 9. extract data number
let dataString2 = '10';
console.log(typeof dataString2);
let dataInteger = parseInt(dataString2);
console.log(dataInteger);
console.log(typeof dataInteger);

// klo float ??
let dataString3 = '10.45';
console.log(typeof dataString3);
let dataFloat = parseFloat(dataString3);
console.log(dataFloat);
console.log(typeof dataFloat);
