function hasTwoDistinctCubeSums(n) {
    let pairs = [];
    let upper = Math.floor(Math.cbrt(n)) + 1;
    
    for (let a = 1; a < upper; a++) {
        let a3 = a * a * a;
        if (a3 >= n) break;
        let b3 = n - a3;
        let b = Math.round(Math.cbrt(b3));
        if (b * b * b === b3 && b > 0 && a <= b) {
            pairs.push([a, b]);
        }
    }
    
    if (pairs.length < 2) return false;
    
    for (let i = 0; i < pairs.length; i++) {
        for (let j = i + 1; j < pairs.length; j++) {
            let [a1, b1] = pairs[i];
            let [a2, b2] = pairs[j];
            if (a1 !== a2 && a1 !== b2 && b1 !== a2 && b1 !== b2) {
                return true;
            }
        }
    }
    
    return false;
}


const getCentury = yearStr => {
    const y = parseInt(yearStr);
    const c = y % 100 === 0 ? y / 100 : Math.floor(y / 100) + 1;
    return c + ([11,12,13].includes(c % 100) ? "th" : c % 10 === 1 ? "st" : c % 10 === 2 ? "nd" : c % 10 === 3 ? "rd" : "th");
};


function findMissingTerm(list) {
    const n = list.length;
    const totalDiff = list[n - 1] - list[0];
    const commonDiff = totalDiff / n;
    
    for (let i = 0; i < n - 1; i++) {
        if (list[i + 1] - list[i] !== commonDiff) {
            return list[i] + commonDiff;
        }
    }
    
    return null; 
}



function calculatePrimeFactors() {
    const n = parseInt(numberInput.value);
    
    if (isNaN(n) || n <= 1) {
        alert('Please enter a valid number greater than 1.');
        return;
    }
    
    const result = primeFactors(n);
    
    resultValue.textContent = result;
    resultSection.style.display = 'block';
}

function primeFactors(n) {
    let factors = {};
    let divisor = 2;
    
    while (n % divisor === 0) {
        factors[divisor] = (factors[divisor] || 0) + 1;
        n /= divisor;
    }
    
    divisor = 3;
    while (divisor * divisor <= n) {
        while (n % divisor === 0) {
            factors[divisor] = (factors[divisor] || 0) + 1;
            n /= divisor;
        }
        divisor += 2;
    }
 
    if (n > 1) {
        factors[n] = (factors[n] || 0) + 1;
    }
    
    let result = '';
    const sortedPrimes = Object.keys(factors).map(Number).sort((a, b) => a - b);
    
    for (const prime of sortedPrimes) {
        const exponent = factors[prime];
        if (exponent === 1) {
            result += `(${prime})`;
        } else {
            result += `(${prime}**${exponent})`;
        }
    }
    
    return result;
}


function wave(str) {
    let result = [];
    
    for (let i = 0; i < str.length; i++) {
      
        if (str[i] === ' ') {
            continue;
        }
       
        let waveStr = str.substring(0, i) + 
                     str[i].toUpperCase() + 
                     str.substring(i + 1);
        
        result.push(waveStr);
    }
    
    return result;
}


function expandedForm(num) {
    const numStr = num.toString();
    const result = [];
    
    for (let i = 0; i < numStr.length; i++) {
        if (numStr[i] !== '0') {
            const placeValue = Math.pow(10, numStr.length - i - 1);
            result.push(parseInt(numStr[i]) * placeValue);
        }
    }
    
    return result.join(' + ');
}


function solution(str) {
    const result = [];
    
    for (let i = 0; i < str.length; i += 2) {
        let pair = str.slice(i, i + 2);
        
       
        if (pair.length === 1) {
            pair += '_';
        }
        
        result.push(pair);
    }
    
    return result;
}


function bingo(ticket, win) {
    let miniWins = 0;
    
    for (let i = 0; i < ticket.length; i++) {
        const [str, num] = ticket[i];

        for (let j = 0; j < str.length; j++) {
            if (str.charCodeAt(j) === num) {
                miniWins++;
                break; 
            }
        }
    }
    
    return miniWins >= win ? 'Winner!' : 'Loser!';
}


function domainName(url) {
    url = url.replace(/^(https?|ftp):\/\//, '');
    url = url.replace(/^www\./, '');
    const domain = url.split(/[.\/]/)[0];
    
    return domain;
}



function nthLongest(arr, n) {
    const stringsWithIndices = arr.map((str, index) => ({
        string: str,
        length: str.length,
        originalIndex: index
    }));
    
    
    stringsWithIndices.sort((a, b) => {
        if (b.length !== a.length) {
            return b.length - a.length; 
        }
        return a.originalIndex - b.originalIndex; 
    });
    return stringsWithIndices[n - 1].string;
}



function hexStringToRGB(hexString) {
    const hex = hexString.replace('#', '').toUpperCase();
    

    const r = parseInt(hex.substring(0, 2), 16);
    const g = parseInt(hex.substring(2, 4), 16);
    const b = parseInt(hex.substring(4, 6), 16);
    
    return new Map([
        ['r', r],
        ['g', g], 
        ['b', b]
    ]);
}

function isCircularlySorted(arr) {
    if (arr.length <= 1) return true;
    
    let count = 0;
    const n = arr.length;
    
    for (var i = 0; i < n; i++) {
        if (arr[i] > arr[(i + 1) % n]) {
            count++;
        }
        if (count > 1) {
            return false;
        }
    }
    
    return true;
}


function howManyTimes(time1Str, time2Str) {
    const time1 = new Date(time1Str.replace(' ', 'T'));
    const time2 = new Date(time2Str.replace(' ', 'T'));
    
    let totalStrikes = 0;
    
    let current = new Date(time1);
    current.setSeconds(0, 0);
    
    const endTime = time2.getTime();
    let currentTime = current.getTime();
    
    if (time1.getMinutes() > 30 || (time1.getMinutes() === 30 && time1.getSeconds() > 0)) {
        current.setHours(current.getHours() + 1);
        current.setMinutes(0, 0, 0);
    } else if (time1.getMinutes() > 0 || time1.getSeconds() > 0) {
        if (time1.getMinutes() < 30) {
            current.setMinutes(30, 0, 0);
        } else {
            current.setMinutes(0, 0, 0);
            current.setHours(current.getHours() + 1);
        }
    }
    
    currentTime = current.getTime();
    
    while (currentTime < endTime) {
        const strikeDate = new Date(currentTime);
        const hour = strikeDate.getHours();
        const minutes = strikeDate.getMinutes();
        
        let strikes = 0;
        let strikeDuration = 0;
        
        if (minutes === 0) {
            strikes = hour % 12;
            if (strikes === 0) strikes = 12;
            strikeDuration = strikes;
        } else if (minutes === 30) {
            strikes = 1;
            strikeDuration = 1;
        }
        
        const strikeEndTime = currentTime + strikeDuration * 1000;
        
        if (strikeEndTime <= endTime) {
            totalStrikes += strikes;
        } else if (currentTime < endTime) {
            const availableSeconds = Math.floor((endTime - currentTime) / 1000);
            totalStrikes += availableSeconds;
        }
        
        if (minutes === 0) {
            currentTime += 30 * 60 * 1000;
        } else {
            currentTime += 30 * 60 * 1000;
        }
    }
    
    return totalStrikes;
}