import { linkPrefix } from '../config/ApiUrl';

const dataPaymentMounth = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"]

const defauldLang = {
    defauld: "defauld",
    tr: "tr_",
    eng: "en_",
    de: "de_",
}

function validate(text) {
    let reg = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/
    return reg.test(text)
}


export {
    dataPaymentMounth,
    validate,
    defauldLang
}

