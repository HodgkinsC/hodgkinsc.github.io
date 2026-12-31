//The function is async so it does this alongside the other page loading stuff further behind the scenes. (It also gets angry at me if it's not async)
async function setup_page() {
    //This code gets the page content from an md file and copies it into the "main content" div in page.html based on the url parameters.
    //This checks what page the url says (page?p=001) and finds the content file for the page.
    var sre = (window.location.href.split("?s=")[1]);
    if (sre!=null) {sre = sre.split("&p=")}
    var pge
    console.log(sre)
    if (sre == null) {
        pge = "/pages/" + window.location.href.split("?p=")[1] + ".md";
    } else {
        pge = "/pages/" + sre[0] + "/" + sre[1] + ".md"
    }
    //Tries to fetch the page content, if it can't then it'll throw an error.
    try {
        const response = await fetch(pge);
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }

        //This sets result to be the content gotten from the fetch.
        const result = await response.text();
        //This is the part that sets the inside of the div to the page content.
        document.getElementById("maincontent").innerHTML = result
        //This catches the thrown error and puts a message in the console, as well as going to an error page.
    } catch (error) {
        console.error(error.message);
        //This sets the divs inner html to a very simple error page if it can't find page content
        document.getElementById("maincontent").innerHTML = "<p>Oopsie, that page couldn't be found!!!<br>Either the url is wrong or the page doesn't exist yet. You'll probably find this page if the newest page is in development but already has a command set.</p><a href='/'><h2>Go to homepage</h2></a>"
    }
}
