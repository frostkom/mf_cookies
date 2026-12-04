jQuery(function($)
{
    if(document.cookie.indexOf("cookie_accepted=true") !== -1)
    {
        $("#accepted_cookies").fadeIn();
    }

    else
    {
        $("#accept_cookies").fadeIn();
    }

    $(document).on('click', "#accept_cookies .button:first-of-type", function(e)
    {
        e.preventDefault();

        var d = new Date();
        d.setTime(d.getTime() + (365 * 24 * 60 * 60 * 1000));

        var secure = location.protocol === 'https:' ? '; Secure' : '';
        document.cookie = "cookie_accepted=true; expires=" + d.toUTCString() + "; path=/; SameSite=Lax" + secure;

        $("#accept_cookies").fadeOut();
        $("#accepted_cookies").fadeIn();
    });

    $(document).on('click', "#accepted_cookies > span", function()
    {
        var secure = location.protocol === 'https:' ? '; Secure' : '';
        document.cookie = "cookie_accepted=; max-age=0; path=/; SameSite=Lax" + secure;

        $("#accepted_cookies").fadeOut();
        $("#accept_cookies").fadeIn();
    });
});