/**
 * @param {string} s
 * @return {boolean}
 */
var isValid = function(s) {
    if (s.length % 2 == 1) return false
    let temp = []
    for (i=0; i<s.length; i++) {
        if (s[i] === '{' || s[i] === '(' || s[i] === '[') {
            temp.push(s[i])
        }
        else if ((s[i] === '}' && temp[temp.length-1] === '{') || (s[i] === ')' && temp[temp.length-1] === '(') || (s[i] === ']' && temp[temp.length-1] === '[')) {
            temp.pop()
        } else return false
    }
    if (temp.length == 0) return true
    return false
};