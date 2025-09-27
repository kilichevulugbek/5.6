let arr = ["olma", "banan", "gilos", "shaftoli"]
alert(`Boshlanishda array uzunligi = ${arr.length}`)
let conf = confirm("Sizning arrayingizdan ma'lumotlarni olib tashlamoqchimisiz?")
if (conf == true) {
    arr.pop()
    alert(`Array uzunligi: ${arr.length}`)
}
alert(`Array uzunligi: ${arr.length}`)