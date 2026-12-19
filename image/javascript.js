console.log("読み込み成功");
let count = 0;
  const btn = document.getElementById("btn");
  const gooda = document.getElementById("goodcount");

btn.addEventListener("click", function (){
    count = count + 1

    console.log("いいねの数" + count);
    gooda.textContent = count
});




