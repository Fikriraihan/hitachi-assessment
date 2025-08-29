// 3. Kombinasi Nomor Telepon
// Diketahui input berupa string angka, output berupa semua kemungkinan pasangan
// huruf/angka dari inputan tersebut.

// •	0 = ' '
// •	1 = ' '
// •	2 = a,b,c
// •	3 = d,e,f
// •	4 = g,h,i
// •	5 = j,k,l
// •	6 = m,n,o
// •	7 = p,q,r,s
// •	8 = t,u,v
// •	9 = w,x,y,z

// Apabila angka tidak ajaib, proses diatas akan terus berulang dan tidak akan mencapai hasil akhir: 1.
// Lengkapi tubuh fungsi
// // Contoh:
// input: "23"
// output: ["ad", "ae", "af", "bd", "be", "bf", "cd", "ce", "cf"]

function phoneNumberCombination(num) {
  let splitNum = num.split("");
  const numberObj = {
    0: " ",
    1: " ",
    2: ["a", "b", "c"],
    3: ["d", "e", "f"],
    4: ["g", "h", "i"],
    5: ["j", "k", "l"],
    6: ["m", "n", "o"],
    7: ["p", "q", "r", "s"],
    8: ["t", "u", "v"],
    9: ["w", "x", "y", "z"],
  };

  const arr = [];

  for (let i = 0; i < splitNum.length; i++) {
    const subArr = numberObj[splitNum[i]];
    arr.push(subArr);
  }

  let length = 1;

  for (let j = 0; j < arr.length; j++) {
    length *= arr[j].length;
  }

  const final = [];
  let index = 0;

  for (let j = 0; j < length; j++) {
    if (index === arr.length) {
      index = 0;
    }
    const subArr = arr[index];
    for (let k = index + 1; k < subArr.length; k++) {
      final.push(subArr[index] + subArr[k]);
    }
    index += 1;
  }

  return final;
}

console.log(phoneNumberCombination("23"));
