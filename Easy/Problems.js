// (1)--------------1896 :Longer Contiguous Segments Of One Than Zero--------

function checkZeroOnes(s){
    let max0 = 0,max1 = 0
    let curr0 = 0,curr1 = 0
    for(let char of s){
        if(char==='1'){
            curr1++
            curr0 = 0
            max1 = Math.max(max1,curr1)
        }else{
            curr0++
            curr1 = 0
            max0 = Math.max(max0,curr0)
        }
    }
    return max1>max0
}
console.log(checkZeroOnes('1101'))
console.log(checkZeroOnes('111000'))

// (2)-------1876 :Substring of size three with distinct charecters----------

function countGoodSubstrings(s){
    let count = 0
    for(let i=0;i<s.length-2;i++){
        if(s[i]!==s[i+1] && s[i]!==s[i+2] && s[i+1]!==s[i+2]){
            count++
        }
    }
    return count
}
console.log(countGoodSubstrings('xyzzaz'))

// (3)------1880 :check if word equal summation of two words---------------------

function isSumEqual(firstWord, secondWord, targetWord){
    function toNumber(word){
        let numStr = ''
        for(let char of word){
            numStr+=char.charCodeAt(0)-97
        }
        return Number(numStr)
    }
    return toNumber(firstWord)+toNumber(secondWord)===toNumber(targetWord)
}
console.log(isSumEqual("acb","cba","cdb"))