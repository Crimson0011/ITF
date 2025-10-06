let accountUSD = 0;
let cashTHB = 0;

function setBalance() {
    accountUSD = Number(document.getElementById("accountUSD").value) || 0;
    cashTHB = Number(document.getElementById("cashTHB").value) || 0;
    logHistory(`ตั้งค่า Balance: USD ${accountUSD.toFixed(2)}, THB ${cashTHB.toFixed(2)}`);
}

function deposit() {
    const amount = Number(document.getElementById("amount").value);
    if (amount <= 0 || isNaN(amount)) return alert("กรุณากรอกจำนวนเงินที่ถูกต้อง");
    accountUSD += amount;
    logHistory(`ฝากเงิน +${amount.toFixed(2)} USD`);
}

function withdraw() {
    const amount = Number(document.getElementById("amount").value);
    if (amount <= 0 || isNaN(amount)) return alert("กรุณากรอกจำนวนเงินที่ถูกต้อง");
    if (amount > accountUSD) return alert("ยอดเงินไม่พอในบัญชี!");
    accountUSD -= amount;
    logHistory(`ถอนเงิน -${amount.toFixed(2)} USD`);
}

function logHistory(text) {
    const box = document.getElementById("history");
    const time = new Date().toLocaleString();
    box.value += `[${time}] ${text}\n`;
    box.scrollTop = box.scrollHeight;
}
