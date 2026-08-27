class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        let stringS = s.split("")
        let stringT = t.split("")
        if(stringS.length !== stringT.length){
            return false
        }
        for(let ss of stringS){
          const index = stringT.indexOf(ss);
          if(index === -1){
            return false
          }
          stringT.splice(index,1)

            
        }
        return true
    }
}
