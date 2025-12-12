const input = require('prompt-sync')({ sigint: true })

const cekUang = (uang) => {
  // logika cek uang
}

const cekUmur = (nama, umur) => {
  if (umur < 21) {
    console.log(`Maaf ${nama}, umur kamu kurang ${21 - umur} tahun`)
    return;
  } else if(umur >= 21){
    // function untuk mengecek uang
  }
}

let nama = input("Tuliskan nama anda: ")
let umur = Number(input("Tuliskan umur anda: "))
cekUmur(umur)