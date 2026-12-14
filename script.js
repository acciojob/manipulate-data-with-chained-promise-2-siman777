let arr = [1, 2, 3, 4, 5];

const output = document.querySelector("#output");

const evenFilter = (arr) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const newArr = arr.filter((ele, index, arr) => {
                return ele % 2 === 0;
            })
            resolve(newArr);
        }, 1000);
    })
}

const double = (arr) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const newArr = arr.map((ele, index, arr) => {
                return ele * 2;
            })
            resolve(newArr);
        }, 1000);
    })
}


evenFilter(arr).then((data) => {
    output.textContent = data;
    return double(data);
}).then((data)=>{
    output.textContent=data;
}).catch((err)=>{
    console.log("error:",err);
})











