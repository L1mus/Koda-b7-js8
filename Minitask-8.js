const movies = {
  id:1,
  title:"Titanic",
  Image: "https://link-gambar/Titanic.png",
  genre : ["Kapal Laut","Drama","Romance","Epic"],
  cast : ["Ali DeCaprio","Kate Winslate","Billie Jane","Ketty Bates"],
  getterInformationAboutMovie : function(){
    let result = ""
    for(let i = 0 ; i < this.genre.length;i++){
      result += `${this.genre[i]}${i<this.genre.length-1 ? "," : ""}`
    }
    console.log(`
    Judul Film: ${this.title}
    Gambar    : ${this.image}
    Genre     : ${result}
    Genre     : ${this.genre.join(",")}
    `)
  },
  getterCasterFilm: function(){
    //biasa
    for(let i = 0 ; i< this.cast.length ; i++){
      console.log(`
      Cast Name : ${this.cast[i]}
      `)
    }
    //build-in
    this.cast.forEach(value =>{
      console.log(`
      Cast Name : ${value}
      `)
    })
  },
  setterChangeTitleMovie:function (newTitle){
    this.title = newTitle;
  },
  setterChangeUrlImgMovie : function(newUrlImg){
    this.image = newUrlImg;
  }
}

movies.getterInformationAboutMovie()
movies.getterCasterFilm()
console.log("Sebelum di ubah",movies.title)
movies.setterChangeTitleMovie("Kapal Tenggelam")
console.log("Sesudah di ubah",movies.title)

movies.setterChangeUrlImgMovie("https://link-gambar/KapalTenggelam.png")
console.log("Sesudah di rubah",movies.image)

