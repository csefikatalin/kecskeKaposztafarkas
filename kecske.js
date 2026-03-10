const KECSKE = "kepek/kecske2.png";
const KAPOSZTA = "kepek/kaposzta.png";
const FARKAS = "kepek/farkas.png";
/* consttal adott neveket érdemes nagybetűvel írni */
/* ezek a változók jellemzik a programunk állapotát */
const BALLISTA = [KECSKE];
const CSONAKLISTA = [KAPOSZTA];
const JOBBLISTA = [FARKAS];
let irany=true //true - csónak a bal oldalon van, false - csónak a jobb oldalon van
/*  megfogom a html elemeket */
const BALPARTELEM = document.querySelector("#bal p");
const JOBBPARTELEM = document.querySelector("#jobb p");
const CSONAKELEM = document.querySelector("#csonak");
const BALRAGOMB=document.querySelector(".balra")
const JOBBRAGOMB=document.querySelector(".jobbra")


BALRAGOMB.addEventListener("click",function(){
    irany=true
    CSONAKELEM.style.backgroundPosition="left"
    CSONAKELEM.style.justifyContent="left"
})
JOBBRAGOMB.addEventListener("click",function(){
    irany=false
    CSONAKELEM.style.justifyContent="right"
    CSONAKELEM.style.backgroundPosition="right"
})



function megjelenit(lista = [], szuloElem = "", hely = "") {
  /* a program aktuális állapotát jeleníti meg */
  let htmlSzoveg = "";
  for (let index = 0; index < lista.length; index++) {
    htmlSzoveg += ` <img src="${lista[index]}" alt="" id=${hely}_${index}>`;
  }
  console.log(htmlSzoveg);
  szuloElem.innerHTML = htmlSzoveg;
}

function init() {
  megjelenit(BALLISTA, BALPARTELEM, "b");
  megjelenit(JOBBLISTA, JOBBPARTELEM, "j");
  megjelenit(CSONAKLISTA, CSONAKELEM, "cs");
  esemenykezelok();
}
init() 


function esemenykezelok() {
  const KEPELEMEK = document.querySelectorAll("img");
  console.log(KEPELEMEK);
  for (let index = 0; index < KEPELEMEK.length; index++) {
    KEPELEMEK[index].addEventListener("click", function (event) {
      let hely = event.target.id.split("_")[0];
      let i = event.target.id.split("_")[1];
      console.log(hely, i);
      switch (hely) {
        case "b":

          CSONAKLISTA.push(BALLISTA[i]);
          BALLISTA.splice(i,1) /* törli a balistából az i. pozícióról 1 db elemet */
          break;
         case "cs":
            if (irany) {
                BALLISTA.push(CSONAKLISTA[i]);
                CSONAKLISTA.splice(i,1) /* törli a balistából az i. pozícióról 1 db elemet */
            }else {
                JOBBLISTA.push(CSONAKLISTA[i]);
                CSONAKLISTA.splice(i,1) /* törli a balistából az i. pozícióról 1 db elemet */ 
            }
           break;
          case "j":
          CSONAKLISTA.push(JOBBLISTA[i]);
          JOBBLISTA.splice(i,1) /* törli a balistából az i. pozícióról 1 db elemet */
          break;

        default:
          break;
      }
      init()
    });
  }
}


function ellenorzes(){
c
}