
function calculate() {
  let N = document.getElementById("txt_days").value;
  let K = document.getElementById("txt_dividable").value;
  let chest = 0;

  if((N <=1 || N >= 10000000) || (K <=1 || K >= 1000000000)){
    document.getElementById("txt_result").innerHTML = "Fuera de rango.";
  }else{
    for(let day = 1; day <= N; day++){
      chest+=day;
    }

    document.getElementById("lbl_coins").innerHTML = chest+" monedas";

    if(chest % K == 0){
      document.getElementById("lbl_result").innerHTML = "SI";
    }else{
      document.getElementById("lbl_result").innerHTML = "NO";
    }
  }
}

function clear(){
  document.getElementById("txt_days").value = "";
  document.getElementById("txt_dividable").value = "";
  document.getElementById("lbl_coins").innerHTML = "Monedas";
  document.getElementById("lbl_result").innerHTML = "Resultado";
}