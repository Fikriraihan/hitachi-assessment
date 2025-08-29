// 1. Jumlah Pasangan Terkecil
// Diketahui input berisi array dengan panjang genap dan berisi
// angka (diurutkan terlebih dahulu). Buatlah grup dari angka-angka tersebut
// menjadi berpasangan seperti (a1,b1), (a2,b2),...(an,bn) yang membuat jumlah dari angka
// terkecil pasangan-pasangan tersebut (ai,bi) untuk semua i dari 1
// contoh input: [1,4,3,2],
// penjelasan: n adalah 2, dan jumlah maksimal dari pasangan-pasangan adalah 4 = min(1,2) + min(3,4)
// catatan: - panjang array maksimal dari 1 sampai 10000 - semua angka didalam array antara -1000, 10000

function smallestSumPair(arr) {
  arr.sort((a, b) => a - b);

  let result = 0;
  const arrChildren = [];
  for (let i = 0; i < arr.length - 1; i++) {
    let pair = [];
    pair.push(arr[i]);
    pair.push(arr[i + 1]);
    i++;
    arrChildren.push(pair);
  }

  arrChildren.forEach((item) => {
    result += Math.min(...item);
  });

  return result;
}

console.log(smallestSumPair([1, 4, 3, 2]));
console.log(smallestSumPair([10000, 9999, -1000, -999]));
