let workArr = [];

document.getElementById("btnAdd").onclick = function () {
    let value = document.getElementById("inputArr").value*1;
    workArr.push(value);
    console.log(workArr);
    document.getElementById("showArr").innerHTML = workArr;
}




// bt cộng các số
function sum(arr) {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }
    console.log(sum);
    return sum;
}
document.getElementById("btnSum").onclick = function () {
    let KQ = sum(workArr);
    console.log(KQ);
    document.getElementById("sum").innerHTML = KQ;
}

// bt đếm số dương

function demSoDuong(arr) {
    let count = 0;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] > 0) {
            count++;
        }
    }
    console.log(count);
    return count;
}
document.getElementById("btnDemSoDuong").onclick = function () {
    let KQ = demSoDuong(workArr);
    console.log(KQ);
    document.getElementById("soDuong").innerHTML = KQ;
}

// tim so nho 
function min(arr) {
    let min = arr[0];
     for (let i = 0; i < arr.length; i++) {
        if (arr[i] < min) {
            min = arr[i];
        }
     }
     console.log(min);
     return min;
}

document.getElementById("btnSoNhoNhat").onclick = function () {
    let KQ = min(workArr);
    console.log(KQ);
    document.getElementById("soNhoNhat").innerHTML = KQ;
}

// Tim so duong nho nhat
function minDuong(arr) {
    let min = arr[0];
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] > 0 && arr[i] < min) {
            min = arr[i];
        }
    }
    console.log(min);
    return min;
}
document.getElementById("btnSoDuongNhoNhat").onclick = function () {
    let KQ = minDuong(workArr);
    console.log(KQ);
    document.getElementById("soDuongNhoNhat").innerHTML = KQ;
}

// tim so chan cuoi cung trong mang
function soChanCuoi(arr) {
    let soChanCuoi = -1;
    for (let i = arr.length -1; i >= 0; i=i-1) {
        if (arr[i] % 2 == 0) {
            soChanCuoi = arr[i];
            console.log(soChanCuoi);
            return soChanCuoi;
        }
    }
    return soChanCuoi;
}
document.getElementById("btnSoChanCuoi").onclick = function () {
    let KQ = soChanCuoi(workArr);
    console.log(KQ);
    document.getElementById("soChanCuoi").innerHTML = KQ;
}

// doi cho 2 vi tri torng mang

function doiCho(arr) {
    let viTri1 = document.getElementById("viTri1").value*1;
    let viTri2 = document.getElementById("viTri2").value*1;
    let viTriTrongMang1 = viTri1 - 1;
    let viTriTrongMang2 = viTri2 - 1;
    let temp = workArr[viTriTrongMang1];
    workArr[viTriTrongMang1] = workArr[viTriTrongMang2];
    workArr[viTriTrongMang2] = temp;
    console.log(workArr);
}

document.getElementById("btnDoiCho").onclick = function () {
    doiCho(workArr);
    document.getElementById("arrDoiCho").innerHTML = workArr;
}

// sap xep mang tang dan

function sapXep(arr) {
    arr.sort(function(a, b) {
        return a - b;
    })
    console.log(arr);
    return arr;
}

document.getElementById("btnSapXep").onclick = function () {
    let KQ = sapXep(workArr);
    document.getElementById("sapXepMang").innerHTML = KQ;
}

// số nguyên tố đầu tiên trong mảng
function kiemTraSoNguyenTo(n) {
    if (n <= 1) return false;
    if (n <= 3) return true;
    if (n % 2 === 0 || n % 3 === 0) return false;
    for (let i = 5; i * i <= n; i += 6) {
        if (n % i === 0 || n % (i + 2) === 0) return false;
    }
    return true;
}

function soNguyenToDauTien(arr) {
    let soNguyenToDauTien = -1;
    for (let num of arr) {
        if (kiemTraSoNguyenTo(num)) {
            soNguyenToDauTien = num;
            console.log(soNguyenToDauTien);
            return soNguyenToDauTien;
        }
    }
    console.log(soNguyenToDauTien);
    return soNguyenToDauTien;
}

document.getElementById("btnSoNguyenTo").onclick = function () {
    let KQ = soNguyenToDauTien(workArr);
    document.getElementById("soNguyenTo").innerHTML = KQ;
}





// đếm số nguyên
let workArr2 = [];

document.getElementById("btnAdd2").onclick = function () {
    let value = document.getElementById("inputArr2").value*1;
    workArr2.push(value);
    console.log(workArr2);
    document.getElementById("showArr2").innerHTML = workArr2;
}


function demSoNguyen(arr) {
    let count = 0;
    for (let i = 0; i < arr.length; i++) {      
        if (arr[i] % 1 === 0 || arr[i] == 0) {
            count++;
        }
    }
    console.log(count);
    return count;}

document.getElementById("btnSoNguyen").onclick = function () {
    let KQ = demSoNguyen(workArr2);
    document.getElementById("soNguyen").innerHTML = KQ;
}

// đếm số dương
function demSoDuong2(arr) {
    let count = 0;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] > 0) {
            count++;
        }
    }
    console.log(count);
    return count;
}

// đếm số âm
function demSoAm2(arr) {
    let count = 0;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] < 0) {
            count++;
        }
    }
    console.log(count);
    return count;
}

// So Sanh
function soSanh(arr) {
    let countSoDuong = demSoDuong2(arr);
    let countSoAm = demSoAm2(arr);
    let soSanh = countSoDuong - countSoAm;
    let Kq = "so duong < so am";
    if (soSanh > 0) {
        Kq = "so duong > so am";
        console.log(Kq);
        return Kq;
    }
    console.log(Kq);
    return Kq;
}

document.getElementById("btnSoSanh").onclick = function () {
    let KQ = soSanh(workArr);
    document.getElementById("soSanh").innerHTML = KQ;
}
document.getElementById("btnSoSanh2").onclick = function () {
    let KQ = soSanh(workArr2);
    document.getElementById("soSanh2").innerHTML = KQ;
}