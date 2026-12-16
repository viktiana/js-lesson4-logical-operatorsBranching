let oplata = prompt("Choose the pay method:");
let userPayment = "cash";

switch (fact) {
    case "crypto":
        alert("Crypto payment:")
        let minsum = 50;
        break;

    case "p2p":
        alert("p2p payment:")
        let minsum2 = 300;
        break;

    case "mono":
        alert("Monobank payment:")
        let minsum3 = 500;
        break;

    default:
        alert("Payment method does not exist. Try again.")
}

let months = 4;

switch (mohths) {
    case "1":
        alert("You were born in January:")
        break;

    case "2":
        alert("You were born in February:")
        break;

    case "3":
        alert("You were born in March:")
        break;

    case "4":
        alert("You were born in April:")
        break;

    case "5":
        alert("You were born in May:")
        break;

    case "6":
        alert("You were born in June:")
        break;

    case "7":
        alert("You were born in July:")
        break;

    default:
        alert("The month does not exist. Try again.")
}

//Створити функціонал вибору способу доставки товару користувачем за допомогою конструкції switch. Залежно від обраного способу доставки виводити відповідне повідомлення на сторінці.

let doprava = "na místě";

switch (platba) {
    case "na prodejně":
        comfirm("Rezervace zboži bude 3 dny. Pokračovat na doručovácí údaje.");
        prompt("Napište prodejnu");

        let prodejna = "Praha 4";
        if (prodejna === "Praha 4") {
            alert("Uspěšně.");
        }
        else {
            alert("Taková možnost neexistuje");
        }
        break;

    case "Doručení na adresu":
        comfirm("Pokračovat na doručovácí údaje.");
        prompt("Napište prodejnu adresu:");
        alert("Děkuji moc");
        break;

    case "Odběrná místa":
        comfirm("Pokračovat na doručovácí údaje.");
        prompt("Napište odběrní místo:");
        alert("Děkuji moc");
        break;

    default:
        alert("Taková možnost neexistuje");
}


//.Промокод. Користувач вводить промокод SALE10, SALE20 або NEWUSER. Вивести відповідну знижку.

let promocode = "SALE10";

switch (promocode) {
    case "SALE10":
        alert("You have got sale 10%.")
        break;

    case "SALE20":
        alert("You have got 20% sale.")
        break;

    case "NEWUSER":
        alert("You have got 15% sale as a new user.")

    default:
        alert("The promocode does not exist.");
}

// Режим сайту. Користувач обирає light, dark або system. Вивести повідомлення про вибраний режим.

let theme = "dark";

switch (theme) {
    case "dark":
        alert("Your theme is dark now.")
        break;

    case "white":
        alert("Your theme is white now.")
        break;

    case "system":
        alert("Your theme depens on the system.")
        break;

    default:
        alert("Error");
}