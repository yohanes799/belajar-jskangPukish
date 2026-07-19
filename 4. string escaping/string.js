let dataString = "data string";
console.log(dataString);

//1. escaping string (\' \" \\ \n \r \t \b \f )
let data1 = ' giltot berkata "apakabar dunia" ';
console.log(data1);
let data2 = "fonzi berkata \"asyuuuuu\"";
console.log(data2);
let data3 = "fonzi berkata \`syuuuuu\`";
console.log(data3);
let data4 = "fizi go to \nlabuannn";
console.log(data4);

// 2. literal string (tempelate literal sting)
let namDepan = "Yohan";
let namaBelakanng = "christiano";
let umur = 16;
let namLengkap = umur + "" + namDepan + " " + namaBelakanng; // tidak effien atau bermasalh karena semua menjadi string bahkan angka sekalipun
console.log(typeof namLengkap);

// solusi lebih elegan

let biodata = `${namDepan} ${namaBelakanng} dengan umur ${umur}`;
console.log(biodata);