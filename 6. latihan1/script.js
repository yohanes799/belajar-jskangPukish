let nama_Depan, nama_belakang, nama_lengkap;



document.getElementById("button").onclick = function(){
    nama_Depan = document.getElementById("nama_Depan").value;
    nama_belakang = document.getElementById("nama_belakang").value;
    nama_lengkap = nama_Depan + " " + nama_belakang;
    console.log(nama_lengkap);

    document.getElementById("nama_lengkap").textContent = nama_lengkap;
};


