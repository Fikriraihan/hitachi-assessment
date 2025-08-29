// 2. Kata Palindromik
// Diketahui inputan berupa string, tugas kamu adalah mencari berapa banyak substring palindromik dari string tersebut. Kata Palindromik adalah kata yang di bolak balik memiliki susunan / pengucapan yang sama.
// Contoh:
// •  Katak dibalikan tetap menjadi katak
// Lengkapi tubuh fungsi:
// //contoh input: "aaa"
// output: 6 penjelasan: 6 kata palindromik: "a", "a", "a", "aa", "aa", "aaa";

// Contoh
// •  substring dengan awal yang berbeda atau akhir yang berbeda dihitung sebagai substring yang berbeda juga meskipun menjadi substring yang sama dengan sebelumnya / yang lain
// •  - panjang input string <= 1000

function substringPalindrome(str) {
  let result = 0;

  for (let i = 0; i < str.length; i++) {
    for (let j = 1; j <= str.length - i; j++) {
      const firstSub = i;
      const secondSub = i + j;
      const subStr = str.substring(firstSub, secondSub);
      const reversedSubStr = subStr.split("").reverse().join("");

      if (subStr === reversedSubStr) {
        result++;
      }
    }
  }
  return result;
}

console.log(substringPalindrome("aaa"));
console.log(substringPalindrome("abc"));
