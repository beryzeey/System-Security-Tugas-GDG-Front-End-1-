const input = require('prompt-sync')({ sigint: true })

const cekUang = (nama, uang) => {
  if (uang < 500000) {
    console.log(`Maaf ${nama}, uang kamu cuman ${uang}, datang lagi lain kali`)
  } else {
    console.log(`Selamat datang ${nama}`)
  }
}

const cekUmur = (nama, umur) => {
  if (umur < 21) {
    console.log(`Maaf ${nama}, umur kamu kurang ${21 - umur} tahun`)
    return;
  } else if(umur >= 21){
    let uang = Number(input("Masukkan jumlah uang anda: "))
    cekUang(nama, uang)
  }
}

let nama = input("Tuliskan nama anda: ")
let umur = Number(input("Tuliskan umur anda: "))
cekUmur(nama, umur)