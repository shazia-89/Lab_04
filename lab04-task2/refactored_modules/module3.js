MyApp.Config.Settings = (function () {
    const taxRate = 0.08;

    function getTaxRate() {
        return taxRate;
    }

    return {
        getTaxRate
    };
})();