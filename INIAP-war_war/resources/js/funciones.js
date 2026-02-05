/* 
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
function prueba(e) {
    alert(e.keyCode);
}

function sinTilde(e) {
    if (e.keyCode === 229 || e.keyCode=== 0) {
        return false;
    } else return true;
}

function Acentos(e) {
  var charCode;
  charCode = e.keyCode;
  if (charCode=== 0 || (charCode >= 192 && charCode <= 255) || (e.keyCode === 0 && e.keyCode === 229)) {
   return false;
  }
  return true;
 }

function filtro(e){
		
	var tecla=e.keyCode || e.which;
	
	if (event.shiftKey === false){
		if (tecla ===8 || tecla ===32 || tecla ===35 || tecla ===36 || tecla ===46
                        || (tecla >=48 && tecla <=57) || (tecla >=65 && tecla <=90) || (tecla >=96 &&	   
		 tecla <=105)){
			return true;
		}else{
			return false;
		}
	}else{
		return false;
	}
}


function sem_acento(e,args)
{		
	if (document.all){var evt=event.keyCode;} // caso seja IE
	else{var evt = e.charCode;}	// do contrário deve ser Mozilla
	var valid_chars = '0123456789abcdefghijlmnopqrstuvxzwykABCDEFGHIJLMNOPQRSTUVXZWYK-_'+args;	// criando a lista de teclas permitidas
	var chr= String.fromCharCode(evt);	// pegando a tecla digitada
	if (valid_chars.indexOf(chr)>-1 ){return true;}	// se a tecla estiver na lista de permissão permite-a
	// para permitir teclas como <BACKSPACE> adicionamos uma permissão para 
	// códigos de tecla menores que 09 por exemplo (geralmente uso menores que 20)
	if (valid_chars.indexOf(chr)>-1 || evt < 9){return true;}	// se a tecla estiver na lista de permissão permite-a
	return false;	// do contrário nega
}

function AceptaNumero(evt) 
{ 
var nav4 = window.Event ? true : false; 
var key = nav4 ? evt.which : evt.keyCode; 
return (key <= 13 || key==44 || (key >= 38 && key <= 57)); 

} 

function validateFloatKeyPress(el, evt, ints, decimals) {

    // El punto lo cambiamos por la coma
    if (evt.keyCode == 46) {
        evt.keyCode = 44;
    }
    
    // Valores numéricos
    var charCode = (evt.which) ? evt.which : event.keyCode;
    if (charCode != 44 && charCode > 31 && charCode != 45
        && (charCode < 48 || charCode > 57)) {
        return false;
    }
    
    // Sólo una coma
    if (charCode == 44) {
        if (el.value.indexOf(",") !== -1) {
            return false;
        }

        return true;
    }

    // Determinamos si hay decimales o no
    if (el.value.indexOf(",") == -1) {
        // Si no hay decimales, directamente comprobamos que el número que hay ya supero el número de enteros permitidos
        if (el.value.length >= ints) {
            return false;
        }
    }
    else {

        // Damos el foco al elemento
        el.focus();

        // Para obtener la posición del cursor, obtenemos el rango de la selección vacía
        var oSel = document.selection.createRange();

        // Movemos el inicio de la selección a la posición 0
        oSel.moveStart('character', -el.value.length);

        // La posición de caret es la longitud de la selección
        iCaretPos = oSel.text.length;

        // Distancia que hay hasta la coma
        var dec = el.value.indexOf(",");

        // Si la posición es anterior a los decimales, el cursor está en la parte entera
        if (iCaretPos <= dec) {
            // Obtenemos la longitud que hay desde la posición 0 hasta la coma, y comparamos
            if (dec >= ints) {
                return false;
            }
        }
        else { // El cursor está en la parte decimal
            // Obtenemos la longitud de decimales (longitud total menos distancia hasta la coma menos el carácter coma)
            var numDecimals = el.value.length - dec - 1;
                
            if (numDecimals >= decimals) {
                return false;
            }
        }
    }
    
    return true;
}

function NumCheck(e, field) {
  key = e.keyCode ? e.keyCode : e.which
  // backspace
  if (key == 8) return true
  // 0-9
  if (key > 47 && key < 58) {
    if (field.value == "") return true
    regexp = /.[0-9]{2}$/
    return !(regexp.test(field.value))
  }
  // .
  if (key == 44) {
    if (field.value == "") return false
    regexp = /^[0-9]+$/
    return regexp.test(field.value)
  }
  // other key
  return false
 
}

    function SoloNumerosDec(e) {
        // Allow: backspace, delete, tab, escape, enter and .
        if ($.inArray(e.keyCode, [44, 8, 9, 27, 13, 190]) !== -1 ||
            // Allow: Ctrl+A
            (e.keyCode === 65 && e.ctrlKey === true) || (e.keyCode === 44) ||
               // Allow: Ctrl+V
            (e.keyCode === 86 && e.ctrlKey === true) ||
               // Allow: Ctrl+C
            (e.keyCode === 67 && e.ctrlKey === true) ||
            // Allow: home, end, left, right
            (e.keyCode >= 35 && e.keyCode <= 39)) {
            // let it happen, don't do anything
            return;
        }
        else {
            // Ensure that it is a number and stop the keypress
            if (e.shiftKey || (e.keyCode < 48 || e.keyCode > 57) && (e.keyCode < 96 || e.keyCode > 105)) {
                e.preventDefault();
            }
        }
    }

    function SoloNumeros(e) {
        // Allow: backspace, delete, tab, escape, enter and .
        if ($.inArray(e.keyCode, [44, 8, 9, 27, 13, 190]) !== -1 ||
            // Allow: Ctrl+A
            (e.keyCode === 65 && e.ctrlKey === true) ||
               // Allow: Ctrl+V
            (e.keyCode === 86 && e.ctrlKey === true) ||
               // Allow: Ctrl+C
            (e.keyCode === 67 && e.ctrlKey === true) ||
            // Allow: home, end, left, right
            (e.keyCode >= 35 && e.keyCode <= 39)) {
            // let it happen, don't do anything
            return;
        }
        else {
            // Ensure that it is a number and stop the keypress
            if (e.shiftKey || (e.keyCode < 48 || e.keyCode > 57) && (e.keyCode < 96 || e.keyCode > 105)) {
                e.preventDefault();
            }
        }
    }
    
    function SoloNumeros1(e) {
        // Allow: backspace, delete, tab, escape, enter and .
        if ($.inArray(e.keyCode, [46, 8, 9, 27, 13, 190]) !== -1 ||
        // Allow: Ctrl+A
                (e.keyCode === 65 && e.ctrlKey === true) ||
                   // Allow: Ctrl+V
                (e.keyCode === 86 && e.ctrlKey === true) ||
                   // Allow: Ctrl+C
                (e.keyCode === 67 && e.ctrlKey === true) ||
                // Allow: home, end, left, right
                        (e.keyCode >= 35 && e.keyCode <= 39)) {
            // let it happen, don't do anything
            return;
        }
        else {
            // Ensure that it is a number and stop the keypress
            if (e.shiftKey || (e.keyCode < 48 || e.keyCode > 57) && (e.keyCode < 96 || e.keyCode > 105)) {
                e.preventDefault();
            }
        }
    }

    function SoloNumerosDecimales1(event) {
        if ((event.keyCode >= 96 & event.keyCode <= 105) | (event.keyCode >= 48 & event.keyCode <= 57) 
                | event.keyCode === 190 | event.keyCode == 8 | event.keyCode == 9 | event.keyCode == 46 
                | event.keyCode == 110
                | (e.keyCode === 86 && e.ctrlKey === true) | (e.keyCode === 65 && e.ctrlKey === true) | (e.keyCode === 67 && e.ctrlKey === true)
                ) {
            return;
        } else {
            event.preventDefault();
        }
    }
    
    function SoloNumerosDecimales(event) {
        if ( (event.keyCode >= 48 & event.keyCode <= 57) 
                | event.keyCode === 190 | event.keyCode == 8 | event.keyCode == 9
               //| event.keyCode == 110
                | (e.keyCode === 86 && e.ctrlKey === true) | (e.keyCode === 65 && e.ctrlKey === true) | (e.keyCode === 67 && e.ctrlKey === true)
                ) {
            return;
        } else {
            event.preventDefault();
        }
    }
        
function isNumberKey(evt){
 var charCode = (evt.which) ? evt.which : event.keyCode
 if (charCode > 31 && charCode != 45 && (charCode < 48 || charCode > 57))
    return false;
 return true;
}
        
function comprobar(val1,val2){
    if(val1 > val2){
        document.getElementById(campo).value= val2;
        alert("Número mayor que "  +val2 + "\n\rsu número: " + val1);
        document.getElementById(campo).style.backgroundColor = "red";
    }else{
        document.getElementById(campo).style.backgroundColor = "#FFF";
    }
}
        
function quitaAcentos(inputtext){ 
    var str = inputtext.value;
    for (var i=0; i<str.length; i++){ 
        //Sustituye "á é í ó ú" 
        if (str.charAt(i)==="" || str.charAt(i)===" ") {
            alert('Puede ser tilde');
        }
        if (str.charAt(i)==="Á") str = str.replace(/Á/,"A"); 
        if (str.charAt(i)==="á") str = str.replace(/á/,"a"); 
        if (str.charAt(i)==="é") str = str.replace(/é/,"e"); 
        if (str.charAt(i)==="í") str = str.replace(/í/,"i"); 
        if (str.charAt(i)==="ó") str = str.replace(/ó/,"o"); 
        if (str.charAt(i)==="ú") str = str.replace(/ú/,"u"); 
    } 
    return str; 
} 

function nombre_valido(valor) {
    var reg = /^([a-z ñáéíóú]{2,60})$/i;
    if (reg.test(valor)) return true;
    else return false;
}

function nombre_valido2(valor) {
    var reg = /^([a-z]{2,60})$/i;
    if (reg.test(valor)) return true;
    else return false;
}

function omitirAcentos(text) {
    var acentos = "ÃÀÁÄÂÈÉËÊÌÍÏÎÒÓÖÔÙÚÜÛãàáäâèéëêìíïîòóöôùúüûÑñÇç";
    var original = "AAAAAEEEEIIIIOOOOUUUUaaaaaeeeeiiiioooouuuunncc";
    for (var i=0; i<acentos.length; i++) {
        text = text.replace(acentos.charAt(i), original.charAt(i));
    }
    return text;
}


function v283(texto, caja){
	texto=texto.replace(/(À|Á|Â|Ã|Ä|Å|Æ)/gi,'A'); // cambio las "A"s exoticas por "A"s sencillas mediante expresiones regulares
	texto=texto.replace(/(È|É|Ê|Ë)/gi,'E'); //lo mismo con las "E" y resto de vocales y la "Ñ"
	texto=texto.replace(/(Ì|Í|Î|Ï)/gi,'I');
	texto=texto.replace(/(Ò|Ó|Ô|Ö)/gi,'O');
	texto=texto.replace(/(Ù|Ú|Û|Ü)/gi,'U');
	texto=texto.replace(/(Ñ)/gi,'N'); 
        texto=texto.replace("Á/gi","A");
	document.getElementById(caja).value = texto; //envio mi cadena cambiada a la caja...
	pat = /\w|\s|\//
	texto2 = '';
	for(m=0; m<texto.length; m++){
		if(pat.test(texto.charAt(m))) texto2 += texto.charAt(m)
	}
	alert(texto2)
}

function v281(texto, caja) //mi intento numero 28 jojojo.... 
{
texto=texto.replace(/(À|Á|Â|Ã|Ä|Å|Æ)/gi,'A'); // cambio las "A"s exoticas por "A"s sencillas mediante expresiones regulares
texto=texto.replace(/(È|É|Ê|Ë)/gi,'E'); //lo mismo con las "E" y resto de vocales y la "Ñ"
texto=texto.replace(/(Ì|Í|Î|Ï)/gi,'I');
texto=texto.replace(/(Ò|Ó|Ô|Ö)/gi,'O');
texto=texto.replace(/(Ù|Ú|Û|Ü)/gi,'U');
texto=texto.replace(/(Ñ)/gi,'N'); 
document.getElementById(caja).value = texto; //envio mi cadena cambiada a la caja...
longitud = texto.length; //tomo la longitud de la cadena contenida en la caja
patolin = new Array(); //creo un array llamado "patolin"
for (i=0; i<longitud; i++) //inicio un FOR que tenga como limite la longitud de mi cadena
	{
	patolin[i]=texto.charAt(i); //guardo cada caracter en una posicion del array
	 codigo_tecla=texto.charCodeAt(i); //obtengo el ASCII DECIMAL de el caracter...
	 if ((codigo_tecla < 48 || codigo_tecla > 57) && (codigo_tecla < 65 || codigo_tecla > 90) && (codigo_tecla < 96 ||  codigo_tecla > 122) && (codigo_tecla != 13) && (codigo_tecla != 44)&& (codigo_tecla != 45) && (codigo_tecla != 46) && (codigo_tecla != 47) && (codigo_tecla != 8)  && (codigo_tecla != 16) && (codigo_tecla != 32)) //Si el codigo ASCII DECIMAL esta fuera de este rango...
	 	{
		patolin[i]=''; //cambiamos ese caracter por un nulo...
		} 
		
	}
var textof=''; //declaro una cariable textof (texto final)
for (i=0;i<longitud;i++) //con otro FOR construyo la nueva cadena
{
textof=textof+patolin[i]; 
}
document.getElementById(caja).value=textof; //envio la cadena final a la caja...
}

function v28(texto, caja) {
    texto=texto.replace(/(À|Á|Â|Ã|Ä|Å|Æ)/gi,'A'); // cambio las "A"s exoticas por "A"s sencillas mediante expresiones regulares
    texto=texto.replace(/(È|É|Ê|Ë)/gi,'E'); //lo mismo con las "E" y resto de vocales y la "Ñ"
    texto=texto.replace(/(Ì|Í|Î|Ï)/gi,'I');
    texto=texto.replace(/(Ò|Ó|Ô|Ö)/gi,'O');
    texto=texto.replace(/(Ù|Ú|Û|Ü)/gi,'U');
    //texto=texto.replace(/(Ñ)/gi,'N'); 
    document.getElementById(caja).value = texto; //envio mi cadena cambiada a la caja...
    longitud = texto.length; //tomo la longitud de la cadena contenida en la caja
    patolin = new Array(); //creo un array llamado "patolin"
    for (i=0; i<longitud; i++) //inicio un FOR que tenga como limite la longitud de mi cadena
            {
            patolin[i]=texto.charAt(i); //guardo cada caracter en una posicion del array
             codigo_tecla=texto.charCodeAt(i); //obtengo el ASCII DECIMAL de el caracter...
             //alert(codigo_tecla)               
             if ((codigo_tecla < 48 || codigo_tecla > 57) && (codigo_tecla < 65 || codigo_tecla > 90) && (codigo_tecla < 96 ||  codigo_tecla > 122) && (codigo_tecla != 13) && (codigo_tecla != 44)&& (codigo_tecla != 45) && (codigo_tecla != 46) && (codigo_tecla != 47) && (codigo_tecla != 8)  && (codigo_tecla != 16) && (codigo_tecla != 32) && (codigo_tecla !=241)) //Si el codigo ASCII DECIMAL esta fuera de este rango...
                    {
                    patolin[i]=''; //cambiamos ese caracter por un nulo...
                    } 

            }
    var textof=''; //declaro una cariable textof (texto final)
    for (i=0;i<longitud;i++) //con otro FOR construyo la nueva cadena
    {
    textof=textof+patolin[i]; 
    }
    document.getElementById(caja).value=textof; //envio la cadena final a la caja...
}

function limpia(elemento)
{
    if(elemento.value == 0) {
        elemento.value = "";
    }
    if(elemento.value == 0.00) {
        elemento.value = "";
    }
    if(elemento.value == 0,00) {
        elemento.value = "";
    }
}

function quitaCaract1(texto, caja) {
    texto=texto.replace(/(À|Á|Â|Ã|Ä|Å|Æ)/gi,'A'); // cambio las "A"s exoticas por "A"s sencillas mediante expresiones regulares
    texto=texto.replace(/(È|É|Ê|Ë)/gi,'E'); //lo mismo con las "E" y resto de vocales y la "Ñ"
    texto=texto.replace(/(Ì|Í|Î|Ï)/gi,'I');
    texto=texto.replace(/(Ò|Ó|Ô|Ö)/gi,'O');
    texto=texto.replace(/(Ù|Ú|Û|Ü)/gi,'U');
    //texto=texto.replace(/(Ñ)/gi,'N'); 
    document.getElementById(caja).value = texto; //envio mi cadena cambiada a la caja...
    longitud = texto.length; //tomo la longitud de la cadena contenida en la caja
    patolin = new Array(); //creo un array llamado "patolin"
    for (i=0; i<longitud; i++) //inicio un FOR que tenga como limite la longitud de mi cadena
            {
            patolin[i]=texto.charAt(i); //guardo cada caracter en una posicion del array
            }
    var textof=''; //declaro una cariable textof (texto final)
    for (i=0;i<longitud;i++) //con otro FOR construyo la nueva cadena
    {
    textof=textof+patolin[i]; 
    }
    document.getElementById(caja).value=textof; //envio la cadena final a la caja...
}



function test(evt){
 if( evt.match(/^-?[0-9]+(\.[0-9]{1,2})?$/) ){
    alert("numero ok");
   }else{
    alert("numero mal");
   }
}

function quitaCaract3(texto, caja) {
//    texto=texto.replace(/\u00c1/gi,'Á'); // cambio las "A"s exoticas por "A"s sencillas mediante expresiones regulares
//    texto=texto.replace(/\u00c9/gi,'É'); //lo mismo con las "E" y resto de vocales y la "Ñ"
//    texto=texto.replace(/\u00cd/gi,'Í');
//    texto=texto.replace(/\u00d3/gi,'Ó');
//    texto=texto.replace(/\u00da/gi,'Ú');
//    texto=texto.replace(/\u00d1/gi,'Ñ');
    
    texto=texto.replace(/Á/gi,'\u00c1'); // cambio las "A"s exoticas por "A"s sencillas mediante expresiones regulares
    texto=texto.replace(/É/gi,'\u00c9');
    texto=texto.replace(/Í/gi,'\u00cd');
    texto=texto.replace(/Ó/gi,'\u00d3');
    texto=texto.replace(/Ú/gi,'\u00da');
    texto=texto.replace(/Ñ/gi,'\u00d1');
    
    //texto=texto.replace(/(Ñ)/gi,'N'); 
    document.getElementById(caja).value = texto; //envio mi cadena cambiada a la caja...
    longitud = texto.length; //tomo la longitud de la cadena contenida en la caja
    patolin = new Array(); //creo un array llamado "patolin"
    for (i=0; i<longitud; i++) //inicio un FOR que tenga como limite la longitud de mi cadena
            {
            patolin[i]=texto.charAt(i); //guardo cada caracter en una posicion del array
            }
    var textof=''; //declaro una cariable textof (texto final)
    for (i=0;i<longitud;i++) //con otro FOR construyo la nueva cadena
    {
    textof=textof+patolin[i]; 
    }
    document.getElementById(caja).value=textof; //envio la cadena final a la caja...
    
    function quitaCaract(texto, caja) {
                                                                            alert(texto);
        texto=texto.replace(/(À|Ã|Â|Ã|Ä|Å|Æ)/gi,'Á'); // cambio las "A"s exoticas por "A"s sencillas mediante expresiones regulares
        texto=texto.replace(/(È|Ã|Ê|Ë)/gi,'É'); //lo mismo con las "E" y resto de vocales y la "Ñ"
        texto=texto.replace(/(Ì|Ñ|Î|Ï)/gi,'Í');
        texto=texto.replace(/(Ò|Ó|Ô|Ö)/gi,'Ó');
        texto=texto.replace(/(Ù|Ã|Û|Ü)/gi,'Ú');
        //texto=texto.replace(/(Ñ)/gi,'N'); 
        document.getElementById(caja).value = texto; //envio mi cadena cambiada a la caja...
        longitud = texto.length; //tomo la longitud de la cadena contenida en la caja
        patolin = new Array(); //creo un array llamado "patolin"
        for (i=0; i<longitud; i++) //inicio un FOR que tenga como limite la longitud de mi cadena
                {
                patolin[i]=texto.charAt(i); //guardo cada caracter en una posicion del array
                }
        var textof=''; //declaro una cariable textof (texto final)
        for (i=0;i<longitud;i++) //con otro FOR construyo la nueva cadena
        {
        textof=textof+patolin[i]; 
        }
        document.getElementById(caja).value=textof; //envio la cadena final a la caja...
    }
}