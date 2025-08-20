

function clicked() {
  const img = document.getElementById("car");
  const data= fetch("https://random.dog/woof.json")
  .then((data)=>{
    orginaldata=data.json()
    return orginaldata
  })
  .then((orginaldata)=>{
    img.setAttribute("src",orginaldata.url)
  })
 }



// function clicked() {
//   const img = document.getElementById("car");
//   img.src = "https://source.unsplash.com/random/?car"+ Date.now();
//   console.log(img)
// }
