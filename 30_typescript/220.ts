let str: string = "abcabcbb";

let maxLength = 0;

for (let i = 0; i < str.length; i++) {

    let temp = "";

    for (let j = i; j < str.length; j++) {

        if (temp.includes(str[j])) {
            break;
        }

        temp = temp + str[j];

        if (temp.length > maxLength) {
            maxLength = temp.length;
        }
    }
}

console.log(maxLength);