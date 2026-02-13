MyApp.Utils.Valiadation = (function () {
    function validateEmail(email) {
        return eamil && eamil.includes("@") && eamil.includes(".");
    }

    return {
        validateEmail
    };
})();