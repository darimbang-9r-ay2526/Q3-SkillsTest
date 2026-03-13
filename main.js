function bigyanNgPresyo() {
    const TICKET = 250;
    const ADMINFEE = 50;
    let quantity = Number(document.getElementById("qtyy").value);
    let Subtotal= Number(TICKET * quantity);
    let Total = Number(Subtotal + ADMINFEE);
    document.getElementById("subtotal").value = Subtotal;
    document.getElementById("total").value = Total;
}
