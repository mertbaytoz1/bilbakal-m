// Siteyi ilk kez açan herkesin göreceği hazır quizler.
// Sitede hazırladığın bir quizi "JSON indir" ile indirip buraya ekleyebilirsin;
// böylece her bilgisayarda hazır olur.
window.REPO_QUIZZES = [
  {
    id: "genel-kultur",
    title: "Genel kültür",
    qs: [
      { t: "Türkiye'nin başkenti neresidir?", o: ["İstanbul", "Ankara", "İzmir", "Bursa"], c: 1, s: 20 },
      { t: "Güneş sistemindeki en büyük gezegen hangisidir?", o: ["Satürn", "Dünya", "Jüpiter", "Neptün"], c: 2, s: 20 },
      { t: "Bir yılda kaç hafta vardır?", o: ["48", "50", "52", "54"], c: 2, s: 20 },
      { t: "Suyun kimyasal formülü nedir?", o: ["H2O", "CO2", "O2", "NaCl"], c: 0, s: 15 },
      { t: "\"Mona Lisa\" tablosunu kim yapmıştır?", o: ["Van Gogh", "Picasso", "Michelangelo", "Leonardo da Vinci"], c: 3, s: 20 },
      { t: "Bir üçgenin iç açıları toplamı 180 derecedir.", o: ["Doğru", "Yanlış"], c: 0, s: 10 }
    ]
  },
  {
    id: "hayvanlar",
    title: "Hayvanlar alemi",
    qs: [
      { t: "Dünyanın en büyük memelisi hangisidir?", o: ["Fil", "Mavi balina", "Zürafa", "Su aygırı"], c: 1, s: 20 },
      { t: "Örümceklerin kaç bacağı vardır?", o: ["6", "8", "10", "12"], c: 1, s: 15 },
      { t: "Hangisi bir sürüngen değildir?", o: ["Kaplumbağa", "Timsah", "Kurbağa", "Kertenkele"], c: 2, s: 20 },
      { t: "Penguenler uçabilir.", o: ["Doğru", "Yanlış"], c: 1, s: 10 }
    ]
  }
];
