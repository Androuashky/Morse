const frInput = document.getElementById('frInput')
const btnmr = document.getElementById('btnmorse')
const resultatmorse = document.getElementById('morseOutput')

const mrInput = document.getElementById('morseInput')
const btnfr = document.getElementById('btnfr')
const resultatfr = document.getElementById('frOutput')


const latinToMorse = {
	'A':'.-',
	'B':'-...',
	'C':'-.-.',
	'D':'-..',
	'E':'.',
	'F':'..-.',
	'G':'--.',
	'H':'....',
	'I':'..',
	'J':'.---',
	'K':'-.-',
	'L':'.-..',
	'M':'--',
	'N':'-.',
	'O':'---',
	'P':'.--.',
	'Q':'--.-',
	'R':'.-.',
	'S':'...',
	'T':'-',
	'U':'..-',
	'V':'...-',
	'W':'.--',
	'X':'-..-',
	'Y':'-.--',
	'Z':'--..',
    ' ':'/'

}

function getLatinCharacterList (str) {
    return str.split("")
}

function translateLatinCharacter (lettre) {
    return latinToMorse[lettre.toUpperCase()]
}

// console.log(translateLatinCharacter("a"))

function encode (str) {
    let mot = []
    let morse = []
    mot = getLatinCharacterList(str)
    mot.forEach(el => {
     morse.push(translateLatinCharacter(el)) 
    });
 return morse 
}
// console.log(encode("bonjour toi"))

const morseToLatin = {
  '-': "T",
  '--': "M",
  '---': "O",
  '--.': "G",
  '--.-': "Q",
  '--..': "Z",
  '-.': "N",
  '-.-': "K",
  '-.--': "Y",
  '-.-.': "C",
  '-..': "D",
  '-..-': "X",
  '-...': "B",
  '.': "E",
  '.-': "A",
  '.--': "W",
  '.---': "J",
  '.--.': "P",
  '.-.': "R",
  '.-..': "L",
  '..': "I",
  '..-': "U",
  '..-.': "F",
  '...': "S",
  '...-': "V",
  '....': "H",
  '/': " "
}

function getMorseCharacterList (str) {
    return str.split(" ")
}

// console.log(getMorseCharacterList("-... --- -. .--- --- ..- .-. / - --- .."))

function translateMorseCharacter (morse) {
    return morseToLatin[morse].toLowerCase()
}

// console.log(translateMorseCharacter("-..."))

function decode (mor) {
    let morse = []
    let mot = []
    
    morse = getMorseCharacterList(mor)
    morse.forEach(el => {
        mot.push(translateMorseCharacter(el))
    })
    return mot
}

// console.log(decode("-... --- -. .--- --- ..- .-. / - --- .."))

btnmr.addEventListener('click', () => {
  const morse = frInput.value                    
  const mot = encode(morse)                  
  resultatmorse.textContent = mot.join(' ')

  if (morse.includes('?')) {
    resultatmorse.textContent += '  ⚠ certains caractères ne sont pas reconnus'
  }  
})

btnfr.addEventListener('click', () => {
  const mot = mrInput.value                  
  const morse = decode(mot)                 
  resultatfr.textContent = morse.join(' ') 
  
  if (mot.includes('?')) {
    resultatfr.textContent += '  ⚠ certains caractères ne sont pas reconnus'
  }
})

