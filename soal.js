function splitJobCharacters(arr) {
    let hasil = [];
    let tmp = '';
    for (i = 0; i < arr.length; i++) {
        if (arr[i] === '-' || arr[i] === ',') {
            hasil.push(tmp);
            tmp = '';
        } else {
            tmp += arr[i];
        }
    }
    hasil.push(tmp);
    return hasil;
}

// console.log(splitJobCharacters("idaz-sfmutvi,anggara-sfutqji,dear-sfldbi"));

function reverseJobCharacters(arr) {
    arr = splitJobCharacters(arr);
    let hasil = [];
    for (i = 0; i < arr.length; i++) { //i = 0 to 7
        let tmp = '';
        if (i % 2 === 1) { // jika index ganjil
            for (j = arr[i].length - 1; j >= 0; j--) { // j = 5 to 0
                tmp += arr[i][j];
            }
        } else {
            tmp = arr[i];
        }
        hasil.push(tmp);
    }
    return hasil;
}

// console.log(splitJobCharacters("idaz-sfmutvi,anggara-sfutqji,dear-sfldbi"));

function decryptJobCharacters(arr) {
    arr = reverseJobCharacters(arr);
    // console.log(arr);
    let hasil = [];
    let tmp = '';
    for (i = 0; i < arr.length; i++) {
        if (i % 2 === 1) {
            for (j = 0; j < arr[i].length; j++) {
                let charCode = arr[i].charCodeAt(j);
                tmp += String.fromCharCode(charCode - 1);
            }
            hasil.push(tmp);
            tmp = '';
        } else {
            hasil.push(arr[i]);
        }
    }
    return hasil;
}

// console.log(decryptJobCharacters("idaz-sfmutvi,anggara-sfutqji,dear-sfldbi"));

function makingDreamTeam(arr) {
    arr = decryptJobCharacters(arr);
    let hasil = [];
    for (i = 0; i < arr.length; i += 2) {
        hasil.push([arr[i], arr[i + 1]]);
    }
    return hasil;
}

// console.log(makingDreamTeam("idaz-sfmutvi,anggara-sfutqji,dear-sfldbi"));

function startUpMatchMaking(arr) {

    cekJumlahTim = makingDreamTeam(arr);
    console.log(cekJumlahTim);
    if (cekJumlahTim.length < 3) {
        return "Minimum 3 members in the team";
    }

    let hustler = false;
    let hipster = false;
    let hacker = false;

    for (i = 0; i < cekJumlahTim.length; i++) {
        if (cekJumlahTim[i][1] === 'hustler') hustler = true;
        if (cekJumlahTim[i][1] === 'hipster') hipster = true;
        if (cekJumlahTim[i][1] === 'hacker') hacker = true;
    }

    if (hustler && hipster && hacker) {
        return "Match your Dream Start-Up Team";
    }

    return "The job composition in the team is not suitable";
}

console.log(startUpMatchMaking("idaz-sfmutvi,anggara-sfutqji,fika-sfldbi"));
// Match your Dream Start-Up Team
console.log(
  startUpMatchMaking(
    "eko-sfldbi,fajrin-sfmutvi,abdullah-sfutqji,anggara-sfutqji"
  )
);
// Match your Dream Start-Up Team
console.log(
  startUpMatchMaking(
    "abdullah-sfldbi,fajrin-sfmutvi,samir-sfldbi,eko-sfmutvi,basil-sfmutvi"
  )
);
// The job composition in the team is not suitable
console.log(startUpMatchMaking("samir-sfmutvi,basil-sfutqji,eko-sfmutvi"));
// The job composition in the team is not suitable
console.log(startUpMatchMaking("samir-sfmutvi,basil-sfutqji"));
// Minimum 3 members in the team