MyApp.Modules.Core = (function () {
    let user = null;

    function setUser(name, email) {
        user = { name, email };
    }

    return {
        setUser,
        getUser
    };
})();